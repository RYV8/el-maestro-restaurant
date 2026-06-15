"use server";

import { createHash, randomUUID } from "node:crypto";

import * as Sentry from "@sentry/nextjs";
import { headers } from "next/headers";

import { getDefaultReservationNotifier } from "@/lib/notifications";
import { getReservationsRepository } from "@/lib/repositories/reservations";
import { checkRateLimit } from "@/lib/reservation/rate-limit";
import { ReservationSchema, TIME_TRAP_MIN_MS, type Reservation } from "@/lib/reservation/schema";
import { verifyTurnstile } from "@/lib/reservation/turnstile";

/**
 * Reservation Server Action.
 *
 * Pipeline (audit section 5):
 *   1. Zod validation (re-validates the client payload).
 *   2. Honeypot check (must remain empty).
 *   3. Time-trap (submitted in < 1500 ms = bot).
 *   4. Rate-limit per IP hash (Upstash sliding window).
 *   5. Turnstile token verification.
 *   6. Resend transactional e-mail.
 *
 * Logs: only `requestId`, `date`, `heure`, `couverts`. Never log nom,
 * telephone, email, message.
 *
 * @public consumed by `ReservationForm` via `<form action={submitReservation}>`.
 */

export type SubmitReservationResult =
  | { ok: true; requestId: string }
  | { ok: false; error: string; field?: keyof Reservation };

type FormPayload = Record<string, FormDataEntryValue | boolean | null>;

function toPayload(formData: FormData): FormPayload {
  const obj: FormPayload = {};
  for (const [key, value] of formData.entries()) {
    obj[key] = value;
  }
  // Boolean controls : missing checkbox = absent. Coerce to literal types
  // expected by the zod schema.
  obj.consentement = obj.consentement === "on" || obj.consentement === "true";
  return obj;
}

function hashIdentifier(ip: string | undefined, userAgent: string | undefined) {
  const seed = `${ip ?? "anon"}::${userAgent ?? "ua"}`;
  return createHash("sha256").update(seed).digest("hex");
}

function getClientIp(): string | undefined {
  const h = headers();
  const xff = (h as unknown as Headers).get?.("x-forwarded-for") ?? null;
  if (xff) {
    return xff.split(",")[0]?.trim() || undefined;
  }
  const real = (h as unknown as Headers).get?.("x-real-ip") ?? null;
  return real || undefined;
}

function getUserAgent(): string | undefined {
  const h = headers();
  return (h as unknown as Headers).get?.("user-agent") ?? undefined;
}

function getTurnstileToken(formData: FormData): string | undefined {
  const value = formData.get("cf-turnstile-response");
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

export async function submitReservation(
  _prev: SubmitReservationResult | null,
  formData: FormData,
): Promise<SubmitReservationResult> {
  const requestId = randomUUID();
  // We resolve headers synchronously where supported; in Next 15 the helper
  // returns a Promise on some runtimes. Await defensively.
  const h = await Promise.resolve(headers()).catch(() => null);
  const ip = h
    ? (h.get?.("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get?.("x-real-ip") ?? undefined)
    : getClientIp();
  const ua = h ? (h.get?.("user-agent") ?? undefined) : getUserAgent();

  try {
    const parsed = ReservationSchema.safeParse(toPayload(formData));
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      console.warn("[reservation] zod-rejected", {
        requestId,
        field: issue?.path?.[0],
      });
      return {
        ok: false,
        error: issue?.message ?? "Champs invalides.",
        field: issue?.path?.[0] as keyof Reservation | undefined,
      };
    }
    const reservation = parsed.data;

    if (reservation.honeypot.length > 0) {
      console.warn("[reservation] honeypot-triggered", { requestId });
      return { ok: true, requestId };
    }

    const elapsed = Date.now() - reservation.formStartedAt;
    if (elapsed < TIME_TRAP_MIN_MS) {
      console.warn("[reservation] time-trap", { requestId, elapsed });
      return {
        ok: false,
        error: "Soumission trop rapide. Reessayez dans quelques secondes.",
      };
    }

    const identifier = hashIdentifier(ip, ua);
    const rate = await checkRateLimit(identifier);
    if (!rate.success) {
      console.warn("[reservation] rate-limited", {
        requestId,
        reason: rate.reason,
      });
      return {
        ok: false,
        error:
          rate.reason === "burst"
            ? "Trop de tentatives. Patientez une minute."
            : "Trop de demandes. Reessayez dans une heure.",
      };
    }

    const turnstile = await verifyTurnstile(getTurnstileToken(formData), ip);
    if (!turnstile.success) {
      console.warn("[reservation] turnstile-failed", {
        requestId,
        reason: turnstile.reason,
      });
      return {
        ok: false,
        error: "Verification anti-robot echouee. Rechargez la page.",
      };
    }

    // Phase 3 seam: the repository abstracts the persistence layer (in-memory
    // today, Postgres tomorrow) so the consumer is decoupled from the store.
    // The notifier abstracts the channel (Resend today, SMS tomorrow). Both
    // are documented in docs/phase-2/hygiene-scalability-audit.md F.2 / F.3.
    const repository = getReservationsRepository();
    const notifier = getDefaultReservationNotifier();
    await repository.create(reservation, requestId);
    const sent = await notifier.notify(reservation, requestId);
    if (!sent.ok) {
      console.error("[reservation] email-failed", {
        requestId,
        reason: sent.error,
      });
      Sentry.captureMessage("reservation:email-failed", {
        level: "error",
        tags: { requestId },
      });
      return {
        ok: false,
        error:
          "Impossible d'envoyer la demande pour le moment. Utilisez WhatsApp pour confirmer rapidement.",
      };
    }

    console.info("[reservation] sent", {
      requestId,
      date: reservation.date,
      heure: reservation.heure,
      couverts: reservation.couverts,
    });
    return { ok: true, requestId };
  } catch (err) {
    console.error("[reservation] unexpected-error", { requestId });
    Sentry.captureException(err, { tags: { requestId } });
    return {
      ok: false,
      error: "Erreur inattendue. Reessayez ou utilisez WhatsApp.",
    };
  }
}

import { Resend } from "resend";

import { SITE_CONFIG } from "@/lib/site";

import type { Reservation } from "./schema";

/**
 * Transactional e-mail to the restaurant inbox when a new reservation is
 * received. Resend is the chosen provider (no intermediate PII storage; see
 * audit section 5.6).
 *
 * Fallback: if `RESEND_API_KEY` or `RESEND_TO_EMAIL` are missing, this
 * function logs `[resend:disabled]` once and returns `{ ok: false, reason }`.
 * Callers MUST surface a French error to the user and propose a fallback
 * (WhatsApp link).
 */

type SendResult = { ok: true; id: string; via: "resend" } | { ok: false; reason: string };

let resendClient: Resend | null = null;
let warned = false;

function getResend(): Resend | null {
  if (resendClient) return resendClient;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  resendClient = new Resend(apiKey);
  return resendClient;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderHtml(reservation: Reservation, requestId: string): string {
  const rows: Array<[string, string]> = [
    ["Nom", reservation.nom],
    ["Telephone", reservation.telephone],
    ["E-mail", reservation.email || "(non fourni)"],
    ["Date", reservation.date],
    ["Heure", reservation.heure],
    ["Couverts", String(reservation.couverts)],
    ["Message", reservation.message?.trim() || "(aucun)"],
    ["Identifiant", requestId],
  ];
  const body = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;background:#f4eee5;border-bottom:1px solid #ded0bd;font-weight:600;">${escapeHtml(
          label,
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #ded0bd;">${escapeHtml(
          value,
        )}</td></tr>`,
    )
    .join("");

  return `<!doctype html>
<html lang="fr">
  <body style="font-family:Arial,Helvetica,sans-serif;background:#fffaf3;padding:24px;color:#16110d;">
    <h1 style="font-size:22px;margin:0 0 16px;">Nouvelle demande de reservation</h1>
    <table cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;max-width:600px;border:1px solid #ded0bd;">
      ${body}
    </table>
    <p style="margin-top:24px;font-size:12px;color:#5c4f47;">
      Envoyee depuis le formulaire ${escapeHtml(SITE_CONFIG.url)}/reserver/formulaire.<br>
      A traiter sous 24 heures. Repondre directement au client par WhatsApp ou par e-mail (si fourni).
    </p>
  </body>
</html>`;
}

function renderText(reservation: Reservation, requestId: string): string {
  return [
    "Nouvelle demande de reservation",
    "",
    `Nom        : ${reservation.nom}`,
    `Telephone  : ${reservation.telephone}`,
    `E-mail     : ${reservation.email || "(non fourni)"}`,
    `Date       : ${reservation.date}`,
    `Heure      : ${reservation.heure}`,
    `Couverts   : ${reservation.couverts}`,
    `Message    : ${reservation.message?.trim() || "(aucun)"}`,
    "",
    `Identifiant: ${requestId}`,
    `Source     : ${SITE_CONFIG.url}/reserver/formulaire`,
  ].join("\n");
}

export async function sendReservationEmail(
  reservation: Reservation,
  requestId: string,
): Promise<SendResult> {
  const to = process.env.RESEND_TO_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL ?? "reservations@elmaestro.bj";
  const client = getResend();

  if (!client || !to) {
    if (!warned) {
      warned = true;
      console.warn(
        "[resend:disabled] RESEND_API_KEY or RESEND_TO_EMAIL missing; reservation e-mail will not be delivered.",
      );
    }
    return {
      ok: false,
      reason: "Service e-mail indisponible. Reessayez via WhatsApp.",
    };
  }

  try {
    const { data, error } = await client.emails.send({
      from,
      to,
      replyTo: reservation.email || undefined,
      subject: `Reservation ${reservation.date} ${reservation.heure} - ${reservation.couverts} pers.`,
      html: renderHtml(reservation, requestId),
      text: renderText(reservation, requestId),
      headers: {
        "X-EL-MAESTRO-Request-Id": requestId,
      },
    });

    if (error || !data?.id) {
      return {
        ok: false,
        reason: error?.message ?? "Resend a renvoye une erreur inconnue.",
      };
    }
    return { ok: true, id: data.id, via: "resend" };
  } catch (err) {
    return {
      ok: false,
      reason: err instanceof Error ? err.message : "Erreur d'envoi.",
    };
  }
}

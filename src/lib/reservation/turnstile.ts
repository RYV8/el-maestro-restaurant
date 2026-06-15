/**
 * Cloudflare Turnstile token verification.
 *
 * Falls back to `allow` only when `TURNSTILE_SECRET_KEY` is unset AND we are
 * in development mode. Any production deployment without a secret key MUST
 * refuse all submissions.
 *
 * @see https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type VerifyResponse = {
  success: boolean;
  "error-codes"?: string[];
  challenge_ts?: string;
  hostname?: string;
  action?: string;
};

export type TurnstileResult =
  | { success: true; via: "verified" | "skipped-dev" }
  | { success: false; reason: string };

export async function verifyTurnstile(
  token: string | undefined,
  remoteIp: string | undefined,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return {
        success: false,
        reason: "Turnstile secret manquant en production.",
      };
    }
    console.warn(
      "[turnstile:disabled] TURNSTILE_SECRET_KEY missing; accepting submission (dev only).",
    );
    return { success: true, via: "skipped-dev" };
  }

  if (!token) {
    return { success: false, reason: "Token Turnstile manquant." };
  }

  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (remoteIp) {
    body.set("remoteip", remoteIp);
  }

  try {
    const res = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        success: false,
        reason: `Turnstile HTTP ${res.status}`,
      };
    }

    const data = (await res.json()) as VerifyResponse;
    if (!data.success) {
      return {
        success: false,
        reason: (data["error-codes"] ?? ["unknown"]).join(","),
      };
    }
    return { success: true, via: "verified" };
  } catch (err) {
    return {
      success: false,
      reason: err instanceof Error ? err.message : "unknown",
    };
  }
}

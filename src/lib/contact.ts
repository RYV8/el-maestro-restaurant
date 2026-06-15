/**
 * Re-exports of phone-related constants from `SITE_CONFIG` plus security
 * helpers (`assertE164`).
 *
 * The single source of truth for NAP is `src/lib/site.ts`. This module exists
 * so that consumers needing only phone primitives (links, `tel:` href,
 * `wa.me` form, validation) can import without pulling the entire site
 * configuration object.
 */

import { SITE_CONFIG } from "@/lib/site";

/** Canonical phone number in strict E.164 form (e.g. "+22994170139"). */
export const EL_MAESTRO_PHONE_E164 = SITE_CONFIG.phoneCompact;

/** Human display form (e.g. "+229 94 17 01 39"). */
export const EL_MAESTRO_PHONE_DISPLAY = SITE_CONFIG.phone;

/** `wa.me` URL form (digits only, no "+"). */
export const EL_MAESTRO_PHONE_WA = SITE_CONFIG.whatsappNumber;

/** Pre-built `tel:` href. Always strict E.164. */
export const EL_MAESTRO_PHONE_TEL_HREF = `tel:${EL_MAESTRO_PHONE_E164}`;

/**
 * Strict E.164 regex. Used to validate phone numbers before injecting them in
 * a `tel:` or `wa.me` href. Rejects empty input, embedded spaces, and any
 * "tel:" injection payload (`;voicemail=`, `,;phone-context=`, etc.).
 *
 * Format: leading "+", then 7 to 15 digits, first digit 1-9.
 */
const E164_RE = /^\+[1-9]\d{6,14}$/;

/**
 * Throws if `phone` is not strict E.164.
 *
 * Use this before building any dynamic `tel:` or `https://wa.me/<phone>` href
 * from user-controlled input.
 */
export function assertE164(phone: string): string {
  if (!E164_RE.test(phone)) {
    throw new Error("invalid phone number (E.164 expected)");
  }
  return phone;
}

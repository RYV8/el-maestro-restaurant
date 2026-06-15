/**
 * Outbound WhatsApp link builders.
 *
 * The canonical phone number is resolved from `SITE_CONFIG.whatsappNumber` so
 * that every NAP touch-point (Header, Footer, JSON-LD, OG links) stays in
 * sync. Templates live in `WHATSAPP_TEMPLATES` to centralise the French copy.
 */

import { SITE_CONFIG } from "@/lib/site";

export const WHATSAPP_PHONE = SITE_CONFIG.whatsappNumber;

export const WHATSAPP_TEMPLATES = {
  reservationDefault: "Bonjour EL MAESTRO ! Je voudrais reserver une table.",
  quickGreeting: "Bonjour EL MAESTRO, je souhaite reserver une table.",
  evenementPrivatisation: "Bonjour EL MAESTRO, je souhaite privatiser une salle pour un evenement.",
  apresVisiteRemerciement: "Merci pour le bon moment passe chez EL MAESTRO ! On reviendra.",
} as const;

/** Maximum length of the URL-encoded `?text=` payload (wa.me limit). */
const WHATSAPP_MAX_ENCODED_LEN = 1024;

const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/g;

type ReservationFields = {
  /** Free-form message body, must already be French and free of em dashes. */
  message?: string;
  date?: string;
  time?: string;
  people?: number;
};

/**
 * Strip control characters that could break URL encoding or inject payloads.
 */
function sanitizeMessage(message: string): string {
  return message.replace(CONTROL_CHAR_RE, "");
}

/**
 * Encode and truncate so the final `?text=` segment stays within wa.me limits.
 */
function encodeAndTruncate(raw: string): string {
  let text = sanitizeMessage(raw);
  let encoded = encodeURIComponent(text);
  while (encoded.length > WHATSAPP_MAX_ENCODED_LEN && text.length > 0) {
    text = text.slice(0, -1);
    encoded = encodeURIComponent(text);
  }
  return encoded;
}

/**
 * Build a wa.me URL from a plain-text message.
 *
 * Applies `encodeURIComponent`, strips control characters, and truncates the
 * encoded payload to 1024 characters.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeAndTruncate(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
}

export function buildWhatsAppHref(fields: ReservationFields = {}): string {
  const lines: string[] = [];
  lines.push(fields.message ?? WHATSAPP_TEMPLATES.reservationDefault);

  if (fields.date !== undefined || fields.time !== undefined || fields.people !== undefined) {
    lines.push(`Date : ${fields.date ?? ""}`);
    lines.push(`Heure : ${fields.time ?? ""}`);
    lines.push(`Personnes : ${fields.people !== undefined ? String(fields.people) : ""}`);
  }

  return buildWhatsAppUrl(lines.join("\n"));
}

/**
 * Pre-filled reservation slot template (date / time / people empty for the visitor to fill in WhatsApp).
 */
export const RESERVATION_TEMPLATE_HREF = buildWhatsAppHref({
  date: "",
  time: "",
  people: undefined,
});

/**
 * Short greeting link (no date/time placeholders) for header / nav.
 */
export const QUICK_WHATSAPP_HREF = buildWhatsAppHref({
  message: WHATSAPP_TEMPLATES.quickGreeting,
});

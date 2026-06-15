/**
 * Locale-aware formatters used across the marketing pages and the JSON-LD
 * payload. All helpers assume `fr-FR` with West African Franc (XOF) and the
 * Africa/Porto-Novo timezone for opening hours.
 */

const xofFormatter = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "XOF",
  maximumFractionDigits: 0,
});

/** Format an integer XOF amount, e.g. `4000` → `"4 000 XOF"`. */
export function formatXof(amount: number): string {
  return xofFormatter.format(amount).replace(/\u00a0/g, " ");
}

/**
 * Format a Date as `JJ/MM/AAAA` with the project timezone. Falls back to the
 * caller-supplied `Date` if a string is passed.
 */
export function formatDateFr(input: Date | string): string {
  const date = typeof input === "string" ? new Date(input) : input;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Africa/Porto-Novo",
  }).format(date);
}

/** Convert an `HH:MM` string into the legacy display `08h00`. */
export function formatHourFr(hhmm: string): string {
  const [h, m] = hhmm.split(":");
  const hours = (h ?? "00").padStart(2, "0");
  const minutes = (m ?? "00").padStart(2, "0");
  return `${hours}h${minutes}`;
}

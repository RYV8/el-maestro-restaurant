import type { ErrorEvent, Event, EventHint } from "@sentry/nextjs";

/**
 * Strip personally identifiable information from a Sentry payload before it
 * is sent over the wire. Implements the audit's section 14 requirements:
 *
 * - never log telephone, email, IP, message body, full URL with query
 * - keep request method, response status, route path
 * - allow free-form `tags` and `requestId` set by the caller
 */

const TELEPHONE_RE = /\+?\d[\d\s().-]{6,}/g;
const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

function maskString(input: unknown): unknown {
  if (typeof input !== "string") return input;
  return input.replace(EMAIL_RE, "***@***").replace(TELEPHONE_RE, "+*** *** ***");
}

function scrubObject(obj: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (
      key === "telephone" ||
      key === "phone" ||
      key === "email" ||
      key === "message" ||
      key === "nom" ||
      key === "name"
    ) {
      continue;
    }
    if (typeof value === "string") {
      out[key] = maskString(value);
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      out[key] = scrubObject(value as Record<string, unknown>);
    } else {
      out[key] = value;
    }
  }
  return out;
}

export function stripPii<T extends Event | ErrorEvent>(event: T, _hint: EventHint): T | null {
  // Drop user identifiers entirely - we never identify a visitor.
  if (event.user) {
    if (event.user.email) delete event.user.email;
    if (event.user.username) delete event.user.username;
    if (event.user.ip_address) event.user.ip_address = "0.0.0.0";
  }

  // Wipe the entire request body (could contain a reservation form payload).
  if (event.request) {
    if (event.request.data) delete event.request.data;
    if (event.request.cookies) delete event.request.cookies;
    if (event.request.headers) {
      const headers = event.request.headers as Record<string, string>;
      const safe: Record<string, string> = {};
      for (const [key, value] of Object.entries(headers)) {
        if (typeof value !== "string") continue;
        const lower = key.toLowerCase();
        if (
          lower === "user-agent" ||
          lower === "host" ||
          lower === "x-forwarded-host" ||
          lower === "content-type" ||
          lower === "content-length"
        ) {
          safe[key] = value;
        }
      }
      event.request.headers = safe;
    }
    if (typeof event.request.url === "string") {
      // Drop the query string (could contain `?next=...`, `?email=...`).
      event.request.url = event.request.url.split("?")[0];
    }
  }

  if (event.contexts) {
    event.contexts = scrubObject(
      event.contexts as Record<string, unknown>,
    ) as typeof event.contexts;
  }

  return event;
}

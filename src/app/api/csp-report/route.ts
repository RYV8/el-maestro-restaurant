import { NextResponse, type NextRequest } from "next/server";

/**
 * Endpoint POST /api/csp-report
 *
 * Receives `Content-Security-Policy-Report-Only` violation reports during the
 * CSP rollout window. The handler stays minimal on purpose:
 *
 * - It never logs request bodies that could contain user data; only the CSP
 *   policy fields (`blocked-uri`, `violated-directive`, `effective-directive`,
 *   `document-uri`, `disposition`, `status-code`) are kept.
 * - It returns 204 No Content unconditionally so the browser cannot use the
 *   endpoint as an oracle to fingerprint violations.
 *
 * Phase 3: pipe the same payload to Sentry / external SIEM via the global
 * Sentry init (see `sentry.server.config.ts`).
 */

type RawCspReport = {
  "csp-report"?: Record<string, unknown>;
};

const ALLOWED_KEYS = new Set([
  "blocked-uri",
  "violated-directive",
  "effective-directive",
  "document-uri",
  "disposition",
  "status-code",
  "original-policy",
]);

function sanitise(report: Record<string, unknown> | undefined) {
  if (!report) return null;
  const sanitised: Record<string, unknown> = {};
  for (const key of Object.keys(report)) {
    if (ALLOWED_KEYS.has(key)) {
      const value = report[key];
      if (typeof value === "string" || typeof value === "number") {
        sanitised[key] = value;
      }
    }
  }
  return sanitised;
}

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json().catch(() => null)) as RawCspReport | null;
    const sanitised = sanitise(payload?.["csp-report"]);
    if (sanitised) {
      console.warn("[csp-report]", JSON.stringify(sanitised));
    }
  } catch {
    // Swallow: never let the report endpoint throw 5xx publicly.
  }
  return new NextResponse(null, { status: 204 });
}

export async function GET() {
  return new NextResponse(null, { status: 405 });
}

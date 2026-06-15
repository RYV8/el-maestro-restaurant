/**
 * Server-side Sentry init.
 *
 * Loaded via `instrumentation.ts` -> `register()`. When `SENTRY_DSN` is
 * undefined (local dev, or any env without monitoring), `init()` is still
 * called but with no DSN, which makes the SDK a no-op.
 */

import * as Sentry from "@sentry/nextjs";

import { stripPii } from "@/lib/observability/sentry-scrub";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
  tracesSampleRate: 0.1,
  enabled: Boolean(process.env.SENTRY_DSN),
  beforeSend(event, hint) {
    return stripPii(event, hint);
  },
  beforeBreadcrumb(crumb) {
    // Drop request bodies entirely; they often carry form payloads.
    if (crumb.category === "fetch" || crumb.category === "xhr") {
      if (crumb.data) {
        const { url, method, status_code } = crumb.data as Record<string, unknown>;
        crumb.data = { url, method, status_code };
      }
    }
    return crumb;
  },
});

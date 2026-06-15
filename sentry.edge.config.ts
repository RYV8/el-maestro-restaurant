/**
 * Edge runtime Sentry init.
 *
 * Loaded via `instrumentation.ts` for middleware and Edge route handlers.
 * No DSN -> no-op SDK.
 */

import * as Sentry from "@sentry/nextjs";

import { stripPii } from "@/lib/observability/sentry-scrub";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
  tracesSampleRate: 0.05,
  enabled: Boolean(process.env.SENTRY_DSN),
  beforeSend(event, hint) {
    return stripPii(event, hint);
  },
});

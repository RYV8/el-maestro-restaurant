/**
 * Client-side Sentry init.
 *
 * Imported automatically by `@sentry/nextjs` from the App Router. When
 * `NEXT_PUBLIC_SENTRY_DSN` (or `SENTRY_DSN`) is missing the SDK is a no-op.
 */

import * as Sentry from "@sentry/nextjs";

import { stripPii } from "@/lib/observability/sentry-scrub";

const DSN = process.env.NEXT_PUBLIC_SENTRY_DSN ?? process.env.SENTRY_DSN ?? undefined;

Sentry.init({
  dsn: DSN,
  environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,
  tracesSampleRate: 0.05,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 0,
  enabled: Boolean(DSN),
  beforeSend(event, hint) {
    return stripPii(event, hint);
  },
});

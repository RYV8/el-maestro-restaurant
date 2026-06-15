/**
 * Next.js root instrumentation hook.
 *
 * Wires Sentry server / edge initialisation depending on the runtime. When
 * `SENTRY_DSN` is missing the SDK is enabled=false and acts as a no-op.
 *
 * @see https://nextjs.org/docs/app/building-your-application/optimizing/instrumentation
 */

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  } else if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export { captureRequestError as onRequestError } from "@sentry/nextjs";

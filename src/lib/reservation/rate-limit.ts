import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Sliding-window rate limit for the reservation endpoint.
 *
 * Two windows are evaluated for each identifier (typically an IP hash):
 * - 5 submissions per minute (burst guard)
 * - 20 submissions per hour  (sustained guard)
 *
 * If the Upstash credentials are missing, this module returns a no-op limiter
 * that always accepts and logs `[ratelimit:disabled]` once. This is only
 * acceptable in local development - production deployments MUST provide
 * `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
 */

type LimitResult = {
  success: boolean;
  remaining?: number;
  reset?: number;
  reason?: "burst" | "sustained" | "disabled";
};

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

let warned = false;
function warnOnce() {
  if (warned) return;
  warned = true;
  console.warn(
    "[ratelimit:disabled] UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN missing; reservation rate-limit is OFF.",
  );
}

let burst: Ratelimit | null = null;
let sustained: Ratelimit | null = null;

if (url && token) {
  const redis = new Redis({ url, token });
  burst = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "1 m"),
    prefix: "reservation:burst",
    analytics: false,
  });
  sustained = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "1 h"),
    prefix: "reservation:sustained",
    analytics: false,
  });
}

/**
 * Check the rate limit for an opaque identifier (e.g. SHA-256 of the client IP).
 *
 * Returns `{ success: false, reason }` if either window is exhausted. Callers
 * MUST refuse the submission with a user-friendly French message.
 */
export async function checkRateLimit(identifier: string): Promise<LimitResult> {
  if (!burst || !sustained) {
    warnOnce();
    return { success: true, reason: "disabled" };
  }

  const burstResult = await burst.limit(identifier);
  if (!burstResult.success) {
    return {
      success: false,
      reason: "burst",
      remaining: burstResult.remaining,
      reset: burstResult.reset,
    };
  }

  const sustainedResult = await sustained.limit(identifier);
  if (!sustainedResult.success) {
    return {
      success: false,
      reason: "sustained",
      remaining: sustainedResult.remaining,
      reset: sustainedResult.reset,
    };
  }

  return {
    success: true,
    remaining: Math.min(burstResult.remaining, sustainedResult.remaining),
  };
}

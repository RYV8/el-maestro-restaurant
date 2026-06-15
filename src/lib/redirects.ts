/**
 * Open-redirect guard for future `?next=` query parameters.
 *
 * Only same-origin relative paths are accepted. Rejects protocol-relative URLs
 * (`//evil.com`), absolute URLs (`https://...`), and colon-based schemes.
 */

const INTERNAL_PATH_RE = /^\/[a-z0-9-/]+$/;

/**
 * Validates and returns a safe internal redirect path.
 *
 * @throws if `next` is not a strict relative path under `/`.
 */
export function assertInternalPath(next: string): string {
  if (!INTERNAL_PATH_RE.test(next)) {
    throw new Error("invalid redirect path");
  }
  if (next.includes("//") || next.includes(":")) {
    throw new Error("invalid redirect path");
  }
  return next;
}

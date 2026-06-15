import type { NextConfig } from "next";

/**
 * Strict security headers applied to every response.
 *
 * Rationale: the audit (docs/phase-2/security-audit.md) flagged the absence of
 * HSTS, CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy and
 * Permissions-Policy as a P0 blocker for the public launch. The CSP allows
 * only what the landing actually needs today:
 *   - inline styles (Tailwind v4 emits a few via Next.js)
 *   - data: and blob: for next/image placeholders
 *   - https://wa.me and https://*.facebook.com for outbound CTAs
 *   - https://*.vercel-scripts.com and https://va.vercel-scripts.com for
 *     Vercel Analytics + Speed Insights
 *   - https://challenges.cloudflare.com for the Turnstile widget
 * Tighten further once a third-party (Google Maps embed, Plausible) is added.
 */
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob: https://www.google.com https://maps.googleapis.com https://maps.gstatic.com",
  "font-src 'self' data:",
  "media-src 'self'",
  "manifest-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://*.vercel-scripts.com https://challenges.cloudflare.com https://plausible.io",
  "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://challenges.cloudflare.com https://api.resend.com https://plausible.io",
  "frame-src https://challenges.cloudflare.com https://www.google.com/maps/embed/",
  "upgrade-insecure-requests",
  "report-uri /api/csp-report",
].join("; ");

const PERMISSIONS_POLICY = [
  "camera=()",
  "microphone=()",
  "geolocation=()",
  "payment=()",
  "usb=()",
  "magnetometer=()",
  "accelerometer=()",
  "gyroscope=()",
  "fullscreen=(self)",
  "browsing-topics=()",
  "interest-cohort=()",
].join(", ");

const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: PERMISSIONS_POLICY },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // Enforced after the Report-Only rollout (Livraison 4). Violations are still
  // collected via `report-uri /api/csp-report` for post-deploy monitoring.
  { key: "Content-Security-Policy", value: CSP },
];

/**
 * Cache-Control profiles tuned for the 1000+ visitors/day target.
 *
 *  - Marketing pages (`/`, `/carte`, `/ambiance`, etc.) are statically
 *    rendered. We let the CDN serve them with `s-maxage=300` so 5 minutes of
 *    cached HTML absorbs the bulk of traffic; `stale-while-revalidate=86400`
 *    keeps replies instant for 24 h even when the upstream rebuilds.
 *  - Logo and OG assets are immutable for 1 year (`immutable` instructs the
 *    CDN to never revalidate). They change only when the brand kit is
 *    reuploaded under a new path.
 *  - `/api/*` opt out of caching entirely (forms must always hit the
 *    function).
 */
const CACHE_HEADERS_PUBLIC_HTML = [
  {
    key: "Cache-Control",
    value: "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
  },
];

const CACHE_HEADERS_IMMUTABLE = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];

const CACHE_HEADERS_NO_STORE = [{ key: "Cache-Control", value: "no-store" }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
    minimumCacheTTL: 60 * 60 * 24,
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/api/:path*", headers: CACHE_HEADERS_NO_STORE },
      { source: "/brand/:path*", headers: CACHE_HEADERS_IMMUTABLE },
      { source: "/fonts/:path*", headers: CACHE_HEADERS_IMMUTABLE },
      // Marketing HTML routes; the matcher excludes `_next` (handled by Next),
      // `api`, file-based assets, and the special files served at root.
      {
        source: "/((?!api|_next/|brand/|fonts/|.*\\..*).*)",
        headers: CACHE_HEADERS_PUBLIC_HTML,
      },
    ];
  },
};

export default nextConfig;

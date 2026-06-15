import { SITE_CONFIG } from "@/lib/site";

/**
 * Schema.org `Restaurant` (subtype of `LocalBusiness`) payload, ready to be
 * dropped into a `<script type="application/ld+json">` tag in the layout or
 * home page. Centralising it here keeps the NAP coupled to `SITE_CONFIG`.
 */
export function buildRestaurantJsonLd(): Record<string, unknown> {
  const a = SITE_CONFIG.address;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    image: [`${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`],
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logo}`,
    servesCuisine: ["Béninoise", "Africaine", "Internationale"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: a.streetAddress,
      addressLocality: a.addressLocality,
      addressRegion: a.addressRegion,
      addressCountry: a.addressCountry,
      ...(a.postalCode ? { postalCode: a.postalCode } : {}),
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: SITE_CONFIG.hours.open,
        closes: SITE_CONFIG.hours.close,
      },
    ],
    hasMap: SITE_CONFIG.mapsHref,
    sameAs: [SITE_CONFIG.social.facebook],
  };
}

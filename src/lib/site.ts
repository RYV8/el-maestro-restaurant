/**
 * Single source of truth for the EL MAESTRO brand identity, NAP (Name, Address,
 * Phone) and canonical URLs. All consumers (Header, Footer, JSON-LD,
 * `lib/seo.ts`, `lib/whatsapp.ts`, sitemap) MUST import from here so that any
 * future correction (telephone, horaires, raison sociale) flows through a
 * single edit.
 *
 * Values flagged with [A VALIDER] are placeholders awaiting owner sign-off
 * (cf. docs/phase-2/cahier-des-charges.md section 14 - Bloquages).
 */

const siteUrlFromEnv = process.env.NEXT_PUBLIC_SITE_URL;
const SITE_URL = (siteUrlFromEnv ?? "https://elmaestro.bj").replace(/\/$/, "");

export const SITE_CONFIG = {
  name: "EL MAESTRO",
  legalName: "EL MAESTRO Lounge Bar & Restaurant",
  shortDescription: "Restaurant lounge à Abomey-Calavi, Bénin.",
  description:
    "Restaurant lounge à Abomey-Calavi, Bénin. Cuisine généreuse, ambiance élégante, carte, horaires et réservation WhatsApp.",
  tagline: "Venez comme vous êtes. Repartez heureux.",
  url: SITE_URL,
  locale: "fr_BJ",
  language: "fr",

  /** Visual identity assets served from /public. */
  logo: "/brand/logo.png",
  logoSquare: "/icon.png",
  ogImage: "/opengraph-image.png",

  /** Canonical contact data (NAP). */
  phone: "+229 94 17 01 39", // [A VALIDER]
  phoneCompact: "+22994170139",
  whatsappNumber: "22994170139",
  email: "contact@elmaestro.bj", // [A VALIDER]
  address: {
    streetAddress: "Carrefour Houéto", // [A VALIDER]
    addressLocality: "Abomey-Calavi",
    addressRegion: "Atlantique",
    addressCountry: "BJ",
    postalCode: "",
  },
  /** Geo coordinates (Carrefour Houéto approx). [A VALIDER avec proprio] */
  geo: { latitude: 6.4486, longitude: 2.3554 },

  /** Public hours - 7 days a week. */
  hours: {
    open: "08:00",
    close: "21:00",
    label: "08h00 - 21h00",
    days: "Tous les jours",
  },

  /** Outbound social links. */
  social: {
    facebook: "https://www.facebook.com/lemaestrobar/",
  },

  /** Maps deep link (Carrefour Houéto). */
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Carrefour%20Houeto%20Abomey-Calavi%20Benin",
} as const;

export type SiteConfig = typeof SITE_CONFIG;

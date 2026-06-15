import { Clock, MapPin, Phone, type LucideIcon } from "lucide-react";

import { SITE_CONFIG } from "@/lib/site";

/**
 * NAP cards displayed in the Footer.
 *
 * Source of truth for label/value pairs that surface contact info on every
 * page. All values resolve from `SITE_CONFIG` so a NAP change (telephone,
 * adresse, horaires) propagates here without editing components.
 */
export type ContactBlock = {
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
};

export const CONTACT_BLOCKS: ContactBlock[] = [
  {
    icon: MapPin,
    title: "Adresse",
    value: `${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.addressLocality}`,
    href: SITE_CONFIG.mapsHref,
  },
  {
    icon: Clock,
    title: "Horaires",
    value: SITE_CONFIG.hours.label,
  },
  {
    icon: Phone,
    title: "Téléphone",
    value: SITE_CONFIG.phone,
    href: `tel:${SITE_CONFIG.phoneCompact}`,
  },
];

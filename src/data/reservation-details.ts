import { Clock, MapPin, type LucideIcon } from "lucide-react";

import { SITE_CONFIG } from "@/lib/site";

/**
 * Compact NAP details surfaced inside the dark "Réservation" panel on the home
 * page. Kept separate from {@link ContactBlock} because the visual treatment
 * is different (chip-on-dark vs full card).
 */
export type ReservationDetail = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

export const RESERVATION_DETAILS: ReservationDetail[] = [
  {
    icon: Clock,
    label: SITE_CONFIG.hours.days,
    value: SITE_CONFIG.hours.label,
  },
  {
    icon: MapPin,
    label: "Repère",
    value: SITE_CONFIG.address.streetAddress,
    href: SITE_CONFIG.mapsHref,
  },
];

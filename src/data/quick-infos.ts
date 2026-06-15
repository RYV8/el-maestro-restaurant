import { Clock, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";

import { SITE_CONFIG } from "@/lib/site";
import { QUICK_WHATSAPP_HREF } from "@/lib/whatsapp";

export type QuickInfo = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

export const QUICK_INFOS: QuickInfo[] = [
  {
    icon: Clock,
    label: SITE_CONFIG.hours.days,
    value: SITE_CONFIG.hours.label,
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: `${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.addressLocality}`,
    href: SITE_CONFIG.mapsHref,
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: SITE_CONFIG.phone,
    href: `tel:${SITE_CONFIG.phoneCompact}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Nous écrire",
    href: QUICK_WHATSAPP_HREF,
  },
];

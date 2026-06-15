import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { MapsEmbed } from "@/components/contact/MapsEmbed";
import { buttonVariants } from "@/components/ui/button";
import { EL_MAESTRO_PHONE_DISPLAY, EL_MAESTRO_PHONE_TEL_HREF } from "@/lib/contact";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site";
import { QUICK_WHATSAPP_HREF } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Adresse, horaires et telephone d'EL MAESTRO a ${SITE_CONFIG.address.addressLocality}, Benin. Carte interactive et itineraire Google Maps.`,
  path: "/contact",
});

const INFOS = [
  {
    icon: MapPin,
    title: "Adresse",
    value: `${SITE_CONFIG.address.streetAddress}, ${SITE_CONFIG.address.addressLocality}`,
  },
  { icon: Clock, title: "Horaires", value: SITE_CONFIG.hours.label },
  { icon: Phone, title: "Telephone", value: EL_MAESTRO_PHONE_DISPLAY },
];

export default function ContactPage() {
  return (
    <section className="bg-[var(--color-canvas)] px-5 pt-32 pb-24 md:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
            Contact
          </span>
          <h1 className="font-display mt-4 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
            On vous attend a Houeto.
          </h1>
          <p className="mt-6 text-lg leading-8 font-medium text-[var(--color-muted-stronger)]">
            Adresse, horaires et itineraire. Pour une reservation rapide, passez par WhatsApp ou le
            formulaire en ligne.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {INFOS.map(({ icon: Icon, title, value }) => (
            <article
              key={title}
              className="rounded-md border border-[var(--color-subtle)] bg-[var(--color-surface)] p-6 shadow-sm"
            >
              <Icon className="h-6 w-6 text-[var(--color-accent)]" aria-hidden="true" />
              <p className="mt-5 text-xs font-extrabold tracking-wider text-[var(--color-muted-stronger)] uppercase">
                {title}
              </p>
              <p className="mt-2 text-lg font-bold text-[var(--color-primary)]">{value}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={QUICK_WHATSAPP_HREF}
            className={buttonVariants({ variant: "secondary", size: "md" })}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <a
            href={EL_MAESTRO_PHONE_TEL_HREF}
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            Appeler
          </a>
          <a
            href={SITE_CONFIG.mapsHref}
            className={buttonVariants({ variant: "outline", size: "md" })}
            target="_blank"
            rel="noopener noreferrer"
          >
            Itineraire Google Maps
          </a>
        </div>

        <div className="mt-10">
          <h2 className="font-display text-2xl font-bold tracking-normal">Localisation</h2>
          <p className="mt-2 text-sm text-[var(--color-muted-stronger)]">
            Carte interactive Google Maps (charge differe et sandbox stricte).
          </p>
          <div className="mt-4 overflow-hidden">
            <MapsEmbed title="Carte EL MAESTRO - Carrefour Houeto, Abomey-Calavi" />
          </div>
        </div>
      </div>
    </section>
  );
}

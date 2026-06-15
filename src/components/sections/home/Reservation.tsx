import { MessageCircle, PhoneCall } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { RESERVATION_DETAILS } from "@/data/reservation-details";
import { SITE_CONFIG } from "@/lib/site";
import { RESERVATION_TEMPLATE_HREF } from "@/lib/whatsapp";

export function Reservation() {
  return (
    <section id="reservation" className="bg-[var(--color-ink)] py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 border border-white/12 bg-white/7 p-6 shadow-2xl backdrop-blur-md md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div>
            <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent-secondary)] uppercase">
              Réservation
            </span>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
              Retenez votre table maintenant.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 font-medium text-white/72">
              Un message WhatsApp suffit. Dites-nous quand vous venez et combien vous serez.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {RESERVATION_DETAILS.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <span className="flex items-center gap-3 text-sm">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-accent-secondary)] text-[var(--color-primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-white/48 uppercase">
                        {label}
                      </span>
                      <span className="font-bold text-white">{value}</span>
                    </span>
                  </span>
                );
                if (href) {
                  return (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-mx-1 inline-flex rounded-md px-1 py-1 transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--color-accent-secondary)] focus-visible:outline-none"
                    >
                      {inner}
                    </a>
                  );
                }
                return <div key={label}>{inner}</div>;
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:min-w-64">
            <a
              href={RESERVATION_TEMPLATE_HREF}
              className={buttonVariants({ variant: "secondary", size: "lg" })}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp
            </a>
            <a
              href={`tel:${SITE_CONFIG.phoneCompact}`}
              className={buttonVariants({ variant: "outlineLight", size: "lg" })}
            >
              <PhoneCall className="h-5 w-5" /> Appeler
            </a>
            <p className="text-xs text-white/56">
              Réponse en moins de 2 heures durant les horaires d&apos;ouverture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { MessageCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site";
import { RESERVATION_TEMPLATE_HREF } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Réserver sur WhatsApp",
  description: "Ouvrez WhatsApp et écrivez directement à l'équipe d'EL MAESTRO.",
  path: "/reserver/whatsapp",
});

export default function ReserverWhatsAppPage() {
  return (
    <section className="bg-[var(--color-canvas)] px-5 pt-32 pb-24 md:px-8 md:pt-40">
      <div className="mx-auto max-w-2xl">
        <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
          Réservation WhatsApp
        </span>
        <h1 className="font-display mt-4 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
          Ouvrez WhatsApp et envoyez votre message.
        </h1>
        <p className="mt-6 text-lg leading-8 font-medium text-[var(--color-muted-stronger)]">
          Le bouton ci-dessous ouvre une conversation pré-remplie avec l&apos;équipe
          {` ${SITE_CONFIG.name}`}. Confirmez la date, l&apos;heure et le nombre de convives.
        </p>
        <a
          href={RESERVATION_TEMPLATE_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-10 inline-flex ${buttonVariants({ variant: "secondary", size: "lg" })}`}
        >
          <MessageCircle className="h-5 w-5" /> Ouvrir WhatsApp
        </a>
        <p className="mt-4 text-sm text-[var(--color-muted-stronger)]">
          Pas de WhatsApp ?{" "}
          <a className="underline" href={`tel:${SITE_CONFIG.phoneCompact}`}>
            Appelez-nous au {SITE_CONFIG.phone}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

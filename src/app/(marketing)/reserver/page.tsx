import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Réserver",
  description:
    "Réservez votre table chez EL MAESTRO en quelques secondes par WhatsApp ou via le formulaire en ligne.",
  path: "/reserver",
});

export default function ReserverPage() {
  return (
    <section className="bg-[var(--color-canvas)] px-5 pt-32 pb-24 md:px-8 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
          Réserver
        </span>
        <h1 className="font-display mt-4 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
          Choisissez votre canal préféré.
        </h1>
        <p className="mt-6 text-lg leading-8 font-medium text-[var(--color-muted-stronger)]">
          Deux options, même équipe en face : WhatsApp pour une confirmation rapide, ou le
          formulaire en ligne si vous préférez l&apos;écrit.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-4 border border-[var(--color-subtle)] bg-[var(--color-surface)] p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold">WhatsApp</h2>
            <p className="text-sm leading-6 text-[var(--color-muted-stronger)]">
              Réponse en moins de 2 heures durant les horaires d&apos;ouverture.
            </p>
            <Link
              href="/reserver/whatsapp"
              className={buttonVariants({ variant: "secondary", size: "md" })}
            >
              Continuer sur WhatsApp
            </Link>
          </div>
          <div className="flex flex-col gap-4 border border-[var(--color-subtle)] bg-[var(--color-surface)] p-6 shadow-sm">
            <h2 className="font-display text-2xl font-bold">Formulaire en ligne</h2>
            <p className="text-sm leading-6 text-[var(--color-muted-stronger)]">
              Précisez la date, l&apos;heure et le nombre de convives. Nous vous confirmons par
              e-mail.
            </p>
            <Link
              href="/reserver/formulaire"
              className={buttonVariants({ variant: "outline", size: "md" })}
            >
              Remplir le formulaire
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

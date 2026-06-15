import { ReservationForm } from "@/components/reservation/ReservationForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Réserver via le formulaire",
  description:
    "Réservez votre table chez EL MAESTRO via notre formulaire en ligne. Confirmation par e-mail.",
  path: "/reserver/formulaire",
});

export default function ReserverFormulairePage() {
  return (
    <section className="bg-[var(--color-canvas)] px-5 pt-32 pb-24 md:px-8 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
          Réservation en ligne
        </span>
        <h1 className="font-display mt-4 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
          Retenez votre table.
        </h1>
        <p className="mt-6 text-lg leading-8 font-medium text-[var(--color-muted-stronger)]">
          Renseignez la date, l&apos;heure et le nombre de convives ; nous revenons vers vous sous
          24 heures. Champs <span aria-hidden="true">*</span> obligatoires.
        </p>
        <div className="mt-10">
          <ReservationForm />
        </div>
      </div>
    </section>
  );
}

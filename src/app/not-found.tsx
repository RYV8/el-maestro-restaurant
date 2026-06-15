import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { buttonVariants } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page introuvable",
  description: "La page demandée n'existe pas ou a été déplacée.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[var(--color-canvas)] px-5 pt-32 pb-24 md:px-8 md:pt-40">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
              Erreur 404
            </span>
            <h1 className="font-display mt-4 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
              Cette page a glissé.
            </h1>
            <p className="mt-6 text-lg leading-8 font-medium text-[var(--color-muted-stronger)]">
              Le lien que vous suivez n&apos;est plus en service. Revenez à l&apos;accueil pour
              retrouver la carte, l&apos;ambiance et la réservation.
            </p>
            <div className="mt-10 flex justify-center gap-3">
              <Link href="/" className={buttonVariants({ variant: "primary", size: "lg" })}>
                Retour à l&apos;accueil
              </Link>
              <Link href="/reserver" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Réserver
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

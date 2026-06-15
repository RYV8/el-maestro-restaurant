import Link from "next/link";

type LegalLayoutProps = {
  /** Page title displayed in the hero band. */
  title: string;
  /** Short subtitle (1 line) shown beneath the title. */
  subtitle?: string;
  /** Last update / revision string. */
  updatedAt: string;
  /** Page body (sections, headings, paragraphs). */
  children: React.ReactNode;
};

/**
 * Shared article frame for legal pages (mentions legales, confidentialite).
 *
 * Header / Footer / WhatsAppFAB are mounted by `app/(marketing)/layout.tsx`
 * so this component only owns the readable column and metadata band.
 */
export function LegalLayout({ title, subtitle, updatedAt, children }: LegalLayoutProps) {
  return (
    <section className="bg-[var(--color-canvas)] px-5 pt-32 pb-24 text-[var(--color-primary)] md:px-8 md:pt-40">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-xs font-semibold tracking-wide text-[var(--color-muted-stronger)] uppercase underline-offset-2 hover:underline"
        >
          Retour a l&rsquo;accueil
        </Link>

        <header className="mt-6 border-b border-[var(--color-subtle)] pb-8">
          <h1 className="font-display text-4xl leading-tight font-bold md:text-5xl">{title}</h1>
          {subtitle ? (
            <p className="mt-3 text-base text-[var(--color-muted-stronger)] md:text-lg">
              {subtitle}
            </p>
          ) : null}
          <p className="mt-4 text-xs font-medium tracking-wide text-[var(--color-muted-stronger)] uppercase">
            Derniere mise a jour : {updatedAt}
          </p>
        </header>

        <div className="prose prose-base mt-10 max-w-none text-[var(--color-primary)]">
          {children}
        </div>
      </article>
    </section>
  );
}

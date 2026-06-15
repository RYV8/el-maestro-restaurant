import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

type PagePlaceholderProps = {
  overline: string;
  title: string;
  description: string;
  /** Optional CTA shown below the description. */
  cta?: { label: string; href: string };
  /** Anchor target on the home (e.g. `/#carte`). */
  anchor?: { label: string; href: string };
};

/**
 * Minimal page-level "Coming soon" placeholder used by the scaffolded Phase 2
 * routes (carte, ambiance, a-propos, contact, reserver, etc.). Keeps the URL
 * crawlable and validatable while the dedicated content is being authored.
 *
 * The component is intentionally a server component with no client JS so each
 * placeholder route remains fully static and the bundle stays small.
 */
export function PagePlaceholder({
  overline,
  title,
  description,
  cta,
  anchor,
}: PagePlaceholderProps) {
  return (
    <section className="bg-[var(--color-canvas)] px-5 pt-32 pb-24 md:px-8 md:pt-40">
      <div className="mx-auto flex max-w-3xl flex-col items-start">
        <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
          {overline}
        </span>
        <h1 className="font-display mt-4 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 font-medium text-[var(--color-muted-stronger)]">
          {description}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          {cta ? (
            <a
              href={cta.href}
              className={buttonVariants({ variant: "primary", size: "lg" })}
              target={cta.href.startsWith("http") ? "_blank" : undefined}
              rel={cta.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {cta.label}
            </a>
          ) : null}
          {anchor ? (
            <Link href={anchor.href} className={buttonVariants({ variant: "outline", size: "lg" })}>
              {anchor.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

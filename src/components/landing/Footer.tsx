import { Facebook, MessageCircle } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { CONTACT_BLOCKS } from "@/data/contact";
import { SITE_CONFIG } from "@/lib/site";
import { QUICK_WHATSAPP_HREF } from "@/lib/whatsapp";

const LEGAL_LINKS = [
  { href: "/mentions-legales", label: "Mentions legales" },
  { href: "/confidentialite", label: "Confidentialite" },
] as const;

export function Footer() {
  return (
    <footer id="contact" className="bg-[var(--color-canvas)]">
      <section className="border-b border-[var(--color-subtle)] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
                Contact
              </span>
              <h2 className="font-display mt-3 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
                On vous attend à Houéto.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={QUICK_WHATSAPP_HREF}
                className={buttonVariants({ variant: "secondary", size: "md" })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneCompact}`}
                className={buttonVariants({ size: "md" })}
              >
                Appeler
              </a>
              <a
                href={SITE_CONFIG.mapsHref}
                className={buttonVariants({ variant: "outline", size: "md" })}
                target="_blank"
                rel="noopener noreferrer"
              >
                Itinéraire
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {CONTACT_BLOCKS.map(({ icon: Icon, title, value, href }) => {
              const inner = (
                <>
                  <Icon className="h-6 w-6 text-[var(--color-accent)]" />
                  <p className="mt-5 text-xs font-extrabold text-[var(--color-muted-stronger)] uppercase">
                    {title}
                  </p>
                  <p className="mt-2 text-lg font-bold text-[var(--color-primary)]">{value}</p>
                </>
              );
              const baseCls =
                "block border border-[var(--color-subtle)] bg-[var(--color-surface)] p-6 shadow-sm";
              if (href) {
                const isExternal = href.startsWith("http");
                return (
                  <a
                    key={title}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`${baseCls} transition-colors hover:bg-[var(--color-surface)]/80`}
                  >
                    {inner}
                  </a>
                );
              }
              return (
                <div key={title} className={baseCls}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-9 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-3xl font-bold tracking-normal">{SITE_CONFIG.name}</p>
          <p className="mt-1 text-sm font-medium text-[var(--color-muted-stronger)]">
            {SITE_CONFIG.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <nav aria-label="Pages legales" className="flex flex-wrap items-center gap-4">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-[var(--color-muted-stronger)] underline-offset-2 hover:text-[var(--color-primary)] hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={SITE_CONFIG.social.facebook}
            aria-label={`Facebook ${SITE_CONFIG.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-subtle)] bg-[var(--color-surface)] text-[var(--color-muted-stronger)] transition-colors hover:text-[var(--color-primary)]"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <span className="text-xs font-medium text-[var(--color-muted-stronger)]">
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </span>
        </div>
      </div>
    </footer>
  );
}

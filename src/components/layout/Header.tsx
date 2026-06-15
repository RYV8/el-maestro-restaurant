import { MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { buttonVariants } from "@/components/ui/button";
import { OpenNowBadge } from "@/components/ui/open-now-badge";
import { NAV_ITEMS } from "@/data/nav";
import { SITE_CONFIG } from "@/lib/site";
import { QUICK_WHATSAPP_HREF } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[var(--color-ink)]/85 text-white shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 leading-none"
          aria-label={`Accueil ${SITE_CONFIG.name}`}
        >
          <Logo size={44} priority className="h-10 w-10 md:h-12 md:w-12" />
          <span className="flex flex-col">
            <span className="font-display text-[1.45rem] font-bold tracking-normal whitespace-nowrap md:text-[1.85rem]">
              {SITE_CONFIG.name}
            </span>
            <span className="mt-1 flex items-center gap-2 text-[0.62rem] font-semibold text-[var(--color-accent-secondary)] uppercase md:text-[0.68rem]">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3" /> {SITE_CONFIG.address.addressLocality}
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-white/20" />
              <OpenNowBadge className="text-white/85" />
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white/75 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={QUICK_WHATSAPP_HREF}
          className={`${buttonVariants({ variant: "secondary", size: "sm" })} hidden md:inline-flex`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>

        <MobileMenu />
      </div>
    </header>
  );
}

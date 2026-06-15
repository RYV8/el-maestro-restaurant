import { MessageCircle } from "lucide-react";
import Image from "next/image";

import { buttonVariants } from "@/components/ui/button";
import { OpenNowBadge } from "@/components/ui/open-now-badge";
import { ReassuranceBar } from "@/components/ui/reassurance-bar";
import { SocialProofPill } from "@/components/ui/social-proof-pill";
import { QUICK_INFOS } from "@/data/quick-infos";
import { HERO_BLUR_DATA_URL } from "@/lib/image-placeholders";
import { SITE_CONFIG } from "@/lib/site";
import { RESERVATION_TEMPLATE_HREF } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[var(--color-ink)] pt-18 text-white md:pt-20">
      <Image
        src="/images/le-maestro/maquette-hero-restaurant.webp"
        alt="Salle lounge du restaurant EL MAESTRO le soir, Abomey-Calavi Bénin"
        fill
        priority
        placeholder="blur"
        blurDataURL={HERO_BLUR_DATA_URL}
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,13,10,0.9)_0%,rgba(16,13,10,0.66)_46%,rgba(16,13,10,0.24)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[var(--color-canvas)] to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl items-center px-5 py-14 md:min-h-[calc(100svh-5rem)] md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-wider text-[var(--color-accent-secondary)] uppercase">
            Lounge · Bar · Restaurant à Abomey-Calavi
          </p>

          <h1 className="font-display mt-5 text-[clamp(4rem,10vw,8.5rem)] leading-[0.82] font-bold tracking-normal">
            EL MAESTRO
          </h1>

          <div className="mt-5">
            <SocialProofPill count={765} platform="facebook" href={SITE_CONFIG.social.facebook} />
          </div>

          <p className="mt-6 max-w-xl text-xl leading-8 font-medium text-white/86 md:text-2xl md:leading-9">
            Venez comme vous êtes. Repartez heureux.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={RESERVATION_TEMPLATE_HREF}
              className={buttonVariants({ variant: "secondary", size: "lg" })}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" /> Réserver sur WhatsApp
            </a>
            <a href="#carte" className={buttonVariants({ variant: "outlineLight", size: "lg" })}>
              Découvrir la carte
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto -mt-8 max-w-7xl px-5 pb-10 md:px-8">
        <ReassuranceBar
          items={QUICK_INFOS}
          tone="light"
          slots={{ "Tous les jours": <OpenNowBadge /> }}
        />
      </div>
    </section>
  );
}

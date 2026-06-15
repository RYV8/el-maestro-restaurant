import Image from "next/image";

import { AdinkraDivider } from "@/components/ui/adinkra-divider";
import { buttonVariants } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

export function Ambiance() {
  return (
    <section id="ambiance" className="relative bg-[var(--color-surface)] py-20 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "url(/patterns/bogolan.svg)",
          backgroundSize: "120px 120px",
          backgroundRepeat: "repeat",
        }}
      />
      <RevealOnScroll className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-[0.88fr_1.12fr] md:items-center">
          <div>
            <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
              Ambiance
            </span>
            <div className="mt-2 flex items-center gap-3 text-[var(--color-accent)]">
              <AdinkraDivider className="h-5 w-5" />
              <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-[var(--color-subtle)]" />
            </div>
            <h2 className="font-display mt-3 text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
              Un soir chez EL MAESTRO.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 font-medium text-[var(--color-muted-stronger)]">
              La bonne table de Houéto. Pour les repas de famille, les soirées entre amis et les
              moments que l&apos;on retient.
            </p>
            <a
              href="#reservation"
              className={buttonVariants({ variant: "outline", size: "lg", className: "mt-8" })}
            >
              Réserver une table
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-5">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden bg-[var(--color-ink)] shadow-sm">
              <Image
                src="/images/le-maestro/maquette-ambiance-salle.webp"
                alt="Salle principale d'EL MAESTRO baignée d'une lumière chaleureuse, Abomey-Calavi"
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-ink)] shadow-sm">
              <Image
                src="/images/le-maestro/maquette-cocktail-lounge.webp"
                alt="Cocktail signature servi au bar lounge d'EL MAESTRO"
                fill
                sizes="(min-width: 768px) 29vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-ink)] shadow-sm">
              <Image
                src="/images/le-maestro/maquette-table-diner.webp"
                alt="Table dressée pour un dîner entre amis au restaurant EL MAESTRO"
                fill
                sizes="(min-width: 768px) 29vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

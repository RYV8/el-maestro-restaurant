import { ArrowRight } from "lucide-react";

import { AdinkraDivider } from "@/components/ui/adinkra-divider";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DishCard } from "@/components/ui/dish-card";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { DISHES } from "@/data/dishes";
import { EXPERIENCE_ITEMS } from "@/data/experience";

export function MenuHighlights() {
  return (
    <>
      <section
        id="carte"
        className="relative bg-[var(--color-canvas)] py-20 text-[var(--color-primary)] md:py-24"
      >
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
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-extrabold tracking-wider text-[var(--color-accent)] uppercase">
                Nos plats
              </span>
              <div className="mt-2 flex items-center gap-3 text-[var(--color-accent)]">
                <AdinkraDivider className="h-5 w-5" />
                <span
                  aria-hidden="true"
                  className="h-px max-w-16 flex-1 bg-[var(--color-subtle)]"
                />
              </div>
              <h2 className="font-display mt-3 max-w-2xl text-4xl leading-[0.95] font-bold tracking-normal md:text-6xl">
                On cuisine pour ceux qui reviennent.
              </h2>
            </div>
            <a href="#reservation" className={buttonVariants({ size: "md" })}>
              Réserver
            </a>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {DISHES.map((dish) => (
              <DishCard key={dish.name} {...dish} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#carte"
              className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-[var(--color-accent)] uppercase transition-colors hover:text-[var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-canvas)] focus-visible:outline-none"
            >
              Voir tous les plats
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </RevealOnScroll>
      </section>

      <section className="bg-[var(--color-forest)] py-14 text-white md:py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-4 md:px-8">
          {EXPERIENCE_ITEMS.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border-white/12 bg-white/8 text-white shadow-none">
              <CardHeader className="flex-row items-center gap-4 p-5 pb-2">
                <Icon className="h-6 w-6 text-[var(--color-accent-secondary)]" aria-hidden="true" />
                <CardTitle className="text-xl text-white">{title}</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pt-1 pb-5 text-sm leading-6 text-white/72">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

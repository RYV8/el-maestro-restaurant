import Image from "next/image";

import type { Dish } from "@/data/dishes";

type DishCardProps = Dish & {
  /** next/image sizes hint; defaults to typical 3-up grid. */
  sizes?: string;
};

export function DishCard({
  category,
  name,
  note,
  image,
  alt,
  price,
  sizes = "(min-width: 768px) 33vw, 100vw",
}: DishCardProps) {
  return (
    <article className="group overflow-hidden border border-[var(--color-subtle)] bg-[var(--color-surface)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-ink)]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className="absolute top-5 left-5 rounded-full bg-white/14 px-3 py-1 text-xs font-extrabold tracking-wider text-white uppercase backdrop-blur-md">
          {category}
        </span>
        <div className="absolute inset-x-5 bottom-5 border-l-4 border-[var(--color-terracotta)] pl-3 text-white">
          <h3 className="font-display text-3xl leading-none font-bold tracking-normal">{name}</h3>
          <p className="mt-2 text-sm font-semibold text-white/82">{note}</p>
          {price ? (
            <p className="mt-1 text-sm font-bold text-[var(--color-accent-secondary)]">{price}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

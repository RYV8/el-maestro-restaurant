/**
 * Dishes repository (hygiene/scalability audit F.6).
 *
 * Phase 2: dishes live in `src/data/dishes.ts` (typed `Dish[]`). Phase 3 swaps
 * the implementation to a CMS adapter (Sanity / Strapi / Supabase). Pages
 * should depend on this repository, not on the static file, so the bascule is
 * invisible.
 *
 * The interface is `async` on purpose: it forces consumers to use server
 * components / `await getDishesRepository().list()` instead of importing the
 * static array directly, which lets us drop in `use cache` + `cacheTag` when
 * the CMS arrives.
 */

import { DISHES, type Dish } from "@/data/dishes";

export interface DishesRepository {
  list(): Promise<readonly Dish[]>;
}

class StaticDishesRepository implements DishesRepository {
  async list(): Promise<readonly Dish[]> {
    return DISHES;
  }
}

let cached: DishesRepository | null = null;

export function getDishesRepository(): DishesRepository {
  if (!cached) cached = new StaticDishesRepository();
  return cached;
}

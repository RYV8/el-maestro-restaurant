/**
 * Hero dishes shown on the landing page.
 *
 * Prices are indicative starting points and are marked [A VALIDER] until the
 * owner confirms the canonical card. Replace with real values from the carte
 * PDF as soon as available.
 */

export type Dish = {
  category: string;
  name: string;
  note: string;
  image: string;
  /** Descriptive French alt text for the dish photo. */
  alt: string;
  /** Optional starting price, French formatting (e.g. "A partir de 4 000 XOF"). */
  price?: string;
};

export const DISHES: Dish[] = [
  {
    category: "Grillades",
    name: "Poisson braisé",
    note: "Généreux et parfumé",
    image: "/images/le-maestro/maquette-plat-table.webp",
    alt: "Poisson braisé servi avec ses accompagnements au restaurant EL MAESTRO, Abomey-Calavi",
    price: "À partir de 4 000 XOF", // [A VALIDER]
  },
  {
    category: "Classiques",
    name: "Poulet yassa",
    note: "Fondant et relevé",
    image: "/images/le-maestro/maquette-plat-grillade.webp",
    alt: "Poulet yassa fondant et oignons confits, plat signature EL MAESTRO",
    price: "À partir de 3 500 XOF", // [A VALIDER]
  },
  {
    category: "Lounge",
    name: "Cocktails et planches",
    note: "À partager",
    image: "/images/le-maestro/maquette-cocktail-lounge.webp",
    alt: "Cocktails et planches à partager au bar lounge EL MAESTRO, Abomey-Calavi",
    price: "À partir de 2 500 XOF", // [A VALIDER]
  },
];

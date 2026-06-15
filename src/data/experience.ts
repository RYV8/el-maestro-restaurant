import { ChefHat, Flame, GlassWater, Utensils, type LucideIcon } from "lucide-react";

export type ExperienceItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    icon: ChefHat,
    title: "Cuisine généreuse",
    description: "Plats du jour, produits frais de saison.",
  },
  {
    icon: Flame,
    title: "Grillades maison",
    description: "Poisson et viandes braisés à la commande.",
  },
  {
    icon: GlassWater,
    title: "Ambiance lounge",
    description: "Musique douce et lumière chaleureuse.",
  },
  {
    icon: Utensils,
    title: "Tables en groupe",
    description: "Repas de famille et soirées entre amis.",
  },
];

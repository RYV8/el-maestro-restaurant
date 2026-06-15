import { PagePlaceholder } from "@/components/sections/PagePlaceholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Ambiance",
  description:
    "Lounge cosy, lumière chaleureuse et tables d'amis. Découvrez l'ambiance d'EL MAESTRO à travers la galerie photo (à venir).",
  path: "/ambiance",
});

export default function AmbiancePage() {
  return (
    <PagePlaceholder
      overline="Ambiance"
      title="La galerie arrive bientôt."
      description="Nous préparons une sélection de visuels du restaurant, du lounge et de nos soirées. En attendant, retrouvez un aperçu sur la page d'accueil."
      anchor={{ label: "Voir l'aperçu", href: "/#ambiance" }}
    />
  );
}

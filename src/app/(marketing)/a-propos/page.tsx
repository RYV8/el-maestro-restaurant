import { PagePlaceholder } from "@/components/sections/PagePlaceholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "À propos",
  description:
    "L'histoire d'EL MAESTRO, restaurant lounge à Abomey-Calavi : notre cuisine, notre équipe, nos valeurs.",
  path: "/a-propos",
});

export default function AProposPage() {
  return (
    <PagePlaceholder
      overline="À propos"
      title="Notre histoire arrive bientôt."
      description="Nous rédigeons actuellement le portrait de la maison, l'équipe et l'inspiration de notre cuisine."
      anchor={{ label: "Découvrir nos plats", href: "/#carte" }}
    />
  );
}

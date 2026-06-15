import { PagePlaceholder } from "@/components/sections/PagePlaceholder";
import { buildMetadata } from "@/lib/seo";
import { RESERVATION_TEMPLATE_HREF } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Notre carte",
  description:
    "Découvrez la carte d'EL MAESTRO : grillades, classiques, planches et cocktails servis tous les jours à Abomey-Calavi.",
  path: "/carte",
});

export default function CartePage() {
  return (
    <PagePlaceholder
      overline="Notre carte"
      title="La carte arrive bientôt."
      description="Nos plats signature, grillades et planches à partager sont en cours de finalisation. En attendant, écrivez-nous sur WhatsApp pour la carte du jour."
      cta={{ label: "Demander la carte", href: RESERVATION_TEMPLATE_HREF }}
      anchor={{ label: "Voir les plats vedettes", href: "/#carte" }}
    />
  );
}

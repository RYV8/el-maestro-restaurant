import type { Metadata } from "next";

import { LegalLayout } from "@/components/legal/LegalLayout";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialite | EL MAESTRO",
  description:
    "Politique de confidentialite du site EL MAESTRO : donnees collectees, finalite, duree de conservation, droits RGPD.",
  alternates: { canonical: `${SITE_CONFIG.url}/confidentialite` },
  robots: { index: true, follow: true },
};

const TBD = (
  <em className="text-[var(--color-muted-stronger)]">
    [A FOURNIR : en attente de communication par le proprietaire]
  </em>
);

export default function ConfidentialitePage() {
  return (
    <LegalLayout
      title="Politique de confidentialite"
      subtitle="Comment EL MAESTRO collecte, utilise et protege vos donnees personnelles."
      updatedAt="20 mai 2026"
    >
      <section>
        <h2>1. Responsable de traitement</h2>
        <p>
          Le responsable de traitement est {SITE_CONFIG.legalName}, represente par {TBD}, et
          joignable a {SITE_CONFIG.email}.
        </p>
      </section>

      <section>
        <h2>2. Donnees collectees</h2>
        <p>
          Les donnees sont collectees exclusivement via le formulaire de reservation accessible a{" "}
          <a href="/reserver">/reserver</a>. Aucune autre collecte n&rsquo;est realisee (ni cookie
          tiers de pistage, ni empreinte navigateur).
        </p>
        <p>Liste exhaustive des champs :</p>
        <ul>
          <li>Nom (obligatoire)</li>
          <li>Telephone (obligatoire)</li>
          <li>E-mail (optionnel)</li>
          <li>Date de visite souhaitee (obligatoire)</li>
          <li>Heure de visite souhaitee (obligatoire)</li>
          <li>Nombre de couverts (obligatoire)</li>
          <li>Message libre (optionnel)</li>
        </ul>
      </section>

      <section>
        <h2>3. Finalite du traitement</h2>
        <p>
          Les donnees collectees sont utilisees uniquement pour traiter votre demande de
          reservation. Elles ne font l&rsquo;objet d&rsquo;aucun envoi marketing, d&rsquo;aucune
          cession a un tiers, ni d&rsquo;aucun croisement avec un autre fichier.
        </p>
      </section>

      <section>
        <h2>4. Base legale</h2>
        <p>
          Le traitement est fonde sur l&rsquo;execution d&rsquo;une demande precontractuelle
          (article 6.1.b du RGPD par analogie). Le formulaire inclut une case de consentement
          explicite.
        </p>
      </section>

      <section>
        <h2>5. Destinataires</h2>
        <p>
          Les donnees sont accessibles uniquement a l&rsquo;equipe EL MAESTRO. Un sous-traitant
          intervient pour l&rsquo;acheminement transactionnel des e-mails de reservation :
        </p>
        <ul>
          <li>
            <strong>Resend Inc.</strong> (USA) - acheminement de l&rsquo;e-mail de notification.
            Donnees en transit chiffrees en TLS 1.2+. Un accord de sous-traitance (DPA) est signe.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Duree de conservation</h2>
        <p>
          L&rsquo;e-mail de reservation est conserve dans la boite de reception du gerant pendant{" "}
          <strong>90 jours</strong> apres la date de la reservation, puis supprime. Aucune base de
          donnees additionnelle ne stocke les donnees cote site.
        </p>
      </section>

      <section>
        <h2>7. Vos droits</h2>
        <p>
          Conformement au RGPD et a la loi beninoise applicable, vous disposez des droits suivants :
        </p>
        <ul>
          <li>Droit d&rsquo;acces a vos donnees</li>
          <li>Droit de rectification</li>
          <li>Droit a l&rsquo;effacement</li>
          <li>Droit d&rsquo;opposition au traitement</li>
          <li>Droit a la portabilite</li>
        </ul>
        <p>
          Pour exercer ces droits, contactez-nous a{" "}
          <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>. Une reponse est apportee
          sous 30 jours maximum.
        </p>
      </section>

      <section>
        <h2>8. Transferts hors UEMOA</h2>
        <p>
          Le sous-traitant Resend est etabli aux Etats-Unis. Le transfert est encadre par les
          Clauses Contractuelles Types (Standard Contractual Clauses) approuvees par la Commission
          Europeenne.
        </p>
      </section>

      <section>
        <h2>9. Cookies</h2>
        <p>
          Le site n&rsquo;utilise <strong>aucun cookie de tracking</strong>. Si une mesure
          d&rsquo;audience est activee a l&rsquo;avenir, elle sera realisee via un outil cookieless
          (Plausible) qui ne necessite ni banniere de consentement, ni stockage de donnees
          personnelles.
        </p>
      </section>

      <section>
        <h2>10. Donnees techniques</h2>
        <p>
          Les journaux d&rsquo;acces serveur (hebergement Vercel) sont conserves 30 jours par
          defaut, anonymises au-dela. Aucun identifiant publicitaire ni empreinte de navigateur
          n&rsquo;est genere par le site lui-meme.
        </p>
      </section>

      <section>
        <h2>11. Reclamation</h2>
        <p>
          Vous pouvez introduire une reclamation aupres de l&rsquo;Autorite de Protection des
          Donnees Personnelles (APDP) du Benin si vous estimez que vos droits ne sont pas respectes.
        </p>
      </section>

      <section>
        <h2>12. Modifications</h2>
        <p>
          La presente politique peut etre modifiee a tout moment pour refleter des evolutions
          legales ou techniques. La date de derniere mise a jour figure en tete de page.
        </p>
      </section>
    </LegalLayout>
  );
}

import type { Metadata } from "next";

import { LegalLayout } from "@/components/legal/LegalLayout";
import { EL_MAESTRO_PHONE_DISPLAY, EL_MAESTRO_PHONE_TEL_HREF } from "@/lib/contact";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions legales | EL MAESTRO",
  description:
    "Mentions legales du site EL MAESTRO, restaurant lounge a Abomey-Calavi (Benin) : editeur, hebergement, propriete intellectuelle.",
  alternates: { canonical: `${SITE_CONFIG.url}/mentions-legales` },
  robots: { index: true, follow: true },
};

const TBD = (
  <em className="text-[var(--color-muted-stronger)]">
    [A FOURNIR : en attente de communication par le proprietaire]
  </em>
);

export default function MentionsLegalesPage() {
  return (
    <LegalLayout
      title="Mentions legales"
      subtitle="Informations relatives a l'editeur du site et au prestataire d'hebergement."
      updatedAt="20 mai 2026"
    >
      <section>
        <h2>1. Editeur du site</h2>
        <ul>
          <li>
            <strong>Raison sociale :</strong> {TBD}
          </li>
          <li>
            <strong>Forme juridique :</strong> {TBD}
          </li>
          <li>
            <strong>Adresse postale :</strong> {SITE_CONFIG.address.streetAddress},{" "}
            {SITE_CONFIG.address.addressLocality}, Benin
          </li>
          <li>
            <strong>RCCM :</strong> {TBD}
          </li>
          <li>
            <strong>IFU :</strong> {TBD}
          </li>
          <li>
            <strong>Telephone :</strong>{" "}
            <a href={EL_MAESTRO_PHONE_TEL_HREF}>{EL_MAESTRO_PHONE_DISPLAY}</a>
          </li>
          <li>
            <strong>E-mail :</strong>{" "}
            <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Directeur de la publication</h2>
        <p>
          Le directeur de la publication est {TBD}. Toute demande peut etre adressee au telephone ou
          e-mail indiques ci-dessus.
        </p>
      </section>

      <section>
        <h2>3. Hebergement</h2>
        <p>Le site est heberge par :</p>
        <address>
          <strong>Vercel Inc.</strong>
          <br />
          340 S Lemon Ave #4133
          <br />
          Walnut, CA 91789, USA
          <br />
          Telephone : +1 559 288 7060
        </address>
      </section>

      <section>
        <h2>4. Conception et developpement</h2>
        <p>
          Conception, design et developpement : equipe projet EL MAESTRO. Stack technique : Next.js,
          React, Tailwind CSS, TypeScript.
        </p>
      </section>

      <section>
        <h2>5. Credits photographiques</h2>
        <p>
          Les visuels actuels sont des maquettes de pre-production. Le credit photo definitif sera
          mis a jour apres le photoshoot officiel (cf. cahier des charges, section &laquo;
          Photoshoot &raquo;).
        </p>
      </section>

      <section>
        <h2>6. Propriete intellectuelle</h2>
        <p>
          L&rsquo;ensemble des elements du site (textes, marque &laquo;&nbsp;EL
          MAESTRO&nbsp;&raquo;, logo, photographies, design d&rsquo;interface, code source) est
          protege par le droit d&rsquo;auteur et le droit des marques. Toute reproduction,
          representation ou exploitation, integrale ou partielle, sans autorisation prealable ecrite
          de l&rsquo;editeur est interdite et constitue une contrefacon sanctionnee par les articles
          applicables du droit beninois et des conventions internationales.
        </p>
      </section>

      <section>
        <h2>7. Donnees personnelles</h2>
        <p>
          Les modalites de traitement des donnees personnelles collectees via le formulaire de
          reservation sont detaillees dans notre{" "}
          <a href="/confidentialite">Politique de confidentialite</a>.
        </p>
      </section>

      <section>
        <h2>8. Liens hypertextes</h2>
        <p>
          Le site peut contenir des liens vers des sites tiers (Google Maps, Facebook, WhatsApp). EL
          MAESTRO ne saurait etre tenu responsable du contenu de ces sites externes ni de
          l&rsquo;usage qui en serait fait.
        </p>
      </section>

      <section>
        <h2>9. Loi applicable et juridiction</h2>
        <p>
          Les presentes mentions legales sont regies par le droit beninois. Tout litige relatif au
          site sera soumis a la competence des juridictions de Cotonou ou du siege de
          l&rsquo;editeur.
        </p>
      </section>
    </LegalLayout>
  );
}

# Cahier des charges - EL MAESTRO

**Projet :** Site vitrine MVP du restaurant lounge EL MAESTRO, Abomey-Calavi, Bénin.
**Version :** 1.0 (Draft pour relecture)
**Date :** 20 mai 2026
**Auteur :** Équipe projet EL MAESTRO
**Statut :** À valider par le propriétaire

---

## 1. Présentation du projet

### 1.1 Contexte

EL MAESTRO est un établissement de type **lounge / bar / restaurant** situé à **Abomey-Calavi (Bénin)**, à proximité du **Carrefour Houéto**. La marque est aujourd'hui présente quasi exclusivement sur **Facebook** ([facebook.com/lemaestrobar](https://www.facebook.com/lemaestrobar/)) avec environ **765 mentions « J'aime »** et une page catégorisée « Lounge ». L'intro de la page met en avant un positionnement inclusif : « le meilleur endroit pour passer de bons moments en famille, entre amis ou seul ».

Le constat est posé dans le dossier de découverte de la Phase 1 (audit Facebook, recherche annuaires, diagnostic) : la marque n'a **aucun site web officiel**, ce qui fragilise sa découvrabilité (Google, diaspora, touristes), sa crédibilité (zéro avis Facebook au moment de l'audit, NAP incohérent entre annuaires) et son taux de conversion (pas de menu épinglé, pas de CTA WhatsApp visible hors de Facebook).

### 1.2 Problématique

Le projet doit doter EL MAESTRO d'un **« jumeau web »** simple, fiable et orienté conversion. Ce site MVP doit :

- offrir aux visiteurs locaux un accès rapide aux **informations utiles** (NAP, horaires, itinéraire) ;
- rendre la **réservation par WhatsApp** instantanée depuis n'importe quelle page ;
- présenter une **carte minimale** avec quelques plats vedettes et le lien vers la carte complète (PDF) ;
- véhiculer un **univers visuel lounge** cohérent avec la réalité du lieu (chaleureux, élégant, mobile-first).

### 1.3 Périmètre temporel

| Phase   | État     | Description                                                                         |
| ------- | -------- | ----------------------------------------------------------------------------------- |
| Phase 1 | Livrée   | Audit, stratégie, IA, design system, maquettes HTML statiques, spécifications Figma |
| Phase 2 | En cours | Implémentation Next.js 15 + Tailwind v4, mise en ligne du MVP                       |
| Phase 3 | Backlog  | Réservation par créneaux, back-office, SMS automatiques, version anglaise           |

---

## 2. Objectifs et indicateurs de succès

### 2.1 Objectifs SMART

| Id  | Objectif                                                                         | Mesure                                                                 |
| --- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| O1  | Mettre en ligne un site vitrine **français**, mobile-first, performant sur 3G/4G | Lighthouse Performance >= 80 sur mobile                                |
| O2  | Rendre la **réservation WhatsApp** accessible en 1 tap depuis chaque page        | CTA WhatsApp présent dans header + hero + section réservation + footer |
| O3  | Unifier le **NAP** (un nom, un téléphone, une adresse, des horaires validés)     | NAP identique sur site, Google Business Profile et Facebook            |
| O4  | Présenter une **carte MVP** avec 4 à 8 plats vedettes et prix en **XOF**         | Section « Carte » visible sur l'accueil + page dédiée                  |
| O5  | Préparer le **suivi** des conversions principales                                | Événements clic WhatsApp / clic appel / clic itinéraire trackés        |

### 2.2 Indicateurs (KPIs)

Les KPIs sont volontairement orientés conversion locale, fidèles aux priorités définies dans la stratégie Phase 1 (voir `docs/phase-1/04-diagnostic-strategy.md`).

- **Clic-vers-WhatsApp** : nombre de clics sur les CTA `wa.me/22994170139` par mois.
- **Clic-vers-appel** : nombre de clics sur les liens `tel:` par mois.
- **Demandes d'itinéraire** : suivi via Google Business Profile Insights.
- **Soumissions formulaire** (si activé en Phase 2) : nombre de demandes de réservation par e-mail.
- **Avis Google + Facebook** : évolution trimestrielle du nombre et de la moyenne.

---

## 3. Cibles et personas

Quatre personas-hypothèses, issus du benchmark Phase 1, structurent les choix de copie et de hiérarchie visuelle.

| Persona                       | Profil                                         | Besoin principal                                        | Canal de décision          |
| ----------------------------- | ---------------------------------------------- | ------------------------------------------------------- | -------------------------- |
| **P1 - Groupe local**         | Jeunes actifs ou étudiants UAC, sortie weekend | Choisir un cadre festif et y répondre vite              | WhatsApp, Instagram        |
| **P2 - Famille weekend**      | Parents + enfants                              | Stationnement et repère clairs, signal « kids welcome » | Google Maps + appel direct |
| **P3 - Couple**               | Sortie en duo                                  | Ambiance, photos crédibles, « cadre idéal »             | Recherche photo + WhatsApp |
| **P4 - Diaspora ou visiteur** | Visiteur francophone en déplacement            | Carte + téléphone + horaires immédiats                  | Google search FR           |

Ces personas justifient la priorité « above the fold » sur **Accueil** : carte (lieu), WhatsApp, horaires, repères de confiance.

---

## 4. Périmètre fonctionnel

### 4.1 Sitemap MVP

Voir diagramme `sitemap.png` en annexe (rendu Mermaid du fichier `docs/phase-1/05-ia-user-flows.md`).

Pages publiques :

- **Accueil**
- **Notre carte**
- **Ambiance et événements**
- **À propos**
- **Contact et horaires**
- **Réserver** (variante WhatsApp + variante formulaire)
- **Mentions légales**
- **Politique de confidentialité**
- **404** (page d'erreur)

### 4.2 Parcours utilisateurs

Voir diagrammes `flow-whatsapp.png` et `flow-formulaire.png` en annexe.

- **Parcours A (WhatsApp)** : Accueil → CTA WhatsApp → ouverture `wa.me` avec message pré-rempli.
- **Parcours B (Formulaire)** : Accueil → Réserver → Formulaire (nom, téléphone, date, heure, couverts, message) → Confirmation écran + e-mail au gérant.
- **Parcours C (Avis post-visite, opérationnel)** : Service réussi → Message WhatsApp de remerciement → Lien avis Google / Facebook.

### 4.3 Périmètre MVP

| Id    | Fonctionnalité    | Détail                                                                       |
| ----- | ----------------- | ---------------------------------------------------------------------------- |
| MVP-1 | Pages publiques   | 9 pages listées en 4.1                                                       |
| MVP-2 | SEO de base       | `title` + `description` par page, Open Graph minimal, `lang="fr"`            |
| MVP-3 | Carte             | PDF téléchargeable + encadré « plats vedettes » en données statiques         |
| MVP-4 | Contact           | Embed carte (OSM ou Google Maps), liens `tel:` et `wa.me`                    |
| MVP-5 | Formulaire simple | POST vers service e-mail (Resend ou Formspree), `mailto:` en dernier recours |
| MVP-6 | Performance       | Images lazy, formats modernes (WebP), LCP raisonnable sur mobile             |

### 4.4 Exclusions explicites (post-MVP / backlog Phase 3)

- Réservation par **créneaux** avec capacité et annulation self-service.
- **Back-office** d'administration (réservations, carte, galerie).
- **SMS** et rappels automatiques.
- **Paiement en ligne** ou acompte.
- **Version anglaise** complète.

---

## 5. Spécifications fonctionnelles détaillées

Chaque page hérite du chrome global suivant.

- **Header** : logo `EL MAESTRO`, lien repère « Abomey-Calavi », navigation Carte / Ambiance / Réserver / Contact, CTA WhatsApp (déjà implémenté dans `src/components/landing/Header.tsx`).
- **Footer** : NAP, lien Facebook `lemaestrobar`, mini-liens légaux, copyright dynamique (déjà implémenté dans `src/components/landing/Footer.tsx`).
- **FAB WhatsApp** : bouton flottant en bas à droite (mobile prioritaire), à ajouter en Phase 2 si validé.

### 5.1 Accueil

- **Hero plein écran** avec image lounge, badge « Restaurant lounge à Abomey-Calavi », H1 « EL MAESTRO », sous-titre court (« Cuisine généreuse. Ambiance élégante. Bons moments à partager. »), CTA primaire « Réserver sur WhatsApp », CTA secondaire « Voir la carte ».
- **Bandeau infos rapides** (3 vignettes) : horaires (`08h00 - 21h00`), adresse (`Carrefour Houéto, Abomey-Calavi`), téléphone (`+229 94 17 01 39`). Voir `src/components/landing/Hero.tsx`.
- **Section Carte** : 3 cartes plats (Poisson braisé, Poulet yassa, Cocktails et planches) + bouton « Réserver ». Voir `src/components/landing/MenuHighlights.tsx`.
- **Bandeau expérience** : 4 vignettes (Cuisine généreuse, Grillades maison, Ambiance lounge, Tables en groupe).
- **Section Ambiance** : titre court + galerie 1+2 photos + CTA « Réserver une table ». Voir `src/components/landing/Ambiance.tsx`.
- **Section Réservation** : carte sombre, badge « Réservation », CTA WhatsApp + CTA Appeler. Voir `src/components/landing/Reservation.tsx`.
- **Section Contact / Footer** : cartes Adresse / Horaires / Téléphone + boutons Appeler et Itinéraire.

### 5.2 Notre carte

- En-tête sticky + titre.
- Lien « Télécharger la carte (PDF) ».
- Filtre catégories (chips) : Entrées, Grillades, Classiques, Boissons, Lounge.
- Liste plats : image, nom, description courte, prix en **XOF**, badge optionnel « Signature ».
- CTA WhatsApp en fin de page : « Réserver pour goûter ».

### 5.3 Ambiance et événements

- Titre + intro sur la **privatisation** et événements (anniversaires, corporate).
- Grille de photos (2 colonnes mobile / 3 à 4 colonnes desktop).
- Encadré « Réserver un événement » → variante WhatsApp avec message pré-rempli `Événement à privatiser`.

### 5.4 À propos

- Portrait optionnel (chef ou manager).
- Trois paragraphes : **histoire** (origine, quartier), **équipe** et accueil, **valeurs** (convivialité, qualité, proximité).
- Lien vers Contact.

### 5.5 Contact et horaires

- Colonne A : adresse texte, deux téléphones si retenus (avec libellés clairs `Cuisine` / `Événements`), e-mail optionnel.
- Colonne B : embed de carte (OSM ou Google Maps centré sur Carrefour Houéto).
- Liste **horaires par jour** (à valider).
- Boutons : Appeler et WhatsApp.

### 5.6 Réserver

Deux variantes proposées au propriétaire en Phase 1, à arbitrer en Phase 2.

#### Variante A - WhatsApp

- Texte d'explication 2 lignes.
- Gros bouton « Écrire sur WhatsApp » → `wa.me/22994170139?text=...` avec message pré-rempli (date, heure, nombre de personnes).
- Lien secondaire « Préférer un formulaire ».

#### Variante B - Formulaire

- Champs : **Nom**, **Téléphone**, **Date souhaitée**, **Heure souhaitée**, **Nombre de couverts**, **Message** (optionnel).
- Bouton primaire « Envoyer la demande ».
- Microcopy « Nous répondons sous 24 h sur le numéro indiqué. ».
- Case consentement RGPD-light : « J'accepte que mes coordonnées servent à traiter ma demande. ».
- Soumission : envoi e-mail au gérant via Resend ou Formspree.

### 5.7 Mentions légales

- En-tête simple, paragraphes structurés.
- Placeholders pour **raison sociale**, **RCCM**, **hébergeur**, **directeur de la publication**.

### 5.8 Politique de confidentialité

- Squelette RGPD-light adapté au contexte béninois.
- Mention de l'usage des données du formulaire et droits d'accès / suppression.

### 5.9 Page 404

- Illustration légère ou icône.
- H1 « Page introuvable ».
- Lien retour Accueil.

---

## 6. Spécifications techniques

### 6.1 Pile technique

La stack est déjà amorcée dans le dépôt (`package.json`) et doit être conservée pour la suite de la Phase 2.

| Couche          | Choix                                                      | Référence             |
| --------------- | ---------------------------------------------------------- | --------------------- |
| Framework       | **Next.js 15.1.6** (App Router)                            | `package.json`        |
| Langage         | **TypeScript 5**                                           | `tsconfig.json`       |
| UI runtime      | **React 19**                                               | `package.json`        |
| Styles          | **Tailwind CSS 4** (CSS-first via `@theme`)                | `src/app/globals.css` |
| Primitives UI   | Composants inspirés **shadcn/ui** (sans Radix pour le MVP) | `src/components/ui/`  |
| Icônes          | **lucide-react**                                           | `package.json`        |
| Utilitaires CSS | `class-variance-authority`, `clsx`, `tailwind-merge`       | `package.json`        |

### 6.2 Architecture applicative

- App Router (`src/app/`) avec un seul layout racine (`src/app/layout.tsx`) qui définit `lang="fr"` et applique les polices.
- Pages MVP à créer côté Phase 2 : `src/app/carte/page.tsx`, `src/app/ambiance/page.tsx`, `src/app/a-propos/page.tsx`, `src/app/contact/page.tsx`, `src/app/reserver/page.tsx`, `src/app/mentions-legales/page.tsx`, `src/app/confidentialite/page.tsx`, `src/app/not-found.tsx`.
- Sections réutilisables dans `src/components/landing/` (déjà : Header, Hero, MenuHighlights, Ambiance, Reservation, Footer).
- Primitives UI dans `src/components/ui/` (button, card, input, label, select).

### 6.3 Hébergement et déploiement

- Cible recommandée : **Vercel** (déploiement git, preview branches, edge cache).
- Domaine : à acquérir et configurer (suggestion `elmaestro.bj` ou équivalent, à valider avec le propriétaire).
- Variables d'environnement : `RESEND_API_KEY` ou `FORMSPREE_FORM_ID` (selon arbitrage), `NEXT_PUBLIC_GBP_PLACE_ID`.

### 6.4 Intégrations externes

| Intégration       | Usage                    | Provider                                                      |
| ----------------- | ------------------------ | ------------------------------------------------------------- |
| WhatsApp          | CTA conversion principal | Lien `wa.me/22994170139?text=...`                             |
| Téléphone         | Appel direct             | `tel:+22994170139`                                            |
| Carte             | Itinéraire               | Google Maps (`maps/search/?api=1&query=...`) ou OpenStreetMap |
| E-mail formulaire | Réception des demandes   | Resend (recommandé) ou Formspree                              |
| Analytics         | Suivi clics / pages      | Plausible ou Vercel Web Analytics (à arbitrer)                |

### 6.5 Performance

- Cibles : LCP < 2,5 s sur mobile 4G, CLS < 0,1, INP < 200 ms.
- Images : composant `next/image`, formats **WebP**, `priority` uniquement sur l'image hero, `sizes` adaptés.
- Polices : fichiers locaux (`/fonts/NotoSerifDisplay-*.ttf`, `/fonts/NotoSans-*.ttf`) avec `font-display: swap` (déjà en place dans `src/app/globals.css`).
- Pas de bibliothèque d'animation lourde au MVP.

### 6.6 SEO de base

- `title` et `description` par page (le layout en définit déjà un global dans `src/app/layout.tsx`).
- `lang="fr"` sur la balise `<html>`.
- Balises **Open Graph** et **Twitter Card** sur l'accueil, avec image lounge.
- Fichier `robots.txt` permissif + `sitemap.xml` généré.
- **Google Business Profile** revendiqué et lié au site (priorité P0).

### 6.7 Sécurité et conformité

- HTTPS forcé (géré par Vercel).
- Pas de stockage de données personnelles côté client.
- En cas d'usage du formulaire : transmission directe au provider e-mail, pas de base de données au MVP.
- Politique de confidentialité conforme à un **RGPD-light** adapté au contexte béninois, à valider par un conseil juridique avant publication.

### 6.8 Accessibilité

- Contraste **AA** des textes corps sur `canvas` et `surface`.
- Anneaux de focus visibles sur tous les éléments interactifs (déjà rappelé dans `docs/phase-1/06-design-system.md`).
- Labels visibles sur tous les champs de formulaire (pas de placeholder seul).
- Cibles tactiles >= 44 px.

---

## 7. Charte graphique et design system

### 7.1 Tokens couleur

Les tokens sont définis dans `src/app/globals.css` (bloc `@theme`) et reflétés dans `docs/phase-1/design-tokens.json`.

| Token                      | Valeur (`globals.css`) | Rôle                                       |
| -------------------------- | ---------------------- | ------------------------------------------ |
| `--color-canvas`           | `#f4eee5`              | Fond de page (sable chaud)                 |
| `--color-surface`          | `#fffaf3`              | Cartes, modales                            |
| `--color-primary`          | `#16110d`              | Texte principal                            |
| `--color-muted`            | `#74675e`              | Texte secondaire                           |
| `--color-accent`           | `#8f1f24`              | CTA principal, accent fort (lie de vin)    |
| `--color-accent-secondary` | `#d8ad45`              | Accent secondaire (or feutré)              |
| `--color-subtle`           | `#ded0bd`              | Bordures, séparateurs                      |
| `--color-ink`              | `#100d0a`              | Aplats sombres (hero, sections immersives) |
| `--color-forest`           | `#183f36`              | Bandeau « expérience »                     |

### 7.2 Typographie

- **Display** : `Maestro Display` (Noto Serif Display embarqué localement, voir `public/fonts/`).
- **Sans / UI** : `Maestro Sans` (Noto Sans embarqué localement).
- Échelle (px) : **12 / 14 / 16 / 20 / 28 / 40 / 64**.

### 7.3 Espacement, rayon, iconographie

- Unité de base : **4 px**.
- Échelle d'espacement : **4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px**.
- Rayons : **4 / 8 / 16 / full**.
- Icônes : **lucide-react** 24 px par défaut. **Aucun** ajout de pack d'icônes hors lucide.

### 7.4 Composants UI livrés en Phase 2

Inventaire `src/components/ui/` :

- `Button` (variantes primary / secondary / outline / outlineLight / ghost, tailles sm / md / lg).
- `Card` + `CardHeader` + `CardContent` + `CardTitle`.
- `Input`, `Label`, `Select`.

Composants Figma à reproduire (cf. `docs/phase-1/figma/COMPONENT_SPEC.md`) : boutons, inputs, cards plat, cards USP, navigation, chips, FAB WhatsApp, modal lightbox optionnel, états vides.

### 7.5 Frames Figma (référence)

Cf. `docs/phase-1/figma/FRAME_INVENTORY.md`.

- Mobile : **390 x 844** (iPhone 13/14), frames `M / 01 Accueil` à `M / 09 Politique confidentialite` + `M / 404` + `M / Menu overlay`.
- Desktop : **1440 x 900**, frames `D / 01` à `D / 09`.

---

## 8. Contenus et copywriting

### 8.1 Voix et ton

- **Chaleureux**, **direct**, **fiable**. Phrases courtes. Vouvoiement dans les formulaires.
- Pas de promesses inventées (livraison nationale, distinctions, etc.).
- **Interdiction** du tiret cadratin (U+2014) dans toute la copie et la documentation projet.

### 8.2 SEO accueil (draft à valider)

- **Title** : `EL MAESTRO | Lounge et restaurant, Abomey-Calavi`.
- **Description** : `Bons moments en famille, entre amis ou seul. Carte, horaires, itinéraire et réservation par WhatsApp. Abomey-Calavi, Bénin.`

### 8.3 Microcopy CTA

- WhatsApp : `Réserver sur WhatsApp`, `Nous écrire sur WhatsApp`.
- Téléphone : `Appeler`.
- Itinéraire : `Itinéraire`.
- Formulaire : `Envoyer la demande`.

### 8.4 Brief photo (rappel)

Voir `docs/phase-1/07-content-photo-brief.md`. Shot list minimum :

1. Extérieur en heure dorée avec enseigne lisible.
2. Bar et boissons préparées en lumière chaude.
3. Salle vide et occupée (2 clichés).
4. Quatre plats signature (assiette + détail texture).
5. Un groupe souriant (droits image signés).
6. Un événement ou table décorée.
7. Un portrait équipe (chef ou manager).

Nommage : `lemaestro-[categorie]-[slug]-[index].jpg`.

---

## 9. Contraintes du projet

- **Mobile-first** : conception et tests prioritaires sur 3G/4G béninois, écrans 360-414 px.
- **Français** : toute l'interface, la copie et les e-mails sortants sont en français.
- **NAP unique** : un nom officiel `EL MAESTRO`, un téléphone canonique, une adresse, des horaires validés.
- **Pas de tiret cadratin** (U+2014).
- **Fiabilité des horaires** : aucun « Toujours ouvert » par défaut. Les horaires affichés doivent être confirmés par le propriétaire.
- **Aucune photo issue de banques génériques européennes** sans validation : préférer les visuels réels du lieu.
- **Aucune nouvelle police, palette ou icône** ne peut être ajoutée sans mise à jour cohérente de `tailwind.config.ts`, `src/app/globals.css` et de la règle projet `.cursor/rules/figma.mdc`.

---

## 10. Livrables

### 10.1 Phase 1 (livrée)

- Dossier `docs/phase-1/` (audit Facebook, recherche, diagnostic, IA, design system, contenu, handoff, sign-off).
- Mockups HTML statiques `docs/phase-1/mockups/*.html`.
- Spécifications Figma : `docs/phase-1/figma/FRAME_INVENTORY.md`, `docs/phase-1/figma/COMPONENT_SPEC.md`.
- Tokens machine-readable : `docs/phase-1/design-tokens.json`.

### 10.2 Phase 2 (à livrer)

- Codebase Next.js 15 conforme à la stack du `package.json` actuel.
- Toutes les pages publiques (cf. §4.1) accessibles depuis le sitemap.
- Formulaire de réservation opérationnel (variante retenue par le propriétaire).
- Intégration `wa.me` + `tel:` + lien Google Maps actifs sur l'ensemble du site.
- SEO de base + Open Graph + favicon + `sitemap.xml` + `robots.txt`.
- Documentation de mise en production (README mis à jour avec instructions de déploiement).
- Le présent **cahier des charges** (`docs/phase-2/cahier-des-charges.docx`) en version 1.0 signée.

### 10.3 Hors périmètre (backlog Phase 3)

Cf. §4.4. Tout ajout hors périmètre fera l'objet d'une **change request** validée par le propriétaire.

---

## 11. Planning et jalons

| Jalon | Livrable                                                                                        | Date cible | Statut      |
| ----- | ----------------------------------------------------------------------------------------------- | ---------- | ----------- |
| J0    | Validation du cahier des charges v1.0                                                           | S+1        | À faire     |
| J1    | Validation NAP + horaires + numéro WhatsApp canonique                                           | S+1        | À faire     |
| J2    | Photoshoot minimum viable (cf. §8.4)                                                            | S+2        | À faire     |
| J3    | Implémentation des pages MVP (Accueil consolidée, Carte, Ambiance, À propos, Contact, Réserver) | S+4        | En cours    |
| J4    | Intégration formulaire + provider e-mail                                                        | S+5        | À faire     |
| J5    | Recette interne + corrections                                                                   | S+5        | À faire     |
| J6    | Recette propriétaire + corrections                                                              | S+6        | À faire     |
| J7    | Mise en production + Google Business Profile lié                                                | S+6        | À faire     |
| J8    | Boucle d'avis et rythme social (post-launch, 90 jours)                                          | S+7 à S+19 | À planifier |

Les semaines sont indicatives à partir de la validation J0. Le calendrier réel sera ajusté avec le propriétaire après signature.

---

## 12. Critères de recette

### 12.1 Recette par page

- **Accueil** : hero correctement chargé en priorité, CTA WhatsApp opérationnel, 3 vignettes infos visibles au-dessus de la ligne de flottaison sur mobile.
- **Carte** : PDF téléchargeable, 4 à 8 plats avec prix XOF, filtres fonctionnels.
- **Ambiance** : grille photo responsive, encadré événement fonctionnel.
- **À propos** : textes validés par le propriétaire, aucune information fausse.
- **Contact** : embed carte affiché, téléphone et WhatsApp cliquables, horaires conformes à la validation.
- **Réserver** : variante retenue 100 % fonctionnelle (WhatsApp ouvre l'app avec message ; ou formulaire envoie un e-mail au gérant et affiche une confirmation à l'écran).
- **Mentions légales / Confidentialité** : présence des champs requis (raison sociale, RCCM si fourni, hébergeur, contact).
- **404** : retour à l'accueil et lien Contact présents.

### 12.2 Recette transverse

- **Performance** : Lighthouse Performance mobile >= 80, LCP < 2,5 s sur 4G.
- **Accessibilité** : Lighthouse Accessibility >= 90, contraste AA, focus visibles, labels visibles.
- **SEO** : Lighthouse SEO >= 90, balises Open Graph présentes, sitemap exposé.
- **Compatibilité** : Chrome / Safari / Firefox + Edge desktop, Chrome / Safari mobile dernières versions.
- **Liens externes** : tous les `wa.me`, `tel:` et liens carte fonctionnels.
- **Cohérence NAP** : nom, téléphone, adresse, horaires identiques sur l'ensemble du site et le footer.

---

## 13. Budget estimatif

Les montants sont **indicatifs** et exprimés en **XOF** (CFA, Bénin) et **EUR**. Ils ne constituent pas un devis contractuel. Les ordres de grandeur reposent sur des fourchettes constatées en 2026.

### 13.1 Coûts récurrents

| Poste                            | Description                                                           | Estimation annuelle XOF | Estimation annuelle EUR |
| -------------------------------- | --------------------------------------------------------------------- | ----------------------- | ----------------------- |
| Nom de domaine                   | `.com` ou `.bj` (selon disponibilité)                                 | 8 000 à 18 000          | 12 à 28                 |
| Hébergement                      | Vercel Hobby (gratuit) ou Pro (selon trafic)                          | 0 à 130 000             | 0 à 200                 |
| E-mail transactionnel            | Resend Free (3 000 envois / mois) ou Pro                              | 0 à 130 000             | 0 à 200                 |
| Analytics                        | Plausible (à partir de 6 000 / mois) ou Vercel Web Analytics (inclus) | 0 à 72 000              | 0 à 110                 |
| Sauvegardes externes (optionnel) | Stockage des PDF carte et photos                                      | 0 à 30 000              | 0 à 45                  |
| **Sous-total récurrent**         |                                                                       | **8 000 à 380 000**     | **12 à 580**            |

### 13.2 Coûts ponctuels (mise en place)

| Poste                                 | Description                                                     | Estimation XOF            | Estimation EUR    |
| ------------------------------------- | --------------------------------------------------------------- | ------------------------- | ----------------- |
| Conception et développement           | Phase 2 (intégration des 9 pages, formulaire, SEO, déploiement) | 600 000 à 1 500 000       | 900 à 2 300       |
| Photoshoot minimum viable             | 1 séance, 20 à 40 photos exploitables                           | 150 000 à 400 000         | 230 à 600         |
| Rédaction et relecture FR             | Copy validée et harmonisée                                      | 80 000 à 200 000          | 120 à 300         |
| Mise en place Google Business Profile | Revendication, photos, horaires, lien site                      | 30 000 à 80 000           | 45 à 120          |
| Conseil juridique mentions légales    | Validation par un conseil local                                 | 50 000 à 150 000          | 75 à 230          |
| Contingence (10 %)                    | Imprévus                                                        | env. 90 000 à 230 000     | env. 135 à 350    |
| **Sous-total ponctuel**               |                                                                 | **1 000 000 à 2 560 000** | **1 500 à 3 900** |

### 13.3 Lecture

- Le poste **conception et développement** peut être réduit si l'équipe interne porte la Phase 2 sans prestation externe.
- Les options gratuites de Vercel et Resend couvrent largement le trafic attendu d'un MVP local : le récurrent peut rester sous **20 000 XOF / an** sur les premiers mois.
- Le **photoshoot** est l'investissement à plus fort levier sur la perception du lieu (cf. P3 - Couple, P2 - Famille).

---

## 14. Hypothèses et données à valider

Les éléments suivants doivent être confirmés par le propriétaire avant la mise en production, conformément à `docs/phase-1/01-kickoff-owner-checklist.md`.

| Donnée                 | Valeur actuelle dans le code / docs | Statut                                           |
| ---------------------- | ----------------------------------- | ------------------------------------------------ |
| Nom officiel           | `EL MAESTRO`                        | [À VALIDER]                                      |
| Téléphone canonique    | `+229 94 17 01 39` (Facebook)       | [À VALIDER] vs `+229 01 98 47 98 98` (annuaires) |
| Numéro WhatsApp        | `22994170139` (`wa.me`)             | [À VALIDER]                                      |
| Adresse exacte         | `Carrefour Houéto, Abomey-Calavi`   | [À VALIDER]                                      |
| Horaires               | `08h00 - 21h00` (TripinAfrica)      | [À VALIDER]                                      |
| Raison sociale et RCCM | Non fournis                         | [À VALIDER]                                      |
| Logo vectoriel         | Non fourni                          | [À VALIDER]                                      |
| Carte PDF officielle   | Non fournie                         | [À VALIDER]                                      |

---

## 15. Annexes

### 15.1 Sitemap (rendu Mermaid)

Voir `assets/sitemap.png`.

### 15.2 Parcours WhatsApp et formulaire

Voir `assets/flow-whatsapp.png` et `assets/flow-formulaire.png`.

### 15.3 Tokens de design (extrait JSON)

Source de vérité : `docs/phase-1/design-tokens.json` et `src/app/globals.css`.

```json
{
  "color": {
    "canvas": "#faf6ee",
    "surface": "#ffffff",
    "primary": "#1b1b1b",
    "muted": "#6b5e55",
    "accent": "#8b1e1e",
    "accent-secondary": "#c9a24a",
    "subtle": "#e8dfce"
  },
  "typography": {
    "fontDisplay": "Playfair Display",
    "fontSans": "Inter",
    "scalePx": [12, 14, 16, 20, 28, 40, 64]
  },
  "spacing": [4, 8, 12, 16, 24, 32, 48, 64, 96],
  "radius": [4, 8, 16, 9999]
}
```

Remarque : la palette JSON Phase 1 référence `Playfair Display` et `Inter` ; le code Phase 2 a substitué `Noto Serif Display` et `Noto Sans` embarqués localement (alias `Maestro Display` / `Maestro Sans`). Cette substitution doit être documentée et harmonisée lors de la prochaine itération du design system.

### 15.4 Inventaire composants Figma

Voir `docs/phase-1/figma/COMPONENT_SPEC.md` (boutons, inputs, cards, navigation, chips, FAB, modal, états vides).

### 15.5 Références code

| Fichier                                     | Rôle                                                                   |
| ------------------------------------------- | ---------------------------------------------------------------------- |
| `package.json`                              | Stack et scripts (`pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`) |
| `src/app/layout.tsx`                        | Layout racine, metadata FR                                             |
| `src/app/page.tsx`                          | Composition de l'accueil                                               |
| `src/app/globals.css`                       | Bloc `@theme` Tailwind v4 et polices                                   |
| `src/components/landing/Header.tsx`         | En-tête sticky                                                         |
| `src/components/landing/Hero.tsx`           | Hero plein écran avec bandeau infos                                    |
| `src/components/landing/MenuHighlights.tsx` | Section Carte + bandeau Expérience                                     |
| `src/components/landing/Ambiance.tsx`       | Section Ambiance                                                       |
| `src/components/landing/Reservation.tsx`    | Bloc Réservation sombre                                                |
| `src/components/landing/Footer.tsx`         | Section Contact + footer légal                                         |
| `src/components/ui/*.tsx`                   | Primitives Button, Card, Input, Label, Select                          |

---

## 16. Signature

| Rôle                    | Nom                                        | Date                     | Signature                                  |
| ----------------------- | ------------------------------------------ | ------------------------ | ------------------------------------------ |
| Propriétaire EL MAESTRO | **\*\***\*\***\*\***\_**\*\***\*\***\*\*** | **\_** / **\_** / **\_** | **\*\***\*\***\*\***\_**\*\***\*\***\*\*** |
| Responsable projet      | **\*\***\*\***\*\***\_**\*\***\*\***\*\*** | **\_** / **\_** / **\_** | **\*\***\*\***\*\***\_**\*\***\*\***\*\*** |

**Notes :**

---

---

---

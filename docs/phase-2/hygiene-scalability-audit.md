# Audit hygiene et scalabilite - EL MAESTRO

> Version 1.0 - 20 mai 2026. Document interne, prepare par l'equipe technique avant la passe de nettoyage Phase 2. Aucune modification de code n'a ete realisee pendant l'audit. Le parent agent pilote l'execution dans un tour suivant.

## Resume executif

- Perimetre audite : `package.json`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `next.config.ts`, `.gitignore`, arborescence `src/`, dossier `public/`, dossier `docs/`, Phase 2 (`docs/phase-2/cahier-des-charges.md`).
- Etat general : le projet est **propre, lisible, sans dette evidente**, mais reste un MVP de landing single-page. La structure actuelle n'a pas encore ete pensee pour les huit pages Phase 2 ni pour les briques Phase 3 (creneaux, admin, CMS, i18n).
- Risques principaux : couplage des donnees dans les composants (`DISHES`, `NAV`, `CONTACT`, numero WhatsApp en dur x4), polices chargees via `@font-face` brut (pas de `next/font`), absence de script `typecheck` et de Prettier, ESLint trop minimaliste pour un futur travail collaboratif.
- Aucune dependance morte detectee : les 7 dependances runtime sont toutes referencees. Les 9 devDependencies sont toutes legitimes.
- **Note actuelle : 6,5 / 10.**
- **Note cible apres Sprint 1 (1 semaine) : 8,5 / 10.** Note cible apres Sprint 3 : 9,5 / 10.
- Effort de nettoyage estime : 1 sprint court (3 a 5 jours / 1 dev) sans casser la prod actuelle.

---

## A. Revue des dependances (`package.json`)

### A.1 Etat des lieux et verdicts

Methodologie : chaque entree de `dependencies` et `devDependencies` a ete recoupee avec une recherche dans `src/` pour confirmer l'usage reel. Le lockfile `pnpm-lock.yaml` (lockfileVersion 9.0) est en phase avec `package.json` ; aucune sur-installation detectee.

#### Dependances runtime

| Package                    | Version  | Verdict                          | Justification                                                                                                                   | Action                                                                                                                      |
| -------------------------- | -------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `next`                     | 15.1.6   | KEEP                             | Stack pivot. Version mineure recente. Cahier des charges 6.1 verrouille ce choix. App Router fonctionnel.                       | Surveiller 15.x patch (`pnpm up next@latest`) pendant Phase 2, ne pas sauter en 16 sans plan de migration cache components. |
| `react`                    | 19.0.0   | UPGRADE                          | React 19.0 GA. Quelques patchs sortis depuis (19.0.x). Pas de risque casse a ce stade.                                          | `pnpm up react@19 react-dom@19` (laisser pnpm choisir le dernier 19.x).                                                     |
| `react-dom`                | 19.0.0   | UPGRADE                          | Idem React.                                                                                                                     | Idem.                                                                                                                       |
| `lucide-react`             | ^0.469.0 | KEEP (UPGRADE mineur facultatif) | Utilise par 5 composants landing (`Header`, `Hero`, `MenuHighlights`, `Reservation`, `Footer`). Tree-shaking OK avec Turbopack. | Verifier `pnpm up lucide-react@latest`; rester sous semver minor lock pour stabilite des noms d'icones.                     |
| `class-variance-authority` | ^0.7.1   | KEEP                             | Utilise par `src/components/ui/button.tsx` (`cva` + `VariantProps`). Pierre angulaire du modele shadcn.                         | Aucune.                                                                                                                     |
| `clsx`                     | ^2.1.1   | KEEP                             | Utilise dans `src/lib/utils.ts` (helper `cn`).                                                                                  | Aucune.                                                                                                                     |
| `tailwind-merge`           | ^2.6.0   | KEEP (UPGRADE optionnel vers v3) | Utilise dans `src/lib/utils.ts`. v3 disponible avec meilleur support Tailwind v4.                                               | Tester `pnpm up tailwind-merge@^3` apres avoir lance les tests visuels.                                                     |

#### Dependances de developpement

| Package                | Version | Verdict | Justification                                                                      | Action                                   |
| ---------------------- | ------- | ------- | ---------------------------------------------------------------------------------- | ---------------------------------------- |
| `typescript`           | ^5      | KEEP    | Stack obligatoire.                                                                 | Aucune.                                  |
| `@types/node`          | ^22     | KEEP    | Necessaire pour `process`, `path`, etc. Aligne sur Node LTS 22.                    | Aucune.                                  |
| `@types/react`         | ^19     | KEEP    | Aligne React 19.                                                                   | Aucune.                                  |
| `@types/react-dom`     | ^19     | KEEP    | Aligne ReactDOM 19.                                                                | Aucune.                                  |
| `tailwindcss`          | ^4.0.0  | KEEP    | Stack obligatoire. Configuration CSS-first dans `globals.css`.                     | Aucune.                                  |
| `@tailwindcss/postcss` | ^4.0.0  | KEEP    | Plugin officiel Tailwind v4 pour PostCSS. Reference dans `postcss.config.mjs`.     | Aucune.                                  |
| `postcss`              | ^8      | KEEP    | Peer obligatoire de `@tailwindcss/postcss`.                                        | Aucune.                                  |
| `eslint`               | ^9      | KEEP    | Lint stack. Compatible flat config.                                                | Aucune.                                  |
| `eslint-config-next`   | 15.1.6  | KEEP    | Apporte les regles Next + TypeScript. Garde `next/core-web-vitals`.                | Suivre la version de Next.               |
| `@eslint/eslintrc`     | ^3.3.5  | KEEP    | Necessaire au `FlatCompat` dans `eslint.config.mjs` (compat des configs heritees). | Aucune tant qu'on conserve `FlatCompat`. |

#### Resume des verdicts

- **KEEP** : 14 (`next`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `postcss`, `eslint`, `eslint-config-next`, `@eslint/eslintrc`).
- **UPGRADE** : 2 patches mineurs (`react`, `react-dom` ; option : `lucide-react`, `tailwind-merge@3`).
- **REMOVE** : 0.
- **REPLACE** : 0.
- **MOVE_TO_DEV** : 0.

Toutes les dependances actuelles sont actives, donc aucune purge n'est necessaire.

### A.2 Ajouts recommandes (P0 / P1 / P2)

| Priorite | Package                                         | Pourquoi                                                                                                                                                       | Commande                                                                  |
| -------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **P0**   | `zod`                                           | Validation typee des champs du formulaire de reservation (variante B du cahier des charges section 5.6) ; futur backend recommandera la meme source de schema. | `pnpm add zod`                                                            |
| **P0**   | `prettier` + `eslint-config-prettier`           | Aligner le formatage et eteindre les regles ESLint conflictuelles (le projet n'a actuellement aucune mise en page automatisee).                                | `pnpm add -D prettier eslint-config-prettier prettier-plugin-tailwindcss` |
| **P0**   | `@next/third-parties` (optionnel)               | Pour injecter proprement les scripts tiers (Google Maps, plus tard Plausible) sans plomber la perf.                                                            | `pnpm add @next/third-parties` (a confirmer si on integre Maps embed)     |
| **P1**   | `@vercel/analytics` ou `@vercel/speed-insights` | Cahier des charges 6.4 retient Vercel comme hote. Analytics et Speed Insights se branchent en 1 ligne dans `layout.tsx`.                                       | `pnpm add @vercel/analytics @vercel/speed-insights`                       |
| **P1**   | `resend`                                        | Provider e-mail privilegie par le cahier des charges (section 4.3 MVP-5, section 6.4). Active la variante B du formulaire.                                     | `pnpm add resend`                                                         |
| **P2**   | `next-sitemap` (ou route `app/sitemap.ts`)      | Genere automatiquement `sitemap.xml` et `robots.txt`. La route App Router native suffit aujourd'hui (recommande).                                              | Ne rien installer. Utiliser `src/app/sitemap.ts` et `src/app/robots.ts`.  |
| **P2**   | `@next/eslint-plugin-next`                      | Deja transitivement fourni par `eslint-config-next`. **Ne pas ajouter.**                                                                                       | Non applicable.                                                           |

Note : `eslint-plugin-jsx-a11y` et `eslint-plugin-react-hooks` sont deja embarques via `eslint-config-next`. Ne pas dupliquer.

### A.3 Snippet cible `package.json`

Apres l'ajout P0/P1 et l'ajout du script `typecheck` :

```json
{
  "name": "el-maestro-restaurant",
  "version": "0.1.0",
  "private": true,
  "description": "EL MAESTRO (Abomey-Calavi): premium restaurant lounge landing + Phase 1 docs and mockups (Next.js, Tailwind v4).",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  },
  "dependencies": {
    "@vercel/analytics": "^1.5.0",
    "@vercel/speed-insights": "^1.2.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.469.0",
    "next": "15.1.6",
    "react": "19.0.0",
    "react-dom": "19.0.0",
    "resend": "^4.0.0",
    "tailwind-merge": "^2.6.0",
    "zod": "^3.23.0"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3.3.5",
    "@tailwindcss/postcss": "^4.0.0",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "15.1.6",
    "eslint-config-prettier": "^9.1.0",
    "postcss": "^8",
    "prettier": "^3.3.0",
    "prettier-plugin-tailwindcss": "^0.6.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5"
  }
}
```

Resume des compteurs : KEEP 14, REMOVE 0, REPLACE 0, MOVE_TO_DEV 0, UPGRADE 2 (3 si on inclut `tailwind-merge@3`), ADD 5 P0/P1 (`zod`, `prettier`, `eslint-config-prettier`, `prettier-plugin-tailwindcss`, `@vercel/analytics`, `@vercel/speed-insights`, `resend`).

---

## B. Revue de l'outillage

### B.1 ESLint flat config (`eslint.config.mjs`)

Etat : 12 lignes. Etend uniquement `next/core-web-vitals` et `next/typescript`. Suffisant pour un MVP solo, **insuffisant** des qu'un second contributeur arrive.

Recommandations (en diff additif, ne pas reecrire) :

- Activer formellement `react-hooks/exhaustive-deps` en `error` (deja en `warn` par defaut, mais a verrouiller pour eviter les `useEffect` casses).
- Ajouter `import/order` via `eslint-plugin-import` pour normaliser les blocs d'imports React / packages / aliases.
- Conserver `next/typescript` qui apporte deja `@typescript-eslint/no-unused-vars`. Eventuellement passer le rule en `error` (par defaut `warn`).
- Ajouter `eslint-config-prettier` en dernier item du tableau pour neutraliser les regles de mise en page une fois Prettier installe.

Squelette cible :

```js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  ...compat.extends("plugin:import/recommended", "plugin:import/typescript"),
  {
    rules: {
      "react-hooks/exhaustive-deps": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "import/order": [
        "warn",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
    },
  },
  // Prettier last
  ...compat.extends("prettier"),
];

export default eslintConfig;
```

`eslint-plugin-import` doit etre ajoute en `devDependencies` (sera couvert dans le plan d'action).

### B.2 TypeScript (`tsconfig.json`)

Etat : `strict: true` (excellent), `noEmit: true`, alias `@/*` configure. Manque trois drapeaux modernes qui valent le cout pour un projet qui va grossir.

Diff cible :

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,

    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "verbatimModuleSyntax": true,
    "forceConsistentCasingInFileNames": true,

    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Ce que cela debloque :

- `noUncheckedIndexedAccess` : `DISHES[0]` devient `Dish | undefined`. Force le filet de securite quand on iterera des reponses CMS.
- `verbatimModuleSyntax` : interdit l'oubli de `import type` ; plus de surprise quand on integrera un backend qui produit des cycles d'import.
- `noImplicitOverride` : pratique des qu'on creera des classes (helpers, services).
- `forceConsistentCasingInFileNames` : garde-fou pour CI Linux vs dev macOS (l'equipe pourrait elargir).

### B.3 Tailwind v4 - bloc `@theme` dans `src/app/globals.css`

Le bloc est court et lisible, mais il melange trois familles : palette, typographie, espacement / radius. Il faut :

- Grouper en commentaires explicites les blocs `/* Colors */`, `/* Typography */`, `/* Spacing */`, `/* Radius */` (commence deja, finir).
- Verifier la **coherence semantique** : `--color-primary` designe ici le **texte**, non un accent CTA. Cela confond les developpeurs qui s'attendent au sens shadcn (couleur principale = brand). Recommandation : renommer en `--color-text-primary` / `--color-text-muted` et garder `--color-accent` / `--color-accent-secondary` comme brand. La cible recommandee :

```css
@theme {
  /* Surfaces */
  --color-canvas: #f4eee5;
  --color-surface: #fffaf3;
  --color-ink: #100d0a;
  --color-forest: #183f36;

  /* Texte */
  --color-text-primary: #16110d;
  --color-text-muted: #74675e;

  /* Brand */
  --color-accent: #8f1f24;
  --color-accent-secondary: #d8ad45;
  --color-subtle: #ded0bd;

  /* Typographie */
  --font-display: "Maestro Display", Georgia, "Times New Roman", serif;
  --font-sans: "Maestro Sans", "Noto Sans", Arial, sans-serif;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.75rem;
  --text-2xl: 2.5rem;
  --text-3xl: 4rem;

  /* Espacement */
  --spacing: 0.25rem;

  /* Rayon */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;
}
```

Attention : si on renomme `--color-primary` en `--color-text-primary`, les composants doivent migrer. Cout : recherche/remplacement (~25 occurrences). A planifier dans Sprint 1.

Note : `--radius-md` et `--radius-lg` etaient tous deux a 8px ; le cahier des charges 7.3 prevoit `4 / 8 / 16 / full`. La correction `--radius-lg: 16px` aligne le code sur la spec.

### B.4 Prettier

Etat : **absent**. Recommande P0. Config minimale qui ne lutte pas contre Tailwind :

`.prettierrc.json` :

```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindFunctions": ["cn", "cva"]
}
```

`.prettierignore` :

```
node_modules
.next
public
pnpm-lock.yaml
docs/phase-1/mockups
docs/phase-2/cahier-des-charges.docx
```

### B.5 Husky + lint-staged

**Verdict : pas pour le MVP.** L'equipe est petite, la CI suffira (cf. section G). Une fois 2+ contributeurs reguliers, ajouter :

```bash
pnpm add -D husky lint-staged
pnpm exec husky init
echo "pnpm exec lint-staged" > .husky/pre-commit
```

Avec `package.json` :

```json
"lint-staged": {
  "*.{ts,tsx,js,mjs,css,md,json}": ["prettier --write"],
  "*.{ts,tsx}": ["eslint --fix"]
}
```

A reactiver lors de l'ouverture aux contributions externes.

### B.6 Commitlint / Conventional Commits

**Verdict : advisory only.** Adopter les types `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `perf:`, `test:`, `ci:` dans les commits du dev mais ne pas verrouiller via commitlint tant que l'equipe est solo. Documenter dans `docs/CONTRIBUTING.md` (a creer plus tard). Si publication a une release `1.0.0`, envisager `changesets` pour automatiser le changelog.

### B.7 pnpm workspace

**Verdict : pas encore.** Le projet contient 1 app Next, 0 librairie partagee. Le passage `apps/web + packages/ui + packages/config` est premature. Garder les imports compatibles : tout `src/components/ui/*` peut etre extrait plus tard car la barriere `@/lib/utils` est respectee. Surveiller le moment ou un second produit (admin Phase 3) entrera : ce sera le declencheur.

---

## C. Hygiene des fichiers et dossiers

### C.1 Renommer `landing/` en `sections/` ou regrouper sous `marketing/`

Aujourd'hui : `src/components/landing/` contient `Header`, `Hero`, `MenuHighlights`, `Ambiance`, `Reservation`, `Footer`. Quand on ajoutera la page **Notre carte**, **Ambiance**, **A propos**, on aura des sections specifiques par page. La grammaire doit etre :

- `src/components/layout/` : composants chrome global (`Header`, `Footer`, futur `FabWhatsApp`).
- `src/components/sections/home/` : `Hero`, `MenuHighlights`, `Ambiance`, `Reservation` (sections de la home).
- `src/components/sections/<page>/` : sections specifiques aux autres pages (`carte/`, `a-propos/`, `contact/`, `reserver/`).
- `src/components/ui/` : primitives shadcn-like (deja en place, ne pas toucher).
- `src/components/common/` : composants reutilisables non triviaux (carte plat, FAB, embed map). Vide aujourd'hui, a creer quand un composant traverse 2+ pages.

Cout du renommage : 6 imports a mettre a jour (`src/app/page.tsx`). Effort S.

### C.2 Types partages

Aujourd'hui : `type Dish` est defini inline dans `MenuHighlights.tsx`. Cible :

```
src/lib/types/
  dish.ts          # type Dish (categorie, nom, note, image, prix XOF, signature?)
  reservation.ts   # type ReservationRequest (apres Zod)
  contact.ts       # type ContactDetail
  nav.ts           # type NavItem
```

Ou alternative plus plate : `src/lib/types.ts` agregant tout tant qu'il fait < 200 lignes. Recommande pour le MVP. Migrer vers un dossier quand le fichier depasse 200 lignes.

### C.3 Donnees statiques a extraire

Tous les composants `landing/` declarent des `const` de donnees. Cela colle l'UI a la donnee et empechera un swap CMS facile en Phase 3.

| Fichier source       | Constante                   | Cible                                                             | Pourquoi                                                                                                    |
| -------------------- | --------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `Hero.tsx`           | `QUICK_INFOS`               | `src/data/contact-quick.ts`                                       | Reutilise au Footer ; futur back-office editera ces valeurs.                                                |
| `Header.tsx`         | `NAV`                       | `src/data/nav.ts`                                                 | Sera partage avec le `Footer` et le menu mobile.                                                            |
| `MenuHighlights.tsx` | `DISHES`                    | `src/data/dishes.ts`                                              | Source de verite des plats vedettes ; equivalent CMS Phase 3.                                               |
| `MenuHighlights.tsx` | `EXPERIENCE`                | `src/data/experience.ts`                                          | Bandeau experience reutilisable sur d'autres pages.                                                         |
| `Reservation.tsx`    | `DETAILS`                   | `src/data/contact-summary.ts`                                     | Idem QUICK_INFOS, version compacte. Eventuellement fusionnable.                                             |
| `Footer.tsx`         | `CONTACT`                   | `src/data/contact.ts`                                             | NAP unifie. Source de verite pour Footer + page Contact + JSON-LD.                                          |
| Toutes les sections  | URL `wa.me/22994170139?...` | `src/lib/whatsapp.ts` (fonction `buildWhatsAppLink({ message })`) | Hardcode x4 actuellement. Une fonction centrale evite les divergences de copy + facilite l'ajout d'`utm_*`. |
| Toutes les sections  | `+229 94 17 01 39`          | `src/lib/site.ts` (constante `SITE_CONFIG.phone`)                 | NAP unique cf. cahier des charges section 9.                                                                |

### C.4 Routes Phase 2 a creer

Cahier des charges section 4.1 + 6.2. Files exacts :

```
src/app/
  layout.tsx                         # existe, a etendre pour fonts + analytics
  page.tsx                           # existe (Accueil)
  not-found.tsx                      # 404
  loading.tsx                        # squelette charge (optionnel mais recommande)
  sitemap.ts                         # genere sitemap.xml
  robots.ts                          # genere robots.txt
  (marketing)/
    carte/page.tsx
    ambiance/page.tsx
    a-propos/page.tsx
    contact/page.tsx
    reserver/page.tsx
    reserver/whatsapp/page.tsx       # variante A
    reserver/formulaire/page.tsx     # variante B
    mentions-legales/page.tsx
    confidentialite/page.tsx
  api/
    reservation/route.ts             # POST -> Resend
```

Le groupe de routes `(marketing)` permet plus tard d'introduire `(app)` pour un back-office ou un dashboard Phase 3 avec un layout dedie sans casser les URLs publiques.

### C.5 Layouts proposes

- `src/app/layout.tsx` : Root layout, charge `next/font` (cf. section H), `<html lang="fr">`, providers globaux, `Analytics`, `SpeedInsights`.
- `src/app/(marketing)/layout.tsx` : ajoute `<Header />`, `<Footer />`, `<FabWhatsApp />` autour des pages publiques. Permet de retirer la duplication actuelle du Header dans `src/app/page.tsx`.
- Plus tard : `src/app/(app)/layout.tsx` pour back-office Phase 3 (sidebar admin, garde d'auth).

### C.6 Metadata builders et helpers

Creer :

- `src/lib/seo.ts` : fonction `buildMetadata({ title, description, path, image })` qui produit un `Metadata` typed Next, avec defaults Open Graph + Twitter. Permet a chaque page de declarer `export const metadata = buildMetadata({...})`. Elimine les 9 duplications a venir.
- `src/lib/site.ts` : constante immuable `SITE_CONFIG` (nom, URL canonique, telephone, WhatsApp, adresse, horaires, lien GBP, lien Facebook, latitude / longitude, e-mail). Source de verite unique du NAP.
- `src/lib/whatsapp.ts` : fonction `buildWhatsAppLink({ message })`, et constantes `WHATSAPP_TEMPLATES` (`reservationDefault`, `evenementPrivatisation`, `apresVisiteRemerciement`).
- `src/lib/format.ts` : helpers de format (XOF, dates fr-FR, heures `08h00 - 21h00`).
- `src/lib/jsonld.ts` : helpers structured data (`Restaurant`, `LocalBusiness`) pour le SEO local.

### C.7 i18n - graine actuelle

Anticiper Phase 3 (version anglaise) en separant la copie en une couche commune avant meme d'ajouter `next-intl`. Format minimal recommande :

```
src/i18n/
  fr.ts        # export const fr = { ... } typed
  index.ts     # export type Dictionary = typeof fr; export const dict = fr;
```

Cela permet plus tard de passer en `next-intl` ou `react-intl` avec un import path stable. Pour le MVP, seules les copies repetees (CTA, microcopy, NAP labels) sont a extraire ; les titres uniques de chaque page peuvent rester en JSX.

---

## D. Hygiene des assets (`public/`)

### D.1 Inventaire actuel

```
public/
  fonts/
    NotoSans-Regular.ttf         504K
    NotoSans-Bold.ttf            504K
    NotoSerifDisplay-Regular.ttf 548K
    NotoSerifDisplay-Bold.ttf    556K
  images/le-maestro/
    maquette-hero-restaurant.webp     864K (image hero)
    maquette-ambiance-salle.webp      304K
    maquette-table-diner.webp         240K
    maquette-cocktail-lounge.webp     108K
    maquette-plat-table.webp          332K
    maquette-plat-grillade.webp       192K
    README.md
```

Total fonts : ~2,1 Mo. Total images : ~2,0 Mo. Aucune duplication detectee.

### D.2 Constats et actions

| Asset                                                             | Constat                                                                                                   | Action recommandee                                                                                                                          |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Polices TTF                                                       | Format `.ttf` = ~2 Mo non compresses. Trop lourd pour 4G beninois (cahier des charges 4.4 - LCP < 2,5 s). | **Convertir en `.woff2`** (gain ~70 %). Charger via `next/font/local` (cf. section H). Conserver une copie d'archive si besoin de fallback. |
| `maquette-hero-restaurant.webp` 864 Ko                            | Image hero plein ecran ; encore lourde meme en WebP.                                                      | Re-encoder a quality 78-82, max 1920px. Cible < 350 Ko. Generer aussi un placeholder blur via `next/image`.                                 |
| Toutes les `maquette-*`                                           | Visuels temporaires libres Unsplash (cf. `public/images/le-maestro/README.md`).                           | **A remplacer** par photos reelles (cf. shot list cahier des charges 8.4). Indispensable avant publication.                                 |
| `og-image.jpg`, `favicon.ico`, `apple-touch-icon.png`, `logo.svg` | **Manquants.** Bloquant pour le SEO et le partage social.                                                 | Creer un kit minimal avant mise en prod. Voir Annexe C, etape 8.                                                                            |

### D.3 Convention de nommage

Le README assets impose deja `lemaestro-[categorie]-[slug]-[index].webp`. Le code actuel utilise `maquette-*` (legitime tant que ce sont des placeholders). **Action** : a la livraison des photos reelles, renommer en `lemaestro-<categorie>-<slug>-<index>.webp` puis mettre a jour les imports `src/data/dishes.ts`. Les sous-dossiers `public/images/le-maestro/<categorie>/` (ex. `plats/`, `ambiance/`, `evenements/`) ameliorent le rangement quand on passe a 20+ photos.

### D.4 Icones - reste sur lucide

Conserver `lucide-react`, ne pas introduire `react-icons`, `@radix-ui/react-icons`, `phosphor-icons`, ni un sprite SVG maison. Le tree-shaking de lucide est correct avec Next 15 + Turbopack tant qu'on importe nominativement (`import { Clock } from "lucide-react"` deja respecte).

---

## E. Hygiene de la documentation (`docs/`)

### E.1 Etat actuel

- `docs/phase-1/` : 9 livrables Phase 1 + dossier `mockups/` (HTML statiques) + `wireframes/LO_FI.md` + `figma/`.
- `docs/phase-2/` : cahier des charges (md + docx) + diagrammes Mermaid (sitemap, flux WhatsApp, flux formulaire).
- Aucun `docs/README.md` racine. Lecteur externe doit deviner par ou commencer.

### E.2 Recommandations

1. **Creer `docs/README.md` racine** avec un sommaire :
   - Documents **client** (livres au proprietaire) : `phase-2/cahier-des-charges.md`, `phase-2/cahier-des-charges.docx`, `phase-1/01-kickoff-owner-checklist.md`, `phase-1/09-owner-review-checklist.md`.
   - Documents **internes** (equipe technique) : audit Facebook, benchmark, diagnostic, IA, design system, brief photo, handoff, frame inventory.
   - Documents **vivants** : la prochaine version du cahier des charges, ce present audit, futur changelog.
2. **Marquer chaque document Phase 1 en en-tete** d'un encart "Audience : interne / client" pour eviter qu'un fichier de recherche sorte par erreur.
3. **`docs/phase-1/mockups/*.html`** : conserver tant que Phase 2 n'est pas livree (reference visuelle utile aux developpeurs). Apres mise en prod, **archiver** dans `docs/archive/phase-1-mockups/` ou retirer du depot et stocker dans Drive equipe. Cela allege le diff de futurs PRs.
4. **`docs/phase-2/assets/*.mmd` + `*.png`** : conserver. Les Mermaid sources doivent rester pour regenerer (`puppeteer.json` est l'outil de rendu).
5. **Creer `docs/CONTRIBUTING.md`** plus tard quand un 2e dev arrive (commit conventions, workflow PR, lint pre-PR).
6. **Creer `docs/ARCHITECTURE.md`** apres Sprint 1 pour formaliser la structure `src/` cible (annexe B du present audit).

---

## F. Feuille de route de scalabilite (Phase 3)

Le cahier des charges section 4.4 liste **5 features post-MVP** : creneaux, back-office, SMS, paiement, version anglaise. Chacune doit avoir un **siege architectural** preexistant pour eviter une refonte. La regle d'or : "fais le strict minimum aujourd'hui, mais laisse la couture visible".

### F.1 Reservation par creneaux (et lien admin)

- Aujourd'hui : variante B du formulaire envoie un e-mail via Resend (cahier des charges 5.6).
- Demain : table `reservations` en base, slot manager, gestion overbooking.
- **Couture a poser maintenant** :
  - Encapsuler tout l'envoi dans `src/lib/reservations.ts` exposant un `createReservation(input: ReservationInput): Promise<ReservationResult>`.
  - Phase 2 : l'implementation appelle Resend et renvoie un id genere cote serveur.
  - Phase 3 : l'implementation ecrit en base, calcule le slot et envoie une confirmation. La page reserver n'est **pas** modifiee.
  - Definir `ReservationInput` via Zod dans `src/lib/schemas/reservation.ts`. Le formulaire client utilise le **meme** schema (validation cote serveur + cote client).

### F.2 Back-office d'administration

- Aujourd'hui : aucun.
- Demain : interface admin pour lire reservations + editer carte + uploader galerie.
- **Couture** :
  - Anticiper le groupe de routes `(app)/admin/` (vide aujourd'hui).
  - Provider d'auth recommande : Clerk ou NextAuth (Auth.js). Aucune installation aujourd'hui.
  - Tous les "ecrits" doivent passer par `src/lib/repositories/*.ts` (`reservationsRepository`, `dishesRepository`). En Phase 2 : ces fonctions lisent les `data/*.ts` statiques. En Phase 3 : elles tapent Supabase / Postgres / Sanity. Le composant ne saura pas que la source a change.

### F.3 SMS automatiques

- Demain : envoi SMS 24h avant la reservation + post-visite (lien avis Google).
- **Couture** : abstraire `src/lib/notifications.ts` avec une interface `Notifier` qui aujourd'hui parle Resend (e-mail) et demain ajoutera Twilio / Nexmo / Orange Bj. Aucun changement consommateur.

### F.4 Paiement en ligne ou acompte

- Demain : acompte CB / Mobile Money pour evenements.
- **Couture** : ne rien faire de premature. La page `evenements` pourrait au mieux exposer un CTA "Reserver un evenement" qui ouvre WhatsApp. Choisir le provider (Stripe, Kkiapay, FedaPay) **avec le proprietaire** seulement quand le besoin est confirme. Pas d'over-engineering aujourd'hui.

### F.5 Version anglaise (i18n)

- Demain : EN complet.
- **Couture** :
  - Centraliser la copy reutilisee dans `src/i18n/fr.ts` (cf. section C.7).
  - Garder les `<Link href="/carte">` ; quand on activera `next-intl`, on switchera en `<Link href={`/${locale}/carte`}>` via un helper.
  - Penser `metadataBase` et `alternates.languages` dans `src/lib/seo.ts`.
  - Forme cible d'un dictionnaire :

```ts
export const fr = {
  nav: {
    carte: "Carte",
    ambiance: "Ambiance",
    reserver: "Réserver",
    contact: "Contact",
  },
  cta: {
    whatsapp: "Réserver sur WhatsApp",
    appeler: "Appeler",
    itineraire: "Itinéraire",
  },
  hero: {
    overline: "Restaurant lounge à Abomey-Calavi",
    tagline: "Cuisine généreuse. Ambiance élégante. Bons moments à partager.",
  },
  // ...
} as const;

export type Dictionary = typeof fr;
```

### F.6 CMS pour menu et galerie

- Demain : back-office ou Sanity / Strapi / Decap.
- **Couture** :
  - Toute donnee de page transite **uniquement** par `src/data/*.ts` (typed). Aucun composant n'utilise `fetch` au top-level (les hooks `use cache` Phase 3 prendront le relais).
  - Quand un CMS est integre, on transforme `src/data/dishes.ts` en `export async function getDishes() { return cms.fetch(...) }`. Le composant page passe en server component et `await getDishes()`. Aucun consommateur ne change.

### F.7 Observabilite

- Cahier des charges 6.4 mentionne Plausible ou Vercel Web Analytics. Ajouter `@vercel/analytics` et `@vercel/speed-insights` (P1, cf. section A.2) couvre les besoins MVP sans effort. Plausible pourra etre ajoute plus tard pour des dashboards plus parlants ; il est self-host friendly si le RGPD-light l'exige.

---

## G. CI/CD

### G.1 Etat actuel

- Pas de pipeline CI declare.
- Pas de script `typecheck` dans `package.json` (=> `next dev` ne tape pas TS strict, `next build` le fait mais trop tard).
- Pas de check Lighthouse, pas de preview comment GitHub.

### G.2 Recommandations

#### G.2.1 Script `typecheck`

Ajouter dans `package.json` :

```json
"typecheck": "tsc --noEmit"
```

A executer en local avant chaque commit et obligatoirement en CI.

#### G.2.2 Pipeline GitHub Actions minimal

Fichier `.github/workflows/ci.yml` :

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm format:check
      - run: pnpm build
```

#### G.2.3 Vercel

- Vercel installe gere automatiquement les previews par PR si le repo est lie au projet.
- Activer le commentaire de deploiement de PR (parametre du projet Vercel).
- Branche `main` protegee (regle GitHub : require status check `quality` + 1 review apres ouverture aux contributions).
- Variables d'environnement dans Vercel : `RESEND_API_KEY`, `NEXT_PUBLIC_GBP_PLACE_ID`, eventuellement `NEXT_PUBLIC_SITE_URL`. **Ne jamais les commiter en clair.**

#### G.2.4 Bonus (post-Sprint 1)

- Lighthouse CI sur preview pour vivre les budgets (LCP, CLS, INP) du cahier des charges 6.5.
- Dependabot ou Renovate Bot config minimale (1 ouverture / semaine, group minor).

---

## H. Performance - quick wins

### H.1 Polices via `next/font/local`

Aujourd'hui : `@font-face` brut dans `globals.css` qui pointe vers `/fonts/*.ttf` (~2 Mo). Le navigateur charge tout meme si une page n'utilise qu'un poids. Le cahier des charges 6.5 vise LCP < 2,5 s sur 4G ; ces 2 Mo sont un risque majeur.

**Action** :

1. Convertir les TTF en WOFF2 (`woff2_compress` ou Glyphhanger).
2. Bouger l'import vers `src/app/layout.tsx` :

```tsx
import localFont from "next/font/local";

const display = localFont({
  src: [
    { path: "../../public/fonts/NotoSerifDisplay-Regular.woff2", weight: "400" },
    { path: "../../public/fonts/NotoSerifDisplay-Bold.woff2", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "../../public/fonts/NotoSans-Regular.woff2", weight: "400" },
    { path: "../../public/fonts/NotoSans-Bold.woff2", weight: "700" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
```

3. Retirer les blocs `@font-face` de `globals.css`. Garder `--font-display` et `--font-sans` mais leur valeur sera ecrasee par les variables generees par `next/font` (pas d'effort supplementaire).

Gain attendu : reduction LCP de ~600 ms a 1 s sur 4G, preload automatique, format WOFF2 ~70 % plus leger, plus de FOUT visible.

### H.2 `next/image`

Verifie. Toutes les images de la page actuelle utilisent `next/image` avec `fill` + `sizes`. `priority` est present **uniquement** sur l'image hero (`src/components/landing/Hero.tsx` ligne 30). Conforme au cahier des charges 6.5.

Ameliorations residuelles :

- Ajouter `placeholder="blur"` + `blurDataURL` sur les images hero / ambiance pour stabiliser le CLS (cf. CLS < 0,1).
- Generer responsive sources : `next/image` le fait deja via `sizes`. Continuer.
- Pour la page **Carte** Phase 2 : passer toutes les images en `loading="lazy"` (defaut) et ne mettre `priority` sur aucune.

### H.3 Inventaire JS bundle

Le bundle est tres leger aujourd'hui (Next 15 + React 19 + lucide + cva + clsx + twMerge). Pas de chart lib, pas de carrousel, pas de motion lib. **Surveillance** : ne pas ajouter `framer-motion`, `swiper`, `gsap` au MVP. Si la galerie ambiance reclame un carousel, faire un slider CSS natif (`scroll-snap`).

### H.4 Cache Components / PPR (Next 16+)

Hors perimetre Phase 2 (on est en 15.1.6). A documenter dans la roadmap Phase 3 : la page Carte sera un excellent candidat a `use cache` + `cacheTag('dishes')` quand le CMS arrivera. Aucun travail aujourd'hui.

---

## Plan d'action chronologique

Format : effort S (< 2 h), M (1 jour), L (2-5 jours). Impact 1 (cosmetique) a 5 (debloque toute la Phase 3).

### Sprint 1 - "Foundation" (1 a 2 jours, 1 dev solo)

| #   | Action                                                                                                                                                         | Effort | Impact |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------ |
| 1   | Ajouter scripts `typecheck`, `format`, `format:check` dans `package.json`.                                                                                     | S      | 4      |
| 2   | Installer Prettier + `eslint-config-prettier` + `prettier-plugin-tailwindcss`. Ajouter `.prettierrc.json` et `.prettierignore`. Lancer `pnpm format` une fois. | S      | 4      |
| 3   | Durcir `tsconfig.json` (`noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `noImplicitOverride`, `forceConsistentCasingInFileNames`). Reparer les erreurs.    | M      | 5      |
| 4   | Durcir `eslint.config.mjs` (regles `react-hooks/exhaustive-deps`, `import/order`, Prettier last). Ajouter `eslint-plugin-import`.                              | S      | 3      |
| 5   | Installer `zod`. Creer `src/lib/schemas/reservation.ts`.                                                                                                       | S      | 5      |
| 6   | Installer `@vercel/analytics`, `@vercel/speed-insights`. Brancher dans `layout.tsx`.                                                                           | S      | 3      |
| 7   | Creer `src/lib/site.ts` (NAP unique), `src/lib/whatsapp.ts` (templates), `src/lib/seo.ts` (metadata builder).                                                  | M      | 5      |
| 8   | Extraire `DISHES`, `NAV`, `CONTACT`, `EXPERIENCE`, `QUICK_INFOS`, `DETAILS` vers `src/data/*.ts`.                                                              | M      | 5      |
| 9   | Ajouter `.github/workflows/ci.yml` (install / lint / typecheck / format / build).                                                                              | S      | 4      |

### Sprint 2 - "Architecture" (3 a 5 jours)

| #   | Action                                                                                                                                                                                                                                | Effort | Impact |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------ |
| 10  | Renommer `src/components/landing/` -> `src/components/layout/` (Header, Footer) + `src/components/sections/home/`. Mettre a jour `src/app/page.tsx`.                                                                                  | M      | 4      |
| 11  | Refactorer `globals.css` (renommer `--color-primary` en `--color-text-primary`, corriger `--radius-lg`, ajouter les commentaires de section). Mettre a jour les `var(...)` dans `src/components/ui/*` et `src/components/sections/*`. | M      | 3      |
| 12  | Migrer polices : convertir TTF en WOFF2, brancher `next/font/local`, supprimer les `@font-face` de `globals.css`.                                                                                                                     | M      | 5      |
| 13  | Re-encoder l'image hero (< 350 Ko), generer `blurDataURL`.                                                                                                                                                                            | S      | 3      |
| 14  | Creer le route group `(marketing)/` + `(marketing)/layout.tsx` (avec Header / Footer). Vider `src/app/page.tsx` de leur import.                                                                                                       | M      | 4      |
| 15  | Echafauder pages vides : `carte`, `ambiance`, `a-propos`, `contact`, `reserver`, `reserver/whatsapp`, `reserver/formulaire`, `mentions-legales`, `confidentialite`, `not-found.tsx`. Metadata par page via `buildMetadata`.           | L      | 5      |
| 16  | Creer `src/app/sitemap.ts`, `src/app/robots.ts`.                                                                                                                                                                                      | S      | 3      |
| 17  | Creer `src/lib/reservations.ts` (placeholder Resend), `src/app/api/reservation/route.ts`.                                                                                                                                             | M      | 5      |

### Sprint 3 - "Polish et observabilite" (2 a 3 jours)

| #   | Action                                                                                                                                  | Effort | Impact |
| --- | --------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------ |
| 18  | Remplacer toutes les photos `maquette-*` par photos reelles (depend du shoot). Renommer en `lemaestro-<categorie>-<slug>-<index>.webp`. | L      | 5      |
| 19  | Creer favicon + apple-touch-icon + og-image (1200x630) + logo SVG officiel.                                                             | M      | 4      |
| 20  | Creer `src/i18n/fr.ts` avec dictionnaire de copy reutilisee (CTA, microcopy, nav, NAP labels).                                          | M      | 4      |
| 21  | Creer `docs/README.md` index + marquer audience de chaque doc Phase 1. Archiver `docs/phase-1/mockups/` apres Phase 2.                  | S      | 2      |
| 22  | Ajouter `@next/third-parties` si Google Maps embed est retenu (page Contact).                                                           | S      | 2      |
| 23  | (Optionnel) Lighthouse CI sur previews Vercel + budget LCP < 2,5 s.                                                                     | M      | 3      |
| 24  | (Optionnel) Dependabot ou Renovate config.                                                                                              | S      | 2      |

### Decisions reportees (post-Sprint 3 ou Phase 3)

- Husky + lint-staged : a reactiver quand un 2e dev rejoint.
- pnpm workspace + monorepo : pas avant l'arrivee d'un projet admin.
- `next-intl` : a installer quand un 2e locale est officiellement valide par le proprietaire.
- Backend reservation (Supabase / Postgres) : declenche par la demande "creneaux" + admin.

---

## Annexes

### Annexe A - Inventaire complet de `public/`

| Fichier                                           | Taille   | Statut  | Action                                                                       |
| ------------------------------------------------- | -------- | ------- | ---------------------------------------------------------------------------- |
| `fonts/NotoSans-Regular.ttf`                      | 504K     | replace | Convertir en `.woff2`, charger via `next/font/local`.                        |
| `fonts/NotoSans-Bold.ttf`                         | 504K     | replace | Idem.                                                                        |
| `fonts/NotoSerifDisplay-Regular.ttf`              | 548K     | replace | Idem.                                                                        |
| `fonts/NotoSerifDisplay-Bold.ttf`                 | 556K     | replace | Idem.                                                                        |
| `images/le-maestro/maquette-hero-restaurant.webp` | 864K     | replace | Photo reelle + re-encoder a < 350K.                                          |
| `images/le-maestro/maquette-ambiance-salle.webp`  | 304K     | replace | Photo reelle.                                                                |
| `images/le-maestro/maquette-cocktail-lounge.webp` | 108K     | replace | Photo reelle.                                                                |
| `images/le-maestro/maquette-plat-grillade.webp`   | 192K     | replace | Photo reelle (plat signature).                                               |
| `images/le-maestro/maquette-plat-table.webp`      | 332K     | replace | Photo reelle (plat signature).                                               |
| `images/le-maestro/maquette-table-diner.webp`     | 240K     | replace | Photo reelle (ambiance table).                                               |
| `images/le-maestro/README.md`                     | 1,1K     | keep    | Maintenir : convention de nommage et statut placeholders.                    |
| `favicon.ico`                                     | manquant | add     | Generer (32x32 + 16x16).                                                     |
| `apple-touch-icon.png`                            | manquant | add     | 180x180.                                                                     |
| `og-image.jpg`                                    | manquant | add     | 1200x630, photo signature.                                                   |
| `logo.svg`                                        | manquant | add     | Logo vectoriel quand fourni par le proprietaire (cf. cahier des charges 14). |

### Annexe B - Arborescence cible `src/`

```
src/
  app/
    layout.tsx                        # next/font + Analytics
    page.tsx                          # accueil (compose les sections)
    not-found.tsx
    loading.tsx                       # optionnel
    sitemap.ts
    robots.ts
    api/
      reservation/route.ts
    (marketing)/
      layout.tsx                      # Header + FabWhatsApp + Footer
      carte/page.tsx
      ambiance/page.tsx
      a-propos/page.tsx
      contact/page.tsx
      reserver/
        page.tsx
        whatsapp/page.tsx
        formulaire/page.tsx
      mentions-legales/page.tsx
      confidentialite/page.tsx
  components/
    layout/
      Header.tsx
      Footer.tsx
      FabWhatsApp.tsx
    sections/
      home/
        Hero.tsx
        MenuHighlights.tsx
        Ambiance.tsx
        Reservation.tsx
        ExperienceBand.tsx
      carte/
        CarteFilters.tsx
        DishList.tsx
      contact/
        ContactCards.tsx
        MapEmbed.tsx
      reserver/
        ReservationForm.tsx           # ZodSchema-piloted
    common/
      DishCard.tsx
      Chip.tsx
    ui/
      button.tsx
      card.tsx
      input.tsx
      label.tsx
      select.tsx
      textarea.tsx                    # a creer en Sprint 2
      form-field.tsx                  # a creer en Sprint 2
  data/
    dishes.ts                         # source plats vedettes + carte
    nav.ts
    contact.ts                        # NAP unifie source pour Footer + JSON-LD
    contact-quick.ts                  # variante "Hero quick infos"
    contact-summary.ts                # variante "Reservation compact"
    experience.ts
  i18n/
    fr.ts
    index.ts                          # re-export, type Dictionary
  lib/
    utils.ts                          # cn() existant
    site.ts                           # SITE_CONFIG (NAP unique, URLs)
    seo.ts                            # buildMetadata({...})
    whatsapp.ts                       # buildWhatsAppLink + WHATSAPP_TEMPLATES
    format.ts                         # XOF, dates, heures
    jsonld.ts                         # Restaurant / LocalBusiness JSON-LD
    reservations.ts                   # createReservation (Resend aujourd'hui)
    notifications.ts                  # interface Notifier (e-mail / SMS plus tard)
    repositories/
      dishes.ts                       # lit data/ ; demain CMS
      reservations.ts                 # lit memoire ; demain DB
    schemas/
      reservation.ts                  # Zod schema partage client/serveur
    types/
      dish.ts
      contact.ts
      nav.ts
      reservation.ts
```

Cette arborescence est l'**objectif a 3 sprints**. On y arrive de maniere incrementale ; aucun fichier de l'arborescence actuelle n'est detruit.

### Annexe C - Script de migration suggere (a executer plus tard, ne pas lancer maintenant)

> Sequence ordonnee. Chaque etape peut etre un commit dedie. Tester l'app entre chaque etape avec `pnpm dev` et `pnpm build`.

```bash
# 0. Setup
cd /home/romaric/Documents/Projet_JS/EL_Maestro_Restaurant
git checkout -b chore/hygiene-sprint-1

# 1. Scripts package.json
# Editer package.json -> ajouter "typecheck", "format", "format:check"

# 2. Prettier
pnpm add -D prettier eslint-config-prettier prettier-plugin-tailwindcss
# Creer .prettierrc.json + .prettierignore (voir section B.4)
pnpm exec prettier --write .

# 3. ESLint plugin-import
pnpm add -D eslint-plugin-import
# Editer eslint.config.mjs (voir section B.1)

# 4. TypeScript strict
# Editer tsconfig.json (voir section B.2)
pnpm typecheck
# Corriger les erreurs (probables sur DISHES.find, etc.)

# 5. Dependances P0/P1
pnpm add zod resend @vercel/analytics @vercel/speed-insights

# 6. Lib bedrock
# Creer src/lib/site.ts, src/lib/whatsapp.ts, src/lib/seo.ts, src/lib/format.ts
# Brancher Analytics + SpeedInsights dans src/app/layout.tsx

# 7. Extraction donnees
mkdir -p src/data src/lib/types
# Migrer NAV, DISHES, EXPERIENCE, QUICK_INFOS, DETAILS, CONTACT
# Mettre a jour les imports dans src/components/landing/*.tsx

# 8. CI
mkdir -p .github/workflows
# Ajouter .github/workflows/ci.yml (voir section G.2.2)

# 9. Sprint 2 - structure
git checkout -b chore/hygiene-sprint-2
mkdir -p src/components/layout src/components/sections/home src/components/common
git mv src/components/landing/Header.tsx src/components/layout/Header.tsx
git mv src/components/landing/Footer.tsx src/components/layout/Footer.tsx
git mv src/components/landing/Hero.tsx src/components/sections/home/Hero.tsx
git mv src/components/landing/MenuHighlights.tsx src/components/sections/home/MenuHighlights.tsx
git mv src/components/landing/Ambiance.tsx src/components/sections/home/Ambiance.tsx
git mv src/components/landing/Reservation.tsx src/components/sections/home/Reservation.tsx
rmdir src/components/landing
# Mettre a jour les imports dans src/app/page.tsx

# 10. globals.css refactor (rename tokens)
# Editer src/app/globals.css + grep/replace var(--color-primary) -> var(--color-text-primary)

# 11. Fonts via next/font
# Convertir TTF -> WOFF2 (woff2_compress public/fonts/*.ttf)
# Editer src/app/layout.tsx (voir section H.1)
# Retirer les @font-face de globals.css

# 12. Routes (marketing)
mkdir -p "src/app/(marketing)"
mv src/app/page.tsx "src/app/(marketing)/page.tsx"  # ou refactorer pour layout dedie
# Creer (marketing)/layout.tsx
# Creer pages vides : carte, ambiance, a-propos, contact, reserver/*, mentions-legales, confidentialite
# Creer src/app/not-found.tsx
# Creer src/app/sitemap.ts et src/app/robots.ts

# 13. Reservation API stub
mkdir -p src/app/api/reservation src/lib/schemas src/lib/repositories
# Creer src/lib/schemas/reservation.ts (Zod)
# Creer src/lib/reservations.ts (createReservation)
# Creer src/app/api/reservation/route.ts (POST -> createReservation)

# 14. Sprint 3 - polish
git checkout -b chore/hygiene-sprint-3
# Remplacer photos reelles, renommer en lemaestro-*-*-*.webp
# Ajouter favicon, og-image, apple-touch-icon
# Creer src/i18n/fr.ts + index.ts
# Creer docs/README.md
# Archiver docs/phase-1/mockups -> docs/archive/phase-1-mockups (ou retirer)
```

---

## Bloquages identifies

- **Hypotheses NAP a confirmer** (telephone, horaires, raison sociale, RCCM). Sans ces donnees, `src/lib/site.ts` ne peut etre fige. Voir cahier des charges 14.
- **Logo vectoriel** non fourni : impossible de creer `logo.svg` ni le favicon definitif.
- **Carte PDF** non fournie : impossible de creer le lien telechargement sur la future page `carte`.
- **Choix Resend vs Formspree** non arbitre : le code peut etre ecrit avec une abstraction (`src/lib/notifications.ts`), mais la mise en prod du formulaire attend l'arbitrage.
- **Photoshoot** non realise : les 6 images placeholder restent en prod jusqu'au shoot (cahier des charges 8.4).

Aucun de ces points ne bloque le nettoyage hygiene / scalabilite : ils bloquent uniquement le go-live.

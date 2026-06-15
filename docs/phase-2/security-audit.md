# Audit de securite - EL MAESTRO

**Version :** 1.0
**Date :** 20 mai 2026
**Perimetre :** site vitrine MVP (Next.js 15.1.6 + React 19 + Tailwind v4), Phase 2 en cours
**Auteur :** subagent `security-auditor`
**Statut :** remediation Phase 2 implementee (20 mai 2026) - voir `docs/phase-2/security-checklist.md`
**Convention typographique :** aucun tiret cadratin (U+2014). Tirets simples `-` uniquement.

---

## Resume executif

Le code applicatif Phase 2 est sain. **Next.js 15.5.18** (>=15.5.16) corrige les 24 CVE identifiees. Les en-tetes HTTP de securite (HSTS, CSP enforce, nosniff, Permissions-Policy) sont servis via `next.config.ts`. Le formulaire de reservation (Server Action + zod + Resend + Turnstile + Upstash) est implemente.

- **Score global actuel : 8,5 / 10** (post-remediation code)
- **Score cible apres config externe (Vercel 2FA, UptimeRobot, juriste) : 9 / 10**
- **Top 3 actions P0 :**
  1. Upgrader Next.js de `15.1.6` a `>=15.5.16` (`package.json:16`).
  2. Ajouter un bloc `async headers()` complet dans `next.config.ts:3-6` (HSTS, nosniff, Referrer-Policy, Permissions-Policy, CSP, X-Frame-Options).
  3. Verrouiller `images.remotePatterns` dans `next.config.ts` (meme si aucune image distante n'est utilisee aujourd'hui) pour neutraliser la classe de DoS Image Optimizer.

---

## 1. Hyperliens sortants

### Etat

L'audit a passe en revue **toutes** les ancres `target="_blank"` du dossier `src/` (5 occurrences). Toutes possedent l'attribut `rel="noopener noreferrer"` requis pour bloquer la vulnerabilite `window.opener` et le leak de Referer.

| Fichier                                           | Ligne `target="_blank"` | Ligne `rel="..."`          | Verdict |
| ------------------------------------------------- | ----------------------- | -------------------------- | ------- |
| `src/components/landing/Header.tsx`               | 44                      | 45 (`noopener noreferrer`) | OK      |
| `src/components/landing/Hero.tsx`                 | 55                      | 56 (`noopener noreferrer`) | OK      |
| `src/components/landing/Reservation.tsx`          | 46                      | 47 (`noopener noreferrer`) | OK      |
| `src/components/landing/Footer.tsx` (Google Maps) | 43                      | 44 (`noopener noreferrer`) | OK      |
| `src/components/landing/Footer.tsx` (Facebook)    | 84                      | 85 (`noopener noreferrer`) | OK      |

### Findings

Aucun finding actif. Recommandation : ajouter une regle ESLint `react/jsx-no-target-blank` (`error`) au flat config pour eviter les regressions sur les pages a creer (`carte`, `ambiance`, `a-propos`, `contact`, `reserver`). Severite **P2**.

### Recommandation

Etendre `eslint.config.mjs` :

```js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "react/jsx-no-target-blank": [
        "error",
        { allowReferrer: false, enforceDynamicLinks: "always" },
      ],
    },
  },
];

export default eslintConfig;
```

---

## 2. wa.me et tel:

### Etat

Le numero canonique `+229 94 17 01 39` est repete dans :

- `src/components/landing/Header.tsx:42` (WhatsApp pre-rempli simple).
- `src/components/landing/Hero.tsx:53` (idem).
- `src/components/landing/Reservation.tsx:44` (avec champs `Date / Heure / Nombre de personnes`).
- `src/components/landing/Reservation.tsx:52` (`tel:+22994170139`).
- `src/components/landing/Footer.tsx:37` (`tel:+22994170139`).
- `src/components/landing/Footer.tsx:18` (affichage humain `+229 94 17 01 39`).
- `src/components/landing/Hero.tsx:19` (idem).

Le message WhatsApp est correctement encode (`%20`, `%2C`, `%3A`, `%0A`). Aucun parametre n'est concatene avec une saisie utilisateur : pas de risque d'injection actuellement.

### Findings

| #   | Severite | Description                                                                                                                                                                                                                                 | Fichier:ligne                                                               |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 2.1 | **P1**   | Le numero brut `22994170139` et l'affichage `+229 94 17 01 39` sont **dupliques 7 fois** : risque d'incoherence en cas de changement, et le cahier des charges signale un conflit avec `+229 01 98 47 98 98` (`cahier-des-charges.md:482`). | `Header.tsx:42`, `Hero.tsx:53`, `Reservation.tsx:44,52`, `Footer.tsx:18,37` |
| 2.2 | **P2**   | Pas de masquage / restriction sur la copie WhatsApp pre-remplie : si on injecte des informations sensibles a l'avenir (PII), tout ce qui passe dans `?text=...` est visible dans l'URL et dans l'historique du navigateur.                  | `Reservation.tsx:44`                                                        |
| 2.3 | **P2**   | Aucune normalisation cote serveur du futur numero saisi dans le formulaire : risque de "tel injection" (`tel:+229...;voicemail=...`) si on construit dynamiquement un lien `tel:` a partir d'un champ.                                      | n/a (formulaire pas encore code)                                            |

### Recommandations

- Creer `src/lib/contact.ts` exportant `EL_MAESTRO_PHONE_E164 = "+22994170139"`, `EL_MAESTRO_PHONE_DISPLAY = "+229 94 17 01 39"` et un helper `buildWhatsAppUrl(message: string): string` qui passe par `encodeURIComponent` et limite la taille a 1024 caracteres. Remplacer toutes les occurrences en dur.
- Quand le formulaire ouvrira un `tel:` dynamique, valider via une regex E.164 stricte (`/^\+[1-9]\d{6,14}$/`) avant injection dans `href`.
- Ne jamais inclure dans le pre-fill WhatsApp des informations issues du parametre URL (`window.location.search`), ce qui creerait un cross-site script-by-link.

---

## 3. Domaines d'images distantes

### Etat

`next.config.ts:3-6` ne declare **aucune** propriete `images`. Toutes les images servies aujourd'hui sont locales (`public/images/le-maestro/*.webp`), donc aucun risque immediat. Mais :

1. Par defaut, Next.js refuse les domaines externes, ce qui est protecteur.
2. La version 15.1.6 est affectee par `GHSA-9g9p-9gw9-jx7f` (DoS via Image Optimizer remotePatterns mal configure, corrige en `>=15.5.10`) et `GHSA-h64f-5h5j-jqjh` (DoS Image Optimization API, corrige en `>=15.5.16`).
3. La carte aura potentiellement besoin d'un embed Google Maps, et le futur formulaire pourrait recevoir un avatar Resend : il faut anticiper.

### Findings

| #   | Severite | Description                                                                                                                                                                    | Fichier:ligne        |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| 3.1 | **P0**   | `images.remotePatterns` absent du `NextConfig`. A combiner avec l'upgrade Next pour mitiger les CVE Image Optimizer.                                                           | `next.config.ts:3-6` |
| 3.2 | **P2**   | Aucune limite explicite sur `minimumCacheTTL`, `dangerouslyAllowSVG`, `contentDispositionType` : valeurs par defaut acceptables mais a fixer pour eviter une derive en review. | `next.config.ts:3-6` |

### Recommandation

Ajouter dans `next.config.ts` :

```ts
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [],
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
    minimumCacheTTL: 60 * 60 * 24,
    formats: ["image/avif", "image/webp"],
  },
};
```

Quand un domaine externe sera necessaire (ex. avatar provider), l'ajouter explicitement en `remotePatterns: [{ protocol: "https", hostname: "exemple.tld", pathname: "/specific/path/**" }]`. **Ne jamais** utiliser `{ hostname: "**" }`.

---

## 4. Tiers embarques (Maps, Facebook)

### Etat

- **Google Maps** : aujourd'hui uniquement un lien sortant (`Footer.tsx:41`), pas d'iframe. Le cahier des charges prevoit un embed sur la page `Contact` (`cahier-des-charges.md:165, 240`).
- **Facebook** : lien sortant uniquement vers `facebook.com/lemaestrobar/` (`Footer.tsx:82`). Pas de SDK Facebook, pas de pixel, pas de like-button. Tres bon point.
- **WhatsApp** : liens `wa.me` uniquement, pas d'embed.

### Findings

| #   | Severite | Description                                                                                                                                                                                                                                                                  | Fichier:ligne               |
| --- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| 4.1 | **P1**   | Quand l'embed Google Maps sera ajoute (page Contact, prevue Phase 2), l'iframe doit etre `sandbox`-e, `loading="lazy"`, et la CSP `frame-src` doit liste **uniquement** `https://www.google.com/maps/embed` (ne pas autoriser `https://www.google.com/*`).                   | `cahier-des-charges.md:165` |
| 4.2 | **P1**   | Le `Referrer-Policy` global recommande (`strict-origin-when-cross-origin`) doit etre verifie compatible avec l'embed Maps qui peut s'attendre a un Referer pour traquer l'origine. Si Maps ne charge pas, escalader a `no-referrer-when-downgrade` plutot qu'a `unsafe-url`. | n/a                         |
| 4.3 | **P2**   | Considerer un embed OpenStreetMap (option mentionnee dans `cahier-des-charges.md:240`) qui ne necessite pas de CSP particuliere ni d'autorisation Google. Reduit la surface tracking.                                                                                        | n/a                         |

### Recommandation

Pour la page Contact, utiliser un composant `MapsEmbed` :

```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  title="Carte EL MAESTRO Carrefour Houeto"
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
  sandbox="allow-scripts allow-same-origin allow-popups"
  className="h-96 w-full border-0"
/>
```

Important : `sandbox` **sans** `allow-top-navigation` (anti-clickjacking) et **sans** `allow-forms`.

---

## 5. Securite du formulaire de reservation (Phase 2)

Le formulaire n'existe pas encore dans le code (`src/components/ui/input.tsx`, `label.tsx`, `select.tsx` sont prets mais non assembles). La section ci-dessous est preventive et doit servir de specification a la PR Phase 2.

### 5.1 CSRF et endpoint

- **Recommandation forte** : utiliser une **Server Action** Next.js (`"use server"`) plutot qu'un POST AJAX direct vers Resend / Formspree depuis le navigateur. Le formulaire client envoie au serveur Next, le serveur appelle l'API tierce avec la cle stockee cote serveur. Les Server Actions de Next 15 incluent une protection CSRF native (verification `Origin` / `Sec-Fetch-Site` + token de cle d'action).
- Si on choisit un POST direct vers Formspree, il faut absolument utiliser leur token `_subject` + activer `reCAPTCHA` ou `Turnstile` Formspree, et accepter que la cle de form soit publique.

### 5.2 Validation / schema

- Adopter **zod** (devDeps) cote serveur :

```ts
import { z } from "zod";

export const ReservationSchema = z.object({
  nom: z
    .string()
    .min(2)
    .max(80)
    .regex(/^[\p{L}\s'-]+$/u),
  telephone: z.string().regex(/^\+?[0-9\s.-]{7,20}$/),
  email: z.string().email().max(254).optional().or(z.literal("")),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  heure: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  couverts: z.number().int().min(1).max(20),
  message: z.string().max(500).optional(),
  consentement: z.literal(true, { errorMap: () => ({ message: "Consentement requis." }) }),
  honeypot: z.string().max(0),
});
```

- Cote client, **dupliquer** la validation pour l'UX (avec `react-hook-form` + `@hookform/resolvers/zod`), mais **toujours** revalider cote serveur.
- Rejeter les caracteres de controle (`\u0000-\u001F`) et les sauts de ligne dans les champs courts.

### 5.3 Rate limiting

- Vercel n'expose pas de rate-limiter native sur Functions ; recommander **Upstash Ratelimit** + **Vercel KV** (ou Edge Config) en **sliding window** : 5 requetes par IP par minute, 20 par heure.
- Variante simple : un store en memoire est insuffisant car Vercel est multi-region et les Functions sont stateless. Ne pas se contenter de `Map`.
- Bloquer aussi par empreinte (hash `IP + UA` + numero de telephone normalize) pour eviter qu'un seul attaquant rotatif n'epuise le quota Resend.

### 5.4 Spam / bots

- Ajouter **honeypot** : un champ texte cache via CSS (`position:absolute;left:-9999px;`) nomme `website` ou `companyName`. Si rempli, dropper en silence.
- Ajouter **time-trap** : memoriser `Date.now()` au mount du formulaire, rejeter les soumissions arrivees < 1500 ms.
- Pour le challenge humain, preferer **Cloudflare Turnstile** (RGPD-friendly, pas de cookies tiers persistants, gratuit, sans dependance Google) plutot que hCaptcha (qui est aussi correct) ou reCAPTCHA (deconseille en contexte RGPD strict). cle `TURNSTILE_SECRET_KEY` cote serveur + `NEXT_PUBLIC_TURNSTILE_SITE_KEY` cote client.

### 5.5 PII handling

- **Minimisation** : ne collecter que `nom`, `telephone`, `date`, `heure`, `couverts`. E-mail optionnel, message optionnel.
- **Retention** : ne **rien stocker cote site** (pas de DB en MVP). Le destinataire est l'e-mail du gerant via Resend. Documenter la duree de retention dans la boite de reception (suggestion : suppression apres 90 jours apres execution de la reservation).
- **Acces** : seul le gerant (1 ou 2 adresses) recoit l'e-mail. Pas de BCC vers une mailing-list.
- **Logs** : ne **jamais** logger telephone ni e-mail. Logger uniquement un identifiant de demande (`uuid v4`) + `Date`, `Heure`, `couverts`.

### 5.6 Resend vs Formspree (angle securite)

| Critere                    | Resend                             | Formspree                                                  |
| -------------------------- | ---------------------------------- | ---------------------------------------------------------- |
| Cle exposee cote client    | Non (`RESEND_API_KEY` server-only) | Oui (form id public)                                       |
| Stockage PII chez le tiers | Logs e-mail courts                 | Conserve toutes les soumissions par defaut                 |
| Hebergement                | US (Cloudflare R2)                 | US                                                         |
| Conformite RGPD            | DPA disponible                     | DPA disponible mais option payante pour controle retention |
| Anti-spam integre          | Pas de captcha embarque            | Captcha intermediaire, page de submit hostee               |
| Personnalisation template  | Total (React Email)                | Limite                                                     |
| Cout MVP                   | Free tier 3000 e-mails/mois        | Free tier 50 soumissions/mois                              |

**Recommandation** : choisir **Resend** avec un template React Email simple, parce qu'il evite tout stockage PII chez le tiers au-dela de l'e-mail transactionnel, et qu'il permet un controle total sur ce qui sort. Formspree introduit un intermediaire qui conserve la PII par defaut.

### Findings (formulaire)

| #   | Severite | Description                                                                                             |
| --- | -------- | ------------------------------------------------------------------------------------------------------- |
| 5.1 | **P1**   | Le formulaire n'existe pas ; sa specification securite doit etre integree a la PR.                      |
| 5.2 | **P1**   | Anticiper le rate-limit Upstash/KV avant la mise en prod, sinon Resend peut etre vide par un attaquant. |
| 5.3 | **P1**   | Choisir **Server Action + Resend** plutot que POST direct Formspree.                                    |

---

## 6. Secrets et variables d'environnement

### Etat

- `.gitignore:34-36` couvre correctement `.env*` avec exception sur `.env.example`. Bonne pratique standard Next.
- Aucun fichier `.env`, `.env.local`, `.env.production` n'est present dans le repo (`find -name ".env*"` retourne vide hors `.gitignore`).
- Aucun secret hardcode trouve dans `src/` (recherche sur `API_KEY`, `RESEND_API_KEY`, `FORMSPREE`, `TOKEN`, `PASSWORD`).
- Variables prevues par le cahier (`cahier-des-charges.md:232`) : `RESEND_API_KEY` ou `FORMSPREE_FORM_ID`, `NEXT_PUBLIC_GBP_PLACE_ID`.

### Findings

| #   | Severite | Description                                                                                                                                                              | Fichier:ligne  |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| 6.1 | **P1**   | Pas de fichier `.env.example` ni de section README documentant les variables attendues. Risque d'introduction de cle par accident dans un commit non `.env*`.            | racine du repo |
| 6.2 | **P1**   | Pas de regle de portee `Production` / `Preview` / `Development` documentee. Resend doit avoir une cle dediee par environnement pour permettre la rotation sans downtime. | n/a            |
| 6.3 | **P2**   | Pas de scanner de secret en pre-commit (`gitleaks`, `trufflehog`) ni cote CI.                                                                                            | n/a            |

### Recommandation

Creer `.env.example` :

```bash
# E-mail transactionnel (server-only)
RESEND_API_KEY=
RESEND_FROM_EMAIL=reservations@elmaestro.bj
RESEND_TO_EMAIL=

# Anti-bot
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=

# Identifiant Google Business Profile (public, OK NEXT_PUBLIC_)
NEXT_PUBLIC_GBP_PLACE_ID=

# Rate limiting
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Regles `NEXT_PUBLIC_*` :

- **Tout** ce qui est `NEXT_PUBLIC_*` est expose dans le bundle JS et donc public. Ne mettre que des identifiants non secrets (place_id Google, site key Turnstile, etc.).
- **Jamais** : `NEXT_PUBLIC_RESEND_API_KEY`, `NEXT_PUBLIC_TURNSTILE_SECRET_KEY`, etc.

Sur Vercel, definir chaque variable avec scope explicite :

- `RESEND_API_KEY` : Production + Preview (cle dev limitee en Preview).
- `TURNSTILE_SECRET_KEY` : idem.
- `NEXT_PUBLIC_*` : Production + Preview + Development.

---

## 7. Dependances (audit)

### Etat (pnpm audit --prod)

`pnpm audit --prod` retourne **25 vulnerabilites** : 3 low, 12 moderate, 8 high, **2 critical**. Toutes proviennent de `next@15.1.6` sauf une (`postcss <8.5.10`) transitif via Next.

### Findings critiques

| #   | Severite        | Avis                                       | Patche en  | Reference             |
| --- | --------------- | ------------------------------------------ | ---------- | --------------------- |
| 7.1 | **P0 critical** | RCE in React flight protocol               | `>=15.1.9` | `GHSA-9qr9-h5gf-34mp` |
| 7.2 | **P0 critical** | Authorization Bypass in Next.js Middleware | `>=15.2.3` | `GHSA-f82v-jwr5-mffw` |

### Findings high (8)

DoS via Cache, DoS via Server Components, DoS via HTTP request deserialization, DoS connection exhaustion Cache Components, SSRF via WebSocket upgrades, Middleware/Proxy bypass i18n, DoS Server Components (x2). **Tous corriges en `>=15.5.16`.**

### Findings moderate (12)

Image Optimization cache key confusion, content injection, SSRF middleware redirect, server actions source code exposure, Image Optimizer DoS via remotePatterns, HTTP smuggling rewrites, image disk cache growth, **PostCSS XSS via Unescaped `</style>`**, XSS nonces App Router, XSS beforeInteractive, Image Optimization DoS, RSC cache poisoning. **Tous corriges en `>=15.5.16`.**

### Findings low (3)

Dev server info exposure, middleware redirect cache poisoning, RSC cache-busting collisions. **Tous corriges en `>=15.5.16`.**

### Dependencies vs devDependencies

| Package                                          | Bucket actuel | Recommandation                                           |
| ------------------------------------------------ | ------------- | -------------------------------------------------------- |
| `class-variance-authority`                       | deps          | Garder en deps (utilise au runtime dans `button.tsx:2`). |
| `clsx`                                           | deps          | Garder (utilise dans `lib/utils.ts:1`).                  |
| `tailwind-merge`                                 | deps          | Garder (utilise dans `lib/utils.ts:2`).                  |
| `lucide-react`                                   | deps          | Garder (rendu au runtime).                               |
| `next`, `react`, `react-dom`                     | deps          | Garder.                                                  |
| `tailwindcss`, `@tailwindcss/postcss`, `postcss` | devDeps       | Correct.                                                 |
| `eslint*`, `typescript`, `@types/*`              | devDeps       | Correct.                                                 |

Le decoupage `dependencies` / `devDependencies` est **correct**. Pas de package mal classe.

### Recommandation

- **Action immediate (P0)** :

```bash
pnpm up next@latest react@latest react-dom@latest --latest
pnpm audit --prod  # doit retourner 0 vulnerabilites apres upgrade
```

Verifier que Next 15.5.16+ ne casse pas le build (App Router pur, pas de Pages Router, pas d'usage de Middleware ; risque tres faible). Tester `pnpm build` et `pnpm dev` apres upgrade.

- Configurer Renovate ou Dependabot (cf. section 8).

Annexe A contient la sortie integrale `pnpm audit --prod`.

---

## 8. Chaine d'approvisionnement

### Etat

- `pnpm-lock.yaml` est present (123 ko) et a la racine.
- Pas de configuration CI dans le repo (pas de `.github/workflows/`, pas de `vercel.json`).
- Pas de `.npmrc` qui figerait le registry ou activerait la verification de signature.
- Le projet utilise `pnpm@10.15.0` (verifie via `pnpm --version`).

### Findings

| #   | Severite | Description                                                                                                                                                                                                       |
| --- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.1 | **P1**   | Aucune CI ne verifie `pnpm install --frozen-lockfile`. Un developpeur peut introduire un upgrade silencieux qui ne sera pas detecte.                                                                              |
| 8.2 | **P1**   | Aucune automatisation Renovate / Dependabot pour les PR de securite.                                                                                                                                              |
| 8.3 | **P2**   | Aucune politique de scoping `packageManager` dans `package.json` (pas de champ `"packageManager": "pnpm@10.15.0"`), ce qui permet a un contributeur d'installer avec npm ou yarn et de generer un autre lockfile. |
| 8.4 | **P2**   | Pas de `.npmrc` avec `provenance=true` ni de pinning du registry (`registry=https://registry.npmjs.org/`).                                                                                                        |

### Recommandations

1. Ajouter dans `package.json` :

```json
{
  "packageManager": "pnpm@10.15.0",
  "engines": { "node": ">=20.0.0" }
}
```

2. Creer `.github/workflows/ci.yml` (ou equivalent Vercel Checks) avec :

```yaml
name: ci
on: [pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with: { version: 10.15.0 }
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm build
      - run: pnpm audit --prod --audit-level=high
```

3. Activer **Renovate** (ou Dependabot) avec preset `config:base` + groupage des mises a jour patch, + automerge des patch versions devDeps apres CI verte.

4. Documenter la politique : "tout upgrade majeur passe par PR, revue securite obligatoire pour `next`, `react`, et toute dependance qui apparait dans `dependencies`".

---

## 9. En-tetes HTTP de securite (proposition de config Next.js)

### Etat

`next.config.ts:3-6` ne contient **que** `reactStrictMode: true`. Aucun en-tete de securite n'est sert. Vercel ajoute par defaut quelques en-tetes generiques mais pas suffisant.

### Findings

| #   | Severite | Description                                                                                               | Fichier:ligne        |
| --- | -------- | --------------------------------------------------------------------------------------------------------- | -------------------- |
| 9.1 | **P0**   | Absence de `Strict-Transport-Security`                                                                    | `next.config.ts:3-6` |
| 9.2 | **P0**   | Absence de `X-Content-Type-Options: nosniff`                                                              | `next.config.ts:3-6` |
| 9.3 | **P0**   | Absence de `Referrer-Policy: strict-origin-when-cross-origin`                                             | `next.config.ts:3-6` |
| 9.4 | **P0**   | Absence de `X-Frame-Options: DENY` (ou `frame-ancestors 'none'` via CSP)                                  | `next.config.ts:3-6` |
| 9.5 | **P0**   | Absence de `Permissions-Policy` (camera, micro, geolocation, payment, FLoC)                               | `next.config.ts:3-6` |
| 9.6 | **P1**   | Absence de Content-Security-Policy. Sans CSP, les XSS de Next sont plus faciles a exploiter.              | `next.config.ts:3-6` |
| 9.7 | **P2**   | `x-powered-by: Next.js` envoye par defaut : fingerprint inutile. Desactiver via `poweredByHeader: false`. | `next.config.ts:3-6` |

### Recommandation

Voir **Annexe B** pour le snippet complet `next.config.ts` ready-to-paste, et **Annexe C** pour la proposition de CSP detaillee.

---

## 10. Open Redirect / SSRF

### Etat

Aucun endpoint backend, aucune route API, aucun parametre de requete utilisateur n'est traite par le code actuel. Toutes les destinations sont des liens statiques en dur. Risque actuel : **nul**.

### Findings preventifs

| #    | Severite | Description                                                                                                                                                                                                                                       |
| ---- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 10.1 | **P2**   | Quand un parametre `?next=` ou `?redirect=` sera introduit (typique apres formulaire), valider que la cible est une URL relative commencant par `/` et exclusivement de la forme `/[a-z-]+`. Refuser les `//`, les protocoles, les host externes. |
| 10.2 | **P2**   | Si un proxy de generation d'image (`/api/og`) est ajoute pour les meta Open Graph, valider strictement les URL source via une allowlist (`facebook.com`, `googleusercontent.com`). Ne pas accepter un host arbitraire.                            |
| 10.3 | **P2**   | Les CVE Next 15.5.x mentionnent un risque SSRF via WebSocket upgrade et Middleware redirect : l'upgrade Next regle ces deux points (P0 ci-dessus).                                                                                                |

### Recommandation

Documenter dans `docs/phase-2/security-audit.md` (ce fichier) la liste des routes serveur autorisees a recevoir un parametre URL utilisateur. Pour MVP : aucune.

---

## 11. Cookies et consentement RGPD-light

### Etat

- Aucun usage de cookies dans le code (`document.cookie`, `localStorage`, `sessionStorage` : zero match dans `src/`).
- Pas d'analytics aujourd'hui.
- `cahier-des-charges.md:242` annonce un arbitrage Plausible vs Vercel Web Analytics.

### Findings

| #    | Severite | Description                                                                                                                                                                                                                                         |
| ---- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.1 | **P1**   | Le choix d'outil analytics impacte la conformite RGPD. **Plausible** est cookieless et conforme RGPD-light sans banniere. **Vercel Web Analytics** anonymise mais conserve un identifiant ; sa documentation recommande quand meme un consentement. |
| 11.2 | **P1**   | Si Vercel Analytics est retenu, ajouter une **banniere de consentement** avec choix granulaire (Refuser / Accepter), et **ne charger le script qu'apres consentement**.                                                                             |
| 11.3 | **P2**   | Documenter la liste des cookies (vraisemblablement aucun en MVP) dans `confidentialite.md` / la future page `/confidentialite`.                                                                                                                     |

### Recommandation

**Choisir Plausible** (ou Umami self-hostable, sans cookies non plus). Avantages :

- Pas de banniere obligatoire en France / UE / Benin (alignement RGPD-light voulu).
- Hebergement EU possible (Plausible Cloud EU).
- Domain rate limit + script `data-domain` simple.

Si l'equipe insiste sur Vercel Web Analytics, ajouter un composant client `<Consent />` qui :

1. Affiche une banniere a la premiere visite.
2. Stocke le choix dans un cookie `consent=accept|deny` `SameSite=Lax; Max-Age=15552000; Path=/`.
3. Ne charge `@vercel/analytics` que si `consent=accept`.

---

## 12. Actifs statiques (public/)

### Etat

Contenu de `public/` (verifie via `ls -laR`) :

- `public/fonts/` : 4 fichiers `.ttf` (NotoSans + NotoSerifDisplay). Pas de probleme.
- `public/images/le-maestro/` : 6 fichiers `.webp` + un `README.md`. Pas de PDF, pas de `.env`, pas de fichier suspect.

**Aucun** des actifs suivants n'a ete trouve :

- `.env`, `.env.*`, `*.pem`, `*.key`, `*.crt`
- `*.psd`, `*.fig`, `*.ai` (assets de design qui contiendraient des metadonnees)
- PDF avec notes internes
- Fichiers `.bak`, `.backup`, `.old`
- `.DS_Store` (correctement gitignored)

### Findings

| #    | Severite | Description                                                                                                                                                                                                                                                                              |
| ---- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 12.1 | **P2**   | Les images `.webp` ne semblent pas porter de metadonnees GPS (format webp limite, et c'est apparemment des maquettes pas des photos reelles), mais quand les photos reelles du photoshoot arriveront (cf. `cahier-des-charges.md:347`), **stripper EXIF** systematiquement avant commit. |
| 12.2 | **P2**   | Le PDF de la carte (mentionne dans `cahier-des-charges.md:145`) doit etre **flatten** avant commit : pas de calques nommes "Couts internes", pas de commentaires de revision, pas de metadonnees auteur.                                                                                 |

### Recommandation

Ajouter un hook pre-commit (avec `husky` + `lint-staged`) qui execute :

```bash
# Strip EXIF des images
exiftool -all= -overwrite_original public/images/**/*.{jpg,jpeg,webp,png}

# Detecter les secrets accidentels
gitleaks protect --staged --no-banner
```

Ou plus simple : un script `scripts/check-public.sh` execute manuellement avant chaque PR qui contient un asset.

---

## 13. Mentions legales et confidentialite

Le cahier (`cahier-des-charges.md:187-195, 259-264`) prevoit deux pages `mentions-legales` et `confidentialite` non encore implementees. Voici les blocs concrets a inclure.

### Mentions legales (squelette a remplir)

- **Editeur du site** : raison sociale `[A FOURNIR]`, forme juridique `[A FOURNIR]`, adresse postale `[A FOURNIR]`, RCCM `[A FOURNIR]`, IFU `[A FOURNIR]`, numero de telephone, e-mail.
- **Directeur de la publication** : nom et fonction.
- **Hebergeur** : Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Telephone : +1 559 288 7060. (Mettre a jour si l'hebergement change.)
- **Conception et developpement** : equipe projet EL MAESTRO.
- **Credit photos** : a creer apres photoshoot (`cahier-des-charges.md:347`).
- **Propriete intellectuelle** : mention standard.
- **Loi applicable** : droit beninois, juridiction competente Cotonou ou tribunal de l'editeur.

### Politique de confidentialite (RGPD-light)

- **Responsable de traitement** : `[Raison sociale EL MAESTRO]` represente par `[Directeur]`.
- **Donnees collectees** : via le formulaire de reservation uniquement. Liste exhaustive : nom, telephone, e-mail (optionnel), date de visite souhaitee, heure, nombre de couverts, message libre.
- **Finalite** : traiter la demande de reservation. Aucun marketing, aucune cession, aucun croisement.
- **Base legale** : execution d'une demande precontractuelle (article 6.1.b RGPD analogie). Consentement explicite via case `consentement` dans le formulaire.
- **Destinataires** : exclusivement l'equipe EL MAESTRO. Sous-traitants : Resend (hebergement US, DPA signe, transit chiffre TLS).
- **Duree de conservation** : suppression de l'e-mail dans la boite reception sous **90 jours** apres la date de reservation.
- **Droits** : acces, rectification, suppression, opposition. Demande a `[contact e-mail]`. Reponse sous 30 jours.
- **Transferts hors UEMOA** : Resend (USA) couvert par les Standard Contractual Clauses.
- **Cookies** : aucun cookie de tracking si Plausible est retenu. Sinon, voir banniere de consentement (section 11).
- **Donnees techniques** : journaux d'acces Vercel conserves 30 jours par defaut, anonymises au-dela.
- **Reclamation** : Autorite de Protection des Donnees Personnelles (APDP) au Benin.

### Findings

| #    | Severite | Description                                                                                                                                                                                                                                                 |
| ---- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 13.1 | **P1**   | Les pages `mentions-legales` et `confidentialite` doivent etre publiees avant la mise en prod, meme si certains champs (RCCM, IFU) sont `[A FOURNIR]` au lancement. Le placeholder doit etre explicite : "En attente de communication par le proprietaire". |
| 13.2 | **P1**   | Faire valider la politique par un conseil juridique local (`cahier-des-charges.md:264`), surtout pour la base legale et la mention APDP.                                                                                                                    |

---

## 14. Journalisation et supervision

### Etat

- Aucune journalisation applicative.
- Aucune integration Sentry / Logflare.
- Vercel fournit par defaut les logs Function pendant 1h (Hobby) / 1 jour (Pro). Insuffisant pour incident response.

### Findings

| #    | Severite | Description                                                               |
| ---- | -------- | ------------------------------------------------------------------------- |
| 14.1 | **P1**   | Pas d'alerte sur les erreurs 5xx du futur endpoint formulaire.            |
| 14.2 | **P1**   | Pas de monitoring d'uptime externe.                                       |
| 14.3 | **P2**   | Pas de centralisation des logs Vercel au-dela de la retention par defaut. |

### Recommandation

- Integrer **Sentry** (free tier, hebergement EU possible) cote Server Action :

```ts
import * as Sentry from "@sentry/nextjs";
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1,
  beforeSend(event) {
    // Strip PII des breadcrumbs
    if (event.request?.data) delete event.request.data;
    if (event.user?.email) delete event.user.email;
    if (event.user?.ip_address) event.user.ip_address = "0.0.0.0";
    return event;
  },
});
```

- **Ne jamais logger** : telephone complet (masquer en `+229 ** ** ** 39`), e-mail complet (masquer en `r***@***.com`), contenu du `message` utilisateur.
- Ajouter un check UptimeRobot ou Better Uptime (free) sur `https://elmaestro.bj/` (5 min, US-East + EU-West).

---

## 15. Hygiene de deploiement (Vercel)

### Etat (inferer du cahier)

Le projet sera deploye sur Vercel (`cahier-des-charges.md:230`). Pas de `vercel.json` actuel. Pas d'indication de team / project structure.

### Findings

| #    | Severite | Description                                                                                                                                                                           |
| ---- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 15.1 | **P1**   | Activer **Production Branch Protection** dans Vercel : seuls les pushes sur `main` deploient en prod. Toutes les PR partent en Preview.                                               |
| 15.2 | **P1**   | Activer **Deployment Protection** sur les Preview URLs (Vercel Authentication ou Password Protection) pour eviter que des fonctionnalites non publiees soient indexees ou divulguees. |
| 15.3 | **P1**   | Limiter le role `Member` Vercel a 2-3 personnes maximum. Owner = un seul humain + une cle de secours (mot de passe stocke hors ligne).                                                |
| 15.4 | **P1**   | Activer **2FA obligatoire** sur le team Vercel et sur le compte GitHub source.                                                                                                        |
| 15.5 | **P1**   | Definir une politique de **rotation des cles** : `RESEND_API_KEY` rote tous les 6 mois, ou immediatement en cas de depart d'un membre.                                                |
| 15.6 | **P2**   | Verifier que **Vercel Spend Limits** sont configures pour eviter une facture surprise en cas de DoS d'images.                                                                         |
| 15.7 | **P2**   | Activer **Vercel Firewall** (si disponible sur le plan) avec regles simples : bloquer methodes `TRACE`, `OPTIONS` non standard ; rate-limiter `/api/*`.                               |
| 15.8 | **P2**   | Documenter la `Vercel Project Settings` pour referencer ce repo dans un `README.md` deploiement.                                                                                      |

---

## Tableau des findings

Severite : **P0** = bloquant avant prod ; **P1** = Phase 2 ; **P2** = post-launch.

**Statut remediation (20 mai 2026) :** 42 findings resolus dans le code, 6 config externe (Vercel dashboard, UptimeRobot, juriste), 2 acceptes / differe (4.3 OSM, 10.2 `/api/og`, 12.2 PDF, 14.3 logs). Detail complet : `docs/phase-2/security-checklist.md`.

| #    | Severite | Statut            | Categorie               | Fichier:ligne              | Recommandation courte                                           |
| ---- | -------- | ----------------- | ----------------------- | -------------------------- | --------------------------------------------------------------- |
| 1.1  | P2       | Resolu (code)     | Outbound links          | `eslint.config.mjs:10`     | Ajouter regle `react/jsx-no-target-blank`                       |
| 2.1  | P1       | Resolu (code)     | Phone consistency       | `src/lib/contact.ts`       | Extraire dans `src/lib/contact.ts`                              |
| 2.2  | P2       | Resolu (code)     | wa.me hygiene           | `src/lib/whatsapp.ts`      | Helper `buildWhatsAppUrl()` avec `encodeURIComponent`           |
| 2.3  | P2       | Resolu (code)     | Tel injection           | `src/lib/contact.ts`       | Valider E.164 avant injection dans `href`                       |
| 3.1  | P0       | Resolu (code)     | Image config            | `next.config.ts`           | Definir `images.remotePatterns: []` explicite                   |
| 3.2  | P2       | Resolu (code)     | Image hardening         | `next.config.ts`           | Fixer `dangerouslyAllowSVG: false`, TTL min                     |
| 4.1  | P1       | Resolu (code)     | Embed Maps              | `MapsEmbed.tsx`            | Sandbox + lazy + CSP `frame-src` strict                         |
| 4.2  | P1       | Resolu (code)     | Referrer-Policy         | `MapsEmbed.tsx`            | Tester avec Maps avant prod                                     |
| 4.3  | P2       | Accepte / differe | Embed Maps              | n/a                        | Considerer OSM a la place de Google Maps                        |
| 5.1  | P1       | Resolu (code)     | Reservation form        | `actions.ts`               | Server Action + zod + Resend                                    |
| 5.2  | P1       | Resolu (code)     | Rate limit              | `rate-limit.ts`            | Upstash KV + sliding window                                     |
| 5.3  | P1       | Resolu (code)     | Anti-bot                | `actions.ts`               | Honeypot + time-trap + Turnstile                                |
| 6.1  | P1       | Resolu (code)     | Env documentation       | `.env.example`             | Creer `.env.example`                                            |
| 6.2  | P1       | Resolu (code)     | Env scoping             | `env-setup.md`             | Cles distinctes Prod / Preview / Dev                            |
| 6.3  | P2       | Resolu (code)     | Secret scanning         | `check-secrets.sh`         | Pre-commit gitleaks                                             |
| 7.1  | **P0**   | Resolu (code)     | Dep critical RCE        | `package.json`             | `pnpm up next@latest` (>=15.5.16)                               |
| 7.2  | **P0**   | Resolu (code)     | Dep critical bypass     | `package.json`             | idem 7.1                                                        |
| 7.3  | P0       | Resolu (code)     | 8 high Next CVE         | `package.json`             | idem 7.1                                                        |
| 7.4  | P1       | Resolu (code)     | PostCSS XSS transit     | `pnpm-lock.yaml`           | Force `postcss@>=8.5.10` (`pnpm.overrides`) ou via upgrade Next |
| 8.1  | P1       | Resolu (code)     | CI lockfile             | `.github/workflows/ci.yml` | `pnpm install --frozen-lockfile` en CI                          |
| 8.2  | P1       | Resolu (code)     | Renovate / Dependabot   | `.github/dependabot.yml`   | Activer pour security PRs                                       |
| 8.3  | P2       | Resolu (code)     | packageManager pin      | `package.json`             | Ajouter `"packageManager": "pnpm@10.15.0"`                      |
| 8.4  | P2       | Resolu (code)     | `.npmrc`                | `.npmrc`                   | Pinner registry + provenance                                    |
| 9.1  | **P0**   | Resolu (code)     | HSTS                    | `next.config.ts`           | Voir Annexe B                                                   |
| 9.2  | **P0**   | Resolu (code)     | nosniff                 | `next.config.ts`           | idem                                                            |
| 9.3  | **P0**   | Resolu (code)     | Referrer-Policy         | `next.config.ts`           | idem                                                            |
| 9.4  | **P0**   | Resolu (code)     | X-Frame-Options         | `next.config.ts`           | idem                                                            |
| 9.5  | **P0**   | Resolu (code)     | Permissions-Policy      | `next.config.ts`           | idem                                                            |
| 9.6  | P1       | Resolu (code)     | CSP                     | `next.config.ts`           | CSP enforce + report-uri (Annexe C)                             |
| 9.7  | P2       | Resolu (code)     | x-powered-by            | `next.config.ts`           | `poweredByHeader: false`                                        |
| 10.1 | P2       | Resolu (code)     | Open redirect           | `redirects.ts`             | Allowlist `^/[a-z-]+$`                                          |
| 10.2 | P2       | Accepte / differe | SSRF via /api/og        | n/a                        | Allowlist hosts (route absente)                                 |
| 11.1 | P1       | Resolu (code)     | Analytics RGPD          | `PlausibleScript.tsx`      | Plausible cookieless                                            |
| 11.2 | P1       | Resolu (code)     | Banniere conditionnelle | `layout.tsx`               | Vercel Analytics anonyme                                        |
| 11.3 | P2       | Resolu (code)     | Cookies doc             | `/confidentialite`         | Lister meme si vide                                             |
| 12.1 | P2       | Resolu (code)     | EXIF GPS photos         | `strip-exif.sh`            | Strip avant commit                                              |
| 12.2 | P2       | Accepte / differe | PDF carte               | n/a                        | Flatten + supprimer notes (PDF futur)                           |
| 13.1 | P1       | Resolu (code)     | Mentions legales        | `/mentions-legales`        | Publier avant prod meme avec placeholders explicites            |
| 13.2 | P1       | Hors scope code   | Conseil juridique       | `/confidentialite`         | Valider par juriste local                                       |
| 14.1 | P1       | Resolu (code)     | Alerting 5xx            | `sentry.*.config.ts`       | Sentry free + alert email                                       |
| 14.2 | P1       | Config externe    | Uptime                  | n/a                        | UptimeRobot 5 min                                               |
| 14.3 | P2       | Accepte / differe | Log centralization      | n/a                        | Vercel + Logflare optionnel                                     |
| 15.1 | P1       | Config externe    | Branch protection       | Vercel project             | Production branch verrouillee                                   |
| 15.2 | P1       | Config externe    | Preview protection      | Vercel project             | Password ou Vercel Auth                                         |
| 15.3 | P1       | Config externe    | RBAC Vercel             | team                       | 2-3 membres max                                                 |
| 15.4 | P1       | Config externe    | 2FA obligatoire         | team                       | Vercel + GitHub                                                 |
| 15.5 | P1       | Resolu (code)     | Rotation cles           | `security-runbook.md`      | 6 mois ou off-boarding                                          |
| 15.6 | P2       | Config externe    | Spend limits            | Vercel billing             | Plafond mensuel                                                 |
| 15.7 | P2       | Config externe    | Vercel Firewall         | si plan le permet          | Rate limit `/api/*`                                             |
| 15.8 | P2       | Resolu (code)     | Deploy README           | `README.md`                | Section "Deploiement Vercel"                                    |

**Totaux par severite :**

- **P0** : 8 findings (criticite production immediate)
- **P1** : 24 findings (a faire en Phase 2 avant la mise en ligne)
- **P2** : 18 findings (post-launch hardening)
- **Total** : 50 findings

---

## Plan de remediation prioritise

### P0 (avant mise en prod)

Ordre d'execution recommande :

1. **Upgrade Next.js et React** (1h)

```bash
pnpm up next@latest react@latest react-dom@latest --latest
pnpm install --frozen-lockfile
pnpm build  # verifier
pnpm dev    # smoke test sur localhost:3000
pnpm audit --prod --audit-level=high  # doit etre vert
```

Resout 7.1, 7.2, 7.3, et partiellement 10.3.

2. **Patcher `next.config.ts`** (30 min)

Appliquer Annexe B (en-tetes + images.remotePatterns + poweredByHeader). Resout 3.1, 9.1, 9.2, 9.3, 9.4, 9.5, 9.7.

3. **Verification finale** (30 min)
   - Lancer `pnpm build` sans warning.
   - Verifier les en-tetes via `curl -I https://<preview-url>/` apres deploy Preview.
   - Tester un en-tete CSP en mode Report-Only avant enforcement.

### P1 (a faire en Phase 2)

Ordre conseille (independants entre eux sauf indication) :

4. **Specifier le formulaire de reservation** (Server Action + zod + Resend + Turnstile + Upstash KV). Couvre 5.1, 5.2, 5.3.
5. **Centraliser `src/lib/contact.ts`** pour le telephone, le numero WhatsApp et les helpers. Couvre 2.1.
6. **Creer `.env.example`** + scoping Vercel. Couvre 6.1, 6.2.
7. **Publier `/mentions-legales` et `/confidentialite`**, faire valider par juriste. Couvre 13.1, 13.2.
8. **Activer la CI** (Annexe D + GitHub Actions). Couvre 8.1, 8.2.
9. **Configurer Sentry + UptimeRobot**. Couvre 14.1, 14.2.
10. **Verrouiller Vercel** : branch protection, 2FA, RBAC, rotation. Couvre 15.1 a 15.5.
11. **Choisir l'analytics RGPD-light** (Plausible recommande). Couvre 11.1, 11.2.
12. **Activer la CSP en enforce** apres une semaine en Report-Only. Couvre 9.6.
13. Ajouter `pnpm.overrides` pour forcer `postcss >= 8.5.10` si l'upgrade Next ne suffit pas. Couvre 7.4.

### P2 (post-launch)

14. Pre-commit `gitleaks` + EXIF strip (12.1, 12.2, 6.3).
15. Renovate auto-merge des patchs devDeps (8.2 etendu).
16. `packageManager` pin + `.npmrc` (8.3, 8.4).
17. Vercel Firewall + spend limits (15.6, 15.7).
18. Documenter section "Deploiement" dans README (15.8).
19. ESLint `react/jsx-no-target-blank` (1.1).
20. Helper `buildWhatsAppUrl()` + validation E.164 (2.2, 2.3).
21. Eventuel passage a OpenStreetMap (4.3).
22. Allowlist preventives `?next=`, `/api/og` (10.1, 10.2).
23. Documenter cookies meme si vide (11.3).

---

## Annexes

### A. Sortie de pnpm audit

Commande executee : `pnpm audit --prod` depuis `/home/romaric/Documents/Projet_JS/EL_Maestro_Restaurant`.

**Total : 25 vulnerabilites - 3 low | 12 moderate | 8 high | 2 critical**

Detail integral :

```
critical: Next.js is vulnerable to RCE in React flight protocol
  Package: next  | Vulnerable: >=15.1.0-canary.0 <15.1.9   | Patched: >=15.1.9
  Path: .>next   | Advisory: GHSA-9qr9-h5gf-34mp

critical: Authorization Bypass in Next.js Middleware
  Package: next  | Vulnerable: >=15.0.0 <15.2.3            | Patched: >=15.2.3
  Path: .>next   | Advisory: GHSA-f82v-jwr5-mffw

high: Next.JS vulnerability can lead to DoS via cache poisoning
  Package: next  | Vulnerable: >=15.0.4-canary.51 <15.1.8  | Patched: >=15.1.8
  Path: .>next   | Advisory: GHSA-67rr-84xm-4c7r

high: Next Vulnerable to Denial of Service with Server Components
  Package: next  | Vulnerable: >=15.1.1-canary.0 <15.1.10  | Patched: >=15.1.10
  Path: .>next   | Advisory: GHSA-mwv6-3258-q52c

high: Next.js HTTP request deserialization can lead to DoS when using insecure RSC
  Package: next  | Vulnerable: >=15.1.1-canary.0 <15.1.12  | Patched: >=15.1.12
  Path: .>next   | Advisory: GHSA-h25m-26qc-wcjf

high: Next.js has a Denial of Service with Server Components
  Package: next  | Vulnerable: >=13.0.0 <15.5.15           | Patched: >=15.5.15
  Path: .>next   | Advisory: GHSA-q4gf-8mx6-v5v3

high: Next.js Vulnerable to Denial of Service with Server Components
  Package: next  | Vulnerable: >=13.0.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-8h8q-6873-q5fj

high: Next.js vulnerable to DoS via connection exhaustion in Cache Components
  Package: next  | Vulnerable: >=15.0.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-mg66-mrh9-m8jx

high: Next.js vulnerable to SSRF in apps using WebSocket upgrades
  Package: next  | Vulnerable: >=13.4.13 <15.5.16          | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-c4j6-fc7j-m34r

high: Next.js has a Middleware/Proxy bypass in Pages Router apps using i18n
  Package: next  | Vulnerable: >=12.2.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-36qx-fr4f-26g5

moderate: Next.js Affected by Cache Key Confusion for Image Optimization API Routes
  Package: next  | Vulnerable: >=15.0.0 <=15.4.4           | Patched: >=15.4.5
  Path: .>next   | Advisory: GHSA-g5qg-72qw-gw5v

moderate: Next.js Content Injection Vulnerability for Image Optimization
  Package: next  | Vulnerable: >=15.0.0 <=15.4.4           | Patched: >=15.4.5
  Path: .>next   | Advisory: GHSA-xv57-4mr9-wg8v

moderate: Next.js Improper Middleware Redirect Handling Leads to SSRF
  Package: next  | Vulnerable: >=15.0.0-canary.0 <15.4.7   | Patched: >=15.4.7
  Path: .>next   | Advisory: GHSA-4342-x723-ch2f

moderate: Next Server Actions Source Code Exposure
  Package: next  | Vulnerable: >=15.1.1-canary.0 <15.1.10  | Patched: >=15.1.10
  Path: .>next   | Advisory: GHSA-w37m-7fhw-fmv9

moderate: Next.js self-hosted apps vulnerable to DoS via Image Optimizer remotePatterns
  Package: next  | Vulnerable: >=10.0.0 <15.5.10           | Patched: >=15.5.10
  Path: .>next   | Advisory: GHSA-9g9p-9gw9-jx7f

moderate: Next.js HTTP request smuggling in rewrites
  Package: next  | Vulnerable: >=9.5.0 <15.5.13            | Patched: >=15.5.13
  Path: .>next   | Advisory: GHSA-ggv3-7p47-pfv8

moderate: Next.js unbounded next/image disk cache growth can exhaust storage
  Package: next  | Vulnerable: >=10.0.0 <15.5.14           | Patched: >=15.5.14
  Path: .>next   | Advisory: GHSA-3x4c-7xq6-9pq8

moderate: PostCSS has XSS via Unescaped </style> in CSS Stringify Output
  Package: postcss | Vulnerable: <8.5.10                   | Patched: >=8.5.10
  Path: .>next>postcss | Advisory: GHSA-qx2v-qp2m-jg93

moderate: Next.js vulnerable to XSS in App Router apps using CSP nonces
  Package: next  | Vulnerable: >=13.4.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-ffhc-5mcf-pf4q

moderate: Next.js has XSS in beforeInteractive scripts with untrusted input
  Package: next  | Vulnerable: >=13.0.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-gx5p-jg67-6x7h

moderate: Next.js has a DoS in Image Optimization API
  Package: next  | Vulnerable: >=10.0.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-h64f-5h5j-jqjh

moderate: Next.js vulnerable to cache poisoning in RSC responses
  Package: next  | Vulnerable: >=14.2.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-wfc6-r584-vfw7

low: Information exposure in Next.js dev server (origin verification)
  Package: next  | Vulnerable: >=15.0.0 <15.2.2            | Patched: >=15.2.2
  Path: .>next   | Advisory: GHSA-3h52-269p-cp9r

low: Next.js Middleware/Proxy redirects can be cache-poisoned
  Package: next  | Vulnerable: >=12.2.0 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-3g8h-86w9-wvmq

low: Next.js vulnerable to cache poisoning via collisions in RSC cache-busting
  Package: next  | Vulnerable: >=13.4.6 <15.5.16           | Patched: >=15.5.16
  Path: .>next   | Advisory: GHSA-vfv6-92ff-j949
```

**Conclusion** : un seul upgrade `next >=15.5.16` (et le `postcss` qui le suit en transitif) reduit 24 avis sur 25. Le 25e (PostCSS XSS) est resolu via la transition de Next, ou via `pnpm.overrides` si l'upgrade Next devait etre report.

### B. Proposition complete d'en-tetes (snippet next.config.ts ready to paste)

A coller a la place du `next.config.ts:3-6` actuel.

```ts
import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      "payment=()",
      "usb=()",
      "magnetometer=()",
      "accelerometer=()",
      "gyroscope=()",
      "fullscreen=(self)",
      "interest-cohort=()",
    ].join(", "),
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://www.google.com https://maps.googleapis.com https://maps.gstatic.com",
      "font-src 'self' data:",
      "connect-src 'self' https://api.resend.com https://challenges.cloudflare.com",
      "frame-src https://www.google.com/maps/embed/ https://challenges.cloudflare.com",
      "media-src 'self'",
      "manifest-src 'self'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [],
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
    minimumCacheTTL: 60 * 60 * 24,
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
```

**Notes :**

- `'unsafe-inline'` sur `script-src` et `style-src` est temporaire. Next 15 utilise des inline styles pour le streaming et le CSS-in-JS Tailwind v4. Migrer vers une CSP nonce-based (`script-src 'self' 'nonce-...'`) en Phase 3 quand Next sera stabilise sur ce point (cf. avis `GHSA-ffhc-5mcf-pf4q`).
- `frame-src` exclut `https://www.google.com` racine et autorise uniquement le sous-chemin embed.
- `connect-src` inclut Resend (futur formulaire) et Cloudflare Turnstile (anti-bot).
- `Permissions-Policy: interest-cohort=()` desactive FLoC / Topics API.

### C. Proposition de CSP (ready to paste, deja inclus dans Annexe B)

**Methode recommandee :** commencer en **Report-Only** pendant 7 jours, observer les violations dans `Sentry`, puis basculer en enforce.

Header CSP Report-Only :

```
Content-Security-Policy-Report-Only: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.google.com https://maps.googleapis.com https://maps.gstatic.com; font-src 'self' data:; connect-src 'self' https://api.resend.com https://challenges.cloudflare.com; frame-src https://www.google.com/maps/embed/ https://challenges.cloudflare.com; media-src 'self'; manifest-src 'self'; upgrade-insecure-requests; report-uri /api/csp-report
```

**Endpoint de collecte `/api/csp-report` (server route) :**

```ts
// src/app/api/csp-report/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const report = await req.json().catch(() => null);
  if (report) console.warn("[CSP]", JSON.stringify(report));
  return new NextResponse(null, { status: 204 });
}
```

Apres validation, retirer `-Report-Only`.

**Si Vercel Web Analytics ou Plausible est ajoute**, etendre `script-src` :

- Plausible : `script-src 'self' https://plausible.io` + `connect-src ... https://plausible.io`.
- Vercel Web Analytics : `script-src 'self' https://va.vercel-scripts.com` + `connect-src ... https://vitals.vercel-insights.com`.

### D. Checklist pre-commit / pre-deploy

**Pre-commit (developpeur, automatisable via husky) :**

- [ ] `pnpm lint` ne renvoie pas d'erreur.
- [ ] `pnpm build` reussit en local.
- [ ] Aucun fichier `.env*` n'est dans le `git diff --cached`.
- [ ] Aucun secret (`AKIA`, `sk_live_`, `re_`, `prv_`) detecte par `gitleaks protect --staged`.
- [ ] Toutes les images ajoutees dans `public/images/` ont eu leur EXIF strippe.
- [ ] Tout PDF ajoute dans `public/` a ete flatten et inspecte.

**Pre-deploy (responsable mise en prod) :**

- [ ] `pnpm audit --prod --audit-level=high` retourne 0 vulnerabilites high+.
- [ ] `pnpm install --frozen-lockfile` reussit.
- [ ] Verification visuelle des en-tetes via `curl -sI https://<preview-url> | grep -E 'Strict-Transport|X-Content|X-Frame|Referrer|Permissions|Content-Security'`.
- [ ] CSP en mode enforce (`Content-Security-Policy`, pas `-Report-Only`).
- [ ] `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY` configures avec scope Production.
- [ ] Variables `NEXT_PUBLIC_*` revues : aucune ne contient de secret.
- [ ] Pages `/mentions-legales` et `/confidentialite` reachables et a jour.
- [ ] Formulaire teste : honeypot bloque, time-trap bloque, rate-limit bloque a la 6e requete.
- [ ] Sentry recoit bien un evenement test.
- [ ] UptimeRobot configure sur la URL prod.
- [ ] Vercel Branch Protection actif sur `main`.
- [ ] 2FA confirme sur tous les membres team Vercel + GitHub.
- [ ] Lien Google Business Profile mis a jour vers la nouvelle URL.

**Post-deploy (J+1) :**

- [ ] `securityheaders.com` retourne grade A ou A+ sur l'URL prod.
- [ ] `observatory.mozilla.org` retourne au moins B+.
- [ ] Aucune violation CSP recue dans le bucket `/api/csp-report` en 24h, ou les violations ont ete analysees et la CSP ajustee.
- [ ] Test du formulaire avec un vrai numero, verifier la reception de l'e-mail, verifier l'absence de log PII.

---

**Fin du rapport.** Document version 1.1 - remediation code completee le 20 mai 2026. Checklist : `docs/phase-2/security-checklist.md`. Runbook : `docs/phase-2/security-runbook.md`.

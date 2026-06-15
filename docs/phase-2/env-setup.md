# Configuration des variables d'environnement

**Version :** 1.0
**Statut :** baseline Phase 2
**Audience :** developpeur, responsable mise en prod
**Reference audit :** `docs/phase-2/security-audit.md` section 6.

Ce document accompagne `.env.example` a la racine du repo. Il decrit la
portee de chaque variable, la procedure d'ajout et la politique de rotation.

---

## 1. Regle generale

- Tout ce qui est prefixe `NEXT_PUBLIC_` est **inline dans le bundle JS** et
  donc public. N'y placer que des identifiants non-secrets.
- Tout le reste est server-only (Server Actions, route handlers, build). Il
  ne doit jamais atteindre le navigateur.

## 2. Scoping Vercel

| Variable                         | Production | Preview       | Development | Visibilite |
| -------------------------------- | ---------- | ------------- | ----------- | ---------- |
| `NEXT_PUBLIC_SITE_URL`           | OUI        | OUI           | OUI         | Public     |
| `RESEND_API_KEY`                 | OUI (prod) | OUI (preview) | local       | Secret     |
| `RESEND_FROM_EMAIL`              | OUI        | OUI           | OUI         | Public     |
| `RESEND_TO_EMAIL`                | OUI        | OUI           | OUI         | Public     |
| `TURNSTILE_SECRET_KEY`           | OUI        | OUI           | local       | Secret     |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | OUI        | OUI           | OUI         | Public     |
| `UPSTASH_REDIS_REST_URL`         | OUI        | OUI           | local       | Secret     |
| `UPSTASH_REDIS_REST_TOKEN`       | OUI        | OUI           | local       | Secret     |
| `SENTRY_DSN`                     | OUI        | OUI           | local       | Public     |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`   | OUI        | non           | non         | Public     |
| `NEXT_PUBLIC_GBP_PLACE_ID`       | OUI        | OUI           | OUI         | Public     |

Notes :

- Les cles `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_*`
  doivent etre **distinctes** entre Production et Preview pour permettre la
  rotation independante (utiliser des "Development" keys sur les comptes
  Resend / Turnstile / Upstash quand disponible).
- Le `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` n'est defini qu'en Production pour eviter
  d'enregistrer les visites des Preview URLs comme du trafic legitime.

## 3. Procedure d'ajout d'une variable

1. Ajouter la variable dans `.env.example` avec une valeur vide et un
   commentaire decrivant son role + le scope attendu.
2. Mettre a jour le tableau de la section 2 ci-dessus.
3. Pour une variable **server-only** : confirmer qu'elle est lue uniquement
   dans un fichier `*.server.ts`, un Server Action (`"use server"`), un route
   handler `route.ts`, ou dans `next.config.ts`.
4. Pour une variable `NEXT_PUBLIC_*` : confirmer qu'elle ne contient aucun
   token, mot de passe ou cle d'API.
5. Configurer dans Vercel (Project Settings -> Environment Variables) avec
   le scope prevu.
6. Pour une nouvelle dependance d'API tierce, mettre a jour la CSP dans
   `next.config.ts` (`script-src`, `connect-src`, `frame-src` selon le cas).

## 4. Rotation et incident

- Rotation planifiee : tous les **6 mois** pour `RESEND_API_KEY`,
  `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_TOKEN`.
- Rotation immediate en cas de :
  - Depart d'un membre ayant eu acces.
  - Fuite suspectee (commit avec secret, log avec secret, breach tiers).
  - Reception d'une notification de fuite par GitHub Secret Scanning.
- Procedure :
  1. Generer la nouvelle cle cote fournisseur (Resend / Turnstile / Upstash).
  2. La declarer dans Vercel sur Production + Preview.
  3. Promouvoir un nouveau deploiement (les Functions chargent la nouvelle
     valeur au cold start).
  4. Revoquer l'ancienne cle apres confirmation de la sante de prod.

## 5. Liste anti-patterns

A ne **jamais** faire :

- `NEXT_PUBLIC_RESEND_API_KEY` (ou n'importe quelle cle d'API publique).
- Hardcoder une cle dans `next.config.ts`, `process.env.X || "fallback"` avec
  un fallback non vide qui contient un secret.
- Committer un `.env.local` (le gitignore le couvre, mais double-check via
  `git status`).
- Logger `process.env` integralement (Sentry, console).
- Definir une cle Resend "personnelle" avec un quota partage : utiliser une
  cle de service projet.

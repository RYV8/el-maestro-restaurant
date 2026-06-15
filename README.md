# EL MAESTRO Restaurant

Restaurant lounge **Abomey-Calavi, Bénin**. Next.js 15 (App Router) + Tailwind CSS v4 +
composants style shadcn + TypeScript.

**Phase 1 (documentation + maquettes)** : voir le dossier [`docs/phase-1/`](docs/phase-1/)
(audit Facebook, stratégie, IA, design system `design-tokens.json`, maquettes HTML statiques dans
`docs/phase-1/mockups/`).

## Quick start

```bash
pnpm install
pnpm dev
# open http://localhost:3000
```

Autres scripts :

- `pnpm build` : build production
- `pnpm start` : serveur production (après build)
- `pnpm lint` : ESLint

## Design tokens (Brand)

Référence : [`src/app/globals.css`](src/app/globals.css), bloc `@theme`. Export JSON Phase 1 :
[`docs/phase-1/design-tokens.json`](docs/phase-1/design-tokens.json).

| Category | Token              | Value            |
| -------- | ------------------ | ---------------- |
| Color    | `bg-canvas`        | `#FAF6EE`        |
| Color    | `bg-surface`       | `#FFFFFF`        |
| Color    | `text-primary`     | `#1B1B1B`        |
| Color    | `text-muted`       | `#6B5E55`        |
| Color    | `accent-primary`   | `#8B1E1E`        |
| Color    | `accent-secondary` | `#C9A24A`        |
| Color    | `border-subtle`    | `#E8DFCE`        |
| Type     | `font-display`     | Playfair Display |
| Type     | `font-sans`        | Inter            |

## Project structure

```
docs/phase-1/           # Livrables Phase 1 (audit, stratégie, handoff, mockups HTML)
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    landing/
    ui/
  lib/
.cursor/
  rules/figma.mdc
```

## Figma sync (next step)

Pour boucler design-to-code avec le plugin Figma MCP : authentifier le serveur MCP,
puis aligner une collection `Brand` sur `docs/phase-1/design-tokens.json` et `globals.css`.

## Stack notes

- **Tailwind v4** : configuration CSS-first via `@theme` dans `globals.css`.
- Les primitives dans `src/components/ui/` sont inspirées de shadcn/ui sans Radix
  pour les besoins statiques de la landing. Ajouter Radix plus tard si besoin
  (date picker, etc.).

## Variables d'environnement

Copier `.env.example` vers `.env.local` pour le developpement local. Documentation
complete : [`docs/phase-2/env-setup.md`](docs/phase-2/env-setup.md).

Variables cles :

- `RESEND_*` : e-mail transactionnel du formulaire de reservation
- `TURNSTILE_*` : anti-bot Cloudflare Turnstile
- `UPSTASH_*` : rate-limit Redis (obligatoire en production)
- `SENTRY_DSN` : monitoring erreurs (optionnel, scrub PII actif)
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` : analytics cookieless (optionnel)

## CI

Pipeline GitHub Actions : [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

Chaque PR / push sur `main` execute :

1. `pnpm install --frozen-lockfile`
2. `pnpm lint`
3. `pnpm typecheck`
4. `pnpm build`
5. `pnpm audit --prod --audit-level=high`

Dependabot hebdomadaire : [`.github/dependabot.yml`](.github/dependabot.yml)

## Deploiement Vercel

Checklist ops (config dashboard, hors repo) :

- [ ] Branch protection sur `main` (deploiements prod uniquement depuis `main`)
- [ ] Preview Protection activee (mot de passe ou Vercel Auth)
- [ ] RBAC : 2-3 membres max avec roles minimaux
- [ ] 2FA obligatoire sur Vercel et GitHub pour toute l'equipe
- [ ] Variables d'environnement scopees Production / Preview / Development
- [ ] Rotation des cles tous les 6 mois (voir [`docs/phase-2/security-runbook.md`](docs/phase-2/security-runbook.md))

Runbook incident et checklist pre-deploy :
[`docs/phase-2/security-runbook.md`](docs/phase-2/security-runbook.md)

Couverture des findings audit :
[`docs/phase-2/security-checklist.md`](docs/phase-2/security-checklist.md)

## Pre-commit et hygiene

Hooks Husky + lint-staged (ESLint fix + Prettier) :

```bash
pnpm prepare   # installe husky si .git present
```

Scan secrets optionnel (necessite [gitleaks](https://github.com/gitleaks/gitleaks)) :

```bash
./scripts/check-secrets.sh
```

## Avant commit d'images

Retirer les metadonnees EXIF (GPS, modele appareil) des photos :

```bash
./scripts/strip-exif.sh public/images
```

Necessite `exiftool` (`sudo apt install libimage-exiftool-perl`).

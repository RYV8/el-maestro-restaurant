# Checklist de couverture securite - EL MAESTRO

**Version :** 1.0  
**Date :** 20 mai 2026  
**Reference audit :** `docs/phase-2/security-audit.md` (50 findings)

Ce document mappe chaque finding du rapport d'audit vers le fichier modifie et le test de verification.

Legende statut :

- **Resolu (code)** : implemente dans le repo, verifiable par commande ou inspection.
- **Resolu (config externe)** : configuration dashboard / compte tiers requise (hors repo).
- **Hors scope code** : decision projet explicite, non implementable dans le code seul.
- **Accepte / P2 differe** : documente, non bloquant pour la mise en prod.

---

## P0 - Bloquant production

| #   | Statut        | Fichier(s)       | Verification                                                   |
| --- | ------------- | ---------------- | -------------------------------------------------------------- |
| 3.1 | Resolu (code) | `next.config.ts` | `images.remotePatterns: []` present                            |
| 7.1 | Resolu (code) | `package.json`   | `next@15.5.18` (>=15.5.16)                                     |
| 7.2 | Resolu (code) | `package.json`   | idem 7.1                                                       |
| 7.3 | Resolu (code) | `package.json`   | `pnpm audit --prod --audit-level=high` = 0                     |
| 9.1 | Resolu (code) | `next.config.ts` | `curl -sI localhost:3000` contient `Strict-Transport-Security` |
| 9.2 | Resolu (code) | `next.config.ts` | `X-Content-Type-Options: nosniff`                              |
| 9.3 | Resolu (code) | `next.config.ts` | `Referrer-Policy: strict-origin-when-cross-origin`             |
| 9.4 | Resolu (code) | `next.config.ts` | `X-Frame-Options: DENY`                                        |
| 9.5 | Resolu (code) | `next.config.ts` | `Permissions-Policy` present                                   |

---

## P1 - Phase 2

| #    | Statut                  | Fichier(s)                                                                            | Verification                                                         |
| ---- | ----------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 2.1  | Resolu (code)           | `src/lib/contact.ts`, `src/lib/site.ts`                                               | `grep -r "22994170139" src/components` = 0 occurrence en dur         |
| 4.1  | Resolu (code)           | `src/components/contact/MapsEmbed.tsx`, `src/app/(marketing)/contact/page.tsx`        | iframe sandbox sans `allow-forms`                                    |
| 4.2  | Resolu (code)           | `next.config.ts`, `MapsEmbed.tsx`                                                     | Maps charge avec `referrerPolicy="strict-origin-when-cross-origin"`  |
| 5.1  | Resolu (code)           | `src/app/(marketing)/reserver/formulaire/actions.ts`, `src/lib/reservation/schema.ts` | Server Action + zod + Resend via `src/lib/notifications.ts`          |
| 5.2  | Resolu (code)           | `src/lib/reservation/rate-limit.ts`                                                   | Upstash sliding window 5/min + 20/h                                  |
| 5.3  | Resolu (code)           | `actions.ts`, `TurnstileWidget.tsx`, schema honeypot                                  | Honeypot + time-trap + Turnstile                                     |
| 6.1  | Resolu (code)           | `.env.example`                                                                        | Fichier present a la racine                                          |
| 6.2  | Resolu (code)           | `docs/phase-2/env-setup.md`                                                           | Tableau Prod/Preview/Dev                                             |
| 7.4  | Resolu (code)           | `package.json` `pnpm.overrides`                                                       | `postcss@>=8.5.10` force                                             |
| 8.1  | Resolu (code)           | `.github/workflows/ci.yml`                                                            | `pnpm install --frozen-lockfile`                                     |
| 8.2  | Resolu (code)           | `.github/dependabot.yml`                                                              | Dependabot npm + github-actions                                      |
| 9.6  | Resolu (code)           | `next.config.ts`, `src/app/api/csp-report/route.ts`                                   | CSP enforce + report-uri                                             |
| 11.1 | Resolu (code)           | `src/components/analytics/PlausibleScript.tsx`, `layout.tsx`                          | Script charge si `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` defini               |
| 11.2 | Resolu (code)           | `layout.tsx`                                                                          | Vercel Analytics natif (pas de banniere requise pour mesure anonyme) |
| 13.1 | Resolu (code)           | `src/app/(marketing)/mentions-legales/page.tsx`                                       | GET `/mentions-legales` 200                                          |
| 13.2 | Hors scope code         | -                                                                                     | Validation juriste local requise                                     |
| 14.1 | Resolu (code)           | `sentry.*.config.ts`, `src/lib/observability/sentry-scrub.ts`                         | Init no-op si DSN absent ; scrub PII actif                           |
| 14.2 | Resolu (config externe) | -                                                                                     | UptimeRobot a configurer sur URL prod                                |
| 15.1 | Resolu (config externe) | -                                                                                     | Vercel Branch Protection dashboard                                   |
| 15.2 | Resolu (config externe) | -                                                                                     | Vercel Preview Protection dashboard                                  |
| 15.3 | Resolu (config externe) | -                                                                                     | Vercel RBAC team                                                     |
| 15.4 | Resolu (config externe) | -                                                                                     | 2FA Vercel + GitHub                                                  |
| 15.5 | Resolu (code)           | `docs/phase-2/security-runbook.md`                                                    | Section rotation cles                                                |

---

## P2 - Post-launch hardening

| #    | Statut                  | Fichier(s)                                      | Verification                                    |
| ---- | ----------------------- | ----------------------------------------------- | ----------------------------------------------- |
| 1.1  | Resolu (code)           | `eslint.config.mjs`                             | Regle `react/jsx-no-target-blank` error         |
| 2.2  | Resolu (code)           | `src/lib/whatsapp.ts`                           | `buildWhatsAppUrl()` encode + tronque 1024      |
| 2.3  | Resolu (code)           | `src/lib/contact.ts`                            | `assertE164()` exporte                          |
| 3.2  | Resolu (code)           | `next.config.ts`                                | `dangerouslyAllowSVG: false`, `minimumCacheTTL` |
| 4.3  | Accepte / P2 differe    | -                                               | OSM optionnel ; Google Maps embed en place      |
| 6.3  | Resolu (code)           | `scripts/check-secrets.sh`, `.husky/pre-commit` | gitleaks documente, optionnel                   |
| 8.3  | Resolu (code)           | `package.json`                                  | `"packageManager": "pnpm@10.15.0"`              |
| 8.4  | Resolu (code)           | `.npmrc`                                        | registry + provenance + engine-strict           |
| 9.7  | Resolu (code)           | `next.config.ts`                                | `poweredByHeader: false`                        |
| 10.1 | Resolu (code)           | `src/lib/redirects.ts`                          | `assertInternalPath()` regex stricte            |
| 10.2 | Accepte / P2 differe    | -                                               | Pas de route `/api/og` aujourd'hui              |
| 11.3 | Resolu (code)           | `src/app/(marketing)/confidentialite/page.tsx`  | Section 9 Cookies documentee                    |
| 12.1 | Resolu (code)           | `scripts/strip-exif.sh`                         | Script documente dans README                    |
| 12.2 | Accepte / P2 differe    | -                                               | `public/menu.pdf` pas encore present            |
| 14.3 | Accepte / P2 differe    | -                                               | Log centralization Vercel optionnelle           |
| 15.6 | Resolu (config externe) | -                                               | Vercel spend limits dashboard                   |
| 15.7 | Resolu (config externe) | -                                               | Vercel Firewall si plan le permet               |
| 15.8 | Resolu (code)           | `README.md`                                     | Section Deploiement Vercel                      |

---

## Commandes de verification globale

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm audit --prod --audit-level=high
```

Apres `pnpm dev` :

```bash
curl -sI http://localhost:3000/ | grep -E 'Strict-Transport|X-Content|X-Frame|Referrer|Permissions|Content-Security'
```

---

**Fin de la checklist.**

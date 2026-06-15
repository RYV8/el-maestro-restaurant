# Architecture — EL MAESTRO (Phase 2)

Document de référence aligné sur l'implémentation actuelle du dépôt. Dernière mise à jour : mai 2026.

## Stack

| Couche            | Choix                                                   |
| ----------------- | ------------------------------------------------------- |
| Framework         | Next.js 15.5 (App Router)                               |
| UI                | React 19, Tailwind CSS v4, shadcn/ui                    |
| Validation        | Zod (formulaire réservation)                            |
| E-mail            | Resend (via `src/lib/reservation/email.ts`)             |
| Rate limit        | Upstash Redis + `@upstash/ratelimit` (si env configuré) |
| Anti-bot          | Cloudflare Turnstile (formulaire)                       |
| Observabilité     | Vercel Analytics, Speed Insights, Sentry (optionnel)    |
| Hébergement cible | Vercel (CDN + Fluid Compute)                            |

## Arborescence `src/` (état réel)

```
src/
  app/
    layout.tsx              # fonts, metadata, JSON-LD, Analytics
    not-found.tsx, loading.tsx
    sitemap.ts, robots.ts
    icon.png, apple-icon.png, opengraph-image.png, favicon.ico
    api/csp-report/route.ts # rapports CSP Report-Only
    (marketing)/
      layout.tsx            # Header + Footer + WhatsApp FAB
      page.tsx              # Accueil
      carte/, ambiance/, a-propos/, contact/
      reserver/             # hub + whatsapp + formulaire (Server Action)
      mentions-legales/, confidentialite/
  components/
    layout/                 # Header, Footer, Logo, MobileMenu, WhatsAppFab
    sections/home/          # Hero, MenuHighlights, Ambiance, Reservation
    sections/               # PagePlaceholder
    reservation/            # ReservationForm, TurnstileWidget
    ui/                     # shadcn primitives + dish-card, etc.
  data/                     # dishes, nav, contact, experience, quick-infos, ...
  i18n/                     # fr.ts + index (graine Phase 3)
  lib/
    site.ts                 # NAP unique (SITE_CONFIG)
    seo.ts, jsonld.ts, format.ts, whatsapp.ts
    image-placeholders.ts   # blurDataURL hero
    notifications.ts        # seam Notifier (email → SMS)
    repositories/           # dishes, reservations (static → DB)
    reservation/            # schema Zod, email, rate-limit, turnstile
```

## Flux de données

```mermaid
flowchart TB
  visitor[Visiteur] --> cdn[Vercel CDN]
  cdn --> pages[Pages marketing SSG]
  visitor --> form[Formulaire reserver]
  form --> action[Server Action submitReservation]
  action --> zod[Zod ReservationSchema]
  action --> rl[Upstash rate limit]
  action --> ts[Turnstile verify]
  action --> repo[ReservationsRepository in-memory]
  action --> notif[ResendEmailNotifier]
  pages --> data[src/data/*.ts]
  repo --> phase3[(Postgres Phase 3)]
  notif --> sms[SMS Phase 3]
```

## Sources de vérité

| Donnée                                   | Fichier                                                   |
| ---------------------------------------- | --------------------------------------------------------- |
| NAP (téléphone, adresse, horaires, URLs) | `src/lib/site.ts`                                         |
| Liens WhatsApp                           | `src/lib/whatsapp.ts`                                     |
| Metadata / OG                            | `src/lib/seo.ts` + fichiers `src/app/opengraph-image.png` |
| JSON-LD Restaurant                       | `src/lib/jsonld.ts` + injection dans `layout.tsx`         |
| Plats vedettes                           | `src/data/dishes.ts` via `getDishesRepository()`          |

## Sécurité HTTP

Configurée dans `next.config.ts` :

- HSTS, `X-Content-Type-Options`, `X-Frame-Options`, Referrer-Policy, Permissions-Policy
- CSP en **Report-Only** (violations → `POST /api/csp-report`)
- `Cache-Control` : pages marketing `s-maxage=300`, assets `/brand` et `/fonts` immutables, `/api/*` no-store

## Scalabilité (cible 1000+ utilisateurs/jour)

- Pages marketing **pré-rendues** (pas de `cookies()` / `headers()` dynamiques sur le contenu).
- CDN absorbe le HTML via `s-maxage` + `stale-while-revalidate`.
- Formulaire : Server Action + rate limit Upstash (5/min burst, 20/h sustained quand Redis est provisionné).
- Pas de lib lourde (framer-motion, swiper) sur le MVP.

## Scripts utiles

```bash
pnpm dev          # développement
pnpm build        # build production
pnpm typecheck    # TypeScript strict
pnpm lint         # ESLint
pnpm format:check # Prettier
pnpm loadtest     # Artillery (~1000 req/min, voir loadtest/)
```

## Écarts connus vs cahier des charges

- Photos encore en `maquette-*` (shoot à planifier).
- Pages `carte`, `ambiance`, etc. : placeholders jusqu'au contenu final.
- NAP et e-mail : valeurs `[A VALIDER]` dans `SITE_CONFIG`.
- Pas de route REST `POST /api/reservation` : équivalent via Server Action (même contrat métier).

Voir [phase-3-migration.md](phase-3-migration.md) pour la feuille de route post-MVP.

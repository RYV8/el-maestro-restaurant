# Phase 3 — Coutures et plan de bascule

Ce document décrit **comment** passer de la Phase 2 (site vitrine statique + formulaire Resend) à la Phase 3 (1000+ comptes, créneaux, admin, CMS, i18n, SMS) **sans refonte** des pages publiques. Les points d'extension sont déjà en place dans le code.

Référence produit : [phase-2/cahier-des-charges.md](phase-2/cahier-des-charges.md) section 4.4.

---

## 1. Authentification et back-office

### État Phase 2

- Aucun login. Groupe de routes `(app)/admin/` **non créé** (volontairement).

### Bascule recommandée

| Option                 | Quand la choisir                                               |
| ---------------------- | -------------------------------------------------------------- |
| **Clerk**              | Intégration native Vercel Marketplace, UI prête, rôles simples |
| **Auth.js (NextAuth)** | Contrôle maximal, hébergement self-managed                     |
| **Supabase Auth**      | Si la DB est déjà sur Supabase                                 |

### Étapes

1. Créer `src/app/(app)/admin/layout.tsx` avec garde de session (middleware ou `auth()`).
2. Pages : `/admin/reservations`, `/admin/carte`, `/admin/galerie`.
3. Ne **pas** mélanger le layout admin avec `(marketing)/layout.tsx`.

```text
src/app/
  (marketing)/   # inchangé, public
  (app)/
    admin/
      layout.tsx
      page.tsx
      reservations/page.tsx
```

---

## 2. Base de données et créneaux

### État Phase 2

- `src/lib/repositories/reservations.ts` : implémentation **in-memory** (`InMemoryReservationsRepository`).
- `src/app/(marketing)/reserver/formulaire/actions.ts` appelle `getReservationsRepository().create()` puis le notifier.

### Bascule recommandée

- **Neon Postgres** (Vercel Marketplace) ou Supabase Postgres.
- ORM : Drizzle ou Prisma (choix équipe).

### Schéma minimal

```sql
CREATE TABLE reservations (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  status        TEXT NOT NULL DEFAULT 'pending',
  customer_name TEXT NOT NULL,
  phone         TEXT NOT NULL,
  email         TEXT,
  reserved_date DATE NOT NULL,
  reserved_time TIME NOT NULL,
  party_size    INT NOT NULL,
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_reservations_slot ON reservations (reserved_date, reserved_time);
```

### Swap code (seul fichier à réécrire)

Remplacer le corps de `InMemoryReservationsRepository` par des requêtes SQL dans `src/lib/repositories/reservations.ts`. **Ne pas modifier** :

- `ReservationForm.tsx`
- `submitReservation` (sauf ajout de gestion de conflit de créneau)
- Les URLs publiques

### Créneaux / overbooking

- Ajouter `src/lib/slots.ts` : `getAvailableSlots(date) → Slot[]`.
- Le Server Action vérifie la disponibilité **avant** `repository.create()`.
- UI : remplacer l'input `time` libre par un `<Select>` alimenté par `getAvailableSlots`.

---

## 3. Notifications (e-mail → SMS)

### État Phase 2

- `src/lib/notifications.ts` : interface `ReservationNotifier`, implémentation `ResendReservationNotifier` qui délègue à `sendReservationEmail`.

### Bascule

1. Créer `TwilioSmsNotifier implements ReservationNotifier` (ou Orange BJ API).
2. Introduire `NOTIFICATION_CHANNEL=email|sms|both` dans Vercel.
3. Dans `submitReservation`, après `repository.create()` :

```ts
const channels = resolveChannels(env);
await Promise.allSettled(channels.map((n) => n.notify(reservation, requestId)));
```

4. SMS types : rappel 24h avant, lien avis Google post-visite (cf. cahier des charges).

---

## 4. CMS (menu et galerie)

### État Phase 2

- `src/lib/repositories/dishes.ts` lit `src/data/dishes.ts`.

### Bascule

1. Choisir Sanity, Strapi ou Decap (Git-based).
2. Remplacer `StaticDishesRepository.list()` par `cms.fetch(DISHES_QUERY)`.
3. Pages concernées : `(marketing)/carte`, sections galerie `ambiance`.
4. Activer **Cache Components** / `cacheTag('dishes')` sur Next 16+ quand le CMS est branché (cf. audit hygiène H.4).

---

## 5. Internationalisation (EN)

### État Phase 2

- `src/i18n/fr.ts` + `src/i18n/index.ts` (`export const dict = fr`).
- Copy unique encore majoritairement en JSX.

### Bascule

1. Installer `next-intl` (ou équivalent).
2. Créer `src/i18n/en.ts` miroir de `fr.ts`.
3. Routes : `/[locale]/carte`, etc. ou sous-domaine `en.elmaestro.bj`.
4. Étendre `buildMetadata()` dans `seo.ts` avec `alternates.languages`.
5. Migrer progressivement les strings de `dict` depuis les composants.

---

## 6. Paiement / acompte

**Ne pas implémenter avant validation propriétaire.**

- CTA événements → WhatsApp suffit en Phase 2/3 early.
- Quand validé : Kkiapay / FedaPay / Stripe selon moyens de paiement locaux.
- Nouvelle route `(marketing)/evenements` + webhook dédié, isolé du flux réservation table.

---

## 7. Checklist de bascule (ordre suggéré)

| #   | Tâche                                             | Bloque            |
| --- | ------------------------------------------------- | ----------------- |
| 1   | Figer NAP dans `SITE_CONFIG`                      | Go-live           |
| 2   | Photos réelles + renommage `lemaestro-*`          | Go-live           |
| 3   | Passer CSP de Report-Only à enforce               | Sécurité prod     |
| 4   | Provisionner Upstash + Turnstile + Resend en prod | Formulaire        |
| 5   | Neon + migrations `reservations`                  | Créneaux          |
| 6   | Admin read-only réservations                      | Exploitation      |
| 7   | Slot manager + validation créneaux                | Overbooking       |
| 8   | CMS carte                                         | Contenu dynamique |
| 9   | `next-intl` EN                                    | Marché anglophone |
| 10  | SMS notifier                                      | Fidélisation      |

---

## 8. Fichiers à ne jamais casser (contrat public)

- `src/lib/site.ts` — NAP
- `src/lib/whatsapp.ts` — liens WhatsApp
- `src/app/(marketing)/layout.tsx` — chrome global
- URLs : `/`, `/carte`, `/reserver`, `/contact`, etc.

Toute évolution Phase 3 doit passer par les **repositories** et **notifiers**, pas par duplication de logique dans les composants UI.

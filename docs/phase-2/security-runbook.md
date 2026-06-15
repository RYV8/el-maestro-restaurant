# Runbook securite - EL MAESTRO

**Version :** 1.0  
**Date :** 20 mai 2026  
**Audience :** developpeur, responsable mise en prod  
**Reference :** `docs/phase-2/security-audit.md`

---

## 1. Cookies et stockage local

| Nom       | Type | Duree | Finalite                                     |
| --------- | ---- | ----- | -------------------------------------------- |
| _(aucun)_ | -    | -     | Le site n'utilise pas de cookie de tracking. |

Notes :

- **Vercel Analytics / Speed Insights** : mesure anonymisee, pas de cookie tiers.
- **Plausible** (si `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` est defini) : cookieless, pas de banniere requise.
- **Turnstile** : cookie Cloudflare ephemere pour la verification anti-bot sur `/reserver/formulaire` uniquement.

---

## 2. Rotation des cles et secrets

| Secret                     | Frequence              | Procedure                                                                                                         |
| -------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`           | 6 mois ou off-boarding | Creer une nouvelle cle Resend, mettre a jour Vercel Production + Preview, revoquer l'ancienne apres 24 h de soak. |
| `TURNSTILE_SECRET_KEY`     | 6 mois ou off-boarding | Regenerer dans Cloudflare Dashboard, mettre a jour Vercel, tester le formulaire.                                  |
| `UPSTASH_REDIS_REST_TOKEN` | 6 mois ou off-boarding | Regenerer dans Upstash Console, mettre a jour Vercel.                                                             |
| `SENTRY_DSN`               | Sur compromission      | Regenerer le projet Sentry ou la cle DSN.                                                                         |

Regles :

- Cles **distinctes** entre Production et Preview (voir `docs/phase-2/env-setup.md`).
- Ne jamais committer de `.env*` (verifie par `.gitignore` + pre-commit gitleaks optionnel).
- Apres rotation, lancer un smoke test : soumission formulaire + verification e-mail.

---

## 3. Reponse a incident (resume)

### 3.1 Fuite de secret (cle API exposee)

1. Revoquer la cle compromise immediatement (Resend / Turnstile / Upstash / Sentry).
2. Generer une nouvelle cle et mettre a jour Vercel (Production en priorite).
3. Verifier les logs Vercel / Sentry pour usage anormal (48 h).
4. Documenter l'incident (date, cause, actions) dans un ticket interne.

### 3.2 Spam massif sur le formulaire

1. Verifier que Turnstile et Upstash sont actifs en Production (`TURNSTILE_SECRET_KEY`, `UPSTASH_*`).
2. Consulter les logs `[reservation] rate-limited` et `[reservation] turnstile-failed`.
3. Si necessaire, reduire la fenetre Upstash (5/min -> 3/min) via `src/lib/reservation/rate-limit.ts`.
4. Activer Vercel Firewall rate-limit sur `/api/*` si disponible sur le plan.

### 3.3 Violations CSP en production

1. Consulter les logs `[csp-report]` (route `/api/csp-report`) ou Sentry.
2. Identifier la directive violee (`blocked-uri`, `violated-directive`).
3. Ajuster `next.config.ts` CSP si la ressource est legitime.
4. Ne jamais assouplir `frame-ancestors`, `object-src`, `base-uri`.

### 3.4 Indisponibilite (5xx)

1. Verifier le statut Vercel + UptimeRobot (si configure).
2. Consulter Sentry pour les erreurs serveur (tags `requestId`).
3. Rollback Vercel vers le dernier deploiement stable si regression.

---

## 4. Checklist pre-deploy

Reprend et operationalise l'Annexe D de l'audit :

- [ ] `pnpm lint && pnpm typecheck && pnpm build` reussissent en local.
- [ ] `pnpm audit --prod --audit-level=high` retourne 0 vulnerabilite high+.
- [ ] Aucun fichier `.env*` dans le diff git.
- [ ] En-tetes verifies : `curl -sI https://<preview-url>/ | grep -E 'Strict-Transport|X-Content|X-Frame|Referrer|Permissions|Content-Security'`.
- [ ] CSP en mode **enforce** (`Content-Security-Policy`, pas `-Report-Only`).
- [ ] `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_*` configures en Production.
- [ ] Variables `NEXT_PUBLIC_*` revues : aucune ne contient de secret.
- [ ] Pages `/mentions-legales` et `/confidentialite` accessibles.
- [ ] Formulaire teste : honeypot, time-trap, rate-limit, Turnstile, e-mail recu.
- [ ] Sentry recoit un evenement test (si DSN configure).
- [ ] Branch protection Vercel activee sur `main` (config dashboard).
- [ ] 2FA confirme sur tous les membres team Vercel + GitHub.

---

## 5. Checklist post-deploy (J+1)

- [ ] `securityheaders.com` grade A ou A+ sur l'URL prod.
- [ ] Aucune violation CSP legitime non traitee dans `/api/csp-report` (24 h).
- [ ] Test formulaire avec un vrai numero : e-mail recu, aucun log PII dans Vercel logs.
- [ ] UptimeRobot (si configure) en vert.

---

## 6. Contacts et escalade

| Role               | Action                                               |
| ------------------ | ---------------------------------------------------- |
| Developpeur        | Correction code, deploiement Preview, rotation cles  |
| Responsable projet | Validation juridique mentions-legales, go/no-go prod |
| Hebergeur (Vercel) | Support plan, Firewall, spend limits                 |

---

**Fin du runbook.**

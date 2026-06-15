# Load testing

Sprint 3 acceptance criterion from the hygiene/scalability action plan:
**1000 req/min, p95 < 2 s, 0 % errors on marketing pages, < 1 % errors on
`/api/reservation` (Server Action endpoint).**

## Running locally against `pnpm start`

Recommandé (sans dépendance Artillery, fonctionne hors ligne) :

```bash
pnpm build && pnpm start &
pnpm loadtest
# ou : node scripts/loadtest-marketing.mjs http://127.0.0.1:3000
```

Alternative Artillery (nécessite réseau npm) :

```bash
LOAD_TARGET=http://localhost:3000 pnpm run loadtest:artillery
```

The `marketing.yml` scenario fires a sustained 17 arrivals/second for 60 s
(~1000 requests). Each virtual user hits `/`, `/carte`, `/reserver` with a 2 s
think time. We do not load-test the reservation Server Action by default
because successful submissions would send real Resend e-mails. To benchmark
the form, replace `RESEND_API_KEY` with an empty value first (the notifier
falls back to no-op).

## Running against a Vercel preview

```bash
LOAD_TARGET=https://<your-preview>.vercel.app \
  pnpm dlx artillery@latest run loadtest/marketing.yml
```

Adjust the `arrivalRate` upwards once Upstash + Vercel BotID are provisioned;
Phase 3 should aim for 3000 req/min sustained.

## Acceptance thresholds (`ensure` block)

The scenario fails the run if either:

- `p95` page latency exceeds 1500 ms (budget = 2000 ms minus 500 ms for the
  network from your laptop to Vercel), or
- error rate exceeds 1 %.

## CI

Lighthouse CI runs separately in `.github/workflows/lighthouse.yml` (opt-in:
needs `LHCI_GITHUB_APP_TOKEN`). Load tests are not run on every PR; they are
triggered manually from the GitHub Actions UI.

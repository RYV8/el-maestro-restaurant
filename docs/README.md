# Documentation EL MAESTRO

Index des livrables et documents de référence pour le site vitrine **EL MAESTRO** (Abomey-Calavi, Bénin).

## Par où commencer

| Profil                  | Document recommandé                                                                                                                                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Propriétaire / client   | [phase-2/cahier-des-charges.md](phase-2/cahier-des-charges.md), [phase-1/01-kickoff-owner-checklist.md](phase-1/01-kickoff-owner-checklist.md), [phase-1/09-owner-review-checklist.md](phase-1/09-owner-review-checklist.md) |
| Développeur             | [ARCHITECTURE.md](ARCHITECTURE.md), [phase-2/env-setup.md](phase-2/env-setup.md), [phase-3-migration.md](phase-3-migration.md)                                                                                               |
| Sécurité / mise en prod | [phase-2/security-audit.md](phase-2/security-audit.md), [phase-2/security-checklist.md](phase-2/security-checklist.md), [phase-2/security-runbook.md](phase-2/security-runbook.md)                                           |

## Phase 1 — Découverte et design (interne + client)

| Document                                                                       | Audience | Description                                   |
| ------------------------------------------------------------------------------ | -------- | --------------------------------------------- |
| [phase-1/README.md](phase-1/README.md)                                         | Interne  | Sommaire Phase 1                              |
| [phase-1/01-kickoff-owner-checklist.md](phase-1/01-kickoff-owner-checklist.md) | Client   | Checklist kickoff propriétaire                |
| [phase-1/02-facebook-audit.md](phase-1/02-facebook-audit.md)                   | Interne  | Audit page Facebook                           |
| [phase-1/03-research-benchmark.md](phase-1/03-research-benchmark.md)           | Interne  | Benchmark concurrentiel                       |
| [phase-1/04-diagnostic-strategy.md](phase-1/04-diagnostic-strategy.md)         | Interne  | Diagnostic et stratégie                       |
| [phase-1/05-ia-user-flows.md](phase-1/05-ia-user-flows.md)                     | Interne  | Parcours utilisateur                          |
| [phase-1/06-design-system.md](phase-1/06-design-system.md)                     | Interne  | Design system                                 |
| [phase-1/07-content-photo-brief.md](phase-1/07-content-photo-brief.md)         | Client   | Brief photo                                   |
| [phase-1/08-handoff-dossier.md](phase-1/08-handoff-dossier.md)                 | Interne  | Dossier handoff                               |
| [phase-1/09-owner-review-checklist.md](phase-1/09-owner-review-checklist.md)   | Client   | Revue propriétaire                            |
| [phase-1/mockups/](phase-1/mockups/)                                           | Interne  | Maquettes HTML statiques (référence visuelle) |

## Phase 2 — Spécification et audits (vivants)

| Document                                                                     | Audience         | Description                                   |
| ---------------------------------------------------------------------------- | ---------------- | --------------------------------------------- |
| [phase-2/cahier-des-charges.md](phase-2/cahier-des-charges.md)               | Client + interne | Cahier des charges site Phase 2               |
| [phase-2/hygiene-scalability-audit.md](phase-2/hygiene-scalability-audit.md) | Interne          | Audit hygiène et scalabilité (note 6,5 → 9,5) |
| [phase-2/security-audit.md](phase-2/security-audit.md)                       | Interne          | Audit sécurité                                |
| [phase-2/design-improvements.md](phase-2/design-improvements.md)             | Interne          | Pistes design                                 |
| [phase-2/env-setup.md](phase-2/env-setup.md)                                 | Interne          | Variables d'environnement                     |
| [phase-2/security-checklist.md](phase-2/security-checklist.md)               | Interne          | Checklist sécurité pré-prod                   |
| [phase-2/security-runbook.md](phase-2/security-runbook.md)                   | Interne          | Runbook incidents sécurité                    |
| [phase-2/assets/](phase-2/assets/)                                           | Interne          | Diagrammes Mermaid (sitemap, flux)            |

## Phase 3 — Évolution post-MVP

| Document                                     | Audience | Description                                    |
| -------------------------------------------- | -------- | ---------------------------------------------- |
| [phase-3-migration.md](phase-3-migration.md) | Interne  | Coutures et bascule (auth, DB, CMS, i18n, SMS) |

## Code et exploitation

- **Architecture applicative** : [ARCHITECTURE.md](ARCHITECTURE.md)
- **Tests de charge** : [../loadtest/README.md](../loadtest/README.md)
- **CI** : `.github/workflows/ci.yml`
- **Lighthouse CI** (manuel) : `.github/workflows/lighthouse.yml`

## Conventions

- Documents **client** : peuvent être partagés au propriétaire tel quel.
- Documents **interne** : recherche, audits techniques, mockups de travail.
- Pas de tiret cadratin (U+2014) dans les nouveaux documents techniques ; tiret simple `-` uniquement.

# 08. Handoff dossier (Phase 1 → Phase 2)

**Projet:** Site vitrine MVP **EL MAESTRO**, Abomey-Calavi, Bénin.  
**Livrable Phase 1:** documentation + maquettes HTML de référence + spécifications Figma (inventaire cadres et composants).

## 1. Résumé exécutif

EL MAESTRO est positionné comme **lounge** accueillant **familles, amis et solitaires**, avec un besoin fort de **confiance** (avis, NAP, horaires) et de **contact rapide** (WhatsApp). Le MVP exclut moteur de créneaux et back-office.

## 2. Périmètre MVP (à coder en Phase 2)

| Id    | Fonctionnalité    | Détail                                                                                                                         |
| ----- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| MVP-1 | Pages publiques   | Accueil, Carte, Ambiance, À propos, Contact, Réserver (2 variantes proposées: WA + formulaire), Mentions, Confidentialité, 404 |
| MVP-2 | SEO de base       | Title/description par page, Open Graph, `lang=fr`                                                                              |
| MVP-3 | Carte             | Intégration PDF + encadré “plats vedettes” (données statiques ou CMS léger)                                                    |
| MVP-4 | Contact           | Carte embed (OSM ou Google), `tel:` et `wa.me`                                                                                 |
| MVP-5 | Formulaire simple | POST vers service email (ex. Formspree, Resend API) ou mailto en dernier recours                                               |
| MVP-6 | Performance       | Images lazy, formats modernes, LCP raisonnable sur mobile                                                                      |

## 3. Hors périmètre MVP (backlog)

- Réservation par **créneaux**, capacité, annulation self-service.
- **Admin** (réservations, carte, galerie).
- **SMS** / rappels automatiques.
- Paiement ligne ou acompte.
- Version **anglaise** complète (option Phase 2+).

## 4. Spécifications design

- Voir [06-design-system.md](./06-design-system.md) et [design-tokens.json](./design-tokens.json).
- Maquettes HTML: dossier [mockups/](./mockups/) (référence visuelle; reproduction Figma attendue pour asset handoff officiel).

## 5. Pile technique recommandée (Phase 2, non contractuelle)

- **Next.js 15** (App Router) + **TypeScript** + **Tailwind** (déjà amorcé dans le dépôt).
- Hébergement: **Vercel** ou équivalent.
- Formulaire: **Resend** ou fournisseur mail adapté au Bénin.
- Analytics: **Plausible** ou **Vercel Analytics** (choix à trancher).

## 6. Checklist données bloquantes avant build

- [ ] Téléphone canonique
- [ ] Horaires réels
- [ ] Adresse / repère exact pour carte
- [ ] PDF carte ou textes plats + prix XOF
- [ ] Mention légale (raison sociale, RCCM si fourni)

## 7. Hypothèses ouvertes

- Deux numéros publics peuvent coexister **si** le propriétaire le souhaite (ex. cuisine vs événements), mais il faudra **libellés clairs**.
- “Toujours ouvert” sur Meta est considéré comme **non fiable** jusqu’à validation.

## 8. Livrables Phase 1 fournis dans ce dépôt

- Dossier `docs/phase-1/` (audit, stratégie, IA, contenu, handoff).
- `docs/phase-1/mockups/*.html` (référence haute fidélité locale).

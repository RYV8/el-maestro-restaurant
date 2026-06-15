# 05. Information architecture and user flows (MVP)

## MVP sitemap

```mermaid
flowchart TD
    Home[Accueil]
    Home --> Carte[Notre carte]
    Home --> Ambiance[Ambiance et evenements]
    Home --> About[A propos]
    Home --> Contact[Contact et horaires]
    Home --> Reserve[Reserver]
    Home --> Legal[Mentions legales]
    Legal --> Privacy[Politique de confidentialite]
```

**404:** standalone error page.

## Content inventory (MVP)

| Page                         | Purpose                    | Key modules                                            |
| ---------------------------- | -------------------------- | ------------------------------------------------------ |
| Accueil                      | Positioning + trust + CTAs | Hero, pitch, 3 USP, teaser carte, teaser galerie, CTAs |
| Notre carte                  | Dish decision              | Categories or PDF + hero dishes (XOF)                  |
| Ambiance et événements       | Desire / social proof      | Grid, privatisation blurb                              |
| À propos                     | Story                      | Text + optional portrait                               |
| Contact et horaires          | Utility                    | NAP, map, hours                                        |
| Réserver                     | Conversion                 | WhatsApp variant + simple form variant (prototype)     |
| Mentions légales             | Compliance                 | Shell + placeholders                                   |
| Politique de confidentialité | Compliance                 | Shell + placeholders                                   |

## Flow A: visitor contacts via WhatsApp (MVP)

```mermaid
flowchart LR
    A[Accueil] --> B[Voir CTA WhatsApp]
    B --> C[wa.me avec message prerempli]
```

## Flow B: visitor submits simple request (MVP)

```mermaid
flowchart LR
    A[Accueil] --> B[Reserver]
    B --> C[Formulaire nom date heure couverts tel]
    C --> D[Confirmation a ecran plus email au gerant en Phase 2]
```

## Flow C: trust after visit (operations, not UI)

```mermaid
flowchart LR
    A[Service reussi] --> B[Message remerciement WhatsApp]
    B --> C[Lien avis Google ou Facebook]
```

## Explicit exclusions (MVP)

- Admin login, slot engine, calendar sync, SMS automation (post-MVP).

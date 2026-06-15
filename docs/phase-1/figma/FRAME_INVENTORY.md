# Figma frame inventory (MVP)

Create one Figma file **EL MAESTRO MVP** with pages: **Cover**, **Foundations**, **Components**, **MVP Mobile**, **MVP Desktop**, **Flows**.

## Frame sizes

| Target  | Width | Height | Notes                                     |
| ------- | ----- | ------ | ----------------------------------------- |
| Mobile  | 390   | 844    | Safe area for notch in autolayout padding |
| Desktop | 1440  | 900    | Content max width 1120-1200 centered      |

## Mobile frames (duplicate each for states if needed)

1. `M / 01 Accueil`
2. `M / 02 Notre carte`
3. `M / 03 Ambiance et evenements`
4. `M / 04 A propos`
5. `M / 05 Contact et horaires`
6. `M / 06 Reserver WhatsApp`
7. `M / 07 Reserver formulaire`
8. `M / 08 Mentions legales`
9. `M / 09 Politique confidentialite`
10. `M / 404`
11. `M / Menu overlay` (hamburger open)

## Desktop frames

Prefix `D /` with same numbers 01-11 (no menu overlay if persistent nav).

## Prototype links

- Accueil → Carte, Ambiance, À propos, Contact, Réserver.
- Réserver → branch **WhatsApp** and **Form** screens from single CTA choice on Accueil (optional hotspot).

## Export

- PDF export for owner: **MVP Mobile** page only is often enough for approval.
- FigJam optional for workshop notes.

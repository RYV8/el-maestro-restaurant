# Figma component spec (MVP library)

Build as **components** with variants where noted. Naming: `lemaestro / category / name`.

## Buttons

- **Primary:** solid `accent`, text on light; hover darker; disabled 40% opacity.
- **Secondary:** outline `primary` 1px; hover fill subtle.
- **Ghost:** text only `muted` → `primary` on hover.
- **Sizes:** sm (36px min height), md (44px), lg (52px).
- **Icon slot:** optional left icon (WhatsApp, phone, map pin).

## Inputs

- **Text, tel, textarea:** label above, 8px gap, 44px min tap height, radius md, border `subtle`.
- **Invalid:** border `accent`, message under field.

## Cards

- **Dish card:** image 16:10, title, description 2 lines max, price XOF right, optional badge “Signature”.
- **USP card:** icon 24, title, one line body.

## Navigation

- **Header mobile:** logo, hamburger.
- **Header desktop:** logo, inline links, CTA Réserver.
- **Footer:** 3-4 columns on desktop, stack on mobile.

## Chips

- Category filter (Carte): selected = `accent` fill + white text; idle = outline.

## FAB

- WhatsApp circle 56px, shadow level 2, `accent-secondary` or brand green **#25D366** only for WhatsApp mark consistency (discuss with owner).

## Modal / sheet (optional)

- Lightbox image in **Ambiance** (mobile bottom sheet).

## Empty states

- Carte: “Carte complète bientôt” + CTA WhatsApp.
- Galerie: placeholder grid with icon.

## Tokens binding

Link Figma color styles to names in [design-tokens.json](../design-tokens.json).

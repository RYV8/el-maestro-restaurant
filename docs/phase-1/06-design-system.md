# 06. Design system (MVP)

## Principles

1. **Locale-first:** Bénin, Abomey-Calavi. Warm **lounge** evening lighting, not generic “EU trattoria” tropes unless the owner explicitly sells Italian positioning.
2. **Inclusive tone:** family, friends, solo (aligned with Facebook intro).
3. **Mobile-first:** primary traffic is phone on 3G/4G; large tap targets, short copy blocks.
4. **Trust-forward:** hours, phone, WhatsApp, map **above the fold** on Accueil.
5. **Typography:** decorative serif for **titles only**; humanist sans for body (matches existing stack: Playfair Display + Inter).
6. **No em dash** (U+2014) in UI copy or project docs.

## Color roles (token names)

| Token              | Role                                                 |
| ------------------ | ---------------------------------------------------- |
| `canvas`           | Page background (warm off-white / sand)              |
| `surface`          | Cards, modals                                        |
| `primary`          | Main text                                            |
| `muted`            | Secondary text                                       |
| `accent`           | Primary CTA, key highlights (deep wine / terracotta) |
| `accent-secondary` | Secondary highlights (muted gold)                    |
| `subtle`           | Borders, dividers                                    |

## Type scale (px intent)

12 / 14 / 16 / 20 / 28 / 40 / 64 aligned with `@theme` in `globals.css`.

## Spacing

Use steps of **4, 8, 12, 16, 24, 32, 48, 64** px in Figma layout grids.

## Radius

4 / 8 / 16 / full (pill).

## Imagery

- **Hero:** exterior or interior at golden hour OR strong bar mood with shallow depth of field.
- **Plates:** 45° and top-down; steam or gloss where authentic (no stock clichés).
- **People:** real guests or staff with **consent**; avoid obvious stock models.
- **Events:** banners, cakes, groups if aligned with real programming.

## Iconography

**Lucide** 24px default (already in repo). Do not add new icon packs per project rules.

## Motion (optional in prototype)

Subtle hover on cards (150-200ms); no parallax that hurts performance on low-end phones.

## Accessibility

- Body text **contrast** AA vs `canvas` and `surface`.
- Visible **focus** rings on interactive elements.
- Form labels always visible (not placeholder-only).

## Figma setup suggestion

1. Page **Foundations:** color styles, text styles, effect styles.
2. Page **Components:** buttons, inputs, cards, nav, footer, chip, FAB WhatsApp.
3. Page **MVP screens:** mobile frames 390×640 (iPhone 13 / 14 width class) + desktop 1440×900.
4. Use **auto layout** and **8pt grid**.

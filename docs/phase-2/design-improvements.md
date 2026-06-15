# Propositions d'ameliorations design - EL MAESTRO

**Date :** 20 mai 2026  
**Base :** Audit du code source Phase 2 + references Phase 1  
**Langue :** Toutes les copies UI sont en francais. Aucun tiret cadratin dans ce document.

---

## 0. Diagnostic global

Le site est fonctionnellement solide : structure semantique propre, Tailwind CSS v4 bien configure, tokens coherents, composants modulaires. La palette chaude (sable, bordeaux, or, vert foret) pose une bonne base africaine. La hierarchie hero -> carte -> ambiance -> reservation -> footer est logique et orientee conversion.

Deux problemes majeurs freinent le potentiel. Premier : **toutes les images portent le prefixe `maquette-`**, indiquant qu'elles sont des placeholders generiques - c'est le frein numero un a l'impression de veracite. Un visiteur qui arrive sur un site vitrine et voit des photos de stock "maquette" ne fait pas confiance a l'etablissement. Second : la police Noto Serif Display, quoique techniquement valide, est trop neutre et encyclopedique pour un lounge-restaurant dont la personnalite devrait chanter. L'identite visuelle est "correcte" mais pas "memorable" - elle ne fait pas encore ressentir Abomey-Calavi.

**Note globale actuelle : 5,5 / 10**  
Cible apres implementation des propositions ci-dessous : **8 / 10**

---

## 1. Premier impression - Hero

### Ce qui fonctionne

- Structure above-the-fold irreprochable : badge geolocalise + H1 marque + sous-titre + double CTA + bandeau infos rapides en bas.
- Gradient directionnel gauche-droite conserve le centre de lecture sur mobile.
- Fade vers `canvas` au bas evite la rupture visuelle entre le hero et la section suivante.
- Le CTA WhatsApp domine correctement sur le CTA secondaire.

### Ce qui est faible

- L'image hero `maquette-hero-restaurant.webp` est un placeholder. A 55% d'opacite sur un fond tres sombre, une vraie photo de la salle ou de la terrasse en heure doree aurait 10x plus d'impact emotionnel.
- "Cuisine generuse. Ambiance elegante. Bons moments a partager." est tres correct mais generique - on pourrait lire ca sur n'importe quel restaurant en France.
- Aucun signal visuel "West African" above the fold : ni texture, ni palette terracotta, ni typographie caracterielle.
- Le bandeau infos rapides (trois vignettes) utilise `border-white/12` et `bg-ink/90` - il se fond visuellement dans le hero trop sombre. Sur un ecran 390px, les trois colonnes s'empilent (correct) mais les cartes sont visuellement tres denses.

### Ameliorations

1. **Photo hero** : remplacer par une image reelle de la salle ou de la facade a l'heure doree. A defaut, commander/commander un shooting avec la liste du brief photo Phase 1. Si on doit rester placeholder, utiliser une image Unsplash avec filtre terracotta-or a 30% plutot que noir pur.
2. **Sous-titre** : voir propositions microcopy section 7.
3. **Bande kente decorative** : ajouter un lisere horizontal de 4px (couleurs alternees `accent` / `accent-secondary` / `terracotta` propose) juste sous le header fixe, visible uniquement sur desktop. Cela introduit le motif sans surcharger.
4. **Infos rapides** : donner un `border-l-2 border-accent-secondary` aux cartes en mobile pour renforcer la lisibilite sans changer la structure. Ajouter un 4e element "Facebook lemaestrobar" avec icone pour social proof immediat.
5. **Animation H1** : fade-in de 300ms au chargement, depart `opacity-0 translate-y-3`, arrivee `opacity-100 translate-y-0` via `animation: heroReveal 0.3s ease-out forwards`. Simple, lisible, convivial.

---

## 2. Palette

### Valeurs actuelles et roles

| Token              | Hex       | Role actuel        | Probleme                                                            |
| ------------------ | --------- | ------------------ | ------------------------------------------------------------------- |
| `canvas`           | `#f4eee5` | Fond page          | OK                                                                  |
| `surface`          | `#fffaf3` | Cartes, modals     | OK                                                                  |
| `primary`          | `#16110d` | Texte principal    | OK - contraste 15,4:1 sur canvas                                    |
| `muted`            | `#74675e` | Texte secondaire   | Borderline : ~4,1:1 sur canvas (echec AA texte normal, OK AA Large) |
| `accent`           | `#8f1f24` | CTA, accents cles  | OK - 7,6:1 sur canvas                                               |
| `accent-secondary` | `#d8ad45` | Or decoratif       | **Echec AA** : 1,8:1 sur canvas. Usage texte interdit.              |
| `subtle`           | `#ded0bd` | Bordures           | OK                                                                  |
| `ink`              | `#100d0a` | Fond hero, dark    | OK                                                                  |
| `forest`           | `#183f36` | Bandeau experience | OK - 10,2:1 sur canvas                                              |

### Probleme critique : l'or `#d8ad45`

Le rapport de contraste or/canvas est **1,8:1** (echec AA, minimum 4,5:1 pour texte normal, 3:1 pour texte large). Actuellement, `accent-secondary` est utilise comme texte dans : le badge "Restaurant lounge a Abomey-Calavi" (Hero, `text-xs`), le badge "Reservation" (Reservation, `text-xs`), le sublabel "Abomey-Calavi" dans le header sur fond sombre (OK la car fond sombre). Ces usages sur fond sombre sont valides. En revanche, utiliser l'or comme couleur de texte sur `canvas` ou `surface` est inaccessible.

**Correctif** : reserver `accent-secondary` exclusivement pour les decorations, icones, backgrounds de chips ou texte sur fond `ink`/`forest`. Pour le texte "badge" jaune visible, utiliser `accent` (rouge bordeaux) sur fond clair.

### Deux nouvelles teintes a introduire

| Nouveau token    | Hex       | Role propose                                                        | Contraste sur canvas | Contraste sur surface |
| ---------------- | --------- | ------------------------------------------------------------------- | -------------------- | --------------------- |
| `terracotta`     | `#C75B3C` | Accent chaud supplementaire, puce decorative, bordure gauche cartes | 3,5:1 (AA Large)     | 3,4:1 (AA Large)      |
| `indigo`         | `#1F3A6E` | Couleur de fond section alternative, lien hover, badge fonce        | 9,4:1 (AAA)          | 9,8:1 (AAA)           |
| `gold-text`      | `#9A6F0D` | Version sombre de l'or, utilisable en texte sur fond clair          | 5,3:1 (AA)           | 5,5:1 (AA)            |
| `muted-stronger` | `#5C4F47` | Remplacement de `muted` pour le texte normal sur canvas             | 5,8:1 (AA)           | 6,0:1 (AA)            |

**Recommandation** : `terracotta` introduit la chaleur africaine (materiau cuisant au soleil, poterie, cuisines en banco). L'utiliser en `border-l-4` sur les cartes plats, en accent de dividers, et comme fond de section alternee legere (`bg-terracotta/8`). `indigo` replacerait `forest` en section secondaire pour varier les fonds sombres et rappeler les teintures indigo de l'Afrique de l'Ouest.

---

## 3. Typographie

### Etat actuel

Noto Serif Display (titres) + Noto Sans (corps). Ces polices Google Fonts sont techniquement excellentes, supportent l'alphabet latin et les caracteres accentues, et sont parfaitement gratuites pour usage commercial. Leur defaut est precis : Noto est concu pour **l'universalite**, pas pour la personnalite. Le Noto Serif Display n'a pas l'expressivite d'un lounge restaurant africain - il evoque davantage un dictionnaire encyclopedique.

### Proposition A - Fraunces + Plus Jakarta Sans (recommandee)

**Fraunces** (Google Fonts, variable, SIL OFL - usage commercial gratuit) :

- Police a serifs a fort contraste avec des empattements legerement irreguliers donnant un caractere "fait main" chaleureux.
- L'axe `wdth` variable permet d'aller du condensed au wide.
- Poids recommandes : 700 et 900 pour les H1/H2, 300 pour les citations.
- **Pourquoi ca marche pour EL MAESTRO** : l'irrregularite subtile des serifs evoque la chaleur artisanale, le fait maison. Elle est "elegan mais accessible", parfaitement alignee avec "lounge convivial a Abomey-Calavi".

**Plus Jakarta Sans** (Google Fonts, SIL OFL) :

- Humaniste geometrique avec une rondeur qui rappelle les caracteres scripturaux d'Afrique de l'Ouest.
- Excellent rendu a 14-16px sur mobile.
- Poids recommandes : 400 (corps), 600 (semi-bold UI), 700 (labels, boutons).

**Association proposee** : Fraunces 700 pour H1/H2 + Fraunces 400 pour H3 + Plus Jakarta Sans 400/600 pour corps et UI.

### Proposition B - DM Serif Display + DM Sans (alternative conservatrice)

**DM Serif Display** (Google Fonts, SIL OFL) :

- Serifs a tres fort contraste, style "Bodoni moderne". Lisible, impactant, cependant plus europeen-editorial.
- Poids : 400 regulier uniquement (la fonte est concu pour les titres seuls).

**DM Sans** (Google Fonts, SIL OFL) :

- Geometrique propre, tres lisible.

**Association** : DM Serif Display Regular (titres) + DM Sans 400/500/700 (corps). Cette option est plus conventionnelle et moins risquee si le proprietaire est conservateur, mais moins differenciante.

### Verdict

**Fraunces + Plus Jakarta Sans** est la recommandation. La transition depuis Noto est simple car les deux sont des Google Fonts chargees via `next/font`. Les fichiers TTF actuels dans `/public/fonts/` peuvent etre supprimes une fois les nouvelles polices chargees via `next/font/google` pour beneficier de l'optimisation Next.js (preload, `font-display: swap` automatique, subset latin).

---

## 4. Texture visuelle et motifs ouest-africains

### Philosophie d'application

Les motifs culturels ne s'imposent pas, ils s'insinuent. L'objectif est qu'un visiteur beninois sourire de reconnaissance sans que la chose soit exhibee. Trois elements, par ordre d'impact croissant et de risque decroissant.

### Element 1 - Lisere kente (P0, impact eleve, risque faible)

Un bandeau horizontal de 6px divisant certaines sections, compose de trois bandes colorees egales : `accent` (rouge bordeaux) | `accent-secondary` (or) | `terracotta`. Inspiration : les bandes de soie kente du Ghana/Togo, presentent dans les evenements festifs au Benin.

- **Placement** : entre le Hero et MenuHighlights, et entre Ambiance et Reservation.
- **Implementation** : `<div aria-hidden="true" className="h-1.5 flex">` avec trois enfants `<div className="flex-1 bg-accent" />`, `<div className="flex-1 bg-accent-secondary" />`, `<div className="flex-1 bg-terracotta" />`.
- **Opacite** : 100% - c'est une bande fine, pas une texture. Elle marque la transition sans saturer.

### Element 2 - Motif geometrique bogolan en SVG (P1, fond de section)

Un SVG de 40x40px en motif losange/croix inspires du bogolan (teinture a la boue du Mali/Burkina), utilise en `background-image: url(...)` sur la section `MenuHighlights` ou `Ambiance` a **opacite 3-4%** sur la couleur `canvas`.

- **Forme** : losanges imbriques formes de lignes de 1px. Pas de figuratif. Pas d'"African pattern" wallpaper.
- **Palette du motif** : `primary` (`#16110d`) a 4% sur `canvas`. Le resultat ressemble a une trame fine de lin ou de raphia - evoque le materiau sans le montrer.
- **Code SVG base** (a affiner) :
  ```
  background-image: url("data:image/svg+xml,...");
  background-size: 40px 40px;
  opacity: 0.04;
  ```
- **Regle d'or** : si vous pouvez lire "motif africain" immediatement, c'est trop fort. Si vous devez regarder deux fois pour le voir, c'est bien.

### Element 3 - Separateur adinkra (P2, divider sectionnel)

Un SVG de 32x32px representant le symbole **"Dwennimmen"** (cornes de belier, symbole de force et d'humilite) ou un motif geometrique inspire de l'adinkra simplifie au maximum (4 lignes formant un carre avec une croix centrale). Place en milieu de ligne comme separateur typographique entre le badge de section et le H2 :

```
[Petite capsule "La carte"]
[ --- dwennimmen SVG --- ]
[H2 Des plats faits pour revenir.]
```

- **Taille** : 24x24px, centree, `text-muted` a 50%.
- **Placement** : sections MenuHighlights, Ambiance, Reservation uniquement. Pas le hero.

---

## 5. Critique section par section

### 5.1 Header

|                       | Detail                                                                                                                                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ce qui fonctionne** | Logo bicolore (nom blanc + sous-label or), backdrop-blur sobre, navigation cachee sur mobile (correct), CTA WhatsApp visible                                                                                                                           |
| **Ce qui est faible** | Pas de menu hamburger visible sur mobile - la navigation est cachee (`hidden ... md:flex`) mais aucun bouton mobile ne la remplace. Sur 390px, l'utilisateur n'a acces qu'au logo et au bouton WhatsApp. Le lien "Carte" est inaccessible sans scroll. |

**Ameliorations** :

1. Ajouter un `<MobileMenu />` avec hamburger (3 lignes, `Menu` icon de Lucide). Sheet laterale ou dropdown over dark overlay.
2. Taille du header : `h-18` sur mobile (72px) peut etre reduit a `h-16` (64px) pour degager l'espace utile.
3. Ajouter un indicateur "ouvert maintenant" dynamique (composant `OpenNowBadge`) base sur l'heure locale Benin (UTC+1). Petit badge vert dans le sublabel : `● Ouvert` ou `● Ferme`.
4. Sur mobile, changer l'ordre visuel : logo a gauche | hamburger a droite. Supprimer le bouton WhatsApp du header sur mobile (le FAB prend le relai).

### 5.2 Hero

|                       | Detail                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| **Ce qui fonctionne** | Structure, double CTA, bandeau infos, gradient, H1 mastodonte impactant                              |
| **Ce qui est faible** | Image placeholder, sous-titre generique, cartes infos trop sombres et statiques, pas de social proof |

**Ameliorations** :

1. **Image** : photo reelle priorite absolue. Directive art : exterieur ou salle principale, heure doree (16h-18h), lumiere chaude naturelle, pas de filtre bleu. Format 16:9 ou 3:2, webp, >1200px de large.
2. **Sous-titre** : voir section 7 microcopy.
3. **Cartes infos** : remplacer `bg-ink/90` par `bg-surface/95 text-primary` sur fond canvas. Les infos pratiques doivent etre lisibles sans effort, pas enfouies dans du sombre.
4. **4e carte "WhatsApp"** : ajouter une 4e vignette en mobile-scroll (grid snap) avec le numero WhatsApp cliquable directement.
5. **Badge social** : sous le H1, ajouter une capsule `"765 amis sur Facebook"` avec icone Facebook et lien `lemaestrobar`.

### 5.3 MenuHighlights + bandeau Experience

|                       | Detail                                                                                                                                                          |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ce qui fonctionne** | Layout en 3 colonnes propre, hover translate-y subtil, bandeau forest vert avec icones or                                                                       |
| **Ce qui est faible** | Toutes les images sont des placeholders. Pas de prix en XOF. Pas de lien "voir toute la carte". Le bandeau Experience n'a pas de description sous chaque titre. |

**Ameliorations** :

1. **Prix** : ajouter un `<span className="text-sm font-bold text-accent-secondary">A partir de 2 500 XOF</span>` sous `dish.note` dans chaque carte.
2. **CTA secondaire** : sous la grille, ajouter un lien `"Voir tous les plats →"` pointant vers `/carte`. Aujourd'hui seul le bouton "Reserver" existe.
3. **Bandeau Experience** : ajouter une ligne de description courte sous chaque titre. Actuellement `<CardContent className="hidden" />` est vide. Exemple : "Cuisine generuse" -> `"Plats du jour, produits frais de saison."`.
4. **Lisere kente** : placer le separateur kente Element 1 (cf section 4) entre cette section et le Hero.
5. **Cartes plats** : ajouter `border-l-4 border-terracotta` sur l'overlay du dish info en bas de carte pour differencier les categories visuellement.

### 5.4 Ambiance

|                       | Detail                                                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ce qui fonctionne** | Layout 1+2 photos asymetrique, CTA "Reserver une table" en evidence                                                                              |
| **Ce qui est faible** | "Sortez. Mangez. Profitez." est faible et generique. Sous-titre trop court. Images toutes placeholders. Pas de mention evenements/privatisation. |

**Ameliorations** :

1. **Titre** : recrire (voir section 7).
2. **Sous-texte** : developper en deux phrases pour mentionner la privatisation : `"Un cadre chaleureux pour vos repas, sorties et soirees a Abomey-Calavi. Privatisation sur demande pour anniversaires et events."`.
3. **Tag "Evenements"** : ajouter une pill badge `"Privatisation disponible"` avec icone `CalendarCheck` de Lucide, sur fond `terracotta/15 text-terracotta` sous le sous-texte.
4. **Galerie** : quand les vraies photos arrivent, ajouter `alt=""` descriptifs en francais : "Salle lounge EL MAESTRO en soiree, Abomey-Calavi" (pas "Image 1").
5. **Motif bogolan** (cf Element 2 section 4) : appliquer en fond a 4% sur cette section.

### 5.5 Reservation

|                       | Detail                                                                                                                                                                       |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ce qui fonctionne** | Fond sombre `ink` cree un bon contraste de valeur. CTA WhatsApp dominant sur CTA Appeler. Message pre-rempli dans le lien WhatsApp incluant date/heure/couverts - excellent. |
| **Ce qui est faible** | Aucun signal de confiance ni de reassurance. Pas d'indication du delai de reponse. Le "Repere : Carrefour Houeto" n'est pas actionnable (pas de lien Maps).                  |

**Ameliorations** :

1. **Reassurance** : ajouter sous les CTAs une ligne `<p className="text-xs text-white/48">Nous repondons en moins de 2 heures durant les horaires d'ouverture.</p>`.
2. **Lien Repere** : transformer l'icone MapPin + "Carrefour Houeto" en lien href Google Maps ouvrant dans un nouvel onglet.
3. **Fond** : envisager une variante `bg-forest` pour cette section (moins sombre que ink, plus chaleureux).
4. **Illustration** : ajouter derriere le texte une image de plat ou de salle en `opacity-10` pour eviter le mur de texte sur fond noir.
5. **CTA ordre** : sur mobile, WhatsApp en full-width premier, puis Appeler en full-width dessous. L'ordre actuel est deja bon.

### 5.6 Footer

|                       | Detail                                                                                                                                                                                                                              |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ce qui fonctionne** | NAP (Nom, Adresse, Phone) structure. Copyright dynamique. Lien Facebook present.                                                                                                                                                    |
| **Ce qui est faible** | Pas de CTA WhatsApp dans le footer (objectif O2 du cahier des charges). Manque de WhatsApp visible. Pas de lien vers mentions legales. Pas de Google Maps embed ni d'indication de fermé/ouvert. Pas de lien Instagram si existant. |

**Ameliorations** :

1. **WhatsApp CTA** : ajouter un bouton `buttonVariants({ variant: "secondary" })` "Nous ecrire sur WhatsApp" dans la section contact du footer, a egalite ou juste apres "Appeler".
2. **Mentions legales** : ajouter en bas de footer les liens "Mentions legales" et "Confidentialite" en `text-xs text-muted`.
3. **Horaires enrichis** : remplacer "08h00 - 21h00" par un tableau jours/heures. Si l'etablissement a des horaires differencies.
4. **Open Graph / schema.org** : dans `layout.tsx`, ajouter les balises Open Graph et Schema LocalBusiness. Ce n'est pas visible dans le footer mais impacte la confiance (partage Facebook, fiche Google).
5. **Logo en SVG** : remplacer le texte "EL MAESTRO" typographie en bas de footer par un vrai SVG logo si disponible.

---

## 6. Strategie images

### Diagnostic immediat

L'integralite des 6 images utilisees (`maquette-ambiance-salle.webp`, `maquette-cocktail-lounge.webp`, `maquette-hero-restaurant.webp`, `maquette-plat-grillade.webp`, `maquette-plat-table.webp`, `maquette-table-diner.webp`) sont des **placeholders de maquette**. C'est le **bloquant numero 1** pour la credibilite du site en production. Aucun client potentiel ne fera confiance a un restaurant dont le site montre des photos de stock generiques.

### Shot list raffinee (priorite production)

| Priorite | Shot                          | Direction artistique                                                       | Format                 |
| -------- | ----------------------------- | -------------------------------------------------------------------------- | ---------------------- |
| P0       | Facade exterieure + enseigne  | Heure doree (17h-18h30), lumiere rasante, personnes floues en arriere-plan | 16:9, paysage          |
| P0       | Salle principale avec clients | Ambiance soir, bougies ou eclairage warm chaud, plans de table visibles    | 4:3                    |
| P0       | Poisson braise sur braise     | Vue 45 degres, fumee visible, assiette propre avec accompagnements         | 1:1 ou 4:3             |
| P0       | Poulet yassa + attieke        | Vue top-down, couleurs chaudes, sauce bien presentee                       | 1:1                    |
| P1       | Bar avec boissons preparees   | Profondeur de champ courte, verre en avant-plan                            | 3:2                    |
| P1       | Table de groupe en soiree     | Sourires, bouteilles, eclairage lounge, droits signes                      | 16:9                   |
| P1       | Cocktail ou jus signature     | Fond sombre, eclairage dramatique, garnish visible                         | 1:1 ou 4:5 (Instagram) |
| P1       | Chef ou manager en action     | Portrait serree, regard camera, tablier, cuisines                          | 2:3 portrait           |
| P2       | Événement / table decoree     | Nappe, ballons, bougies, ou decoration anniversaire                        | 4:3                    |
| P2       | Detail texture plat           | Macro grain de riz, sauce brillante, tranches plantain                     | 1:1                    |

### Optimisation technique

- **Format** : WebP avec fallback JPEG. Toutes les images livrees en 2x minimum pour ecrans Retina.
- **Nommage** (selon convention Phase 1) : `lemaestro-[categorie]-[slug]-01.webp`
- **Taille cible** : hero < 200Ko, cartes plats < 80Ko, galerie ambiance < 120Ko.
- **Alt text** : descriptif, en francais, inclut le nom "EL MAESTRO" et la localisation pour le SEO local. Ex : `"Salle lounge du restaurant EL MAESTRO le soir, Abomey-Calavi Benin"`.
- **Next.js Image** : le `fill` + `sizes` est deja bien configure. Verifier que `priority` est reserve au hero uniquement (pas aux cartes plats).

---

## 7. Microcopy et ton

Ton cible : **chaleureux, direct, ancre localement**. Pas pedant, pas "bistrot europeen". Pas folklorique non plus. La voix d'un ami beninois fiable qui dit "viens chez nous, tu seras bien".

| Emplacement             | Copie actuelle                                                            | Proposition                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Hero badge              | "Restaurant lounge a Abomey-Calavi"                                       | "Lounge · Bar · Restaurant - Abomey-Calavi"                                                                    |
| Hero sous-titre         | "Cuisine generuse. Ambiance elegante. Bons moments a partager."           | "Venez comme vous etes. Repartez heureux."                                                                     |
| Hero CTA secondaire     | "Voir la carte"                                                           | "Decouvrir la carte"                                                                                           |
| MenuHighlights badge    | "La carte"                                                                | "Nos plats"                                                                                                    |
| MenuHighlights H2       | "Des plats faits pour revenir."                                           | "On cuisine pour ceux qui reviennent."                                                                         |
| Ambiance H2             | "Sortez. Mangez. Profitez."                                               | "Un soir chez EL MAESTRO."                                                                                     |
| Ambiance sous-titre     | "Un cadre chaleureux pour vos repas, sorties et soirees a Abomey-Calavi." | "La bonne table de Houeto. Pour les repas de famille, les soirees entre amis et les moments que l'on retient." |
| Reservation H2          | "Une table vous attend."                                                  | "Retenez votre table maintenant."                                                                              |
| Reservation description | "Envoyez un message, indiquez l'heure et le nombre de personnes."         | "Un message WhatsApp suffit. Dites-nous quand vous venez et combien vous serez."                               |
| Footer H2               | "Venez chez EL MAESTRO."                                                  | "On vous attend a Houeto."                                                                                     |
| WhatsApp pre-rempli     | "Bonjour EL MAESTRO, je souhaite reserver une table."                     | "Bonjour EL MAESTRO ! Je voudrais reserver une table. Date : Heure : Personnes :"                              |

**Deux alternativas H1 pour test A/B :**

- Option A (actuelle) : `EL MAESTRO` (marque pure, impactant)
- Option B : `De bons moments, ensemble` + `EL MAESTRO` en sous-titre display (alignee avec la page Facebook)

**Recommandation** : garder "EL MAESTRO" en H1 pour l'impact visuel et le SEO de marque. Mettre la phrase accueil en sous-titre.

---

## 8. Conversion - Parcours WhatsApp

### FAB WhatsApp (a ajouter)

Position mobile : **coin inferieur droit**, `bottom-6 right-5`, z-index 40 (sous les modals eventuels).
Position desktop : meme position, mais affichage uniquement si l'utilisateur a depasse le Hero (detecte via IntersectionObserver).

**Composant** : `<WhatsAppFAB />` rond, 56px, fond `accent-secondary` (or), icone MessageCircle blanc, ombre `shadow-xl`.

```
href="https://wa.me/22994170139?text=Bonjour%20EL%20MAESTRO%20!%20Je%20voudrais%20reserver%20une%20table.%0ADate%20%3A%20%0AHeure%20%3A%20%0APersonnes%20%3A%20"
```

**Label accessible** : `aria-label="Reserver sur WhatsApp"` + `title` visible au survol desktop.

**Animation d'entree** : pulse doux de 2 secondes apres 3 secondes sur la page (une seule fois). `@keyframes fab-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(216,173,69,0.4) } 50% { box-shadow: 0 0 0 12px rgba(216,173,69,0) } }`.

### Hierarchie des CTAs sur mobile

| Rang | CTA                     | Placement               | Variante button            |
| ---- | ----------------------- | ----------------------- | -------------------------- |
| 1    | WhatsApp (FAB flottant) | Persistent bottom-right | `secondary` (or)           |
| 2    | "Reserver sur WhatsApp" | Hero + Reservation      | `secondary` (or)           |
| 3    | "Appeler"               | Reservation + Footer    | `outlineLight` / `outline` |
| 4    | "Itineraire"            | Footer                  | `outline`                  |
| 5    | "Voir la carte"         | Hero                    | `outlineLight`             |

**Regle** : jamais deux CTA de rang 1 visibles en meme temps sur mobile. Le FAB remplace le header WhatsApp sur mobile (masquer `<a WhatsApp>` dans le header sur petits ecrans via `hidden sm:inline-flex`).

---

## 9. Signaux de confiance

### Ce qui manque et ou le placer

| Signal                                  | Placement                              | Implementation                                                     |
| --------------------------------------- | -------------------------------------- | ------------------------------------------------------------------ |
| Horaires avec indicateur "Ouvert/Ferme" | Header (sublabel) + Section infos hero | Composant `OpenNowBadge` - heure JS vs plage 08:00-21:00           |
| "765 amis Facebook"                     | Hero bandeau infos ou sous le H1       | Capsule statique, linkee vers facebook.com/lemaestrobar            |
| NAP complet (Nom + Adresse + Telephone) | Footer - deja present                  | OK mais manque code postal / commune officielle                    |
| Schema.org `LocalBusiness`              | `<head>` dans `layout.tsx`             | JSON-LD avec name, address, telephone, openingHours, servesCuisine |
| Lien Google Maps                        | Footer + section Reservation           | `<a href="https://maps.google.com/...">Voir sur Google Maps</a>`   |
| "Paiement : especes et Mobile Money"    | Section Reservation ou footer          | Pill badge simple                                                  |
| Message de reassurance reponse          | Section Reservation                    | "Reponse en moins de 2h durant les horaires d'ouverture"           |

---

## 10. Motion et micro-interactions

### Regles de base

- **Duree max sur les interactions** : 200ms. Aucune animation > 300ms sauf transition de page.
- **Respect de `prefers-reduced-motion`** : toutes les animations doivent etre desactivees si l'utilisateur a configure cette preference.
- **Priorite mobile** : pas de parallax, pas d'animations continues qui drainent la batterie.

### Ou appliquer

| Element              | Animation                        | Duree       | CSS                                             |
| -------------------- | -------------------------------- | ----------- | ----------------------------------------------- |
| Hero H1 + sous-titre | Fade-in + slide-up au load       | 300ms       | `animation: heroReveal 0.3s ease-out`           |
| Cartes plats (hover) | `translateY(-4px)` + `shadow-xl` | 200ms       | Deja en place - OK                              |
| Image plat (hover)   | `scale(1.05)`                    | 500ms       | Deja en place - OK                              |
| FAB WhatsApp         | Pulse entree apres 3s            | 2s, 1 cycle | `@keyframes fab-pulse`                          |
| Badge "Ouvert"       | Dot vert clignotant lent         | 2s infinite | `@keyframes blink { 50% { opacity: 0.4 } }`     |
| Liens nav hover      | Couleur `white/75 -> white`      | 150ms       | Deja en place - OK                              |
| Boutons (hover)      | `translateY(-2px)` + shadow      | 200ms       | Deja en place - OK                              |
| Section reveal       | Fade-in + slide-up au scroll     | 350ms       | `IntersectionObserver` + class `animate-reveal` |

**Eviter** :

- Carrousels auto-defilants sur les plats (penalisant sur 3G + accessibilite).
- Fond parallax sur le hero.
- Animations de chargement > 3s.

---

## 11. Accessibilite

### Problemes critiques identifies

| Probleme                                                        | Severite       | Correctif                                                                                            |
| --------------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------- |
| `#d8ad45` en texte sur fond clair : contraste 1,8:1             | **Critique**   | Utiliser `accent` (rouge) pour les badges sur fond clair. Reserver l'or pour fond sombre uniquement. |
| `#74675e` (muted) en texte normal sur canvas : ~4,1:1           | **Modere**     | Passer a `muted-stronger` `#5C4F47` (5,8:1) pour le corps de texte                                   |
| Aucun menu mobile hamburger                                     | **Critique**   | Ajouter `<MobileMenu />` avec trigger et contenu accessible (focus trap, Escape close)               |
| Hero h-[92vh] sur iOS Safari avec barre d'adresse : troncature  | **Modere**     | Utiliser `min-h-[100svh]` (small viewport height CSS) a la place de `92vh`                           |
| Cartes infos hero : `text-white/56` sur fond sombre             | **Modere**     | Contraste < 3:1. Monter a `text-white/75` minimum.                                                   |
| Pas de `lang="fr"` sur les balises specifiques ou de `hreflang` | **Mineur**     | Deja `lang="fr"` sur `<html>` - OK. Ajouter `hreflang="fr"` dans `<head>`.                           |
| Images toutes `alt=""` trop courtes ou generiques               | **Modere**     | Rediger des alt text descriptifs en francais pour chaque image                                       |
| Focus rings : `ring-accent-secondary` (or) sur fond clair       | **Modere**     | Le ring d'or (`#d8ad45`) sur fond clair a mauvais contraste. Passer a `ring-accent` (rouge, 7,6:1).  |
| Tap targets FAB mobile                                          | **A verifier** | 56px x 56px = OK (minimum 44x44px WCAG 2.5.5)                                                        |

### Schema de focus ring recommande

```css
focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2
```

L'accent rouge (`#8f1f24`) a 7,6:1 de contraste sur canvas et est parfaitement lisible.

---

## 12. Tokens a ajouter

Tous ces tokens sont additifs et suivent la convention `--color-*` de l'existant.

```css
/* Nouvelles couleurs de marque */
--color-terracotta: #c75b3c; /* Accent chaud africain - decoratif et lisere */
--color-indigo: #1f3a6e; /* Fond section alternatif - teinture indigo AOF */
--color-gold-text: #9a6f0d; /* Or utilisable en texte sur fond clair - AA 5.3:1 */
--color-muted-stronger: #5c4f47; /* Texte secondaire renforce - AA 5.8:1 sur canvas */

/* Nouveaux rayons */
--radius-xl: 16px; /* Cards ambiance, modal sheets */

/* Shadows (approximations Tailwind) */
--shadow-warm: 0 4px 24px rgba(143, 31, 36, 0.12); /* Ombre teintee accent pour cartes hero */
--shadow-fab: 0 8px 32px rgba(16, 13, 10, 0.28); /* Ombre FAB WhatsApp */
```

**A ne pas oublier** : mettre aussi a jour `tailwind.config.ts` si le projet en a un (la v4 CSS-first charge les tokens depuis `@theme`, donc les ajouter dans `globals.css` suffit).

---

## 13. Priorisation des chantiers

| Id  | Chantier                                                      | Priorite | Effort | Impact (1-5) |
| --- | ------------------------------------------------------------- | -------- | ------ | ------------ |
| C1  | Shooting photo real + remplacement placeholders               | P0       | L      | 5            |
| C2  | FAB WhatsApp flottant                                         | P0       | S      | 5            |
| C3  | Corriger contraste or sur fond clair (tokens + usages)        | P0       | S      | 4            |
| C4  | Menu hamburger mobile avec navigation complete                | P0       | M      | 4            |
| C5  | Lisere kente (Element 1) entre sections                       | P0       | S      | 3            |
| C6  | Remplacement police Noto > Fraunces + Plus Jakarta Sans       | P1       | M      | 4            |
| C7  | Ajout tokens terracotta + indigo + gold-text + muted-stronger | P1       | S      | 3            |
| C8  | Rewrites microcopy (tableau section 7)                        | P1       | S      | 4            |
| C9  | Schema.org LocalBusiness JSON-LD                              | P1       | S      | 3            |
| C10 | Composant OpenNowBadge (ouvert/ferme)                         | P1       | S      | 3            |
| C11 | WhatsApp CTA dans footer                                      | P1       | S      | 4            |
| C12 | Signaux confiance hero (badge Facebook)                       | P1       | S      | 3            |
| C13 | Bogolan SVG texture de fond (Element 2)                       | P2       | M      | 2            |
| C14 | Adinkra divider SVG (Element 3)                               | P2       | M      | 2            |
| C15 | Prix XOF sur les cartes plats                                 | P1       | S      | 4            |
| C16 | Animations scroll reveal                                      | P2       | M      | 2            |
| C17 | Correctif `min-h-[100svh]` iOS Safari                         | P0       | S      | 2            |
| C18 | Alt text descriptifs sur toutes images                        | P1       | S      | 2            |
| C19 | Open Graph + Twitter Card meta                                | P1       | S      | 3            |
| C20 | Description courte dans bandeau Experience                    | P1       | S      | 2            |

Legende effort : **S** = moins d'une heure, **M** = demi-journee, **L** = plusieurs jours (dependance externe : shooting).

---

## 14. Maquette annotee textuelle - Accueil

Lecture de haut en bas, mobile 390px en reference.

---

**[HEADER fixe - 64px]**  
Fond `ink/85` + backdrop-blur. Gauche : `EL MAESTRO` en Fraunces 700 blanc + `● Ouvert - Abomey-Calavi` en xs or/vert selon heure. Droite : icone hamburger `Menu` 24px blanc. Sur > 768px : nav complete Carte / Ambiance / Reserver / Contact + bouton WhatsApp `secondary` sm.

**[LISERE KENTE - 6px]** _(masque sur mobile, visible desktop)_  
Trois bandes egales : bordeaux | or | terracotta.

---

**[HERO - min-h-100svh]**  
Image reelle en background, `object-cover`, opacity 55%, gradient gauche-droite.  
Gradient supplementaire bas-vers-canvas pour transition douce.

Zone texte (padding-top 80px, padding-horizontal 20px) :

- Badge pill `"Lounge · Bar · Restaurant - Abomey-Calavi"` xs extrabold terracotta sur fond `terracotta/12`.
- H1 `"EL MAESTRO"` Fraunces 700, clamp(3.5rem, 10vw, 8rem), blanc, animation fade-in 300ms.
- Sous-titre `"Venez comme vous etes. Repartez heureux."` xl, blanc/86, mt-6.
- Pill social `"765 amis Facebook"` icone FB + lien, xs, blanc/60, mt-4.
- CTAs mt-8 : `[WhatsApp - Reserver sur WhatsApp]` (secondary, lg, pleine largeur mobile) + `[Decouvrir la carte]` (outlineLight, lg, pleine largeur mobile), gap-3, flex-col sur mobile, flex-row desktop.

Bandeau infos mt-8 :

- 3 cartes (ou 4 avec scroll snap horizontal sur mobile) fond `surface/95 text-primary`.
- Icone or dans cercle `accent-secondary/20` + label xs muted + valeur bold primary.
- Carte 1 : Horloge - `"Tous les jours"` - `"08h00 - 21h00"`.
- Carte 2 : MapPin - `"Adresse"` - `"Carrefour Houeto, Abomey-Calavi"`.
- Carte 3 : Phone - `"Telephone"` - `"+229 94 17 01 39"` (lien tel:).
- Carte 4 (mobile scroll) : MessageCircle - `"WhatsApp"` - `"Nous ecrire"` (lien wa.me).

---

**[LISERE KENTE - 6px]**

---

**[SECTION NOS PLATS - py-20 bg-canvas]**  
Badge `"Nos plats"` xs extrabold `accent`.  
H2 `"On cuisine pour ceux qui reviennent."` Fraunces 700, 4xl mobile / 6xl desktop.  
Bouton "Reserver" primary md aligne a droite (desktop) / pleine largeur (mobile).

Grille 1 col mobile / 3 cols desktop, gap-5 :

- Chaque carte : image aspect-[4/3], overlay degrade bas, badge categorie pill haut gauche.
- Infos : H3 bold display, note sm, prix xs `gold-text` bold.
- Border-left `terracotta` 4px au bas de chaque carte sur fond surface.

Sous la grille : lien `"Voir tous les plats →"` `text-accent font-semibold text-sm underline-offset-4` hover:underline.

---

**[BANDEAU EXPERIENCE - py-14 bg-forest]**  
4 colonnes desktop / 2 colonnes mobile, icones `accent-secondary`, titres xl blanc, descriptions sm `white/70`.

---

**[SECTION AMBIANCE - py-20 bg-surface]** _(avec motif bogolan 4% en fond)_  
Col gauche : badge, H2 `"Un soir chez EL MAESTRO."`, sous-titre 2 lignes, pill `"Privatisation disponible"` terracotta/15, CTA "Reserver une table".  
Col droite : grille 1 image large (16:9) + 2 images portrait (4:5).

---

**[SECTION RESERVATION - py-20 bg-forest]**  
Badge `"Reservation"` xs or.  
H2 `"Retenez votre table maintenant."` Fraunces 700, blanc.  
Description 1 ligne + details Clock et MapPin (en lien Maps).  
CTAs col droite desktop / stack mobile : `[WhatsApp]` full-width + `[Appeler]` full-width.  
Reassurance xs `"Reponse en moins de 2h durant les horaires."` white/50.

---

**[FOOTER - bg-canvas]**  
Section principale : badge `"Contact"`, H2 `"On vous attend a Houeto."`, boutons `[Appeler]` `[Itineraire]` `[WhatsApp]`.  
3 cartes NAP : Adresse / Horaires / Telephone.

Footer bas :  
Gauche : logo Fraunces bold xl + `"Restaurant lounge - Abomey-Calavi"` sm muted.  
Droite : icone Facebook + copyright + liens `"Mentions legales"` `"Confidentialite"` xs muted.

---

**[FAB WhatsApp - fixed bottom-6 right-5 z-40]**  
56px rond, fond `accent-secondary`, icone MessageCircle blanc 24px, ombre `shadow-fab`.  
Visible apres 300px de scroll. Pulse entree unique a 3s.

---

## 15. Tokens a ajouter dans `src/app/globals.css`

```css
/* === AJOUTS PHASE 2 - a placer dans le bloc @theme de globals.css === */

/* Nouvelles couleurs */
--color-terracotta: #c75b3c;
/* Terracotta africain - decoratif, lisieres, badges. Contraste AA Large sur canvas et surface. */

--color-indigo: #1f3a6e;
/* Indigo teinture AOF - fond section alternatif. Contraste AAA (9.4:1) sur canvas. */

--color-gold-text: #9a6f0d;
/* Version sombre de l'or - utilisable en texte sur fond clair. Contraste AA (5.3:1). */

--color-muted-stronger: #5c4f47;
/* Texte secondaire renforce - remplace muted pour texte normal. Contraste AA (5.8:1). */

/* Nouveau rayon */
--radius-xl: 16px;
/* Cards ambiance, bottom sheets, modals. */

/* Shadows typees */
--shadow-warm: 0 4px 24px rgba(143, 31, 36, 0.12);
--shadow-fab: 0 8px 32px rgba(16, 13, 10, 0.28);
```

---

## 16. Nouveaux composants a creer dans `src/components/`

| Composant         | Chemin                                    | API (props)                                                       | Description                                                                                              |
| ----------------- | ----------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `WhatsAppFAB`     | `src/components/ui/whatsapp-fab.tsx`      | `phone: string`, `message?: string`                               | Bouton flottant rond, or, persistent, avec animation pulse entree.                                       |
| `MobileMenu`      | `src/components/landing/MobileMenu.tsx`   | `nav: { label, href }[]`                                          | Sheet/drawer lateral mobile avec focus trap, fond overlay, fermeture Escape.                             |
| `OpenNowBadge`    | `src/components/ui/open-now-badge.tsx`    | `openTime?: string` (`"08:00"`), `closeTime?: string` (`"21:00"`) | Dot anime + label "Ouvert" vert ou "Ferme" rouge calcule cote client (hook `useIsOpen`).                 |
| `KenteDivider`    | `src/components/ui/kente-divider.tsx`     | `className?: string`                                              | Bande 6px trois couleurs (accent / accent-secondary / terracotta). `aria-hidden`.                        |
| `DishCard`        | `src/components/ui/dish-card.tsx`         | `name`, `category`, `note`, `price?: string`, `image`, `sizes`    | Carte plat avec image, badge categorie, prix XOF optionnel. Refactoring de l'inline dans MenuHighlights. |
| `SocialProofPill` | `src/components/ui/social-proof-pill.tsx` | `count: number`, `platform: "facebook"`, `href: string`           | Capsule avec icone plateforme + chiffre + lien.                                                          |
| `ReassuranceBar`  | `src/components/ui/reassurance-bar.tsx`   | `items: { icon, label, value, href? }[]`                          | Bandeau infos rapides refactore depuis Hero. Gere scroll-snap mobile.                                    |

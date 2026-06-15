# Recherche web : photos d'EL MAESTRO (Abomey-Calavi) pour le site

**Date de la recherche :** 3 mai 2026  
**Cible :** [facebook.com/lemaestrobar](https://www.facebook.com/lemaestrobar/) (EL MAESTRO, Abomey-Calavi) et fiches annuaires associées.

---

## 1. Synthèse exécutive

| Source                                                                | Photos exploitables ?          | Commentaire                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **GoAfricaOnline** (LE MAESTRO 2, Houéto ; LE MAESTRO, Djadjo)        | Non dans le HTML public        | Pages texte uniquement (coordonnées, horaires). Pas de galerie téléchargeable visible sans compte éditeur.                                                                                                                                                          |
| **TripinAfrica** (`/restaurants/abomey-calavi/bar-restau-le-maestro`) | Inaccessible au moment du test | Réponse **HTTP 404** depuis ce serveur (l’URL a peut‑être changé ou la fiche a été retirée). Les anciennes mentions parlaient de « 2 photos » sur la fiche : non récupérées ici.                                                                                    |
| **Facebook (page publique)**                                          | Partiellement                  | Le HTML servi à un robot ou à `curl` ne contient **quasiment pas** la grille de photos (contenu chargé côté client + souvent mur de connexion). Quelques URL **fbcdn** de profil / visuel apparaissent parfois, avec jetons `oh` / `oe` **à durée de vie limitée**. |
| **Google Maps / Google Images**                                       | À faire manuellement           | Non scrapés ici (conditions d’utilisation, contenu utilisateur). Souvent la meilleure source **après vérification des droits** (photos « Pro » du commerce si le propriétaire les a ajoutées).                                                                      |
| **Instagram / TikTok**                                                | Non trouvé dans la recherche   | Aucun compte clairement relié au même établissement dans les extraits publics.                                                                                                                                                                                      |

**Conclusion :** il n’existe pas aujourd’hui un **dépôt web ouvert** (type banque d’images libres de droits) avec une série de fichiers HD d'**EL MAESTRO d’Abomey-Calavi** prêts à être réimportés légalement sans accord du restaurateur. La voie réaliste pour la plateforme est : **fichiers fournis par l’établissement** ou **shooting dédié**, avec une **autorisation écrite** pour le site.

---

## 2. Cadre juridique (important avant d’héberger des images)

- Les photos publiées sur **Facebook**, **Google**, **TripinAfrica**, etc. sont en général protégées par le **droit d’auteur** (photographe, page, ou tiers).
- Le **droit à l’image** des personnes visibles peut s’appliquer (clients, staff).
- Pour le **site commercial** du restaurant : idéalement une **cession / licence** (même simple par email) du **titulaire des droits** + pour les portraits, **accord des personnes** ou floutage.
- **Hotlink** direct vers `fbcdn.net` sur le site de production : déconseillé (URLs instables, bande passante, politique Meta, pas de contrôle qualité).

**Recommandation projet :** placer les médias validés dans `public/images/le-maestro/` (ou équivalent) avec une **liste de crédits** dans `docs/phase-1/credits-photos.md` (à compléter par le client).

---

## 3. Pistes concrètes pour obtenir les visuels

### A. Côté restaurateur (prioritaire)

1. **Export depuis Facebook** : sur la page, onglet **Photos** / **Albums** ; télécharger les originaux ou demander au community manager un **export ZIP**.
2. **Google Business Profile** : si le commerce gère sa fiche, récupérer les photos « à la une » et plats déjà validés pour la vitrine Google (droits généralement alignés avec l’établissement qui les a postées).
3. **Shooting photo** une demi‑journée (liste dans `07-content-photo-brief.md`).

### B. Recherche manuelle complémentaire (vous ou le client)

1. **Google Maps** : rechercher « EL MAESTRO Abomey-Calavi » ou « LE MAESTRO 2 Houéto » ; regarder les photos utilisateurs ; **ne réutiliser** que ce que le propriétaire confirme comme sien ou autorisé.
2. **Facebook connecté** : ouvrir [facebook.com/lemaestrobar/photos](https://www.facebook.com/lemaestrobar/photos) dans un navigateur ; clic droit « Enregistrer l’image » sur les visuels nécessaires (toujours sous **responsabilité du titulaire des droits**).
3. **Archives** : si d’anciennes URLs TripinAfrica ou blogs réapparaissent, vérifier la date et le lieu pour éviter de mélanger avec un autre « EL MAESTRO » (Abidjan, France, etc.).

### C. Coordonnées géographiques (pour carte ou repérage visuel satellite)

D’après des sources secondaires (fiches type TripinAfrica, à recouper) :

- Repère courant : **C8Q9+PR4** (Plus Code), **Carrefour Houéto**, Abomey-Calavi.
- Coordonnées parfois citées : **6.4392728, 2.319583** (à valider sur le terrain ; ne pas utiliser seules comme preuve légale d’adresse).

Cela permet d’ouvrir **OpenStreetMap** / **Google Earth** pour un contexte quartier, **pas** pour voler des captures satellite commerciales sans licence.

---

## 4. Ce que l’automatisation sans login ne récupère pas bien

- Les galeries Facebook **React** injectent les URLs après chargement ; `curl` reçoit surtout le squelette et parfois **une** image de profil.
- Les jetons `oh`, `oe`, `_nc_gid` sur **fbcdn** changent ; une URL copiée aujourd’hui peut être **404** demain.

Donc : **pas de liste d’URL « production ready »** fiable à committer dans le dépôt sans maintenance constante.

---

## 5. Intégration technique sur la plateforme (prochaine étape)

1. Créer un dossier `public/images/le-maestro/` (ou `public/photos/le-maestro/`).
2. Optimiser en **WebP** / tailles responsives (Next.js `Image` en Phase 2).
3. Remplir les `alt` en français (voir brief contenu).
4. Ne pas référencer en production des URLs **fbcdn** brutes comme `src` unique.

---

## 6. Homonymes à exclure

- **EL MAESTRO** (Abidjan, Côte d’Ivoire), **barlemaestro.fr**, etc. : **autres enseignes** ; ne pas utiliser leurs photos pour le site béninois.

---

**En résumé :** la recherche web approfondie ne fournit **pas** un jeu de fichiers libres et identifiés « EL MAESTRO Abomey-Calavi » prêts à l’emploi. Il faut **s’appuyer sur les actifs du client** (Facebook, Google Business, shooting) et formaliser les **droits** avant mise en ligne.

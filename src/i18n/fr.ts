/**
 * French dictionary (Phase 2 graine).
 *
 * Centralises strings that are reused across the marketing pages (CTA, nav,
 * microcopy, NAP labels). Each unique page-level title remains inline in JSX
 * for now; only multi-page strings live here so the next-intl migration in
 * Phase 3 only needs to swap a single import.
 *
 * Authoring rules:
 *  - French only at this stage; the Phase 3 English dictionary will mirror
 *    this shape exactly (see `src/i18n/index.ts`).
 *  - No em dashes (U+2014); use simple hyphens to match the security audit.
 *  - Keys describe the role of the string, not its value.
 */

export const fr = {
  nav: {
    accueil: "Accueil",
    carte: "Carte",
    ambiance: "Ambiance",
    aPropos: "À propos",
    reserver: "Réserver",
    contact: "Contact",
  },
  cta: {
    reserverWhatsapp: "Réserver sur WhatsApp",
    reserverFormulaire: "Réserver via le formulaire",
    appeler: "Appeler",
    itineraire: "Itinéraire",
    voirCarte: "Voir tous les plats",
    decouvrir: "Découvrir",
    retourAccueil: "Retour à l'accueil",
  },
  hero: {
    overline: "Restaurant lounge à Abomey-Calavi",
    tagline: "Venez comme vous êtes. Repartez heureux.",
  },
  nap: {
    horaires: "Horaires",
    adresse: "Adresse",
    telephone: "Téléphone",
    whatsapp: "WhatsApp",
    repere: "Repère",
    ouvert: "Ouvert",
    ferme: "Fermé",
  },
  reservation: {
    titre: "Retenez votre table maintenant.",
    sousTitre: "Un message WhatsApp suffit. Dites-nous quand vous venez et combien vous serez.",
    delaiReponse: "Réponse en moins de 2 heures durant les horaires d'ouverture.",
    consentement:
      "J'accepte que mes données soient utilisées uniquement pour traiter cette demande.",
    succes: "Demande envoyée ! Nous revenons vers vous sous 24 heures.",
    erreurDefault: "Erreur inattendue. Réessayez ou utilisez WhatsApp pour confirmer rapidement.",
  },
  microcopy: {
    nouveau: "Nouveau",
    placeholderTexte: "Allergies, occasion spéciale, demande particulière...",
    chargement: "Chargement...",
    erreur404: "Cette page a glissé.",
    legalNoIndex: "Cette page ne fait pas partie de l'index public.",
  },
} as const;

export type Dictionary = typeof fr;

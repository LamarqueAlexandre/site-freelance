/**
 * Données personnelles et variables du site (SPEC §7).
 * Aucune de ces valeurs ne doit être écrite en dur dans les composants.
 * Les valeurs entre crochets restent telles quelles tant qu'Alex ne fournit pas le contenu.
 */
export interface SiteConfig {
  /** Prénom seul, affiché là où la maquette n'utilise pas le nom complet (ticket « Assigné à »). */
  prenom: string;
  nom: string;
  ville: string;
  email: string;
  disponibilite: string;
  siret: string;
  /** Mentions légales : statut juridique de l'activité (ex. entreprise individuelle). */
  statutJuridique: string;
  /** Mentions légales : adresse publique (domicile ou domiciliation, choix d'Alex, issue #24). */
  adresse: string;
  /** Mentions légales : affiché ou non, choix d'Alex (issue #24). */
  telephone: string;
  /** Politique de confidentialité : durée de conservation des demandes reçues (issue #24). */
  dureeConservation: string;
  calcomUrl: string;
  liens: {
    malt: string;
    linkedin: string;
    github: string;
  };
  /** Passer à false en cas de CDI : retire la catégorie CAT-04 et l'option du formulaire. */
  offreRenfort: boolean;
  /** Meta description par défaut des pages (environ 150 caractères). */
  metaDescription: string;
}

export const site: SiteConfig = {
  prenom: "Alex",
  nom: "Alex [NOM]",
  ville: "Lille",
  email: "[EMAIL]",
  disponibilite: "[DATE]",
  siret: "[SIRET]",
  statutJuridique: "[STATUT JURIDIQUE]",
  adresse: "[ADRESSE]",
  telephone: "[TÉLÉPHONE]",
  dureeConservation: "[DURÉE DE CONSERVATION]",
  calcomUrl: "[LIEN CAL.COM]",
  liens: { malt: "", linkedin: "", github: "" },
  offreRenfort: true, // passer à false en cas de CDI (retire CAT-04)
  metaDescription: "[META DESCRIPTION]",
};

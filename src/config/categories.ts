import { site } from './site';

/**
 * Catégories de tickets (SPEC §5.3), textes de la maquette V10.
 * Liste unique, utilisée par la section Catégories et par le formulaire de contact.
 */
export interface Categorie {
  code: string;
  titre: string;
  texte: string;
  /** Catégorie liée à l'offre de renfort : masquée quand site.offreRenfort vaut false. */
  renfort?: boolean;
}

const toutesLesCategories: Categorie[] = [
  {
    code: 'CAT-01',
    titre: 'Nouvelle application',
    texte: 'API REST, back-office ou outil métier en Symfony ou Laravel. Un code testé et documenté, que votre équipe pourra reprendre.',
  },
  {
    code: 'CAT-02',
    titre: 'Appli existante en difficulté',
    texte: "Version dépassée, prestataire parti, bugs qui s'accumulent. J'audite, je stabilise, je mets à jour, sans tout réécrire.",
  },
  {
    code: 'CAT-03',
    titre: 'Mise en ligne',
    texte: 'Déploiement, configuration et mise en production. Vous recevez une application qui tourne, pas une archive de code.',
  },
  {
    code: 'CAT-04',
    titre: 'Besoin de renfort',
    texte: 'Un développeur backend vite opérationnel pour votre équipe ou votre ESN, en mission ou en régie, à Lille ou en remote.',
    renfort: true,
  },
];

/** Catégories à afficher, selon l'option offreRenfort de la config. */
export const categories: Categorie[] = toutesLesCategories.filter(
  (categorie) => site.offreRenfort || !categorie.renfort,
);

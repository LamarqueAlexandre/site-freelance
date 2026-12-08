/**
 * Parcours d'Alex, affiché dans le bloc « Historique du ticket » (SPEC §5.4).
 * Textes de la maquette V10. Ordre chronologique.
 */
export interface EtapeHistorique {
  quand: string;
  quoi: string;
}

export const historique: EtapeHistorique[] = [
  { quand: '2014', quoi: 'BTS SIO, option réseaux et systèmes' },
  { quand: '2014 – 2018', quoi: 'Technicien support' },
  { quand: '2018', quoi: 'Formation développeur web' },
  { quand: '2019 →', quoi: 'Développeur backend PHP, Symfony et Laravel' },
  { quand: "Aujourd'hui", quoi: 'En formation Développeur IA' },
];

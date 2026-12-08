# SPEC — Site vitrine freelance d'Alex [NOM]

> Document de référence du projet. Toute tâche (issue, PR) s'appuie sur ce fichier.
> En cas de doute ou de contradiction, la spec prime ; si la spec est muette, on demande avant de décider.

---

## 1. Contexte et objectif

Alex est développeur backend PHP (Symfony, Laravel) depuis 2019, ancien technicien support, basé à Lille. Il lance une activité freelance.

**Objectif du site :** convaincre un prospect de **prendre contact**, soit en ouvrant un ticket (formulaire), soit en réservant un créneau d'appel (Cal.com).

**Le site n'est pas** la principale source de missions : il sert à rassurer les personnes qui découvrent Alex via Malt, LinkedIn, Free-Work ou une prospection directe. Il doit être crédible, rapide et clair en 5 secondes.

### Cibles

| Cible | Ce qu'elle cherche |
|---|---|
| TPE / PME | Faire créer, reprendre ou mettre en ligne une application PHP |
| ESN / équipes techniques | Un renfort backend opérationnel vite (mission, régie) |
| Recruteurs (recherche CDI en parallèle) | Vérifier le profil, le sérieux, la stack |

### Indicateur de succès

Nombre de tickets envoyés + nombre de créneaux réservés.

---

## 2. Concept

Le site reprend l'univers d'un **ticket de support**, en référence au parcours d'Alex (4 ans au support avant d'être développeur) :

- les services sont des **catégories de tickets** ;
- les réalisations sont des **tickets résolus** ;
- la méthode est le **cycle de vie d'un ticket** ;
- le formulaire de contact consiste à **ouvrir un ticket**.

Le concept est un fil conducteur, pas un gadget : un visiteur doit comprendre ce que fait Alex sans connaître la métaphore.

**Positionnement à respecter dans tous les textes :** Alex conçoit et développe des applications. Il intervient aussi en reprise et ponctuellement, mais ce n'est pas un dépanneur.

---

## 3. Référence visuelle

Maquette de référence : **V10**, dans `docs/maquette/` :

- `TicketV10.dc.html` : page bureau (1440 px)
- `TicketV10Mobile.dc.html` : page mobile (390 px)
- `TicketV10MobileBarre.dc.html` : barre d'action fixe en mobile

Ces fichiers sont une **référence visuelle et de contenu**, pas du code à copier. Les reproduire fidèlement avec les composants Astro et les tokens Tailwind ci-dessous.

### Tokens de design

**Couleurs**

| Token | Valeur | Usage |
|---|---|---|
| `bg` | `#0B0F24` | Fond de page |
| `surface` | `#141A3D` | Cartes, ticket, formulaire |
| `surface-2` | `#1B2252` | Cartes des catégories, emplacements photo |
| `line` | `#2F3A78` | Bordures |
| `line-soft` | `#2E3768` | Pointillés, séparateurs |
| `text` | `#EEF1FF` | Texte principal |
| `muted` | `#B4BCDB` | Texte secondaire |
| `subtle` | `#A3ACCF` | Libellés, petits textes |
| `accent` | `#9DB4FF` | Codes (CAT-01), dates, stack |
| `grad-from` / `grad-to` | `#A78BFA` → `#7DD3FC` | Boutons principaux, fin du titre (texte en dégradé) |
| `section-from` / `section-to` | `#141A45` → `#1D1352` | Fond des sections Catégories et Contact |
| `status-open` | `#C4B5FD` | Statut OUVERT, priorité |
| `status-qualified` | `#A5B4FC` | Statut QUALIFIÉ |
| `status-progress` | `#7DD3FC` | Statut EN COURS |
| `status-done` | `#86EFAC` | Statut RÉSOLU, confirmation |

Fond de page : halos radiaux violet (haut droite), bleu clair (haut gauche) et indigo (bas), voir la maquette.

Texte posé sur le dégradé ou sur une couleur de statut : toujours `bg` (`#0B0F24`).

**Typographies** (auto-hébergées via `@fontsource`, pas de Google Fonts en direct)

| Rôle | Police | Graisses |
|---|---|---|
| Titres | Bricolage Grotesque | 700, 800 |
| Texte | IBM Plex Sans | 400, 500, 600 |
| Libellés « ticket » (CAT-01, STATUT…) | IBM Plex Mono | 400, 600 |

---

## 4. Pages

| Route | Contenu |
|---|---|
| `/` | Page unique, sections décrites au §5 |
| `/mentions-legales` | Mentions légales et politique de confidentialité du formulaire |
| `/404` | Page introuvable, dans l'univers ticket (« Ticket introuvable ») avec retour à l'accueil |

---

## 5. Sections de la page d'accueil

L'ordre est celui de la maquette. Les ancres (`id`) sont imposées, car la navigation et les boutons les utilisent.

### 5.1 En-tête
- Logo : badge `#2019` + « Alex [NOM] ».
- Bureau : liens Services (`#categories`), Tickets résolus (`#resolus`), Méthode (`#cycle`), bouton « Ouvrir un ticket » (`#ticket`).
- Mobile : bouton menu (44 × 44 px minimum) qui ouvre la navigation. `aria-expanded` à jour, fermeture avec Échap et au clic sur un lien.

### 5.2 Section du haut (`#top`)
- Sur-titre, titre H1 (fin du titre en texte dégradé), paragraphe, deux boutons (« Ouvrir un ticket », « Voir les tickets résolus »).
- **Composant Ticket** (`TICKET #2019-001`) : catégorie, description, assigné à (avec photo ronde), statut « Pris en charge sous 48 h ».
- Les encoches du ticket doivent être **réellement transparentes** (masque CSS), pas des ronds de couleur pleine.

### 5.3 Catégories (`#categories`)
- 4 cartes CAT-01 à CAT-04, avec le contenu de la maquette.
- La carte **CAT-04 « Besoin de renfort »** dépend de l'option `offreRenfort` de la config (§7). Si elle vaut `false`, la carte et l'option correspondante du formulaire disparaissent.

### 5.4 Qui traite votre ticket
- Photo, titre, paragraphe, bloc « Historique du ticket » (frise du parcours).

### 5.5 Tickets résolus (`#resolus`)
- Liste générée depuis la collection de contenu `tickets` (§6), triée par `ordre`.
- Carte : numéro, tampon RÉSOLU, titre, problème, intervention, résultat, stack.

### 5.6 Cycle de vie (`#cycle`)
- Frise des 4 étapes : OUVERT, QUALIFIÉ, EN COURS, RÉSOLU.
- Bureau : frise horizontale avec ligne en dégradé. Mobile : frise verticale.
- L'étape 1 contient le lien « Réserver un créneau → » (vers `#reserver`).

### 5.7 Contact (`#ticket`)
- Titre, paragraphe, encadré **« Plus rapide »** (`#reserver`) avec le bouton « Réserver un créneau » vers `calcomUrl`.
- Liens : email, Malt, LinkedIn, GitHub.
- **Formulaire « Nouveau ticket »**, voir §8.

### 5.8 Pied de page
- Nom, activité, ville, SIRET, lien vers les mentions légales.

### 5.9 Barre d'action fixe (mobile uniquement)
- Apparaît quand la section du haut est sortie de l'écran, disparaît quand la section Contact est visible.
- Contient « Ouvrir un ticket » et un bouton icône « Réserver un créneau » (avec `aria-label`).
- Ne doit jamais masquer de contenu : prévoir l'espace en bas de page.

---

## 6. Modèle de contenu : tickets résolus

Collection Astro `src/content/tickets/`, un fichier Markdown par ticket.

```ts
// schéma (zod)
{
  numero: string,        // "TICKET #001"
  titre: string,         // "Réservation en ligne pour un salon de coiffure" ou "Assureur · équipe de 8 devs"
  probleme: string,
  intervention: string,
  resultat: string,
  stack: string[],       // ["Symfony", "MySQL"]
  ordre: number,         // tri d'affichage
  publie: boolean        // false = non affiché
}
```

**Les tickets 2 et 3 restent des emplacements à remplir** (`[Secteur]`, `[Le problème de départ]`…) jusqu'à ce qu'Alex fournisse le contenu. Ne rien inventer.

---

## 7. Configuration du site

Toutes les données personnelles et variables sont dans `src/config/site.ts` : aucune n'est écrite en dur dans les composants.

```ts
export const site = {
  nom: "Alex [NOM]",
  ville: "Lille",
  email: "[EMAIL]",
  disponibilite: "[DATE]",
  siret: "[SIRET]",
  calcomUrl: "[LIEN CAL.COM]",
  liens: { malt: "", linkedin: "", github: "" },
  offreRenfort: true, // passer à false en cas de CDI (retire CAT-04)
};
```

La clé Web3Forms passe par une variable d'environnement (`PUBLIC_WEB3FORMS_KEY`), jamais dans le code.

---

## 8. Formulaire de contact

**Champs**

| Champ | Type | Obligatoire |
|---|---|---|
| Demandeur | texte | oui |
| Email | email | oui |
| Catégorie | liste (CAT-01 à CAT-04, selon `offreRenfort`) | oui, CAT-01 par défaut |
| Description | zone de texte | oui |
| Priorité | boutons radio : Pas pressé / Dans le mois / Urgent | oui, « Dans le mois » par défaut |

**Comportement**
- Envoi via **Web3Forms**, sans backend.
- Anti-spam : champ caché (honeypot).
- Validation native HTML et messages d'erreur clairs sous chaque champ, en français.
- États : envoi en cours (bouton désactivé), **confirmation** (écran « Ticket enregistré · Statut : ouvert », boutons « Réserver un créneau sans attendre » et « Ouvrir un autre ticket »), **erreur** (message et rappel de l'email en solution de secours).
- Mentions sous le bouton : « * Champs obligatoires » et la phrase sur l'usage des données (voir maquette).
- Fonctionne sans JavaScript (envoi classique et redirection vers une page de confirmation), et en mieux avec JavaScript (envoi sans rechargement).

---

## 9. Exigences non fonctionnelles

- **Performance** : Lighthouse ≥ 95 sur les 4 critères, en mobile et en bureau.
- **Accessibilité** : WCAG 2.1 AA. Contrastes vérifiés, navigation au clavier complète, focus visible, vraies balises (`button`, `a`, `label`), un seul H1.
- **Mobile d'abord** : tester systématiquement à 390 px et 1440 px. Champs de formulaire en 16 px minimum en mobile (évite le zoom iOS).
- **JavaScript minimal** : pas de framework JS. Uniquement de petits scripts pour le menu, la barre fixe et le formulaire.
- **Images** : via `astro:assets`, formats modernes, dimensions déclarées.
- **Pas de cookies** : pas de bandeau. Statistiques sans cookies (Umami ou Plausible), ajoutées à la mise en production.

---

## 10. SEO

- `lang="fr"`, balise `title` : « Développeur Symfony & Laravel freelance à Lille | Alex [NOM] ».
- Meta description, Open Graph (titre, description, image), URL canonique.
- `sitemap.xml` (`@astrojs/sitemap`) et `robots.txt`.
- Données structurées JSON-LD : `ProfessionalService` et `Person`, zone desservie Lille / Hauts-de-France / à distance.
- Lille mentionnée dans le contenu visible (sur-titre, pied de page).

---

## 11. Stack et hébergement

| Élément | Choix |
|---|---|
| Framework | Astro (sortie statique) |
| Styles | Tailwind CSS, tokens du §3 |
| Langage | TypeScript (mode strict) |
| Formulaire | Web3Forms |
| Prise de rendez-vous | Cal.com (lien) |
| Hébergement | Cloudflare Pages, déploiement automatique, prévisualisation par PR |
| Statistiques | Umami ou Plausible |

---

## 12. Hors périmètre (pour cette version)

- Blog et articles
- Version anglaise
- Espace client, authentification
- Calendrier Cal.com intégré dans la page (un lien suffit)
- Framework JavaScript (React, Vue…)

---

## 13. Décisions en attente

- Nom de domaine
- Photo d'Alex
- Contenu des tickets résolus 2 et 3
- Stack détaillée à afficher (Doctrine, API Platform, PHPUnit…)
- Email, SIRET, date de disponibilité, liens Malt / LinkedIn / GitHub
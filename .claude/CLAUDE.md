# CLAUDE.md

Site vitrine freelance d'Alex, développeur backend PHP. Page unique en Astro + Tailwind, sortie statique.

## Avant toute tâche

1. Lire `docs/SPEC.md` en entier. C'est la référence : en cas de contradiction avec une issue, signaler l'écart dans la PR plutôt que trancher seul.
2. Lire l'issue en entier, critères d'acceptation compris.
3. Regarder la maquette de référence dans `docs/maquette/` (V10) pour la section concernée.

## Commandes

```bash
npm install          # installer
npm run dev          # serveur local
npm run build        # build de production (doit passer avant toute PR)
npm run preview      # prévisualiser le build
npx astro check      # vérification des types et des composants Astro
```

## Structure

```
src/
  config/site.ts        # données du site (nom, email, liens, offreRenfort…)
  content/tickets/      # un fichier .md par ticket résolu
  components/           # composants Astro, un par élément de la maquette
  layouts/BaseLayout.astro
  pages/index.astro
  pages/mentions-legales.astro
  pages/404.astro
  styles/global.css
docs/
  SPEC.md
  maquette/             # référence visuelle V10, ne pas modifier
```

## Conventions

- **Composants** : un fichier par composant, en PascalCase (`Ticket.astro`, `CategoryCard.astro`). Props typées.
- **Styles** : classes Tailwind uniquement, avec les tokens définis dans la config (`bg-surface`, `text-muted`…). **Aucune couleur en hexadécimal dans les composants.** Si un token manque, l'ajouter à la config et le signaler dans la PR.
- **Données** : tout ce qui est personnel ou variable vient de `src/config/site.ts` ou de la collection `tickets`. Rien en dur dans les composants.
- **Textes** : reprendre les textes de la maquette V10 **tels quels**. Ne pas reformuler, ne pas inventer de contenu. Les emplacements entre crochets (`[EMAIL]`, `[Secteur]`…) restent tels quels tant qu'Alex ne fournit pas le contenu.
- **JavaScript** : le minimum, en `<script>` dans le composant concerné. Pas de framework JS, pas de jQuery.
- **Dépendances** : ne pas en ajouter sans le justifier dans la PR. Dépendances déjà prévues : `tailwindcss`, `@astrojs/sitemap`, `@fontsource/*`.
- **Accessibilité** : vraies balises (`button`, `a`, `label`), `aria-label` sur les boutons sans texte, SVG décoratifs en `aria-hidden="true"`, focus visible.
- **TypeScript** en mode strict.

## Workflow Git

**On ne travaille jamais sur `main`, ni sur `dev`.** Aucun commit, aucune modification directe sur ces deux branches : tout passe par une branche dédiée et une PR.

- Branches permanentes : `main` = production (déployée automatiquement), `dev` = intégration.
- Avant de créer une branche : `git checkout dev && git pull origin dev`, puis créer la branche à partir de `dev` à jour.
- Toutes les PR ciblent `dev`, jamais `main`. Le passage de `dev` vers `main` est fait par Alex.
- Si `dev` a avancé pendant le travail, mettre la branche à jour (`git pull --rebase origin dev`) avant d'ouvrir la PR.
- Une issue = une branche = une PR.
- Branche : `feat/<numéro>-<description-courte>` (ou `fix/…`, `chore/…`).
- Commits : format Conventional Commits, description en français. Ex. : `feat(hero): ajoute le composant Ticket`.
- La PR contient `Closes #<numéro>` et un résumé des changements. Pas de captures d'écran dans GitHub.
- **Ne jamais fusionner une PR.** Alex relit et fusionne.
- Ne pas modifier `docs/SPEC.md` ni `docs/maquette/` sans qu'une issue le demande.

## Checklist avant d'ouvrir une PR

- [ ] `npm run build` passe sans erreur ni avertissement
- [ ] `npx astro check` passe
- [ ] Rendu vérifié à 390 px et à 1440 px, fidèle à la maquette
- [ ] Navigation au clavier possible sur ce qui a été ajouté
- [ ] Aucune couleur en dur, aucun texte inventé
- [ ] Critères d'acceptation de l'issue tous cochés dans la PR

## Si quelque chose bloque

Une information manque, la spec est ambiguë, ou un critère d'acceptation est impossible à respecter : s'arrêter, l'expliquer dans la PR (ou en commentaire de l'issue) et proposer une option. Ne pas improviser une solution qui s'écarte de la spec.
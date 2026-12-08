# site-freelance

Site vitrine freelance d'Alex, développeur backend PHP. Page unique en Astro + Tailwind CSS, sortie statique.

La spécification est dans [`docs/SPEC.md`](docs/SPEC.md), la maquette de référence (V10) dans [`docs/maquette/`](docs/maquette/).

## Prérequis

- Node.js 22.23.4 ou plus récent (version utilisée en déploiement : voir [`.node-version`](.node-version))
- npm

## Installation

```bash
npm install
cp .env.example .env   # puis renseigner PUBLIC_WEB3FORMS_KEY
```

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur local sur `http://localhost:4321` |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualiser le build |
| `npx astro check` | Vérification des types et des composants Astro |

## Configuration

- **Données du site** (nom, email, liens, `offreRenfort`…) : [`src/config/site.ts`](src/config/site.ts).
- **Tokens de design** (couleurs, polices) : bloc `@theme` de [`src/styles/global.css`](src/styles/global.css). La palette par défaut de Tailwind est désactivée : seuls les tokens de la spec sont disponibles.
- **Variables d'environnement** :

| Variable | Rôle |
|---|---|
| `PUBLIC_WEB3FORMS_KEY` | Clé d'accès Web3Forms du formulaire de contact |

## Déploiement : Cloudflare Pages

Le site est déployé sur Cloudflare Pages, relié au dépôt GitHub.

Dans le tableau de bord Cloudflare : **Workers & Pages → Create → Pages → Connect to Git**, choisir ce dépôt, puis :

| Réglage | Valeur |
|---|---|
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Variable d'environnement | `PUBLIC_WEB3FORMS_KEY`, à définir pour **Production** et **Preview** |

- Chaque push sur `main` déclenche un déploiement en production.
- Chaque PR reçoit un déploiement de prévisualisation, dont l'URL est commentée sur la PR (Preview deployments : *All non-production branches*).
- La version de Node est lue dans `.node-version`.
- `PUBLIC_WEB3FORMS_KEY` est intégrée au moment du build : après l'avoir ajoutée ou modifiée, relancer un déploiement.

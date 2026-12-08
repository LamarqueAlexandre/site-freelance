// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // URL provisoire Cloudflare Pages, à remplacer par le domaine final (issue #13).
  // Elle sert aux URL absolues : canonical, Open Graph, sitemap, robots.txt, redirection Web3Forms.
  site: 'https://site-freelance-2fz.pages.dev',
  output: 'static',
  build: {
    // CSS intégré dans la page : une requête bloquante de moins au premier affichage (Lighthouse, issue #12).
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      // Page technique de confirmation (envoi sans JavaScript), en noindex.
      filter: (page) => !page.includes('/ticket-envoye'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

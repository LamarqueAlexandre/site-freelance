import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Tickets résolus (SPEC §6) : un fichier Markdown par ticket dans src/content/tickets/. */
const tickets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tickets' }),
  schema: z.object({
    numero: z.string(),
    titre: z.string(),
    probleme: z.string(),
    intervention: z.string(),
    resultat: z.string(),
    stack: z.array(z.string()),
    ordre: z.number(),
    publie: z.boolean(),
  }),
});

export const collections = { tickets };

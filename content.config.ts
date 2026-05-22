import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Content collections — l'équivalent moderne et typé des Custom Post Types WordPress.
 *
 * Chaque .json dans src/content/services/ devient automatiquement un "service"
 * avec un schéma validé. Si tu mets une faute (champ manquant, ordre invalide),
 * le build plante avec un message clair au lieu de générer un site cassé.
 */

const services = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    iconPath: z.string(), // path SVG (compatible Heroicons outline)
  }),
});

const clients = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/clients' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
  }),
});

const brands = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    badge: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { services, clients, brands };

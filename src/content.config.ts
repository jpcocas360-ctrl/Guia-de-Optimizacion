import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    minutes: z.number(),
    level: z.enum(['Principiante', 'Intermedio', 'Avanzado']),
    order: z.number(),
    updated: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    categoria: z.enum(['optimizar', 'reinstalar', 'linux']),
    catalogo: z.enum(['distros']).optional(),
  }),
});

export const collections = { guias };

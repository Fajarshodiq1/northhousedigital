import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const portofolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portofolio' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    client: z.string(),
    category: z.string(),
    year: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    gallery: z.array(z.object({
      src: z.string(),
      alt: z.string().optional(),
      caption: z.string().optional(),
    })).optional(),
    tone: z.string().optional(),
  }),
});

export const collections = { portofolio };
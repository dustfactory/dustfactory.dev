import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['it', 'development', 'life', 'economy', 'ai-news', 'security-news', 'asset-news', 'notes']).optional(),
    draft: z.boolean().default(false),
    thumbnail: z.object({
      src: z.string(),
      alt: z.string(),
      width: z.number().positive().int(),
      height: z.number().positive().int(),
    }).optional(),
  }),
});

export const collections = { posts };

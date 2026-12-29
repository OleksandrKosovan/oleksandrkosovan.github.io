import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** About 150 characters: used in the list, under the title and in search results */
      description: z.string(),
      date: z.coerce.date(),
      type: z.enum(['Essay', 'Review', 'Note']),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      coverCaption: z.string().optional(),
      topics: z.array(z.string()).default([]),
      /** Keys from papers.bib */
      papers: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };

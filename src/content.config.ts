import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topics: z.array(z.string()).min(1),
    // Drafts show locally and on preview deployments, never on the live site.
    draft: z.boolean().default(false),
  }),
});

const resources = defineCollection({
  loader: file('./src/content/resources.json'),
  schema: z.object({
    title: z.string(),
    url: z.url(),
    group: z.string(),
    why: z.string(),
  }),
});

export const collections = { posts, resources };

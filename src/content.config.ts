import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The Markdown case studies and technical reports carried over from the Jekyll site.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string(),
      subtitle: z.string().optional(),
      description: z.string(),
      date: z.coerce.date().optional(),
      image: z.string().optional(),
    })
    .passthrough(),
});

export const collections = { projects };

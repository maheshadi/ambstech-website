import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(65).optional(),
    description: z.string(),
    seoDescription: z.string().max(160).optional(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum([
      'Public Sector',
      'Cloud',
      'Data & AI',
      'Cybersecurity',
      'DevOps',
      'Salesforce',
      'IT Strategy',
    ]),
    author: z.string().default('AMBSTech Engineering'),
    authorRole: z.string().default('Principal Consulting Team'),
    readTime: z.string().default('6 min read'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    relatedServices: z.array(z.string()).default([]),
  }),
});

export const collections = { insights };

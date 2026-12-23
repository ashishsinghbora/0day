import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum([
      'Cybersecurity',
      'Linux & Systems',
      'AI/ML',
      'Open Source',
      'Software Engineering',
      'Automation',
    ]),
    date: z.string(),
    readTime: z.string(),
    repoUrl: z.url().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { writing };

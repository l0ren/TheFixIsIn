import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES } from './site';

const device = z.object({
  make: z.string().optional(),
  model: z.string().optional(),
  type: z.string(), // plain-language description, e.g. "Powered bookshelf speakers"
  category: z.enum(CATEGORIES),
});

// Our own repair write-ups: one Markdown file per repair in src/content/repairs/
const repairs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/repairs' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    device,
    symptom: z.string(),
    cause: z.string().optional(),
    fix: z.string(),
    outcome: z.enum(['fixed', 'partial', 'not-fixed', 'ongoing']),
    difficulty: z.enum(['easy', 'moderate', 'advanced']).optional(),
    cost: z.string().optional(),
    parts: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    tags: z.array(z.coerce.string()).default([]),
    safety: z.string().optional(),
    // ids from src/data/links.yaml that were useful for this repair
    related: z.array(z.string()).default([]),
  }),
});

// Curated outside resources: videos, articles, forum threads, manuals
const links = defineCollection({
  loader: file('./src/data/links.yaml'),
  schema: z.object({
    title: z.string(),
    url: z.string(),
    source: z.string(), // site or channel name
    format: z.enum(['video', 'article', 'forum', 'manual', 'guide']),
    device,
    issue: z.string(),
    fix: z.string(),
    tags: z.array(z.coerce.string()).default([]),
    added: z.coerce.date().optional(),
  }),
});

export const collections = { repairs, links };

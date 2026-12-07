import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, COMPONENTS, MODES } from './site';

const keys = <T extends object>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];

// Make and model are required. Use "Unknown" or "Generic" when they truly
// can't be identified; the Stats page leaves those out of make/model counts.
const device = z.object({
  make: z.coerce.string(),
  model: z.coerce.string(),
  kind: z.string(), // short, reusable product kind for grouping, e.g. "Smart plug", "Microwave"
  type: z.string(), // fuller plain-language description
  category: z.enum(CATEGORIES),
});

const failure = z.object({
  component: z.enum(keys(COMPONENTS)),
  mode: z.enum(keys(MODES)),
});

// Our own repair write-ups: one Markdown file per repair in src/content/repairs/
const repairs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/repairs' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    device,
    failure,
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
    failure,
    issue: z.string(),
    fix: z.string(),
    tags: z.array(z.coerce.string()).default([]),
    added: z.coerce.date().optional(),
  }),
});

export const collections = { repairs, links };

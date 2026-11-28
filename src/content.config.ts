import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { topics, type Topic } from './config/topics';
import { series } from './config/editorial';
import { z } from 'astro/zod';

const locale = z.enum(['es', 'en']);
const status = z.enum(['launch', 'experimental', 'prototype', 'pre-alpha', 'open-source', 'released', 'archived']);
const title = z.object({ title: z.string(), description: z.string() });
const link = z.object({ name: z.string(), url: z.url() });
const mediaId = z.string().regex(/^[a-z0-9-]+$/);
const mediaPath = z.string().regex(/^\/media\//);
const localizedText = z.object({ es: z.string(), en: z.string() });

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: title.extend({
      lang: locale, order: z.number().int().nonnegative(), category: z.string(),
      status, group: z.enum(['project', 'lab']), featured: z.boolean().default(false),
      layout: z.enum(['feature', 'split', 'essay']).default('essay'),
      stack: z.array(z.string()).min(1), cover: mediaId.optional(), media: z.array(mediaId).default([]),
      links: z.array(link).default([]),
      architecture: z.array(z.object({ name: z.string(), text: z.string() })).min(2),
    }),
  }),
  writing: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
    schema: title.extend({
      lang: locale, date: z.coerce.date(), tags: z.array(z.enum(Object.keys(topics) as [Topic, ...Topic[]])).min(1),
      cover: mediaId.optional(), media: z.array(mediaId).default([]),
      featured: z.boolean().default(false),
      format: z.enum(['article', 'note', 'tutorial', 'experiment']).default('article'),
      series: z.enum(Object.keys(series) as [keyof typeof series, ...(keyof typeof series)[]]).optional(),
      projects: z.array(z.string()).default([]),
      archive: z.boolean().default(false), repositories: z.array(link).default([]),
    }),
  }),
  updates: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/updates' }),
    schema: title.extend({
      lang: locale, date: z.coerce.date(), project: z.string(), kind: z.enum(['release', 'update']),
      source: link.optional(),
    }),
  }),
  views: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/views' }),
    schema: title.extend({ lang: locale, date: z.coerce.date().optional(), portrait: mediaId.optional() }),
  }),
  media: defineCollection({
    loader: file('./src/content/media.json'),
    schema: z.discriminatedUnion('kind', [
      z.object({ kind: z.literal('image'), src: mediaPath, width: z.number().int().positive(),
        height: z.number().int().positive(), alt: localizedText, caption: localizedText }),
      z.object({ kind: z.literal('video'), src: mediaPath, width: z.number().int().positive(),
        height: z.number().int().positive(), poster: mediaId, caption: localizedText }),
    ]),
  }),
};

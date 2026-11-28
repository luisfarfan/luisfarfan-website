import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export const locales = ['es', 'en'] as const;
export type Locale = typeof locales[number];
export const sections = ['projects', 'writing', 'lab', 'changelog', 'now', 'about', 'contact'] as const;
export type Section = typeof sections[number];

export const slug = (entry: { id: string }) => entry.id.split('/').at(-1)!;
export const href = (lang: Locale, path = '') => '/' + [lang === 'en' ? 'en' : '', path].filter(Boolean).map((segment) => segment + '/').join('');

export function dateLabel(date: Date, lang: Locale) {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-PE' : 'en-US', {
    timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric',
  }).format(date);
}

export async function view(lang: Locale, key: string) {
  const entry = await getEntry('views', `${lang}/${key}`);
  if (!entry) throw new Error(`Missing view: ${lang}/${key}`);
  return entry;
}

export async function content(lang: Locale) {
  const [projects, writing, updates] = await Promise.all([
    getCollection('projects', ({ data }) => data.lang === lang),
    getCollection('writing', ({ data }) => data.lang === lang),
    getCollection('updates', ({ data }) => data.lang === lang),
  ]);
  const byDate = (a: { data: { date: Date } }, b: { data: { date: Date } }) => +b.data.date - +a.data.date;
  return {
    projects: projects.sort((a, b) => a.data.order - b.data.order),
    writing: writing.sort(byDate),
    updates: updates.sort(byDate),
  };
}

export async function media(id: string) {
  const item = await getEntry('media', id);
  if (!item) throw new Error(`Unknown media: ${id}`);
  return item.data;
}

export function entryPath(entry: Pick<CollectionEntry<"projects" | "writing">, "id" | "collection">) {
  return `${entry.collection}/${slug(entry)}`;
}

export function readingMinutes(body = '') {
  const prose = body.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ');
  return Math.max(1, Math.ceil((prose.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0) / 220));
}

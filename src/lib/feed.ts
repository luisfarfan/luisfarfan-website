import rss from '@astrojs/rss';
import { topics } from '../config/topics';
import type { APIContext } from 'astro';
import { identity, ui } from '../config/identity';
import { content, entryPath, href, slug, view, type Locale } from './content';

export async function feed(context: APIContext, lang: Locale) {
  const [home, { writing, updates }] = await Promise.all([view(lang, 'home'), content(lang)]);
  return rss({
    title: `${ui[lang].nav.writing} · ${identity.name}`,
    description: home.data.description,
    site: new URL(href(lang), context.site),
    trailingSlash: false,
    customData: `<language>${lang}</language>`,
    items: [...writing.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: href(lang, entryPath(entry)),
      categories: entry.data.tags.map((tag) => topics[tag][lang]),
    })), ...updates.map((update) => ({
      title: update.data.title,
      description: update.data.description,
      pubDate: update.data.date,
      link: `${href(lang, 'changelog')}#${slug(update)}`,
      categories: [ui[lang].kind[update.data.kind]],
    }))].sort((a, b) => +b.pubDate - +a.pubDate),
  });
}

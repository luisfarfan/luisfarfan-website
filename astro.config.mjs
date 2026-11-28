import { readFile, rmdir, unlink, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config/origin.mjs';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (url) => !/\/(404(?:\.html)?|blog)(\/|$)/.test(new URL(url).pathname),
    i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
  }), {
    name: 'localized-404',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        // Static Assets looks for a 404.html file in the nearest directory.
        const target = new URL('en/404.html', dir);
        const generated = new URL('en/404.html/index.html', dir);
        const html = await readFile(generated);
        await unlink(generated);
        await rmdir(target);
        await writeFile(target, html);
      },
    },
  }],
  prefetch: { defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});

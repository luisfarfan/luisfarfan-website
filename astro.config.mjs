import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config/origin.mjs';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (url) => !/\/(404|blog)(\/|$)/.test(new URL(url).pathname),
    i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
  })],
  prefetch: { defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});

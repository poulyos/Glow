// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO : remplacer par le domaine définitif avant la mise en ligne.
// Cette valeur alimente les URLs canoniques, le sitemap et les balises Open Graph.
export default defineConfig({
  site: 'https://www.glow-strasbourg.fr',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    // Les pages en noindex n'ont rien à faire dans le sitemap.
    sitemap({ filter: (page) => !page.includes('/mentions-legales') }),
  ],
});

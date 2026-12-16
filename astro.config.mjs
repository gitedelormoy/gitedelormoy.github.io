import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gitedelormoy.fr',
  trailingSlash: 'never',
  redirects: {
    '/photos': '/galerie',
    '/reservation': '/reserver',
    '/les-alentours': '/le-gite' // Redirige logiquement vers la présentation du gîte
  },
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    sitemap({ filter: (page) => !page.includes('/admin') }),
  ],
});

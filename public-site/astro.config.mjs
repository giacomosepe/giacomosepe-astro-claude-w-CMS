import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel/serverless';
import node from '@astrojs/node';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  i18n: {
      defaultLocale: 'en',
      locales: ['en', 'it'],
      routing: {
        prefixDefaultLocale: false,
        redirectToDefaultLocale: false
      }
    },
  vite: {
    plugins: [tailwindcss()]
  },
  server: {
    port: 4321,
    host: true  // ← add this for access to localhost on mobile
  }
});

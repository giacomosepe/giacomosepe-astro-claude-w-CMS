// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel/serverless';
import clerk from '@clerk/astro';

// Vercel deployment - no node adapter
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [clerk()],
  vite: {
    plugins: [tailwindcss()]
  },
  server: {
    port: 4322 // for backend localhost
  }
});

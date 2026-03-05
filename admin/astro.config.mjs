// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel/serverless';
import clerk from '@clerk/astro';



// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [clerk()],
  vite: {
    plugins: [tailwindcss()]
  },

  server: {
      port: 4322  // public site runs on 4321, admin on 4322
    }
});

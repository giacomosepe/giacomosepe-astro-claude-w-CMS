// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  output: "server", // ← enables SSR
  i18n: {
    defaultLocale: "en",
    locales: ["en", "it"], // add your languages
    routing: {
      prefixDefaultLocale: false, // english at /, others at /fr /it
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: node({
    mode: "standalone",
  }),
});

// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from "@tailwindcss/vite";
import astroI18next from "astro-i18next";


// https://astro.build/config
export default defineConfig({
  vite: {    plugins: [tailwindcss()],  },
  integrations: [astroI18next()],
  output: 'server',
  adapter: vercel(),
  devToolbar: {
    enabled: false
  }
});



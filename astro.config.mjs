// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://x-berne.github.io',
  base: '/mapaveterinariosvca',
  vite: {
    plugins: [tailwindcss()]
  }
});

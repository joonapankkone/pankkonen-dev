// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://pankkonen.dev',
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          // Astro names the stylesheet "index@_@astro.<hash>.css", and
          // Cloudflare answers an "@" with a redirect. The hash is enough.
          assetFileNames: '_astro/[hash][extname]'
        }
      }
    }
  }
});
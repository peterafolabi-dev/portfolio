import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://afolabipeter-dev.vercel.app',
  redirects: { '/work/kingimaster': '/work/last-mic/' },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});

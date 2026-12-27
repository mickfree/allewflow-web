import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://allenflow.com',
  // Direcciones sin barra final: /ventas
  trailingSlash: 'never',
  integrations: [sitemap()],
  // Precarga las páginas marcadas con data-astro-prefetch al pasar el cursor
  prefetch: true,
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-hanken',
      fallbacks: ['Helvetica', 'Arial', 'sans-serif'],
      options: { variants: [{ src: ['./src/assets/fonts/Hanken-Grotesk.woff2'], weight: '300 600', style: 'normal' }] },
    },
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      fallbacks: ['Georgia', 'serif'],
      options: { variants: [{ src: ['./src/assets/fonts/Newsreader.woff2'], weight: '400', style: 'normal' }] },
    },
  ],
});

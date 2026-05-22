// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://megr.fr',
  integrations: [sitemap()],
  // Mode static par défaut — parfait pour Vercel/Cloudflare Pages.
  // Pas besoin d'adapter Vercel : le build produit un dossier `dist/`
  // que Vercel sert directement en static (CDN edge mondial inclus).
  output: 'static',
  compressHTML: true,
});

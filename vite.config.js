import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import viteImagemin from 'vite-plugin-imagemin';
import { getExperienceYears } from './src/config/experience.js';

const base = process.env.VITE_BASE_PATH || '/';
const isPreviewBuild = base !== '/';

// Podgląd z gałęzi dev (np. /dev/) nie może być indeksowany - inaczej Google
// widzi duplikat całej strony.
function noIndexPreview() {
  return {
    name: 'noindex-preview',
    transformIndexHtml(html) {
      if (!isPreviewBuild) {
        return html;
      }
      return html.replace(
        /<meta name="robots" content="[^"]*"\s*\/>/,
        '<meta name="robots" content="noindex,nofollow" />'
      );
    },
  };
}

// Statyczny index.html (widziany przez boty bez JS) dostaje liczbę lat
// doświadczenia wyliczoną w momencie builda.
function experienceYears() {
  return {
    name: 'experience-years',
    transformIndexHtml(html) {
      return html.replaceAll('__EXPERIENCE_YEARS__', String(getExperienceYears()));
    },
  };
}

export default defineConfig({
  base,
  plugins: [
    react(),
    noIndexPreview(),
    experienceYears(),
    viteImagemin({
      gifsicle: { optimizationLevel: 7, interlaced: false },
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 78 },
      pngquant: { quality: [0.75, 0.9], speed: 4 },
      svgo: {
        plugins: [
          { name: 'removeViewBox', active: false },
          { name: 'removeEmptyAttrs', active: false },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    sourcemap: false,
  },
});

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { resolveBase } from './scripts/resolveBase.ts';
import { resolveSiteUrl } from './scripts/resolveSiteUrl.ts';

const base = resolveBase(process.env);
const siteUrl = resolveSiteUrl(process.env, base);

const siteMeta: Plugin = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
};

/** 404.html de respaldo: cualquier ruta inexistente en Pages vuelve a la portada. */
function pagesFallback(): Plugin {
  return {
    name: 'pages-404-fallback',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="refresh" content="0; url=${base}" />
    <title>Cyber Attack Chronicles — 404</title>
  </head>
  <body><a href="${base}">Cyber Attack Chronicles</a></body>
</html>
`,
      });
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), siteMeta, pagesFallback()],
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/unit/setup.ts'],
    restoreMocks: true,
  },
});

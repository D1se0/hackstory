// Genera los iconos y la imagen de vista previa en public/. Requiere un servidor en marcha:
//   REPO_NAME=hackstory npm run build && REPO_NAME=hackstory npm run preview -- --port 4180
//   node scripts/generar-imagenes.mjs http://localhost:4180/hackstory/
/* global document, localStorage, process */
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4180/hackstory/';
const icon = readFileSync('public/favicon.svg', 'utf8');
const sized = (size) => icon.replace('<svg ', `<svg width="${size}" height="${size}" `);

const browser = await chromium.launch();
const page = await browser.newPage();

async function render(file, size, drawn, css = '') {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<!doctype html><style>
    html, body { margin: 0; width: ${size}px; height: ${size}px; overflow: hidden; }
    ${css}</style>${sized(drawn)}`);
  await page.screenshot({ path: `public/${file}`, omitBackground: true });
}

await render('icon-192.png', 192, 192);
await render('icon-512.png', 512, 512);
await render('apple-touch-icon.png', 180, 180, 'body { background: #08080a; }');
// El recorte de los iconos adaptativos exige margen alrededor del dibujo.
await render(
  'icon-maskable.png',
  512,
  360,
  'body { background: #08080a; display: grid; place-items: center; }',
);

// La vista previa es la propia portada: el titular sobre el globo, sin controles.
const social = await browser.newPage({ viewport: { width: 1200, height: 630 }, locale: 'es-ES' });
await social.addInitScript(() => localStorage.setItem('cac.spin', 'off'));
await social.goto(base);
await social.getByRole('dialog').waitFor();
await social.waitForTimeout(5000);
await social.addStyleTag({
  content: `.grain { display: none !important; }
    .intro button, .intro [role='group'] { visibility: hidden !important; }
    .intro p.eyebrow { font-size: 18px; }
    .intro h2 { font-size: 110px !important; max-width: 16ch !important; }
    .intro .reveal { font-size: 26px !important; max-width: 40rem !important; }`,
});
await social.evaluate(() => document.fonts.ready);
await social.waitForTimeout(500);
await social.screenshot({ path: 'public/og.png' });

await browser.close();

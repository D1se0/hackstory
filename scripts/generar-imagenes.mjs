// Genera los iconos y la imagen de vista previa en public/. Uso: node scripts/generar-imagenes.mjs
/* global document */
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const font = (id) =>
  readFileSync(
    require.resolve(`@fontsource-variable/${id}/files/${id}-latin-wght-normal.woff2`),
  ).toString('base64');
const icon = readFileSync('public/favicon.svg', 'utf8');

const browser = await chromium.launch();
const page = await browser.newPage();

async function render(file, width, height, body, css = '') {
  await page.setViewportSize({ width, height });
  await page.setContent(`<!doctype html><style>
    @font-face { font-family: o; src: url(data:font/woff2;base64,${font('orbitron')}); }
    @font-face { font-family: s; src: url(data:font/woff2;base64,${font('space-grotesk')}); }
    html, body { margin: 0; width: ${width}px; height: ${height}px; overflow: hidden; }
    ${css}</style>${body}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/${file}`, omitBackground: true });
}

const sized = (size) => icon.replace('<svg ', `<svg width="${size}" height="${size}" `);
await render('icon-192.png', 192, 192, sized(192));
await render('icon-512.png', 512, 512, sized(512));
await render('apple-touch-icon.png', 180, 180, sized(180), 'body { background: #05070f; }');
// El recorte de los iconos adaptativos exige margen alrededor del dibujo.
await render(
  'icon-maskable.png',
  512,
  512,
  sized(360),
  'body { background: #05070f; display: grid; place-items: center; }',
);
await render(
  'og.png',
  1200,
  630,
  `<div class="logo">${sized(150)}</div>
   <h1>CYBER ATTACK<br>CHRONICLES</h1>
   <p>Los grandes ciberataques, paso a paso</p>
   <small>Cinemáticas interactivas · ES / EN · Educativo</small>`,
  `body { display: flex; flex-direction: column; align-items: center; justify-content: center;
     color: #e8f1ff; font-family: s;
     background: radial-gradient(60% 70% at 50% 40%, #12274a, transparent 75%),
       repeating-linear-gradient(0deg, transparent 0 47px, #7fbfff14 47px 48px),
       repeating-linear-gradient(90deg, transparent 0 47px, #7fbfff14 47px 48px), #05070f; }
   h1 { margin: 20px 0 14px; font: 900 76px/1.1 o; text-align: center; letter-spacing: 3px;
     text-shadow: 0 0 40px #22e4ff80; }
   p { margin: 0; font-size: 36px; color: #22e4ff; }
   small { margin-top: 26px; font-size: 24px; color: #93a7c6; }`,
);

await browser.close();

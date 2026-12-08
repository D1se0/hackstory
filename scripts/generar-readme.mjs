// Capturas y GIF del README (docs/media/). Requiere ffmpeg y un servidor en marcha:
//   REPO_NAME=hackstory npm run build && REPO_NAME=hackstory npm run preview -- --port 4180
//   node scripts/generar-readme.mjs http://localhost:4180/hackstory/
/* global localStorage, process */
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const base = process.argv[2] ?? 'http://localhost:4180/hackstory/';
const frames = mkdtempSync(join(tmpdir(), 'cac-gif-'));
mkdirSync('docs/media', { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, locale: 'es-ES' });
await page.addInitScript(() => {
  localStorage.setItem('cac.intro', 'seen');
  localStorage.setItem('cac.spin', 'off');
});
const shot = (name) => page.screenshot({ path: `docs/media/${name}.jpg`, quality: 82 });

await page.goto(base);
await page.locator('[data-world="ready"]').waitFor();
await page.waitForTimeout(3000);
await shot('mapa');

await page.goto(`${base}#/cinematica/wannacry`);
await page.getByRole('button', { name: 'Cinemática continua' }).click();
await page.getByRole('button', { name: 'Pausar', exact: true }).click();
const slider = page.getByRole('slider');
const at = async (time) => {
  await slider.fill(time.toFixed(1));
  await page.waitForTimeout(60);
};
await at(58);
await shot('eternalblue');
await at(119);
await shot('rescate');

// Momentos del GIF: [inicio, fin] en segundos de la cinemática.
const clips = [
  [26, 32],
  [53, 59],
  [101, 108],
  [112, 115],
];
let n = 0;
for (const [from, to] of clips) {
  for (let time = from; time < to; time += 0.25) {
    await at(time);
    await page.screenshot({ path: join(frames, `${String(n++).padStart(4, '0')}.png`) });
  }
}
await browser.close();

execFileSync('ffmpeg', [
  '-y',
  '-loglevel',
  'error',
  '-framerate',
  '8',
  '-i',
  join(frames, '%04d.png'),
  '-vf',
  'scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=bayer:bayer_scale=4',
  'docs/media/wannacry.gif',
]);
rmSync(frames, { recursive: true });

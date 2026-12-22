import { expect, mapReady, test } from './fixtures';

test('carga bajo la ruta base, en español, con fuentes y mapa autoalojados', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));

  await page.goto('./');
  await mapReady(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Los ataques que cambiaron el mundo',
  );
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page).toHaveTitle(/paso a paso/);

  const families = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
  );
  for (const family of ['Instrument Serif', 'Geist', 'Geist Mono']) {
    expect(families.join(' ')).toContain(family);
  }

  expect(requests.some((url) => /countries-110m.*\.json$/.test(url))).toBe(true);
  for (const url of requests.filter((u) => !u.startsWith('data:'))) {
    expect(url).toContain('localhost:4173/hackstory/');
  }
});

test('cambia a inglés y recuerda la preferencia tras recargar', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /^EN/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'The attacks that changed the world',
  );
  await expect(page).toHaveTitle(/step by step/);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'The attacks that changed the world',
  );
});

test.describe('navegador en inglés', () => {
  test.use({ locale: 'en-US' });
  test('arranca en inglés', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test.describe('navegador en un idioma no soportado', () => {
  test.use({ locale: 'de-DE' });
  test('arranca en español', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  });
});

test('404.html devuelve a la portada', async ({ page }) => {
  await page.goto('404.html');
  await expect(page).toHaveURL(/\/hackstory\/(#\/)?$/);
});

test('sin desbordamiento horizontal a 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of [
    './',
    './#/ataque/wannacry',
    './#/cinematica/wannacry',
    './#/cinematica/stuxnet',
    './#/cinematica/stuxnet-extended',
    './#/cinematica/wannacry-extended',
    './#/cinematica/notpetya-extended',
    './#/cinematica/mirai-extended',
    './#/cinematica/bluekeep-extended',
    './#/cinematica/solarwinds-extended',
    './#/cinematica/heartbleed-extended',
    './#/cinematica/morris-extended',
    './#/cinematica/colonial-extended',
    './#/cinematica/log4shell-extended',
    './#/cinematica/iloveyou-extended',
    './#/cinematica/slammer-extended',
    './#/cinematica/estonia-extended',
    './#/cinematica/aurora-extended',
    './#/cinematica/shamoon-extended',
    './#/cinematica/target-extended',
    './#/cinematica/sony-extended',
    './#/cinematica/mtgox-extended',
    './#/cinematica/ukrainegrid-extended',
    './#/cinematica/bangladeshbank-extended',
    './#/cinematica/pegasus-extended',
    './#/cinematica/triton-extended',
    './#/cinematica/capitalone-extended',
    './#/cinematica/spectre-extended',
    './#/cinematica/kaseya-extended',
    './#/cinematica/xz-extended',
    './#/cinematica/notpetya',
    './#/cinematica/mirai',
    './#/cinematica/bluekeep',
    './#/cinematica/solarwinds',
    './#/cinematica/heartbleed',
    './#/cinematica/morris',
    './#/cinematica/colonial',
    './#/cinematica/log4shell',
    './#/cinematica/iloveyou',
    './#/cinematica/xz',
    './#/cinematica/kaseya',
    './#/cinematica/spectre',
    './#/cinematica/capitalone',
    './#/cinematica/triton',
    './#/cinematica/pegasus',
    './#/cinematica/bangladeshbank',
    './#/cinematica/ukrainegrid',
    './#/cinematica/mtgox',
    './#/cinematica/sony',
    './#/cinematica/target',
    './#/cinematica/shamoon',
    './#/cinematica/aurora',
    './#/cinematica/estonia',
    './#/cinematica/slammer',
    './#/acerca',
    './#/diseno',
  ]) {
    await page.goto(path);
    await page.getByRole('heading', { level: 1 }).waitFor();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

import { expect, mapReady, test } from './fixtures';

test('carga bajo la ruta base, en español, con fuentes y mapa autoalojados', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));

  await page.goto('./');
  await mapReady(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mapa de operaciones');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page).toHaveTitle(/paso a paso/);

  const families = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
  );
  for (const family of ['Orbitron', 'Space Grotesk', 'JetBrains Mono']) {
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
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Operations map');
  await expect(page).toHaveTitle(/step by step/);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Operations map');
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
    './#/cinematica/notpetya',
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

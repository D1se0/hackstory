import { expect, test } from './fixtures';

test('carga bajo la ruta base, en español, con sus fuentes autoalojadas', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));

  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('cambiaron la red');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page).toHaveTitle(/paso a paso/);

  const families = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family);
  });
  for (const family of ['Orbitron', 'Space Grotesk', 'JetBrains Mono']) {
    expect(families.join(' ')).toContain(family);
  }

  const local = requests.filter((url) => !url.startsWith('data:'));
  for (const url of local) expect(url).toContain('localhost:4173/cyber-attack-chronicles/');
});

test('cambia a inglés y recuerda la preferencia tras recargar', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /^EN/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('changed the net');
  await expect(page).toHaveTitle(/step by step/);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('changed the net');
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

test('navegación, modal y teclado', async ({ page }) => {
  await page.goto('./');

  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();

  const noticeButton = page.getByRole('button', { name: 'Aviso educativo' });
  await noticeButton.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(noticeButton).toBeFocused();

  await page.getByRole('link', { name: 'Explorar el diseño' }).click();
  await expect(page).toHaveURL(/#\/diseno$/);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sistema de diseño');
});

test('404.html devuelve a la portada', async ({ page }) => {
  await page.goto('404.html');
  await expect(page).toHaveURL(/\/cyber-attack-chronicles\/(#\/)?$/);
});

test('sin desbordamiento horizontal a 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ['./', './#/diseno']) {
    await page.goto(path);
    await page.getByRole('heading', { level: 1 }).waitFor();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

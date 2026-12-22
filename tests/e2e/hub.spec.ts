import { expect, mapReady, marker, test } from './fixtures';

test.describe('primera visita', () => {
  test.use({ skipIntro: false });

  test('intro: se escribe, deja entrar y no vuelve a salir', async ({ page }) => {
    await page.goto('./');
    const intro = page.getByRole('dialog', { name: 'Introducción' });
    await expect(intro).toBeVisible();
    await expect(intro.getByRole('button', { name: 'Saltar intro' })).toBeFocused();
    await intro.getByRole('button', { name: 'Entrar al mapa' }).click();
    await expect(intro).toBeHidden();
    await page.reload();
    await mapReady(page);
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('intro: Escape la salta y admite cambiar de idioma', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('dialog').getByRole('button', { name: /^EN/ }).click();
    await expect(page.getByRole('button', { name: 'Skip intro' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});

test('recorrido: tarjeta, vuelo, ficha, cinemática y vuelta', async ({ page }) => {
  await page.goto('./');
  await mapReady(page);
  const wannacry = marker(page, 'wannacry');
  const before = (await wannacry.boundingBox())!;

  await wannacry.hover();
  await expect(page.getByRole('tooltip')).toContainText('WannaCry');

  await wannacry.click();
  await expect(page).toHaveURL(/#\/ataque\/wannacry$/);
  const panel = page.getByRole('complementary');
  await expect(panel.getByText('+200.000')).toBeVisible();
  // La cámara ha volado hasta la región.
  await expect
    .poll(async () => {
      const box = (await wannacry.boundingBox())!;
      return Math.hypot(box.x - before.x, box.y - before.y);
    })
    .toBeGreaterThan(40);

  await panel.getByRole('link', { name: 'Ver cinemática' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('WannaCry y EternalBlue');
  await page.getByRole('button', { name: 'Cinemática continua' }).click();
  await page.getByRole('link', { name: 'Salir al mapa' }).click();
  await expect(panel).toBeVisible();
  await panel.getByRole('button', { name: 'Cerrar ficha' }).click();
  await expect(panel).toBeHidden();
});

test('los marcadores de la cara visible del globo se pueden pulsar', async ({ page }) => {
  for (const viewport of [
    { width: 1920, height: 1080 },
    { width: 1366, height: 768 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('./');
    await mapReady(page);
    const measure = () =>
      page.evaluate(() => {
        const front = [...document.querySelectorAll<HTMLElement>('[data-marker]')].filter(
          (el) => !el.parentElement!.hasAttribute('data-back'),
        );
        const blocked = front.filter((el) => {
          const box = el.getBoundingClientRect();
          const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
          return !el.contains(hit);
        });
        return { front: front.length, blocked: blocked.map((el) => el.dataset.marker) };
      });
    // Sin GPU, WebKit puede tardar en colocar los marcadores: se espera a que se asienten.
    await expect
      .poll(async () => (await measure()).front, `${viewport.width}`)
      .toBeGreaterThanOrEqual(8);
    await expect.poll(async () => (await measure()).blocked, `${viewport.width}`).toEqual([]);
  }
});

test('teclado: Tab hasta un marcador, Enter y Escape', async ({ page }) => {
  await page.goto('./');
  await mapReady(page);
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => document.activeElement?.getAttribute('data-marker'));
    if (focused) break;
  }
  const id = await page.evaluate(() => document.activeElement!.getAttribute('data-marker'));
  expect(id).toBeTruthy();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('complementary')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('complementary')).toBeHidden();
  await expect(marker(page, id!)).toBeFocused();
});

test('filtros, línea de tiempo, lista y zoom', async ({ page }) => {
  await page.goto('./');
  await mapReady(page);

  await page.getByRole('group', { name: 'Filtrar por categoría' }).getByText('Botnet').click();
  await expect(page.locator('[data-marker]')).toHaveCount(2);
  await page.getByRole('button', { name: 'Todos' }).click();

  await page.getByRole('slider', { name: 'Año inicial' }).fill('2019');
  await expect(page.locator('[data-marker]')).toHaveCount(12);
  await page.getByRole('slider', { name: 'Año inicial' }).fill('1988');

  await page.getByRole('button', { name: /^Mirai 2016/ }).click();
  await expect(page.getByRole('complementary')).toContainText('Manchester (Nuevo Hampshire)');
  // WebKit a veces descarta la primera pulsación mientras el globo vuela: se repite hasta que cierre.
  await expect(async () => {
    await page.keyboard.press('Escape');
    await expect(page.getByRole('complementary')).toBeHidden({ timeout: 1500 });
  }).toPass({ timeout: 20_000 });
  await expect(page.getByRole('button', { name: 'Lista de ataques' })).toBeVisible();

  await page.getByRole('button', { name: 'Lista de ataques' }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /XZ Utils/ })
    .click();
  await expect(page.getByRole('complementary').getByRole('heading', { level: 2 })).toBeFocused();

  await page.keyboard.press('Escape');
  const target = marker(page, 'wannacry');
  const other = marker(page, 'stuxnet');
  const distance = async () =>
    Math.abs((await target.boundingBox())!.x - (await other.boundingBox())!.x);
  await page.getByRole('button', { name: 'Vista global' }).click();
  await page.waitForTimeout(1700);
  const before = await distance();
  await page.getByRole('button', { name: 'Acercar' }).click();
  await expect.poll(distance).toBeGreaterThan(before * 1.4);
});

test('arrastrar gira el globo y la rueda lo acerca', async ({ page }) => {
  await page.goto('./');
  await mapReady(page);
  const target = marker(page, 'wannacry');
  const before = (await target.boundingBox())!;
  await page.mouse.move(500, 300);
  await page.mouse.down();
  await page.mouse.move(380, 360, { steps: 5 });
  await page.mouse.up();
  const after = (await target.boundingBox())!;
  expect(after.x).toBeLessThan(before.x - 40);
  await page.mouse.wheel(0, -400);
  await expect.poll(async () => (await target.boundingBox())!.x).not.toBe(after.x);
});

test.describe('móvil', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('la ficha es una hoja inferior y el marcador queda visible encima', async ({ page }) => {
    await page.goto('./');
    await mapReady(page);
    await marker(page, 'wannacry').tap();
    const panel = page.getByRole('complementary');
    await expect(panel.getByRole('link', { name: 'Ver cinemática' })).toBeInViewport();
    await page.waitForTimeout(1800);
    const sheet = (await panel.boundingBox())!;
    const dot = (await marker(page, 'wannacry').boundingBox())!;
    expect(sheet.width).toBe(390);
    expect(dot.y + dot.height / 2).toBeLessThan(sheet.y);
  });
});

test.describe('movimiento reducido', () => {
  test.use({ skipIntro: false, contextOptions: { reducedMotion: 'reduce' } });

  test('la intro aparece completa de inmediato', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('button', { name: 'Entrar al mapa' })).toBeVisible({
      timeout: 800,
    });
  });
});

test('si el mapa no carga, se puede reintentar y la lista sigue disponible', async ({
  page,
  problems,
}) => {
  await page.route(/countries-110m/, (route) => route.fulfill({ status: 500 }));
  await page.goto('./');
  await expect(page.getByText('No se pudo cargar el mapa')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Lista de ataques' })).toBeEnabled();
  await page.unroute(/countries-110m/);
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await mapReady(page);
  // El fallo es provocado: se descartan sus avisos.
  problems.length = 0;
});

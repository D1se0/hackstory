import { expect, mapReady, marker, test } from './fixtures';
import type { Page } from '@playwright/test';

const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' });

test('recorrido completo: mapa → reproducir → pausar → información → saltar → fin → mapa', async ({
  page,
  browserName,
}) => {
  // Sin GPU (WebKit en Actions) el reproductor va más lento que el tiempo real.
  test.slow();
  await page.goto('./');
  await mapReady(page);
  await marker(page, 'wannacry').click();
  await page.getByRole('link', { name: 'Ver cinemática' }).click();
  await button(page, 'Cinemática continua').click();

  const stage = page.getByTestId('stage');
  const position = page.getByTestId('position');
  await expect(position).toContainText('0:02');

  await button(page, 'Pausar').click();
  const frozen = await stage.innerHTML();
  await page.waitForTimeout(900);
  expect(await stage.innerHTML()).toBe(frozen);

  await button(page, 'Información de este punto').click();
  await expect(page.getByRole('complementary')).toContainText('Un mundo conectado y sin parchear');
  await button(page, 'Cerrar información').click();

  await button(page, 'Reproducir').click();
  await expect(position).toContainText('0:04');

  await button(page, /Ir al paso 5/).click();
  await expect(stage).toHaveAttribute('data-step', 'eternalblue');

  // Cambio de idioma en caliente: mismo paso, textos nuevos.
  await button(page, /^EN/).click();
  await expect(page.getByTestId('step-title')).toHaveText('How EternalBlue works');
  await expect(stage).toHaveAttribute('data-step', 'eternalblue');
  await button(page, /^ES/).click();

  await button(page, /Ir al paso 15/).click();
  await page.getByRole('combobox', { name: 'Velocidad' }).selectOption('2');
  const started = Date.now();
  await expect(page.getByTestId('ending')).toBeVisible({ timeout: 60_000 });
  // En Actions aparece como aviso: sirve para vigilar el rendimiento de cada motor.
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  process.stdout.write(`::notice title=Último paso (${browserName})::${seconds} s a 2x\n`);
  await button(page, 'Ver fuentes').click();
  await expect(page.getByRole('link', { name: /CERT-EU/ })).toBeVisible();
  await page.getByTestId('ending').getByRole('link', { name: 'Volver al mapa' }).click();
  await mapReady(page);
});

test('la barra se puede arrastrar para buscar', async ({ page }) => {
  await page.goto('./#/cinematica/demo');
  await button(page, 'Cinemática continua').click();
  const slider = page.getByRole('slider');
  const box = (await slider.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + 8, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.62, y, { steps: 8 });
  await page.mouse.up();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-step', 'ransom');
});

test('en móvil los controles caben y la información sale como hoja inferior', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto('./#/cinematica/demo');
  await button(page, 'Narrada paso a paso').click();
  for (const name of ['Paso anterior', 'Paso siguiente', 'Información de este punto']) {
    await expect(button(page, name)).toBeInViewport();
  }
  await expect(page.getByRole('link', { name: 'Salir al mapa' })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await button(page, 'Información de este punto').click();
  const panel = (await page.getByRole('complementary').boundingBox())!;
  expect(panel.width).toBeGreaterThan(340);
  expect(panel.y).toBeGreaterThan(80);
});

test.describe('con movimiento reducido', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('la narración aparece entera y la cámara no se sacude', async ({ page }) => {
    await page.goto('./#/cinematica/demo');
    await button(page, 'Cinemática continua').click();
    await expect(page.getByTestId('narration')).toContainText('cuatro sedes');
    await expect(page.locator('.cine-glitch')).toHaveCount(0);
  });
});

test('Stuxnet: la pantalla del operador miente mientras sube la presión', async ({ page }) => {
  await page.goto('./#/ataque/stuxnet');
  await page.getByRole('link', { name: 'Ver cinemática' }).click();
  await button(page, 'Cinemática continua').click();
  await button(page, /Ir al paso 10/).click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-step', 'overpressure');
  await expect(page.getByTestId('replay')).toHaveText('Grabación repetida en bucle');

  // El ataque de velocidad no falsea lecturas: no hay segunda pantalla.
  await button(page, /Ir al paso 11/).click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-step', 'speed');
  await expect(page.getByTestId('replay')).toHaveCount(0);

  await page.getByRole('slider').fill((await page.getByRole('slider').getAttribute('max')) ?? '');
  await expect(page.getByTestId('ending')).toBeVisible();
  await button(page, 'Ver fuentes').click();
  await expect(page.getByRole('link', { name: /Langner/ })).toBeVisible();
});

test('Stuxnet: la versión extendida se enlaza desde la ficha y recorre 32 pasos', async ({
  page,
}) => {
  await page.goto('./#/ataque/stuxnet');
  await page.getByRole('link', { name: 'Versión extendida' }).click();
  await expect(page).toHaveURL(/cinematica\/stuxnet-extended/);
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  await button(page, /Ir al paso 32:/).click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-step', 'defense');
  await page.getByRole('slider').fill((await page.getByRole('slider').getAttribute('max')) ?? '');
  await expect(page.getByTestId('ending')).toBeVisible();
});

test('NotPetya: el disco se pierde y la nota de rescate no tiene cuenta atrás', async ({
  page,
}) => {
  await page.goto('./#/cinematica/notpetya');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  await button(page, /Ir al paso 6:/).click();
  await expect(page.getByTestId('disk-verdict')).toContainText('arranca');
  await button(page, /Ir al paso 7:/).click();
  await expect(page.getByTestId('disk-verdict')).toContainText('ya no puede');

  await button(page, /Ir al paso 8:/).click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-step', 'ransom');
  await expect(page.getByTestId('countdown')).toHaveCount(0);
});

test('Mirai: el objetivo se satura cuando llega la orden de ataque', async ({ page }) => {
  await page.goto('./#/cinematica/mirai');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  await button(page, /Ir al paso 6:/).click();
  await expect(page.getByTestId('stage')).toHaveAttribute('data-step', 'krebs');
  await expect(page.getByTestId('botnet-status')).toContainText('Funciona');
  // Paso 6 empieza en el segundo 62; la orden llega 2 s después.
  await page.getByRole('slider').fill('68');
  await expect(page.getByTestId('botnet-status')).toContainText('Saturado');
});

/** Audio de pega: apunta qué se reproduce y no termina hasta que la prueba lo ordena. */
const FAKE_AUDIO = () => {
  const played: string[] = [];
  const instances: HTMLAudioElement[] = [];
  const original = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) {
    if (!this.src.includes('/voces/')) return original.call(this);
    played.push(new URL(this.src).pathname);
    instances.push(this);
    return Promise.resolve();
  };
  Object.assign(window, {
    __played: played,
    __lastTime: () => instances.at(-1)?.currentTime,
  });
};

type Spy = { __played: string[]; __lastTime: () => number };

test('voz: suena el audio del paso, se recoloca al buscar y se puede silenciar', async ({
  page,
}) => {
  await page.addInitScript(FAKE_AUDIO);
  await page.goto('./#/cinematica/wannacry');
  await button(page, 'Cinemática continua').click();
  const played = () => page.evaluate(() => (window as never as Spy).__played);

  await expect.poll(played).toHaveLength(1);
  expect((await played())[0]).toMatch(/\/voces\/wannacry\/es\/context\.mp3$/);
  await expect(button(page, 'Silenciar la voz narradora')).toHaveAttribute('aria-pressed', 'true');

  // Al buscar, el audio se recoloca en el punto que toca (segundo 6 del paso, sin los 0,3 s iniciales).
  await page.getByRole('slider').fill('6');
  await expect.poll(played).toHaveLength(2);
  const at = await page.evaluate(() => (window as never as Spy).__lastTime());
  expect(at).toBeGreaterThan(5.4);
  expect(at).toBeLessThan(6.4);

  await button(page, 'Silenciar la voz narradora').click();
  await expect(button(page, 'Activar la voz narradora')).toHaveAttribute('aria-pressed', 'false');
});

test('voz: sigue el idioma y una cinemática sin audio avisa', async ({ page }) => {
  await page.addInitScript(FAKE_AUDIO);
  await page.goto('./#/cinematica/mirai');
  await button(page, 'Cinemática continua').click();
  const played = () => page.evaluate(() => (window as never as Spy).__played);
  await expect.poll(played).toHaveLength(1);
  await page.getByRole('button', { name: /^EN —/ }).click();
  await expect.poll(async () => (await played()).at(-1)).toMatch(/\/voces\/mirai\/en\//);

  await page.goto('./#/cinematica/demo');
  await button(page, /Cinemática continua|Continuous/).click();
  await expect(button(page, /aún no tiene narración|no voice narration/)).toBeDisabled();
});

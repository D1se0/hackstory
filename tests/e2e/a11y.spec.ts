import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, mapReady, test } from './fixtures';

/** Auditoría automática (WCAG 2.1 A y AA) de cada pantalla. */
async function audit(page: Page, screen: string) {
  // Las entradas con fundido falsean el contraste: se espera a que terminen.
  await page.waitForTimeout(900);
  // En un motor lento el fundido puede durar más: se espera a toda animación que termine.
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        (a) => a.playState !== 'running' || a.effect?.getComputedTiming().iterations === Infinity,
      ),
  );
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
    .analyze();
  const summary = violations.map(
    (v) =>
      `${v.id}: ${v.nodes
        .map((n) => n.target.join(' '))
        .slice(0, 4)
        .join(' | ')}`,
  );
  expect.soft(summary, screen).toEqual([]);
}

const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' });

test.describe('primera visita', () => {
  test.use({ skipIntro: false });

  test('intro', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('dialog').waitFor();
    await page.waitForTimeout(4000);
    await audit(page, 'intro');
  });
});

test('mapa, ficha, lista y aviso', async ({ page }) => {
  await page.goto('./');
  await mapReady(page);
  await audit(page, 'mapa');
  await page.goto('./#/ataque/wannacry');
  await page.getByRole('complementary').locator('dd').first().waitFor();
  await audit(page, 'ficha');
  await page.goto('./#/ataque/xz');
  await page.getByRole('complementary').locator('dd').first().waitFor();
  await audit(page, 'ficha de XZ Utils');
  await page.goto('./');
  await button(page, 'Lista de ataques').click();
  await audit(page, 'lista');
  await page.keyboard.press('Escape');
  await button(page, 'Aviso educativo').click();
  await audit(page, 'aviso');
});

test('acerca de y página en inglés', async ({ page }) => {
  await page.goto('./#/acerca');
  await page.getByRole('heading', { level: 1 }).waitFor();
  await audit(page, 'acerca de');
  await button(page, /^EN/).click();
  await audit(page, 'about');
});

test('cinemática: inicio, escenas, información y final', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('./#/cinematica/wannacry');
  await button(page, 'Cinemática continua').waitFor();
  await audit(page, 'inicio');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  const slider = page.getByRole('slider');
  // Un instante de cada tipo de escena.
  for (const [screen, time] of Object.entries({
    mapa: '9',
    red: '33',
    terminal: '45',
    memoria: '57',
    equipo: '82',
    rescate: '118',
    cronologia: '163',
    defensa: '186',
  })) {
    await slider.fill(time);
    await audit(page, screen);
  }
  await button(page, 'Información de este punto').click();
  await audit(page, 'información');
  await page.keyboard.press('Escape');
  await slider.fill('187');
  await button(page, 'Ver fuentes').click();
  await audit(page, 'final');
});

test('sala de control (Stuxnet)', async ({ page }) => {
  await page.goto('./#/cinematica/stuxnet');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [10, 11]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('formato extendido: capas, cuadrícula, expedientes y tarjetas (Stuxnet)', async ({ page }) => {
  await page.goto('./#/cinematica/stuxnet-extended');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [3, 5, 6, 19, 30]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `extendido ${step}`);
  }
});

test('escenas nuevas en las versiones cortas', async ({ page }) => {
  test.setTimeout(90_000);
  for (const [id, steps] of [
    ['wannacry', [2, 3, 8, 12]],
    ['notpetya', [11]],
    ['iloveyou', [3, 6]],
  ] as const) {
    await page.goto(`./#/cinematica/${id}`);
    await button(page, 'Cinemática continua').click();
    await button(page, 'Pausar').click();
    for (const step of steps) {
      await button(page, new RegExp(`Ir al paso ${step}:`)).click();
      await audit(page, `${id} paso ${step}`);
    }
  }
});

test('disco y rescate (NotPetya)', async ({ page }) => {
  await page.goto('./#/cinematica/notpetya');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [6, 7, 8]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('botnet y red de nombres (Mirai)', async ({ page }) => {
  await page.goto('./#/cinematica/mirai');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [3, 6, 9, 10]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('red con contador y cronología (BlueKeep)', async ({ page }) => {
  await page.goto('./#/cinematica/bluekeep');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [3, 5, 12]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('red con contador y cronología (SolarWinds)', async ({ page }) => {
  await page.goto('./#/cinematica/solarwinds');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [5, 8, 10]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('red con contador y cronología (Heartbleed)', async ({ page }) => {
  await page.goto('./#/cinematica/heartbleed');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [3, 5, 11]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('red con contador y cronología (Gusano Morris)', async ({ page }) => {
  await page.goto('./#/cinematica/morris');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [5, 7, 11]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('red con contador y cronología (Colonial Pipeline)', async ({ page }) => {
  await page.goto('./#/cinematica/colonial');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [5, 9, 10]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('red, consola y cronología (Log4Shell)', async ({ page }) => {
  await page.goto('./#/cinematica/log4shell');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [5, 8, 11]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

test('correo, consola y cronología (ILOVEYOU)', async ({ page }) => {
  await page.goto('./#/cinematica/iloveyou');
  await button(page, 'Cinemática continua').click();
  await button(page, 'Pausar').click();
  for (const step of [6, 7, 12]) {
    await button(page, new RegExp(`Ir al paso ${step}:`)).click();
    await audit(page, `paso ${step}`);
  }
});

import { expect, mapReady, marker, test } from './fixtures';

const FASE = 'fase7';
const viewports = {
  '1920x1080': { width: 1920, height: 1080 },
  '1366x768': { width: 1366, height: 768 },
  tablet: { width: 820, height: 1180 },
  movil: { width: 390, height: 844 },
};

test.use({ skipIntro: false });

for (const language of ['es', 'en']) {
  for (const [name, viewport] of Object.entries(viewports)) {
    test(`capturas ${language} ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.addInitScript((lang) => localStorage.setItem('cac.language', lang), language);
      const shot = (screen: string) =>
        page.screenshot({
          path: `docs/capturas/${FASE}/${screen}-${language}-${name}.jpg`,
          quality: 82,
        });
      const settle = () => page.waitForTimeout(1900);
      const dialog = page.getByRole('dialog');

      await page.goto('./');
      await expect(page.locator('[data-world="ready"]')).toBeAttached();
      await page.waitForTimeout(2100);
      await shot('01-intro-arranque');
      await page.waitForTimeout(2200);
      await shot('02-intro-lista');
      await dialog.locator('button').last().click();
      await mapReady(page);
      await page.waitForTimeout(600);
      await shot('03-mapa');

      if (name.includes('x')) {
        await marker(page, 'wannacry').hover();
        await page.waitForTimeout(400);
        await shot('04-tarjeta');
      }

      await marker(page, 'wannacry').click();
      await expect(page.getByRole('complementary').locator('dd').first()).toBeVisible();
      await page.mouse.move(0, 0);
      await settle();
      await shot('05-ficha');
      await page
        .getByRole('complementary')
        .locator('a[target="_blank"]')
        .last()
        .scrollIntoViewIfNeeded();
      await shot('06-ficha-fuentes');
      await page.keyboard.press('Escape');

      await page.mouse.move(0, 0);
      await page.goto('./#/ataque/heartbleed');
      await mapReady(page);
      await settle();
      await shot('07-bloqueado');

      await page.goto('./#/');
      await mapReady(page);
      await page.getByRole('slider').first().fill('2015');
      await page.locator('main [role="group"] button').nth(2).click();
      await page.mouse.move(0, 0);
      await settle();
      await shot('08-filtros');

      await page.goto('./#/cinematica/wannacry');
      await page.getByRole('heading', { level: 1 }).waitFor();
      await settle();
      await shot('09-cinematica');

      await page.goto('./#/');
      await mapReady(page);
      await page.getByRole('button', { name: /Lista de ataques|Attack list/ }).click();
      await settle();
      await shot('10-lista');

      await page.goto('./#/acerca');
      await page.getByRole('heading', { level: 1 }).waitFor();
      await page.waitForTimeout(700);
      await shot('11-acerca-de');
    });
  }
}

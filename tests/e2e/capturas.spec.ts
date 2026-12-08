import { expect, test } from './fixtures';

const FASE = 'fase0';
const viewports = {
  '1920x1080': { width: 1920, height: 1080 },
  '1366x768': { width: 1366, height: 768 },
  tablet: { width: 820, height: 1180 },
  movil: { width: 390, height: 844 },
};

for (const language of ['es', 'en']) {
  for (const [name, viewport] of Object.entries(viewports)) {
    test(`capturas ${language} ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((lang) => localStorage.setItem('cac.language', lang), language);

      const shot = (screen: string) =>
        page.screenshot({
          path: `docs/capturas/${FASE}/${screen}-${language}-${name}.jpg`,
          quality: 85,
        });
      // Se agranda la ventana en vez de usar fullPage, que cortaría el fondo fijo.
      const shotFull = async (screen: string) => {
        const height = await page.evaluate(() => document.documentElement.scrollHeight);
        await page.setViewportSize({ ...viewport, height: Math.max(height, viewport.height) });
        await shot(screen);
        await page.setViewportSize(viewport);
      };

      await page.goto('./');
      await page.evaluate(() => document.fonts.ready);
      await shot('portada-pliegue');
      await shotFull('portada');

      await page.getByRole('main').getByRole('button').first().click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await shot('aviso');
      await page.keyboard.press('Escape');

      await page.goto('./#/diseno');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await shotFull('diseno');

      // Estados: foco de teclado en un botón y tooltip abierto por hover en otro.
      // Orden de botones: principal, secundario, deshabilitado, tooltip, ventana.
      const buttons = page.getByRole('main').getByRole('button');
      await buttons.nth(0).focus();
      await page.keyboard.press('Tab');
      await buttons.nth(3).scrollIntoViewIfNeeded();
      await buttons.nth(3).hover();
      await expect(page.getByRole('tooltip')).toHaveCSS('opacity', '1');
      await shot('estados');
    });
  }
}

import { expect, test } from './fixtures';

const FASE = 'fase2';
const viewports = {
  '1920x1080': { width: 1920, height: 1080 },
  '1366x768': { width: 1366, height: 768 },
  tablet: { width: 820, height: 1180 },
  movil: { width: 390, height: 844 },
};
/** Instante representativo de cada paso de la demostración. */
const moments = {
  '02-brote': 6.4,
  '03-terminal': 9 + 8.6,
  '04-red': 18 + 5.3,
  '05-equipo': 29 + 5.4,
  '06-rescate': 39 + 5,
  '07-cronologia': 47 + 8,
  '08-defensa': 56 + 8.5,
};

for (const language of ['es', 'en']) {
  for (const [name, viewport] of Object.entries(viewports)) {
    test(`capturas cinemática ${language} ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.addInitScript((lang) => localStorage.setItem('cac.language', lang), language);
      const shot = (screen: string) =>
        page.screenshot({
          path: `docs/capturas/${FASE}/${screen}-${language}-${name}.jpg`,
          quality: 82,
        });

      await page.goto('./#/cinematica/demo');
      const start = page.getByRole('button', {
        name: language === 'es' ? 'Cinemática continua' : 'Continuous',
      });
      await expect(start).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await shot('01-inicio');
      await start.click();
      await page.keyboard.press('Tab');
      await page
        .getByRole('button', { name: language === 'es' ? 'Pausar' : 'Pause', exact: true })
        .click();

      const slider = page.getByRole('slider');
      for (const [screen, time] of Object.entries(moments)) {
        await slider.fill(String(time));
        await page.waitForTimeout(350);
        await shot(screen);
      }

      await slider.fill('23');
      await page
        .getByRole('button', {
          name: language === 'es' ? 'Información de este punto' : 'About this point',
        })
        .click();
      await page.getByRole('complementary').locator('summary').click();
      await page.waitForTimeout(300);
      await shot('09-informacion');
      await page.keyboard.press('Escape');

      await slider.fill('66');
      await expect(page.getByTestId('ending')).toBeVisible();
      await page.waitForTimeout(300);
      await shot('10-final');
    });
  }
}

import { steps } from '../../src/content/attacks/notpetya/cinematic';
import { expect, test } from './fixtures';

const FASE = 'rediseno';
const ATTACK = 'notpetya';
const viewports = {
  '1920x1080': { width: 1920, height: 1080 },
  '1366x768': { width: 1366, height: 768 },
  tablet: { width: 820, height: 1180 },
  movil: { width: 390, height: 844 },
};

/** Un instante avanzado de cada paso; algunos piden otro para enseñar lo esencial. */
const AT: Record<string, number> = { boot: 0.8, fakecheck: 0.4, world: 0.95 };
let start = 0;
const moments = steps.map((step, index) => {
  const time = start + step.duration * (AT[step.id] ?? 0.86);
  start += step.duration;
  return { id: `${String(index + 2).padStart(2, '0')}-${step.id}`, time: time.toFixed(1) };
});
const total = start;

for (const language of ['es', 'en']) {
  for (const [name, viewport] of Object.entries(viewports)) {
    test(`capturas cinemática ${language} ${name}`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize(viewport);
      await page.addInitScript((lang) => localStorage.setItem('cac.language', lang), language);
      const es = language === 'es';
      const shot = (screen: string) =>
        page.screenshot({
          path: `docs/capturas/${FASE}/${screen}-${language}-${name}.jpg`,
          quality: 80,
        });

      await page.goto(`./#/ataque/${ATTACK}`);
      await page.getByRole('complementary').locator('dd').first().waitFor();
      await page.waitForTimeout(1800);
      await shot('00-ficha');

      await page.goto(`./#/cinematica/${ATTACK}`);
      const startButton = page.getByRole('button', {
        name: es ? 'Cinemática continua' : 'Continuous',
      });
      await expect(startButton).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(500);
      await shot('01-inicio');
      await startButton.click();
      await page.getByRole('button', { name: es ? 'Pausar' : 'Pause', exact: true }).click();

      const slider = page.getByRole('slider');
      for (const moment of moments) {
        await slider.fill(moment.time);
        await page.waitForTimeout(300);
        await shot(moment.id);
      }

      await slider.fill(moments[4]!.time);
      await page
        .getByRole('button', { name: es ? 'Información de este punto' : 'About this point' })
        .click();
      await page.getByRole('complementary').locator('summary').click();
      await page.waitForTimeout(300);
      await shot('17-informacion');
      await page.keyboard.press('Escape');

      await slider.fill(String(total));
      await expect(page.getByTestId('ending')).toBeVisible();
      await page.waitForTimeout(300);
      await shot('18-final');
    });
  }
}

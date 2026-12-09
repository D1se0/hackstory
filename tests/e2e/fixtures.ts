import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

/** Cualquier error o aviso de consola, o recurso que falle, rompe el test. */
export const test = base.extend<{ problems: string[]; skipIntro: boolean }>({
  /** Por defecto se entra como alguien que ya vio la intro. */
  skipIntro: [true, { option: true }],
  page: async ({ page, skipIntro }, use) => {
    // Y con el giro del globo parado, para que los marcadores no se muevan solos.
    await page.addInitScript(() => localStorage.setItem('cac.spin', 'off'));
    if (skipIntro) await page.addInitScript(() => localStorage.setItem('cac.intro', 'seen'));
    await use(page);
  },
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        // Firefox sin tarjeta de sonido (Actions) avisa al reproducir la voz: es del equipo, no de la web.
        if (/Media resource .* could not be decoded/.test(message.text())) return;
        if (['error', 'warning'].includes(message.type())) problems.push(message.text());
      });
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('requestfailed', (request) => problems.push(`fallo: ${request.url()}`));
      page.on('response', (response) => {
        if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`);
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export const marker = (page: Page, id: string) => page.locator(`[data-marker="${id}"]`);

export async function mapReady(page: Page): Promise<void> {
  await expect(page.locator('[data-world="ready"]')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

export { expect };

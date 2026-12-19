import { defineConfig, devices } from '@playwright/test';

// Se prueba siempre el build de producción bajo una ruta base como la de GitHub Pages.
const REPO_NAME = 'hackstory';
const PORT = 4173;
const baseURL = `http://localhost:${PORT}/${REPO_NAME}/`;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 2,
  forbidOnly: !!process.env.CI,
  // En Actions, los fallos aparecen como anotaciones en la página de la ejecución.
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { ...devices['Desktop Chrome'], baseURL, locale: 'es-ES' },
  projects: [
    { name: 'e2e', testIgnore: '**/capturas*.spec.ts' },
    { name: 'capturas', testMatch: '**/capturas*.spec.ts' },
    // Otros motores: se ejecutan con `--project=firefox` o `--project=webkit`.
    {
      name: 'firefox',
      testIgnore: '**/capturas*.spec.ts',
      use: { ...devices['Desktop Firefox'] },
      // El mapa con más de veinte casos y axe pesan: margen para máquinas lentas.
      timeout: 60_000,
      retries: process.env.CI ? 1 : 0,
    },
    {
      name: 'webkit',
      testIgnore: '**/capturas*.spec.ts',
      use: { ...devices['Desktop Safari'] },
      // Sin GPU dibuja a muy pocos fotogramas por segundo en Actions.
      timeout: 90_000,
      retries: process.env.CI ? 1 : 0,
      expect: { timeout: 20_000 },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: baseURL,
    env: { REPO_NAME },
    reuseExistingServer: false,
    timeout: 120_000,
  },
});

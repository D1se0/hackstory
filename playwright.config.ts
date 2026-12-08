import { defineConfig, devices } from '@playwright/test';

// Se prueba siempre el build de producción bajo una ruta base como la de GitHub Pages.
const REPO_NAME = 'cyber-attack-chronicles';
const PORT = 4173;
const baseURL = `http://localhost:${PORT}/${REPO_NAME}/`;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 2,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'], baseURL, locale: 'es-ES' },
  projects: [
    { name: 'e2e', testIgnore: '**/capturas.spec.ts' },
    { name: 'capturas', testMatch: '**/capturas.spec.ts' },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: baseURL,
    env: { REPO_NAME },
    reuseExistingServer: false,
    timeout: 120_000,
  },
});

import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { afterEach, beforeEach, vi } from 'vitest';
import i18n from '../../src/i18n';
import { initialHubState, useHubStore } from '../../src/store/hubStore';

// jsdom no implementa la apertura de <dialog>, ResizeObserver ni el canvas.
HTMLDialogElement.prototype.showModal = function showModal() {
  this.open = true;
};
HTMLDialogElement.prototype.close = function close() {
  if (!this.open) return;
  this.open = false;
  this.dispatchEvent(new Event('close'));
};
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
HTMLCanvasElement.prototype.getContext = () => null;

const atlas = readFileSync(
  createRequire(import.meta.url).resolve('world-atlas/countries-110m.json'),
  'utf8',
);

beforeEach(async () => {
  window.localStorage.clear();
  useHubStore.setState(initialHubState());
  vi.stubGlobal('fetch', () => Promise.resolve(new Response(atlas)));
  await i18n.changeLanguage('es');
});

afterEach(cleanup);

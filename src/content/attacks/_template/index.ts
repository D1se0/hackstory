// Copia esta carpeta, renómbrala con el id del ataque y regístrala en `../catalog.ts`.
import type { AttackDetail } from '../types';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [0, 20], zoom: 2 },
  history: ['intro'],
  affected: [{ id: 'place', location: [0, 0] }],
  stats: [{ id: 'example', values: { n: 0 } }],
  sources: [{ id: 'report', url: 'https://example.org/' }],
};

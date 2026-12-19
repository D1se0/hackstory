import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-60, 40], zoom: 1.4 },
  history: ['internet', 'worm', 'aftermath'],
  affected: [
    { id: 'mit', location: [-71.09, 42.36] },
    { id: 'usa', location: [-98, 39] },
  ],
  stats: [
    { id: 'computers', values: { n: 60000 } },
    { id: 'infected', values: { n: 6000 } },
    { id: 'days', values: { n: 2 } },
    { id: 'hours', values: { n: 400 } },
  ],
  sources: [
    { id: 'gao', url: 'https://www.gao.gov/products/imtec-89-57' },
    {
      id: 'kehoe',
      url: 'https://groups.csail.mit.edu/mac/classes/6.805/articles/morris-worm.html',
    },
    { id: 'cert', url: 'https://www.sei.cmu.edu/divisions/cert/' },
  ],
};

export const cinematic: Cinematic = {
  id: 'morris',
  steps,
  ending: { ...ending, sources: detail.sources },
};

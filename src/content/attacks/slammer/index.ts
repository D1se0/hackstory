import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [127, 37.5], zoom: 1.5 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'seoul', location: [126.98, 37.57] },
    { id: 'charlotte', location: [-80.84, 35.23] },
    { id: 'houston', location: [-95.37, 29.76] },
    { id: 'world', location: [10, 30] },
  ],
  stats: [
    { id: 'seconds', values: { n: 8.5 } },
    { id: 'minutes', values: { n: 10 } },
    { id: 'hosts', values: { n: 75000 } },
    { id: 'bytes', values: { n: 376 } },
  ],
  sources: [
    { id: 'caida', url: 'https://www.caida.org/catalog/papers/2003_sapphire/' },
    {
      id: 'ms02039',
      url: 'https://learn.microsoft.com/en-us/security-updates/SecurityBulletins/2002/ms02-039',
    },
    {
      id: 'infoworld',
      url: 'https://www.infoworld.com/article/2281994/exorcizing-the-ghost-of-slammer.html',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'slammer',
  steps,
  ending: { ...ending, sources: detail.sources },
};

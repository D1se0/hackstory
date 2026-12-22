import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [0, 40], zoom: 1.3 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'graz', location: [15.44, 47.07] },
    { id: 'california', location: [-122, 37.4] },
  ],
  stats: [
    { id: 'variants', values: { n: 3 } },
    { id: 'teams', values: { n: 4 } },
    { id: 'months', values: { n: 7 } },
    { id: 'cpu', values: { n: 15 } },
  ],
  sources: [
    { id: 'cert', url: 'https://kb.cert.org/vuls/id/584653' },
    {
      id: 'projectzero',
      url: 'https://googleprojectzero.blogspot.com/2018/01/reading-privileged-memory-with-side.html',
    },
    { id: 'spectre', url: 'https://spectreattack.com/' },
    { id: 'meltdown', url: 'https://meltdownattack.com/' },
    {
      id: 'malwarebytes',
      url: 'https://www.malwarebytes.com/blog/news/2018/01/meltdown-and-spectre-fallout-patching-problems-persist',
    },
    {
      id: 'kernel',
      url: 'https://www.kernel.org/doc/html/latest/admin-guide/hw-vuln/spectre.html',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'spectre',
  steps,
  ending: { ...ending, sources: detail.sources },
};

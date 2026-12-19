import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [90, 25], zoom: 1.2 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'manila', location: [120.98, 14.6] },
    { id: 'washington', location: [-77.04, 38.9] },
    { id: 'world', location: [10, 30] },
  ],
  stats: [
    { id: 'hosts', values: { n: 420000 } },
    { id: 'reports', values: { n: 400 } },
    { id: 'agencies', values: { n: 14 } },
    { id: 'messages', values: { n: 7000000 } },
  ],
  sources: [
    {
      id: 'cert',
      url: 'https://attrition.org/security/advisory/cert/cert-advisory/CA-00.04.windows',
    },
    {
      id: 'gao181',
      url: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-181/html/GAOREPORTS-T-AIMD-00-181.htm',
    },
    {
      id: 'gao171',
      url: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-171/html/GAOREPORTS-T-AIMD-00-171.htm',
    },
    { id: 'cbs', url: 'https://www.cbsnews.com/news/love-bug-suspect-off-the-hook' },
    {
      id: 'computerworld',
      url: 'https://www.computerworld.com/article/1388001/love-bug-virus-charges-reportedly-dropped.html',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'iloveyou',
  steps,
  ending: { ...ending, sources: detail.sources },
};

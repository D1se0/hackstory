import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [50.1, 26.3], zoom: 2.6 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'dhahran', location: [50.1, 26.3] },
    { id: 'ras', location: [51.55, 25.9] },
    { id: 'riyadh', location: [46.7, 24.7] },
  ],
  stats: [
    { id: 'computers', values: { n: 30000 } },
    { id: 'days', values: { n: 12 } },
    { id: 'years', values: { n: 4 } },
    { id: 'orgs', values: { n: 2 } },
  ],
  sources: [
    { id: 'ccdcoe', url: 'https://cyberlaw.ccdcoe.org/wiki/Shamoon_(2012)' },
    { id: 'nbc', url: 'https://www.nbcnews.com/news/amp/wbna48814107' },
    {
      id: 'cfr',
      url: 'https://www.cfr.org/cyber-operations/compromise-of-saudi-aramco-and-rasgas',
    },
    {
      id: 'unit42a',
      url: 'https://unit42.paloaltonetworks.com/unit42-shamoon-2-return-disttrack-wiper/',
    },
    {
      id: 'unit42b',
      url: 'https://unit42.paloaltonetworks.com/unit42-second-wave-shamoon-2-attacks-identified/',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'shamoon',
  steps,
  ending: { ...ending, sources: detail.sources },
};

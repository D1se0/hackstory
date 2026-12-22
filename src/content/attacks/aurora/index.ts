import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-122.08, 37.39], zoom: 2.2 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'mountainview', location: [-122.08, 37.39] },
    { id: 'sanjose', location: [-121.89, 37.33] },
    { id: 'china', location: [104, 35] },
  ],
  stats: [
    { id: 'google', values: { n: 20 } },
    { id: 'experts', values: { n: 34 } },
    { id: 'weeks', values: { n: 4 } },
    { id: 'days', values: { n: 2 } },
  ],
  sources: [
    {
      id: 'techreview',
      url: 'https://www.technologyreview.com/2010/01/13/206691/google-reveals-chinese-espionage-efforts/',
    },
    { id: 'citizen1', url: 'https://citizenlab.ca/googles-new-approach/' },
    {
      id: 'citizen2',
      url: 'https://citizenlab.ca/in-rebuke-of-china-focus-falls-on-cybersecurity/',
    },
    {
      id: 'ms979352',
      url: 'https://learn.microsoft.com/en-us/security-updates/securityadvisories/2010/979352',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'aurora',
  steps,
  ending: { ...ending, sources: detail.sources },
};

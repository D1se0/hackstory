import type { Cinematic } from '../../../engine/types';
import { en } from './i18n/en';
import { es } from './i18n/es';
import { steps } from './steps';

export const resources = { es, en };

export const cinematic: Cinematic = {
  id: 'demo',
  fictional: true,
  steps,
  ending: {
    stats: [
      { id: 'sites', values: { n: 5 } },
      { id: 'devices', values: { n: 6 } },
      { id: 'files', values: { n: 8 } },
    ],
    lessons: ['patch', 'flat', 'backup'],
    protections: ['update', 'segment', 'offline', 'watch'],
    sources: [{ id: 'cisa', url: 'https://www.cisa.gov/stopransomware/ransomware-guide' }],
  },
};

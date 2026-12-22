import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [24.71, 48.92], zoom: 3.2 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'ivano', location: [24.71, 48.92] },
    { id: 'kyiv', location: [30.52, 50.45] },
  ],
  stats: [
    { id: 'customers', values: { n: 225000 } },
    { id: 'utilities', values: { n: 3 } },
    { id: 'minutes', values: { n: 30 } },
    { id: 'hours', values: { n: 6 } },
  ],
  sources: [
    { id: 'cisa', url: 'https://cisa.gov/news-events/ics-alerts/ir-alert-h-16-056-01' },
    {
      id: 'ccdcoe',
      url: 'https://cyberlaw.ccdcoe.org/wiki/Power_grid_cyberattack_in_Ukraine_(2015)',
    },
    {
      id: 'cfr',
      url: 'https://www.cfr.org/cyber-operations/compromise-of-a-power-grid-in-eastern-ukraine',
    },
    {
      id: 'fortune1',
      url: 'https://fortune.com/2015/12/31/ukraine-russia-cyber-attack-energy-grid/',
    },
    { id: 'fortune2', url: 'https://fortune.com/2016/01/05/cyber-attack-ukraine' },
  ],
};

export const cinematic: Cinematic = {
  id: 'ukrainegrid',
  steps,
  ending: { ...ending, sources: detail.sources },
};

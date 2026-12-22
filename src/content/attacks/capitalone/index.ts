import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-77, 38], zoom: 2.3 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'usa', location: [-77.4, 38.9] },
    { id: 'canada', location: [-79.4, 43.7] },
  ],
  stats: [
    { id: 'people', values: { n: 106 } },
    { id: 'ssn', values: { n: 140000 } },
    { id: 'fine', values: { n: 80 } },
    { id: 'class', values: { n: 190 } },
  ],
  sources: [
    {
      id: 'cbs',
      url: 'https://www.cbsnews.com/amp/news/capital-one-hack-credit-card-applications-settlement',
    },
    { id: 'ap', url: 'https://fortune.com/2020/08/07/capital-one-fined-80-million-data-breach/' },
    { id: 'cyberscoop', url: 'https://cyberscoop.com/capital-one-breach-penalty-occ/' },
    {
      id: 'bankingdive',
      url: 'https://www.bankingdive.com/news/capital-one-occ-consent-order-2019-data-breach-106-million-customers-paige-thompson-aws/632143/',
    },
    {
      id: 'cfo',
      url: 'https://www.cfo.com/news/capital-one-fined-80-million-over-2019-hack/656336/',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'capitalone',
  steps,
  ending: { ...ending, sources: detail.sources },
};

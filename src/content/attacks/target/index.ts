import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-93.27, 44.98], zoom: 2.2 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'minneapolis', location: [-93.27, 44.98] },
    { id: 'pennsylvania', location: [-76.9, 40.3] },
    { id: 'world', location: [-98, 38] },
  ],
  stats: [
    { id: 'cards', values: { n: 41000000 } },
    { id: 'people', values: { n: 60000000 } },
    { id: 'states', values: { n: 47 } },
    { id: 'settlement', values: { n: 18.5 } },
  ],
  sources: [
    {
      id: 'ct',
      url: 'https://portal.ct.gov/ag/press-releases-archived/2017-press-releases/ag-jepsen-conn-leads-185m-settlement-with-target-corporation-over-2013-data-breach',
    },
    { id: 'ca', url: 'https://oag.ca.gov/node/69037' },
    { id: 'dc', url: 'https://oag.dc.gov/node/128' },
    {
      id: 'cbs',
      url: 'https://www.cbsnews.com/amp/news/senate-report-details-targets-missed-chances-to-stop-data-breach',
    },
    {
      id: 'nbc',
      url: 'https://www.nbcnews.com/business/consumer/target-missed-many-warning-signs-leading-breach-senate-report-n62021',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'target',
  steps,
  ending: { ...ending, sources: detail.sources },
};

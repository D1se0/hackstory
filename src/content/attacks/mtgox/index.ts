import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [139.7, 35.7], zoom: 2.4 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'tokyo', location: [139.7, 35.7] },
    { id: 'world', location: [10, 30] },
  ],
  stats: [
    { id: 'lost', values: { n: 850000 } },
    { id: 'found', values: { n: 200000 } },
    { id: 'creditors', values: { n: 24000 } },
    { id: 'years', values: { n: 5 } },
  ],
  sources: [
    { id: 'fortune', url: 'https://fortune.com/longform/bitcoin-mt-gox-hack-karpeles' },
    { id: 'fortune2', url: 'https://fortune.com/2018/06/22/bitcoin-price-mt-gox-trustee/' },
    { id: 'nbc', url: 'https://www.nbcnews.com/news/amp/ncna983661' },
    {
      id: 'itpro',
      url: 'https://www.itpro.com/digital-currency/33236/head-of-now-defunct-mt-gox-found-guilty-of-data-manipulation',
    },
    {
      id: 'cointelegraph',
      url: 'https://cointelegraph.com/magazine/a-guilty-verdict-impatient-creditors-and-a-resurrecting-movement-mt-gox-saga-continues',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'mtgox',
  steps,
  ending: { ...ending, sources: detail.sources },
};

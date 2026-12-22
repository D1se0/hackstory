import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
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
] as const;

export const cinematic: Cinematic = {
  id: 'mtgox-extended',
  steps,
  ending: { ...ending, sources },
};

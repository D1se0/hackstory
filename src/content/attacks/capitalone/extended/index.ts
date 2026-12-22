import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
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
] as const;

export const cinematic: Cinematic = {
  id: 'capitalone-extended',
  steps,
  ending: { ...ending, sources },
};

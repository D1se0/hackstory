import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'techcrunch',
    url: 'https://techcrunch.com/2014/12/19/the-fbi-blames-north-korea-for-sony-hack/',
  },
  {
    id: 'cbs',
    url: 'https://www.cbsnews.com/amp/news/fbi-north-korean-government-behind-sony-pictures-hack',
  },
  {
    id: 'rte',
    url: 'https://www.rte.ie/news/special-reports/2014/1218/667686-sony-cyber-attack-key-events',
  },
  {
    id: 'cfr',
    url: 'https://www.cfr.org/blog/top-five-cyber-policy-developments-2014-sony-pictures-entertainment-and-north-korea',
  },
  { id: 'treasury', url: 'https://home.treasury.gov/news/press-releases/jl9733' },
  {
    id: 'pbs',
    url: 'https://www.pbs.org/newshour/nation/north-korean-programmer-charged-in-sony-hack-wannacry-attack',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'sony-extended',
  steps,
  ending: { ...ending, sources },
};

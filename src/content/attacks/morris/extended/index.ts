import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'gao', url: 'https://www.gao.gov/products/imtec-89-57' },
  {
    id: 'kehoe',
    url: 'https://groups.csail.mit.edu/mac/classes/6.805/articles/morris-worm.html',
  },
  { id: 'cert', url: 'https://www.sei.cmu.edu/divisions/cert/' },
] as const;

export const cinematic: Cinematic = {
  id: 'morris-extended',
  steps,
  ending: { ...ending, sources },
};

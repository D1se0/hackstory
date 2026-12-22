import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'caida', url: 'https://www.caida.org/catalog/papers/2003_sapphire/' },
  {
    id: 'ms02039',
    url: 'https://learn.microsoft.com/en-us/security-updates/SecurityBulletins/2002/ms02-039',
  },
  {
    id: 'infoworld',
    url: 'https://www.infoworld.com/article/2281994/exorcizing-the-ghost-of-slammer.html',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'slammer-extended',
  steps,
  ending: { ...ending, sources },
};

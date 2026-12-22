import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'ccdcoe', url: 'https://cyberlaw.ccdcoe.org/wiki/Shamoon_(2012)' },
  { id: 'nbc', url: 'https://www.nbcnews.com/news/amp/wbna48814107' },
  { id: 'cfr', url: 'https://www.cfr.org/cyber-operations/compromise-of-saudi-aramco-and-rasgas' },
  {
    id: 'unit42a',
    url: 'https://unit42.paloaltonetworks.com/unit42-shamoon-2-return-disttrack-wiper/',
  },
  {
    id: 'unit42b',
    url: 'https://unit42.paloaltonetworks.com/unit42-second-wave-shamoon-2-attacks-identified/',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'shamoon-extended',
  steps,
  ending: { ...ending, sources },
};

import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'ccdcoe', url: 'https://cyberlaw.ccdcoe.org/wiki/Cyber_attacks_against_Estonia_(2007)' },
  {
    id: 'cable',
    url: 'https://www.computerworld.com/article/1549581/estonia-blamed-russia-for-backing-2007-cyberattacks-says-leaked-cable.html',
  },
  {
    id: 'trials',
    url: 'https://www.computerworld.com/article/1607333/with-trials-beginning-another-estonia-cyberattack.html',
  },
  {
    id: 'err',
    url: 'https://news.err.ee/1608688201/estonia-subjected-to-extensive-cyber-attacks-following-tank-removal',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'estonia-extended',
  steps,
  ending: { ...ending, sources },
};

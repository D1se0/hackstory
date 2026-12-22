import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'techreview',
    url: 'https://www.technologyreview.com/2010/01/13/206691/google-reveals-chinese-espionage-efforts/',
  },
  { id: 'citizen1', url: 'https://citizenlab.ca/googles-new-approach/' },
  { id: 'citizen2', url: 'https://citizenlab.ca/in-rebuke-of-china-focus-falls-on-cybersecurity/' },
  {
    id: 'ms979352',
    url: 'https://learn.microsoft.com/en-us/security-updates/securityadvisories/2010/979352',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'aurora-extended',
  steps,
  ending: { ...ending, sources },
};

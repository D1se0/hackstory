import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'citizenlab',
    url: 'https://citizenlab.ca/2016/08/million-dollar-dissident-iphone-zero-day-nso-group-uae/',
  },
  { id: 'tc2016', url: 'https://techcrunch.com/2016/08/25/apple-zero-days-hacking/amp/' },
  {
    id: 'tc2024',
    url: 'https://techcrunch.com/2024/12/23/whatsapp-scores-historic-victory-against-nso-group-in-long-running-spyware-hacking-case',
  },
  {
    id: 'amnesty',
    url: 'https://www.amnesty.org/en/latest/news/2025/05/ruling-against-nso-group-in-whatsapp-case-a-momentous-win/',
  },
  { id: 'meta', url: 'https://about.fb.com/news/2025/05/winning-the-fight-against-spyware/' },
] as const;

export const cinematic: Cinematic = {
  id: 'pegasus-extended',
  steps,
  ending: { ...ending, sources },
};

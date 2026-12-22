import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [30, 30], zoom: 1.5 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'abudhabi', location: [54.4, 24.45] },
    { id: 'toronto', location: [-79.4, 43.7] },
    { id: 'cupertino', location: [-122, 37.3] },
  ],
  stats: [
    { id: 'flaws', values: { n: 3 } },
    { id: 'days', values: { n: 10 } },
    { id: 'users', values: { n: 1400 } },
    { id: 'years', values: { n: 9 } },
  ],
  sources: [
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
  ],
};

export const cinematic: Cinematic = {
  id: 'pegasus',
  steps,
  ending: { ...ending, sources: detail.sources },
};

import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [24.75, 59.44], zoom: 3 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'tallinn', location: [24.75, 59.44] },
    { id: 'moscow', location: [37.62, 55.75] },
    { id: 'world', location: [10, 30] },
  ],
  stats: [
    { id: 'days', values: { n: 22 } },
    { id: 'mbps', values: { n: 90 } },
    { id: 'hours', values: { n: 10 } },
    { id: 'machines', values: { n: 1000000 } },
  ],
  sources: [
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
  ],
};

export const cinematic: Cinematic = {
  id: 'estonia',
  steps,
  ending: { ...ending, sources: detail.sources },
};

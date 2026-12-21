import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'cisa',
    url: 'https://www.cisa.gov/news-events/alerts/2016/10/14/heightened-ddos-threat-posed-mirai-and-other-botnets',
  },
  {
    id: 'usenix',
    url: 'https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis',
  },
  {
    id: 'dyn',
    url: 'https://www.computerworld.com/article/1669928/ddos-attack-on-dyn-came-from-100000-infected-devices.html',
  },
  {
    id: 'monitor',
    url: 'https://csmonitor.com/Technology/2016/1023/How-Friday-s-cyberattack-shut-down-Netflix-Twitter-and-Spotify',
  },
  {
    id: 'sei',
    url: 'https://www.sei.cmu.edu/blog/the-dyn-attack-who-participated-who-was-impacted/',
  },
  {
    id: 'sentence',
    url: 'https://www.scworld.com/news/mirai-creators-sentenced-to-probation-after-assisting-fbi-with-cyber-investigations',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'mirai-extended',
  steps,
  ending: { ...ending, sources },
};

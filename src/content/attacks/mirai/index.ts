import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-20, 30], zoom: 1.2 },
  history: ['iot', 'attacks', 'aftermath'],
  affected: [
    { id: 'usa', location: [-71.46, 42.99] },
    { id: 'france', location: [3.17, 50.69] },
    { id: 'liberia', location: [-10.8, 6.3] },
    { id: 'brazil', location: [-47.9, -15.8] },
    { id: 'colombia', location: [-74.1, 4.7] },
    { id: 'vietnam', location: [105.8, 21] },
  ],
  stats: [
    { id: 'peak', values: { n: 600000 } },
    { id: 'krebs', values: { n: 620 } },
    { id: 'ovh', values: { n: 1100 } },
    { id: 'dyn', values: { n: 107500 } },
  ],
  sources: [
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
  ],
};

export const cinematic: Cinematic = {
  id: 'mirai',
  steps,
  ending: { ...ending, sources: detail.sources },
};

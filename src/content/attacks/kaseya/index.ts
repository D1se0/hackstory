import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-80, 26], zoom: 1.8 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [
    { id: 'miami', location: [-80.19, 25.76] },
    { id: 'world', location: [10, 45] },
  ],
  stats: [
    { id: 'direct', values: { n: 60 } },
    { id: 'downstream', values: { n: 1500 } },
    { id: 'ransom', values: { n: 70 } },
    { id: 'days', values: { n: 9 } },
  ],
  sources: [
    {
      id: 'cisa1',
      url: 'https://www.cisa.gov/news-events/alerts/2021/07/02/kaseya-vsa-supply-chain-ransomware-attack',
    },
    { id: 'cisa2', url: 'https://cisa.gov/uscert/kaseya-ransomware-attack' },
    {
      id: 'rapid7',
      url: 'https://www.rapid7.com/blog/post/2021/07/13/managed-service-providers-used-in-coordinated-mass-ransomware-attack-impacting-hundreds-of-companies/',
    },
    { id: 'cyberscoop', url: 'https://cyberscoop.com/kaseya-ransomware-russia-revil/' },
    {
      id: 'itpro',
      url: 'https://www.itpro.com/security/ransomware/360337/kaseya-obtains-master-decryptor-third-party-following-revil-attack',
    },
    {
      id: 'techcrunch',
      url: 'https://techcrunch.com/2021/11/08/us-charges-kaseya-hacker-and-seizes-6m-from-revil-ransomware-gang',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'kaseya',
  steps,
  ending: { ...ending, sources: detail.sources },
};

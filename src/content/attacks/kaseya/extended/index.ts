import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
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
] as const;

export const cinematic: Cinematic = {
  id: 'kaseya-extended',
  steps,
  ending: { ...ending, sources },
};

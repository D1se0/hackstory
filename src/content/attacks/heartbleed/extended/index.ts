import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'site', url: 'https://heartbleed.com/' },
  { id: 'advisory', url: 'https://openssl-library.org/news/secadv/20140407.txt' },
  {
    id: 'cisa',
    url: 'https://www.cisa.gov/news-events/alerts/2014/04/08/openssl-heartbleed-vulnerability-cve-2014-0160',
  },
  {
    id: 'netcraft',
    url: 'https://www.netcraft.com/archives/2014/04/08/half-a-million-widely-trusted-websites-vulnerable-to-heartbleed-bug.html',
  },
  {
    id: 'register',
    url: 'https://www.theregister.com/2014/04/11/openssl_heartbleed_robin_seggelmann/',
  },
  {
    id: 'cra',
    url: 'https://www.securityweek.com/canada-police-nab-young-man-heartbleed-data-theft/',
  },
  {
    id: 'chs',
    url: 'https://www.cbc.ca/news/science/heartbleed-bug-used-in-huge-community-health-systems-data-breach-1.2741501',
  },
  {
    id: 'funding',
    url: 'https://www.darkreading.com/vulnerabilities-threats/after-heartbleed-tech-giants-fund-open-source-security',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'heartbleed-extended',
  steps,
  ending: { ...ending, sources },
};

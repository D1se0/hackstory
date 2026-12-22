import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'csrb',
    url: 'https://www.cisa.gov/sites/default/files/publications/CSRB-Log4J-Key-Findings-and-Recommendations-Summary-508c.pdf',
  },
  { id: 'ed', url: 'https://www.cisa.gov/emergency-directive-22-02' },
  {
    id: 'advisory',
    url: 'https://www.cisa.gov/news-events/alerts/2021/12/22/mitigating-log4shell-and-other-log4j-related-vulnerabilities',
  },
  { id: 'apache', url: 'https://news.apache.org/foundation/entry/apache-log4j-cves' },
  {
    id: 'infoworld',
    url: 'https://www.infoworld.com/article/3645131/how-developers-scrambled-to-secure-the-log4j-vulnerability.html',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'log4shell-extended',
  steps,
  ending: { ...ending, sources },
};

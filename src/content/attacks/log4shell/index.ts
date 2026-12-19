import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [60, 30], zoom: 1.4 },
  history: ['library', 'discovery', 'aftermath'],
  affected: [
    { id: 'hangzhou', location: [120.15, 30.27] },
    { id: 'world', location: [-40, 40] },
  ],
  stats: [
    { id: 'days', values: { n: 15 } },
    { id: 'recommendations', values: { n: 19 } },
    { id: 'organizations', values: { n: 80 } },
    { id: 'years', values: { n: 10 } },
  ],
  sources: [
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
  ],
};

export const cinematic: Cinematic = {
  id: 'log4shell',
  steps,
  ending: { ...ending, sources: detail.sources },
};

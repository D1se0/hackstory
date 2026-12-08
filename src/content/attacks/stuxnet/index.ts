import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [66, 24], zoom: 2 },
  history: ['target', 'worm', 'discovery'],
  // Reparto de equipos infectados según Symantec (septiembre de 2010).
  affected: [
    { id: 'iran', location: [51.73, 33.72] },
    { id: 'indonesia', location: [106.85, -6.21] },
    { id: 'india', location: [77.21, 28.61] },
    { id: 'azerbaijan', location: [49.87, 40.41] },
    { id: 'pakistan', location: [67.01, 24.86] },
    { id: 'malaysia', location: [101.69, 3.14] },
  ],
  stats: [
    { id: 'zerodays', values: { n: 4 } },
    { id: 'hosts', values: { n: 100000 } },
    { id: 'iran', values: { n: 60 } },
    { id: 'centrifuges', values: { n: 1000 } },
  ],
  sources: [
    { id: 'symantec', url: 'https://nsarchive.gwu.edu/document/21440-document-44' },
    {
      id: 'langner',
      url: 'https://icscsi.org/library/Documents/Cyber_Events/Langner%20-%20To%20Kill%20a%20Centrifuge.pdf',
    },
    {
      id: 'isis',
      url: 'https://www.isis-online.org/isis-reports/detail/did-stuxnet-take-out-1000-centrifuges-at-the-natanz-enrichment-plant',
    },
    {
      id: 'microsoft',
      url: 'https://learn.microsoft.com/en-us/security-updates/securitybulletins/2010/ms10-046',
    },
    { id: 'cisa', url: 'https://www.cisa.gov/news-events/ics-advisories/icsa-10-272-01' },
    { id: 'olympic', url: 'https://en.wikipedia.org/wiki/Operation_Olympic_Games' },
    {
      id: 'securityweek',
      url: 'https://www.securityweek.com/dutch-engineer-used-water-pump-to-get-billion-dollar-stuxnet-malware-into-iranian-nuclear-facility-report/',
    },
    { id: 'nist', url: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final' },
  ],
};

export const cinematic: Cinematic = {
  id: 'stuxnet',
  steps,
  ending: { ...ending, sources: detail.sources },
};

import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [47, 25], zoom: 2.6 },
  history: ['spread', 'outbreak', 'aftermath'],
  affected: [{ id: 'gulf', location: [47, 25] }],
  stats: [
    { id: 'months', values: { n: 2 } },
    { id: 'since', values: { n: 2014 } },
    { id: 'second', values: { n: 2 } },
    { id: 'rewards', values: { n: 10 } },
  ],
  sources: [
    {
      id: 'mandiant',
      url: 'https://cloud.google.com/blog/topics/threat-intelligence/attackers-deploy-new-ics-attack-framework-triton',
    },
    {
      id: 'mit',
      url: 'https://www.technologyreview.com/2019/03/05/103328/cybersecurity-critical-infrastructure-triton-malware/amp/',
    },
    {
      id: 'canada',
      url: 'https://www.cyber.gc.ca/en/alerts-advisories/malcode-affecting-triconex-industrial-safety-controllers',
    },
    {
      id: 'cso',
      url: 'https://www.csoonline.com/article/3388228/group-behind-triton-industrial-sabotage-malware-made-more-victims.html',
    },
    { id: 'cisa', url: 'https://www.cisa.gov/node/16440' },
  ],
};

export const cinematic: Cinematic = {
  id: 'triton',
  steps,
  ending: { ...ending, sources: detail.sources },
};

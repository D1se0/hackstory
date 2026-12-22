import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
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
] as const;

export const cinematic: Cinematic = {
  id: 'triton-extended',
  steps,
  ending: { ...ending, sources },
};

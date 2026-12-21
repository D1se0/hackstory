import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'cisa',
    url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-131a',
  },
  {
    id: 'vpn',
    url: 'https://www.darkreading.com/attacks-breaches/colonial-pipeline-ceo-ransomware-attack-started-via-pilfered-legacy-vpn-account/d/d-id/1341237',
  },
  {
    id: 'ransom',
    url: 'https://www.axios.com/2021/05/19/colonial-pipeline-darkside-4-million-ransomware',
  },
  {
    id: 'doj',
    url: 'https://www.justice.gov/archives/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside',
  },
  {
    id: 'tsa',
    url: 'https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/052721-pipeline-operators-must-start-reporting-cyberattacks-to-government-tsa-orders',
  },
  {
    id: 'explained',
    url: 'https://www.techtarget.com/whatis/feature/Colonial-Pipeline-hack-explained-Everything-you-need-to-know',
  },
  {
    id: 'restart',
    url: 'https://www.nbcnews.com/tech/security/colonial-announces-pipeline-restart-says-normal-service-will-take-seve-rcna917',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'colonial-extended',
  steps,
  ending: { ...ending, sources },
};

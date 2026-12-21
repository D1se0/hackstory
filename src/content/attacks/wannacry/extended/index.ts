import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión extendida. Dos no se pudieron leer y así se indica. */
export const sources = [
  {
    id: 'cisa',
    url: 'https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware',
  },
  {
    id: 'microsoft',
    url: 'https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010',
  },
  {
    id: 'nao',
    url: 'https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/',
  },
  { id: 'talos', url: 'https://blog.talosintelligence.com/wannacry' },
  { id: 'sophos', url: 'https://www.sophos.com/en-us/research/wcry-ransomware-analysis' },
  {
    id: 'whitehouse',
    url: 'https://www.presidency.ucsb.edu/documents/press-briefing-assistant-the-president-for-homeland-security-and-counterterrorism-tom',
  },
  {
    id: 'checkpoint',
    url: 'https://research.checkpoint.com/2017/brokers-shadows-analyzing-vulnerabilities-attacks-spawned-leaked-nsa-hacking-tools',
  },
  {
    id: 'malwaretech',
    url: 'https://malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html',
  },
  {
    id: 'doj',
    url: 'https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'wannacry-extended',
  steps,
  ending: { ...ending, sources },
};

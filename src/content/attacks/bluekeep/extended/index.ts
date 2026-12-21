import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'msrc',
    url: 'https://www.microsoft.com/en-us/msrc/blog/2019/05/prevent-a-worm-by-updating-remote-desktop-services-cve-2019-0708',
  },
  {
    id: 'nsa',
    url: 'https://www.nsa.gov/Press-Room/News-Highlights/Article/Article/1865726/nsa-cybersecurity-advisory-patch-remote-desktop-services-on-legacy-versions-of/',
  },
  {
    id: 'graham',
    url: 'https://blog.erratasec.com/2019/05/almost-one-million-vulnerable-to.html',
  },
  { id: 'register', url: 'https://www.theregister.com/2019/05/28/windows_rdp_attack_scan/' },
  {
    id: 'attacks',
    url: 'https://www.microsoft.com/en-us/security/blog/2019/11/07/the-new-cve-2019-0708-rdp-exploit-attacks-explained/',
  },
  {
    id: 'bleeping',
    url: 'https://www.bleepingcomputer.com/news/security/bluekeep-remote-code-execution-bug-in-rdp-exploited-en-masse/',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'bluekeep-extended',
  steps,
  ending: { ...ending, sources },
};

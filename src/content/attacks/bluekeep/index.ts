import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-30, 35], zoom: 1.2 },
  history: ['flaw', 'warnings', 'aftermath'],
  affected: [
    { id: 'usa', location: [-122.12, 47.67] },
    { id: 'world', location: [10, 30] },
  ],
  stats: [
    { id: 'exposed', values: { n: 950000 } },
    { id: 'days', values: { n: 172 } },
    { id: 'crashes', values: { n: 100 } },
    { id: 'nla', values: { n: 1235448 } },
  ],
  sources: [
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
  ],
};

export const cinematic: Cinematic = {
  id: 'bluekeep',
  steps,
  ending: { ...ending, sources: detail.sources },
};

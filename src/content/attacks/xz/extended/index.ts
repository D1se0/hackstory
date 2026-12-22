import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'cisa',
    url: 'https://www.cisa.gov/news-events/alerts/2024/03/29/reported-supply-chain-compromise-affecting-xz-utils-data-compression-library-cve-2024-3094',
  },
  {
    id: 'redhat',
    url: 'https://www.redhat.com/en/blog/urgent-security-alert-fedora-41-and-rawhide-users',
  },
  { id: 'openwall', url: 'https://www.openwall.com/lists/oss-security/2024/03/29/4' },
  { id: 'cncf', url: 'https://tag-security.cncf.io/community/catalog/compromises/2024/xz/' },
  {
    id: 'akamai',
    url: 'https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know',
  },
  {
    id: 'qualys',
    url: 'https://blog.qualys.com/vulnerabilities-threat-research/2024/03/29/xz-utils-sshd-backdoor',
  },
  { id: 'snyk', url: 'https://snyk.io/blog/the-xz-backdoor-cve-2024-3094/' },
] as const;

export const cinematic: Cinematic = {
  id: 'xz-extended',
  steps,
  ending: { ...ending, sources },
};

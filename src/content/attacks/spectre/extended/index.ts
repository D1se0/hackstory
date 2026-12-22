import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'cert', url: 'https://kb.cert.org/vuls/id/584653' },
  {
    id: 'projectzero',
    url: 'https://googleprojectzero.blogspot.com/2018/01/reading-privileged-memory-with-side.html',
  },
  { id: 'spectre', url: 'https://spectreattack.com/' },
  { id: 'meltdown', url: 'https://meltdownattack.com/' },
  {
    id: 'malwarebytes',
    url: 'https://www.malwarebytes.com/blog/news/2018/01/meltdown-and-spectre-fallout-patching-problems-persist',
  },
  { id: 'kernel', url: 'https://www.kernel.org/doc/html/latest/admin-guide/hw-vuln/spectre.html' },
] as const;

export const cinematic: Cinematic = {
  id: 'spectre-extended',
  steps,
  ending: { ...ending, sources },
};

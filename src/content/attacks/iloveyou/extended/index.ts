import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'cert',
    url: 'https://attrition.org/security/advisory/cert/cert-advisory/CA-00.04.windows',
  },
  {
    id: 'gao181',
    url: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-181/html/GAOREPORTS-T-AIMD-00-181.htm',
  },
  {
    id: 'gao171',
    url: 'https://www.govinfo.gov/content/pkg/GAOREPORTS-T-AIMD-00-171/html/GAOREPORTS-T-AIMD-00-171.htm',
  },
  { id: 'cbs', url: 'https://www.cbsnews.com/news/love-bug-suspect-off-the-hook' },
  {
    id: 'computerworld',
    url: 'https://www.computerworld.com/article/1388001/love-bug-virus-charges-reportedly-dropped.html',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'iloveyou-extended',
  steps,
  ending: { ...ending, sources },
};

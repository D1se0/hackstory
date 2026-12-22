import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  {
    id: 'ct',
    url: 'https://portal.ct.gov/ag/press-releases-archived/2017-press-releases/ag-jepsen-conn-leads-185m-settlement-with-target-corporation-over-2013-data-breach',
  },
  { id: 'ca', url: 'https://oag.ca.gov/node/69037' },
  { id: 'dc', url: 'https://oag.dc.gov/node/128' },
  {
    id: 'cbs',
    url: 'https://www.cbsnews.com/amp/news/senate-report-details-targets-missed-chances-to-stop-data-breach',
  },
  {
    id: 'nbc',
    url: 'https://www.nbcnews.com/business/consumer/target-missed-many-warning-signs-leading-breach-senate-report-n62021',
  },
] as const;

export const cinematic: Cinematic = {
  id: 'target-extended',
  steps,
  ending: { ...ending, sources },
};

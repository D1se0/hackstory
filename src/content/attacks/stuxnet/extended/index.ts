import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión extendida (las de la corta, más Cert-IST, CBS y Natanz). */
export const sources = [
  { id: 'symantec', url: 'https://nsarchive.gwu.edu/document/21440-document-44' },
  {
    id: 'langner',
    url: 'https://icscsi.org/library/Documents/Cyber_Events/Langner%20-%20To%20Kill%20a%20Centrifuge.pdf',
  },
  {
    id: 'isis',
    url: 'https://www.isis-online.org/isis-reports/detail/did-stuxnet-take-out-1000-centrifuges-at-the-natanz-enrichment-plant',
  },
  { id: 'certist', url: 'https://www.cert-ist.com/public/en/SO_detail?code=stuxnet' },
  { id: 'cbs', url: 'https://www.cbsnews.com/news/iran-confirms-stuxnet-worm-halted-centrifuges/' },
  { id: 'natanz', url: 'https://en.wikipedia.org/wiki/Natanz_Nuclear_Facility' },
  { id: 'olympic', url: 'https://en.wikipedia.org/wiki/Operation_Olympic_Games' },
  { id: 'nist', url: 'https://csrc.nist.gov/pubs/sp/800/82/r3/final' },
] as const;

export const cinematic: Cinematic = {
  id: 'stuxnet-extended',
  steps,
  ending: { ...ending, sources },
};

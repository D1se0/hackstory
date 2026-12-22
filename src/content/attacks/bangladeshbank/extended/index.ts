import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'fortune1', url: 'https://fortune.com/2016/04/25/cyber-thieves-bangladesh-swift/' },
  { id: 'fortune2', url: 'https://fortune.com/2016/05/03/bangladesh-ny-fed-bank-heist/' },
  { id: 'fortune3', url: 'https://fortune.com/2016/03/20/swift-advisement-bangladesh-bank/' },
  { id: 'fortune4', url: 'https://fortune.com/2016/12/13/swift-bangladesh-2/' },
  { id: 'rfa', url: 'https://www.rfa.org/english/news/korea/sues-02042019143458.html' },
  { id: 'pcij', url: 'https://pcij.org/2020/09/21/what-went-before-the-bangladesh-bank-heist/' },
] as const;

export const cinematic: Cinematic = {
  id: 'bangladeshbank-extended',
  steps,
  ending: { ...ending, sources },
};

import type { Cinematic } from '../../../../engine/types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

/** Fuentes de la versión corta, ya revisadas; no se han leído fuentes nuevas. */
export const sources = [
  { id: 'cisa', url: 'https://www.cisa.gov/news-events/alerts/2017/07/01/petya-ransomware' },
  {
    id: 'microsoft',
    url: 'https://www.microsoft.com/en-us/security/blog/2017/06/27/new-ransomware-old-techniques-petya-adds-worm-capabilities/',
  },
  { id: 'talos', url: 'https://blog.talosintelligence.com/worldwide-ransomware-variant/' },
  { id: 'medoc', url: 'https://blog.talosintelligence.com/2017/07/the-medoc-connection.html' },
  {
    id: 'eset',
    url: 'https://www.eset.com/blog/en/business-topics/prevention-and-awareness/analysis-of-telebots-cunning-backdoor',
  },
  {
    id: 'sipa',
    url: 'https://sipa.columbia.edu/sites/default/files/2022-11/NotPetya%20Final.pdf',
  },
  {
    id: 'chernobyl',
    url: 'https://www.thestar.com.my/news/world/2017/06/28/cyber-attacks-affect-some-radiation-checks-at-ukraines-chernobyl-site',
  },
  {
    id: 'whitehouse',
    url: 'https://trumpwhitehouse.archives.gov/briefings-statements/statement-press-secretary-25/',
  },
  {
    id: 'uk',
    url: 'https://www.gov.uk/government/news/foreign-office-minister-condemns-russia-for-notpetya-attacks',
  },
  { id: 'kremlin', url: 'https://tass.com/politics/990154' },
  {
    id: 'lawfare',
    url: 'https://www.lawfaremedia.org/article/summary-justice-department-charges-six-russian-gru-officers',
  },
  { id: 'merck', url: 'https://www.insurancejournal.com/news/east/2023/05/02/718771.htm' },
] as const;

export const cinematic: Cinematic = {
  id: 'notpetya-extended',
  steps,
  ending: { ...ending, sources },
};

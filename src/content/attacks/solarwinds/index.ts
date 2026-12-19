import type { Cinematic } from '../../../engine/types';
import type { AttackDetail } from '../types';
import { ending, steps } from './cinematic';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [-60, 38], zoom: 1.3 },
  history: ['trust', 'attack', 'aftermath'],
  affected: [
    { id: 'usa', location: [-97.74, 30.27] },
    { id: 'world', location: [10, 35] },
  ],
  stats: [
    { id: 'downloads', values: { n: 18000 } },
    { id: 'hacked', values: { n: 100 } },
    { id: 'agencies', values: { n: 9 } },
    { id: 'months', values: { n: 9 } },
  ],
  sources: [
    {
      id: 'solarwinds',
      url: 'https://www.solarwinds.com/blog/an-investigative-update-of-the-cyberattack',
    },
    {
      id: 'cisa',
      url: 'https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise',
    },
    { id: 'sunburst', url: 'https://www.cisa.gov/news-events/analysis-reports/ar21-039a' },
    { id: 'sunspot', url: 'https://crowdstrike.com/en-us/blog/sunspot-malware-technical-analysis' },
    {
      id: 'ucg',
      url: 'https://www.cisa.gov/news-events/news/joint-statement-federal-bureau-investigation-fbi-cybersecurity-and-infrastructure-security-agency',
    },
    {
      id: 'microsoft',
      url: 'https://blogs.microsoft.com/on-the-issues/2020/12/13/customers-protect-nation-state-cyberattack/',
    },
    {
      id: 'briefing',
      url: 'https://www.techtarget.com/cybersecurity/news/252496566/White-House-100-companies-compromised-in-SolarWinds-hack',
    },
    {
      id: 'fireeye',
      url: 'https://www.sec.gov/Archives/edgar/data/1370880/000137088020000037/feye-20201208.htm',
    },
  ],
};

export const cinematic: Cinematic = {
  id: 'solarwinds',
  steps,
  ending: { ...ending, sources: detail.sources },
};

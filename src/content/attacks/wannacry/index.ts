import type { AttackDetail } from '../types';
import { en } from './i18n/en';
import { es } from './i18n/es';

export const resources = { es, en };

export const detail: AttackDetail = {
  mapView: { center: [28, 44], zoom: 1.9 },
  history: ['flaw', 'outbreak', 'killswitch'],
  affected: [
    { id: 'uk', location: [-0.13, 51.51] },
    { id: 'spain', location: [-3.7, 40.42] },
    { id: 'france', location: [2.35, 48.86] },
    { id: 'germany', location: [8.68, 50.11] },
    { id: 'russia', location: [37.62, 55.76] },
    { id: 'china', location: [116.4, 39.9] },
    { id: 'japan', location: [139.69, 35.68] },
    { id: 'usa', location: [-90.05, 35.15] },
  ],
  stats: [
    { id: 'computers', values: { n: 200000 } },
    { id: 'countries', values: { n: 150 } },
    { id: 'appointments', values: { n: 19000 } },
    { id: 'patch', values: { n: 59 } },
  ],
  sources: [
    {
      id: 'cisa',
      url: 'https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware',
    },
    {
      id: 'microsoft',
      url: 'https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010',
    },
    {
      id: 'europol',
      url: 'https://www.europol.europa.eu/media-press/newsroom/news/wannacry-ransomware-recent-cyber-attack',
    },
    {
      id: 'fortune',
      url: 'https://fortune.com/2017/05/14/ransomware-wanna-cry-wannacry-cyber-attack-nhs/',
    },
    {
      id: 'nao',
      url: 'https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/',
    },
    {
      id: 'malwaretech',
      url: 'https://malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html',
    },
    {
      id: 'whitehouse',
      url: 'https://www.presidency.ucsb.edu/documents/press-briefing-assistant-the-president-for-homeland-security-and-counterterrorism-tom',
    },
  ],
};

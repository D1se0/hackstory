import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'In mid-December 2009, Google detected a sophisticated, targeted intrusion that, per the company, originated in China. Attempts were made to get into Gmail accounts of Chinese human-rights activists.',
    outbreak:
      'On 12 January 2010 Google made it public and spoke of 20 other companies; independent researchers raised the figure to at least 34. Adobe reported a coordinated incident and Microsoft published an Internet Explorer advisory on 14 January.',
    aftermath:
      'Google said it would stop censoring its search engine in China, even if it had to close Google.cn. Attribution to the Chinese government is unconfirmed.',
  },
  affected: {
    mountainview: 'United States · Google, Mountain View',
    sanjose: 'United States · Adobe, San Jose',
    china: 'China · origin stated by Google; attribution unconfirmed',
  },
  stats: {
    google: {
      value: '~{{n, number}}',
      label: 'other companies attacked, per Google',
    },
    experts: {
      value: '≥{{n, number}}',
      label: 'companies, per independent researchers',
    },
    weeks: {
      value: '~{{n, number}}',
      label: 'weeks between detection and the announcement',
    },
    days: {
      value: '{{n, number}}',
      label: 'days between the announcement and Microsoft’s advisory',
    },
  },
  sources: {
    techreview:
      'MIT Technology Review — Google reveals Chinese espionage efforts (13 January 2010)',
    citizen1: 'Citizen Lab — Google’s New Approach (13 January 2010)',
    citizen2:
      'Citizen Lab (reprinting The New York Times) — In rebuke of China, focus falls on cybersecurity (14 January 2010)',
    ms979352:
      'Microsoft — Security Advisory 979352: Vulnerability in Internet Explorer (14 January 2010)',
  },
};

import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 23 December 2015, external attackers remotely operated substation breakers at three regional power companies in western Ukraine. CISA believes they had obtained legitimate credentials beforehand.',
    outbreak:
      'About 225,000 customers lost power, up to six hours in some areas. Call lines were overloaded and devices and data were damaged to hinder recovery.',
    aftermath:
      'Operators restored service by hand. Ukraine blamed Russia and, in 2021, the US attributed the activity to Russian actors; CISA acknowledged in 2016 it could not independently review the technical evidence.',
  },
  affected: {
    ivano: 'Ukraine · Ivano-Frankivsk, the area hit hardest',
    kyiv: 'Ukraine · Kyiv, centre of the government response',
  },
  stats: {
    customers: {
      value: '~{{n, number}}',
      label: 'customers without power (CISA)',
    },
    utilities: {
      value: '{{n, number}}',
      label: 'regional power companies affected',
    },
    minutes: {
      value: '<{{n, number}}',
      label: 'minutes between the attacks on each company',
    },
    hours: {
      value: '≤{{n, number}}',
      label: 'hours of outage in some areas (CFR)',
    },
  },
  sources: {
    cisa: 'CISA — Alert IR-ALERT-H-16-056-01: Cyber-attack against Ukrainian critical infrastructure (2016; updated 2021)',
    ccdcoe: 'CCDCOE — Power grid cyberattack in Ukraine (2015), Cyber Law Toolkit',
    cfr: 'CFR — Compromise of a power grid in eastern Ukraine (Cyber Operations Tracker)',
    fortune1:
      'Fortune (Reuters) — Ukraine blames Russia for cyberattack on energy grid (31 December 2015)',
    fortune2:
      'Fortune (Reuters) — Ukraine utility cyber attack wider than first reported (5 January 2016)',
  },
};

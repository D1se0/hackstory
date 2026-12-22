import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 15 August 2012 a destructive program erased data on about 30,000 Saudi Aramco computers, per the company itself. A group calling itself Cutting Sword of Justice claimed the attack.',
    outbreak:
      'Aramco switched off its corporate network and said production was not affected, because it depended on isolated systems. At the end of August it said it had restored its main internal services.',
    aftermath:
      'Attribution to Iran rests on US intelligence sources without public evidence. In 2016 Shamoon 2 appeared, erasing data at Saudi organizations using stolen administrator credentials.',
  },
  affected: {
    dhahran: 'Saudi Arabia · Saudi Aramco, Dhahran',
    ras: 'Qatar · RasGas, knocked offline per CFR',
    riyadh: 'Saudi Arabia · organizations affected by Shamoon 2',
  },
  stats: {
    computers: {
      value: '~{{n, number}}',
      label: 'machines infected in 2012, per Aramco (NBC)',
    },
    days: {
      value: '{{n, number}}',
      label: 'days until Aramco’s public confirmation',
    },
    years: {
      value: '{{n, number}}',
      label: 'years until Shamoon’s return (2016)',
    },
    orgs: {
      value: '{{n, number}}',
      label: 'Saudi organizations in the first two waves of Shamoon 2',
    },
  },
  sources: {
    ccdcoe: 'CCDCOE — Shamoon (2012), Cyber Law Toolkit',
    nbc: 'NBC News — Oil giant admits hack of 30,000 computers (28 August 2012)',
    cfr: 'CFR — Compromise of Saudi Aramco and RasGas (Cyber Operations Tracker)',
    unit42a:
      'Unit 42 (Palo Alto Networks) — Shamoon 2: Return of the Disttrack Wiper (30 November 2016)',
    unit42b:
      'Unit 42 (Palo Alto Networks) — Second wave of Shamoon 2 attacks identified (9 January 2017)',
  },
};

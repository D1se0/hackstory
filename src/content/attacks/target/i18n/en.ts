import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On or about 12 November 2013, attackers entered Target’s network with credentials stolen from an HVAC contractor. The network did not properly separate the most sensitive systems.',
    outbreak:
      'The attorneys general put the theft at more than 41 million payment card accounts and contact data of over 60 million customers. Per the Senate report, there were automated warnings that were not acted on.',
    aftermath:
      'In 2017 Target paid $18.5 million to 47 states and Washington and committed to strengthen its security, including segmentation and two-factor authentication.',
  },
  affected: {
    minneapolis: 'United States · Minneapolis, Target headquarters',
    pennsylvania: 'United States · Pennsylvania, the HVAC contractor',
    world: 'United States · customers nationwide',
  },
  stats: {
    cards: {
      value: '>{{n, number}}',
      label: 'payment card accounts affected (attorneys general)',
    },
    people: {
      value: '>{{n, number}}',
      label: 'customers with contact data affected (attorneys general)',
    },
    states: {
      value: '{{n, number}}',
      label: 'states, plus Washington, in the 2017 settlement',
    },
    settlement: {
      value: '{{n, number}} M$',
      label: 'from the 2017 multistate settlement',
    },
  },
  sources: {
    ct: 'Connecticut Attorney General — $18.5M settlement with Target (23 May 2017)',
    ca: 'California Attorney General — Target settles record $18.5 million case (2017)',
    dc: 'District of Columbia Attorney General — Multistate settlement with Target (2017)',
    cbs: 'CBS News — Senate report details Target’s missed chances to stop data breach (25 March 2014)',
    nbc: 'NBC News (Reuters) — Target missed many warning signs, Senate report says (25 March 2014)',
  },
};

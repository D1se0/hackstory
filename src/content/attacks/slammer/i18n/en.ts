import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 25 January 2003, shortly before 05:30 UTC, a 376-byte worm began sending a single packet to random addresses. It exploited a SQL Server flaw that had been fixed six months earlier.',
    outbreak:
      'According to CAIDA, the number of infected machines doubled every 8.5 seconds and in 10 minutes it reached over 90% of vulnerable servers, at least 75,000. It had no destructive payload: the damage was the saturation of networks.',
    aftermath:
      'InfoWorld cites failures at Bank of America’s ATMs and flights cancelled by Continental. In 2010, SANS still detected about 200 infected hosts a day.',
  },
  affected: {
    seoul: 'South Korea · 11.82% of the victims observed by CAIDA',
    charlotte: 'United States · Bank of America ATMs, per InfoWorld',
    houston: 'United States · Continental Airlines cancelled flights, per InfoWorld',
    world: 'Worldwide · unpatched SQL servers',
  },
  stats: {
    seconds: {
      value: '{{n, number}} s',
      label: 'to double the number of infected machines (CAIDA)',
    },
    minutes: {
      value: '{{n, number}} min',
      label: 'to infect over 90% of vulnerable servers',
    },
    hosts: {
      value: '≥{{n, number}}',
      label: 'infected hosts, at minimum (CAIDA)',
    },
    bytes: {
      value: '{{n, number}}',
      label: 'bytes: the size of the worm',
    },
  },
  sources: {
    caida: 'CAIDA — The Spread of the Sapphire/Slammer Worm (technical report, January 2003)',
    ms02039: 'Microsoft — Security Bulletin MS02-039 (24 July 2002; updated 31 January 2003)',
    infoworld: 'InfoWorld — Exorcizing the ghost of Slammer (21 October 2010)',
  },
};

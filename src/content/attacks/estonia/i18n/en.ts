import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 27 April 2007, after a Soviet monument was moved in Tallinn, a denial-of-service campaign began against Estonia that lasted three to four weeks.',
    outbreak:
      'The sites of the prime minister and parliament, ministries, banks, telecoms and media went down. The largest peaks were 90 Mbit/s for up to 10 hours, per ASERT; the defence minister spoke of nearly a million computers.',
    aftermath:
      'Estonia blocked foreign traffic to defend itself. Attribution remains disputed: Russia denies it and the investigation found no link to the Kremlin. The sources read record no convictions for the attacks.',
  },
  affected: {
    tallinn: 'Estonia · Tallinn, institutions and banks',
    moscow: 'Russia · where addresses were published; the Government denies it',
    world: 'Worldwide · computers used unknowingly',
  },
  stats: {
    days: {
      value: '{{n, number}}',
      label: 'days of attacks, with varying intensity (ERR)',
    },
    mbps: {
      value: '{{n, number}}',
      label: 'Mbit/s at the largest peaks (ASERT)',
    },
    hours: {
      value: '≤{{n, number}}',
      label: 'hours for each major attack',
    },
    machines: {
      value: '~{{n, number}}',
      label: 'computers controlled, per the defence minister',
    },
  },
  sources: {
    ccdcoe: 'CCDCOE — Cyber attacks against Estonia (2007), Cyber Law Toolkit',
    cable:
      'Computerworld — Estonia blamed Russia for backing 2007 cyberattacks, says leaked cable (9 December 2010)',
    trials: 'Computerworld — With trials beginning, another Estonia cyberattack (16 January 2008)',
    err: 'ERR News — Estonia subjected to extensive cyber attacks following tank removal (2022)',
  },
};

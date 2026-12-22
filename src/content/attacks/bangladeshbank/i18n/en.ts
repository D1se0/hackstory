import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 4 February 2016, fraudulent payment orders sent over SWIFT from Bangladesh’s central bank tried to move about $951 million out of its account at the Federal Reserve Bank of New York.',
    outbreak:
      'Thirty of the 35 orders were blocked and 20 million sent to Sri Lanka was returned, but 81 million reached accounts at a Manila bank and passed to casinos.',
    aftermath:
      'About 15 million was recovered. A branch manager was convicted of laundering; a lawsuit alleges North Korean hackers, with no public proof in the sources read. Bangladesh’s suit was dismissed in 2020.',
  },
  affected: {
    dhaka: 'Bangladesh · Dhaka, seat of the central bank',
    manila: 'Philippines · Manila, where 81 million arrived',
    newyork: 'USA · New York, the account at the Federal Reserve',
  },
  stats: {
    orders: {
      value: '{{n, number}}',
      label: 'payment orders sent',
    },
    attempted: {
      value: '~${{n, number}}M',
      label: 'dollars attempted (PCIJ)',
    },
    stolen: {
      value: '${{n, number}}M',
      label: 'reached the Philippines',
    },
    recovered: {
      value: '~${{n, number}}M',
      label: 'recovered',
    },
  },
  sources: {
    fortune1:
      'Fortune (Reuters) — These cyber thieves hacked the heart of the global financial system (25 April 2016)',
    fortune2: 'Fortune (Reuters) — Bangladesh and the New York Fed (3 May 2016)',
    fortune3: 'Fortune (Reuters) — SWIFT advisory on the Bangladesh Bank case (20 March 2016)',
    fortune4: 'Fortune (Reuters) — Philippine bank says no role in heist (13 December 2016)',
    rfa: 'RFA/BenarNews — Bangladesh sues Philippine bank over $81 million cyber heist (4 February 2019)',
    pcij: 'PCIJ — What went before the Bangladesh Bank heist (21 September 2020)',
  },
};

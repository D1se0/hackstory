import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'In 2014, the bitcoin exchange Mt. Gox announced that 850,000 bitcoin had disappeared, about 7% of those in existence, and sought bankruptcy protection.',
    outbreak:
      '200,000 were later found in an old file; the remaining 650,000 were deemed stolen. A blockchain analysis indicated it had lost everything by mid-2013.',
    aftermath:
      'A Tokyo court moved the bankruptcy to civil rehabilitation in 2018. In 2019 its CEO was found guilty of data manipulation and acquitted of embezzlement; who stole the bitcoin remains without a conviction.',
  },
  affected: {
    tokyo: 'Japan · Tokyo, Mt. Gox’s base and its proceedings',
    world: 'Worldwide · about 24,000 creditors',
  },
  stats: {
    lost: {
      value: '{{n, number}}',
      label: 'bitcoin missing (Fortune)',
    },
    found: {
      value: '{{n, number}}',
      label: 'bitcoin found later',
    },
    creditors: {
      value: '~{{n, number}}',
      label: 'creditors (Cointelegraph)',
    },
    years: {
      value: '{{n, number}}',
      label: 'years from finding 200,000 bitcoin to the sentence',
    },
  },
  sources: {
    fortune: 'Fortune — The Mt. Gox hack (19 April 2018)',
    fortune2: 'Fortune — Mt. Gox moves to civil rehabilitation (22 June 2018)',
    nbc: 'NBC News (Reuters) — Japan court hands Mt. Gox founder 2.5 years suspended sentence (15 March 2019)',
    itpro: 'ITPro — Head of now-defunct Mt. Gox found guilty of data manipulation (15 March 2019)',
    cointelegraph:
      'Cointelegraph — A guilty verdict, impatient creditors and a resurrecting movement (2 April 2019)',
  },
};

/** Texts for the extended version of Mt. Gox. */
export const filmEn = {
  title: 'Mt. Gox, in depth',
  subtitle: 'The full story of the exchange that lost 850,000 bitcoin',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, charged and speculated are told apart on screen. The images are diagrams; no technique is shown.',
  steps: {
    intro: {
      title: 'February 2014',
      narration:
        'February two thousand and fourteen. The best-known bitcoin exchange of the moment stops working and soon admits it has lost hundreds of thousands of its customers’ coins. This is the story of Mt. Gox.',
      heading: 'When a promise breaks',
      body: 'Many believed their coins were safe because someone serious was holding them.',
    },
    collapse: {
      title: 'Eight hundred and fifty thousand bitcoin',
      narration:
        'In two thousand and fourteen, the bitcoin exchange Mt. Gox announces that eight hundred and fifty thousand bitcoin have disappeared, about seven percent of those in existence, and seeks bankruptcy protection. A platform that held thousands of people’s coins was left without them.',
      note: 'Fortune (2018). The value, about $473 million, is the one at the time.',
      heading: 'An unexpected loss',
      body: 'A platform that held thousands of people’s coins was left without them.',
      technical:
        'Fortune: 850,000 bitcoin, worth some $473 million then and 7% of all in existence, “had somehow disappeared”.',
    },
    custody: {
      title: 'Who keeps the key',
      narration:
        'At an exchange, customers leave their coins in its care. If whoever keeps them loses the keys, or the keys are copied, the coins are gone. A bitcoin is controlled by whoever holds the key; there is no office to complain to.',
      note: 'Illustrative diagram, without technical detail. Per Fortune, the hypothesis is theft of the keys of a connected wallet.',
      heading: 'Entrusting the key to another',
      body: 'A bitcoin is controlled by whoever holds the key; there is no office to complain to.',
      technical:
        'Fortune describes, at a high level, the theft and copying of the keys of a connected (“hot”) wallet.',
      defense: 'Do not leave on a platform more than you can afford to lose.',
    },
    late: {
      title: 'Lost long before',
      narration:
        'A blockchain analysis indicated that Mt. Gox had lost all its bitcoin by mid-two thousand and thirteen, eight months before saying so. A business without reserves can keep appearing normal until someone asks to withdraw.',
      note: 'Fortune (2018), based on blockchain analysis.',
      heading: 'Carrying on without coins',
      body: 'A business without reserves can keep appearing normal until someone asks to withdraw.',
      technical:
        'Fortune: the analysis showed Mt. Gox “had already lost all its Bitcoins” eight months before it became public.',
      defense: 'Ask for proof of reserves: accounts should add up in plain view.',
    },
    found: {
      title: 'Two hundred thousand turn up',
      narration:
        'Days later, the company found two hundred thousand bitcoin in an old file. The rest, about six hundred and fifty thousand, was deemed stolen. What was recovered gave creditors hope, not certainty.',
      note: 'Fortune and Cointelegraph. One source speaks of a cloud file and another of a cold wallet.',
      heading: 'A find that does not fix everything',
      body: 'What was recovered gave creditors hope, not certainty.',
      technical:
        'Fortune: 200,000 bitcoin in an old file, found on 7 Mar 2014; the remaining 650,000 were, per the article, stolen by “various hackers”.',
    },
    thieves: {
      title: 'Who took them?',
      narration:
        'US prosecutors charged a man with laundering half a million bitcoin stolen from Mt. Gox, but not with stealing them, and he denies it. Following the money does not always lead to whoever stole it.',
      note: 'Fortune (2018). It is a charge, not a conviction. Explanatory console.',
      heading: 'A theft without a clear author',
      body: 'Following the money does not always lead to whoever stole it.',
      technical:
        'Fortune: Alexander Vinnik was charged by federal prosecutors with laundering 530,000 Mt. Gox bitcoin; he denies it and is not charged with stealing from Mt. Gox.',
      defense: 'A trail on a public chain helps, but does not replace an investigation.',
    },
    willy: {
      title: 'An uncomfortable hypothesis',
      narration:
        'Leaked records suggested an internal account was artificially inflating its balance. Some critics speculated there was fraud, although it is not proven. A huge loss admits several explanations; only an investigation separates them.',
      note: 'Fortune (2018). It is speculation, not a conclusion. Explanatory console.',
      heading: 'Between failure and fraud',
      body: 'A huge loss admits several explanations; only an investigation separates them.',
      technical:
        'Fortune: leaked trading records suggested an internal account was “artificially inflating its account balance”; “critics speculate that it was a fraudulent, if failed, exercise”. Nothing is proven.',
      defense: 'Separate who holds custody from who trades, and audit it.',
    },
    creditors: {
      title: 'Thousands of creditors',
      narration:
        'The bankruptcy left about twenty-four thousand creditors. In June two thousand and eighteen, a Tokyo court moved the case from bankruptcy to civil rehabilitation. The plan allowed repaying in bitcoin rather than money, with the value at the time as reference.',
      note: 'Cointelegraph and Fortune.',
      heading: 'Collecting, if possible, in bitcoin',
      body: 'The plan allowed repaying in bitcoin rather than money, with the value at the time as reference.',
      technical:
        'Cointelegraph: about 24,000 creditors. Fortune (22 Jun 2018): the Tokyo court halted the bankruptcy and opened civil rehabilitation; the estate held nearly 170,000 bitcoin and as many Bitcoin Cash.',
    },
    arrest: {
      title: 'The CEO in court',
      narration:
        'Mt. Gox’s CEO, Mark Karpelès, was arrested in two thousand and fifteen and tried for data manipulation and embezzlement. He said he was also a victim. The charges were not about the missing bitcoin, but about their management.',
      note: 'Fortune (2018). Explanatory console.',
      heading: 'One version against another',
      body: 'The charges were not about the missing bitcoin, but about their management.',
      technical:
        'Fortune: arrested in August 2015; almost a year in jail; the trial was for embezzlement and breach of trust, “all unrelated to the missing Bitcoins”. He said: “I am too a victim of this”.',
      defense:
        'Management responsibility and external theft are different things: tell them apart.',
    },
    verdict: {
      title: 'The sentence',
      narration:
        'On the fifteenth of March two thousand and nineteen, a Tokyo court found him guilty of manipulating data and acquitted him of embezzlement. Two and a half years, suspended for four. It could not be determined that he took customer funds, because a proper accounting system was lacking.',
      note: 'NBC (Reuters), ITPro and Cointelegraph. He appealed; prosecutors, per one source, dropped theirs.',
      heading: 'Guilty of one thing, innocent of another',
      body: 'It could not be determined that he took customer funds, because a proper accounting system was lacking.',
      technical:
        'NBC: a 2.5-year sentence suspended for 4; guilty of data manipulation, innocent of embezzlement. ITPro: the court could not determine embezzlement for lack of a proper accounting system; prosecutors had sought 10 years.',
      defense: 'Clear accounting protects both customers and whoever manages.',
    },
    timeline: {
      title: 'From bankruptcy to verdict',
      narration:
        'From finding the two hundred thousand bitcoin to the verdict, five years passed, and creditors were still waiting. A bankruptcy of this kind is measured in years, not months.',
      note: 'Dates from Fortune, NBC and Cointelegraph.',
      heading: 'Timeline',
      body: 'A bankruptcy of this kind is measured in years, not months.',
      technical:
        '7 Mar 2014: 200,000 bitcoin found; 22 Jun 2018: civil rehabilitation; 15 Mar 2019: sentence.',
      defense: 'A contingency plan must account for months or years to resolve.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Well-guarded keys, proof of reserves, separating customer funds, audits, not leaving more than you can afford and supervisory frameworks. When someone else holds the coins, security depends on them.',
      heading: 'More trust is not more security',
      body: 'When someone else holds the coins, security depends on them.',
      technical:
        'The measures are general good practice; the sources read do not detail how it should have been prevented.',
      defense:
        'If you depend on a third party to hold value, demand transparency and verification.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Mt. Gox left four lessons. Entrusting your key to another means trusting them to keep it well. The platform kept operating for months without reserves. Who stole the bitcoin remains without a conviction. And without clear accounting, it is hard to prove who took what.',
      heading: 'Defence in layers',
      body: 'Verifiable custody, proof of reserves, clear accounts and prudence with what is left in others’ hands.',
      defense:
        'If you depend on a platform, ask how it would prove it holds what it says it holds.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    who1: 'US prosecutors charge a man with laundering 530,000 bitcoin',
    vinnik: 'He is not charged with stealing them from Mt. Gox',
    denied: 'He denies it',
    unknown: 'Who stole the 650,000: no conviction',
    bot1: 'Leaked trading records',
    bot2: 'An internal account inflated its balance, per the records',
    bot3: 'Speculation: no proven conclusion',
    arrest1: 'August 2015: the CEO is arrested',
    arrest2: 'Almost a year in jail; trial for embezzlement and breach of trust',
    victim: '“I am too a victim”',
  },
  flow: {
    deposit: {
      name: 'Customers deposit coins',
      desc: 'At the exchange.',
    },
    hotwallet: {
      name: 'Connected wallet',
      desc: 'With accessible keys.',
    },
    gone: {
      name: 'The coins disappear',
      desc: 'With nobody to complain to.',
    },
  },
  cards: {
    collapse: {
      kicker: 'Bitcoin missing',
      main: '850,000',
      caption: 'About 7% of those in existence, some $473 million then (Fortune).',
    },
    found: {
      kicker: 'Found later',
      main: '200,000',
      caption: 'The rest, about 650,000, was deemed stolen.',
    },
    intro: {
      kicker: 'Mt. Gox',
      main: 'February 2014',
      caption: 'An exchange admits it has lost hundreds of thousands of bitcoin.',
    },
  },
  docs: {
    mid2013: {
      title: 'Mid-2013',
      stamp: 'Fortune',
      l1: 'No bitcoin left, per the blockchain.',
      l2: 'Eight months before saying so.',
      l3: 'The platform kept operating.',
    },
    told: {
      title: 'What was said',
      stamp: 'Fortune',
      l1: 'Made public in 2014.',
      l2: 'Bankruptcy and liquidation.',
      l3: 'No complete explanation.',
    },
    many: {
      title: 'Those affected',
      stamp: 'Cointelegraph',
      l1: 'About 24,000 creditors.',
      l2: 'Claims in bitcoin.',
      l3: 'Years of waiting.',
    },
    court: {
      title: 'The court',
      stamp: 'Fortune',
      l1: 'Tokyo, 22 June 2018.',
      l2: 'Civil rehabilitation instead of bankruptcy.',
      l3: 'Repayment in bitcoin.',
    },
    guilty: {
      title: 'Guilty',
      stamp: '15 March 2019',
      l1: 'Data manipulation.',
      l2: 'Two and a half years.',
      l3: 'Suspended for four.',
    },
    acquitted: {
      title: 'Acquitted',
      stamp: 'Embezzlement',
      l1: 'Misappropriation could not be determined.',
      l2: 'A proper accounting system was lacking.',
      l3: 'Prosecutors had sought ten years.',
    },
  },
  milestones: {
    found: '7 March 2014: 200,000 bitcoin found',
    rehab: '22 June 2018: civil rehabilitation',
    verdict: '15 March 2019: sentence',
  },
  measures: {
    keys: 'Well-guarded keys',
    reserves: 'Proof of reserves',
    segregate: 'Segregate customer funds',
    audit: 'Audits',
    limit: 'Do not leave more than affordable',
    regulation: 'Supervision',
  },
  layers: {
    holdit: {
      name: 'Custody',
      desc: 'Verifiable, not just promised.',
    },
    proofit: {
      name: 'Reserves',
      desc: 'Proof in plain view.',
    },
    booksit: {
      name: 'Accounts',
      desc: 'An accounting system that adds up.',
    },
    limitit: {
      name: 'Limits',
      desc: 'Do not leave more than affordable.',
    },
  },
  ending: {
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
    lessons: {
      custody: 'Entrusting your key to another means trusting them to keep it well.',
      late: 'The platform kept operating for months without reserves, per blockchain analysis.',
      unknown: 'Who stole the bitcoin remains without a conviction.',
      books: 'Without clear accounting, it is hard to prove who took what.',
    },
    protections: {
      keys: 'Hold your keys yourself or in verifiable custody.',
      reserves: 'Demand proof of reserves.',
      segregate: 'Segregate customer funds.',
      audit: 'Audit accounts and custody.',
      limit: 'Do not leave more than you can lose.',
      regulation: 'Prefer supervised platforms.',
    },
  },
};

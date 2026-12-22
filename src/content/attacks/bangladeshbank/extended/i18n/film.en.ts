/** Texts for the extended version of Bangladesh Bank 2016. */
export const filmEn = {
  title: 'Bangladesh Bank 2016, in depth',
  subtitle: 'The full story of the $81 million theft over the SWIFT network',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, alleged and disputed are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: 'February 2016',
      narration:
        'February two thousand and sixteen. A central bank, Bangladesh’s, has an account at the Federal Reserve Bank of New York, and a worldwide network, SWIFT, to give orders on it. This is the story of how those orders stopped coming from whom they should.',
      heading: 'Trust in a message',
      body: 'In the financial system, an order with the right format is obeyed.',
    },
    night: {
      title: 'Night of 4 February 2016',
      narration:
        'On the night of the fourth of February two thousand and sixteen, Bangladesh’s central bank starts sending payment orders over the SWIFT interbank network to its account at the Federal Reserve Bank of New York. Nobody at the bank had authorised them. In Bangladesh the weekend is Friday and Saturday; in Manila it was Chinese New Year.',
      note: 'Dates per RFA and PCIJ.',
      heading: 'A chosen weekend',
      body: 'In Bangladesh the weekend is Friday and Saturday; in Manila it was Chinese New Year.',
      technical:
        'RFA/PCIJ: 35 payment orders sent on Thursday night (Bangladesh time). PCIJ: the bank was closed for the weekend and it was Chinese New Year in Manila.',
    },
    orders: {
      title: 'Nearly a billion',
      narration:
        'The orders added up to about nine hundred and fifty-one million dollars, nearly a billion. Thirty of the thirty-five were blocked. Most of the operation failed; what got through was still huge.',
      note: 'Fortune/Reuters, RFA and PCIJ. Sources say “nearly a billion” or 951 million.',
      heading: 'What was attempted and what was stopped',
      body: 'Most of the operation failed; what got through was still huge.',
      technical:
        'Fortune/Reuters: 35 orders, 30 blocked. PCIJ: about 951 million attempted. Other sources say “nearly a billion”.',
    },
    network: {
      title: 'The weak point: the bank itself',
      narration:
        'SWIFT said its network was unaffected. The weak point was in the bank’s local environment, which Bangladeshi police called seriously deficient. The message arrived over a legitimate channel, sent from a compromised system.',
      note: 'Illustrative diagram. Fortune/Reuters. No technical detail.',
      heading: 'Local security',
      body: 'The message arrived over a legitimate channel, sent from a compromised system.',
      technical:
        'SWIFT (Reuters): the malware “has no impact on SWIFT’s network or core messaging services”; “the key defense is that users implement appropriate security measures in their local environments”. Bangladeshi police called the bank’s security “seriously deficient”.',
      defense: 'The security of a shared system is only as strong as its weakest participant.',
    },
    printer: {
      title: 'So that nobody would see it',
      narration:
        'According to BAE Systems, the malicious program manipulated a printer that produced hard copies of payment orders, so the bank would not notice the attack. Paper review was a control; attacking it delayed anyone noticing.',
      note: 'Fortune/Reuters (BAE). Explanatory console.',
      heading: 'Hiding the trail',
      body: 'Paper review was a control; attacking it delayed anyone noticing.',
      technical:
        'Reuters (BAE): the malware “manipulated a printer that produced hard copies of transfer requests”, so the bank would not spot the attack.',
      defense: 'Reconcile payment logs with the messaging system’s database.',
    },
    map: {
      title: 'Money crosses the world',
      narration:
        'Eighty-one million dollars ended up in four accounts at a Manila bank, opened months earlier under false identities. Another twenty million, sent to Sri Lanka, was returned. A fake account dormant for months is a signal nobody looked at.',
      note: 'Fortune/Reuters, RFA and PCIJ. Approximate location.',
      heading: 'From the central bank to Manila',
      body: 'A fake account dormant for months is a signal nobody looked at.',
      technical:
        'Reuters: 81 million to the Philippines. PCIJ: four fictitious accounts at RCBC, opened in May 2015 and dormant. The 20 million to Sri Lanka was reversed because of a spelling error (Reuters/RFA).',
      defense: 'Review dormant accounts that suddenly receive large sums.',
    },
    casinos: {
      title: 'Casinos and withdrawals',
      narration:
        'Within hours the money was withdrawn and passed to casinos and their agents, where the trail goes cold. By the time the accounts were frozen, it had already left. Every hour counts when money crosses borders.',
      note: 'Fortune/Reuters and PCIJ.',
      heading: 'A race against the clock',
      body: 'Every hour counts when money crosses borders.',
      technical:
        'Reuters: funds “diverted to casinos”. PCIJ: the AMLC alerted RCBC on 8 February and it froze the accounts on the 9th, when over-the-counter withdrawals had already been made.',
      defense: 'Fast-freeze channels between banks and regulators are decisive.',
    },
    recovery: {
      title: 'About fifteen million',
      narration:
        'Only about fifteen million dollars of the eighty-one were recovered. Most of the money never came back.',
      note: 'Fortune/Reuters (2016) and PCIJ (2020).',
      heading: 'A minimal recovery',
      body: 'Most of the money never came back.',
      technical:
        'Reuters (Dec 2016): “only around $15 million”; PCIJ (2020): “only $15 million recovered”. Sources differ on how much a casino junket operator returned (RFA: a little under 10 million; PCIJ: 4.6 million and 450 million pesos).',
    },
    who: {
      title: 'Who answered?',
      narration:
        'The only person convicted was the manager of a Philippine bank branch, for money laundering. North Korean hackers are mentioned, but in the sources read it is an allegation in a lawsuit, not a proven fact. Whoever moved the money paid; whoever stole it remains unidentified in these sources.',
      note: 'RFA and PCIJ. Explanatory console.',
      heading: 'One conviction and many questions',
      body: 'Whoever moved the money paid; whoever stole it remains unidentified in these sources.',
      technical:
        'PCIJ/RFA: Maia Deguito, former branch manager, convicted in January 2019 of eight counts of money laundering; she appealed. Others charged in 2019: executives and owners of a remittance firm. RFA: the 2019 suit alleges “the conspirators included North Korean hackers”, without naming them.',
      defense: 'A networked theft needs financial tracing and cross-border cooperation.',
    },
    blame: {
      title: 'Each party, its version',
      narration:
        'The Philippine bank says it had nothing to do with it. Bangladesh says it ignored red flags and sued. A New York court dismissed that suit in two thousand and twenty. Sharing a network also means sharing blame.',
      note: 'Fortune/Reuters, RFA and PCIJ. Explanatory console.',
      heading: 'Disputed responsibilities',
      body: 'Sharing a network also means sharing blame.',
      technical:
        'RFA: RCBC says it “had nothing to do” with the theft. Bangladesh Bank: the accounts “set off a virtual fireworks show of red flags”. PCIJ: the 2019 suit was dismissed on 23 March 2020; an appeal was filed in April 2020, with no result in the sources read.',
      defense: 'Define in advance who answers for what in a shared payments system.',
    },
    swiftfix: {
      title: 'Four years later',
      narration:
        'From the theft to the dismissal of the suit, more than four years passed. SWIFT released an update and warned banks soon after.',
      note: 'Dates from Fortune/Reuters, RFA and PCIJ.',
      heading: 'Timeline',
      body: 'SWIFT released an update and warned banks soon after.',
      technical:
        '4 Feb 2016: payment orders; 29 Feb: the theft becomes known; April: SWIFT releases an update; 10 Jan 2019: Deguito convicted; 23 Mar 2020: the Bangladesh suit dismissed.',
      defense: 'A prompt warning to all participants limits the damage of the next attempt.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Local environment security, reconciling records, watching new and dormant accounts, freezing fast, cooperating across countries and separating payment systems. SWIFT insisted on local security; the reports, on ignored red flags.',
      heading: 'What the sources recommend',
      body: 'SWIFT insisted on local security; the reports, on ignored red flags.',
      technical:
        'SWIFT: “the key defense is that users implement appropriate security measures in their local environments”. Reuters: reconcile records with the database. RFA and PCIJ: red flags on the receiving accounts were ignored.',
      defense: 'Test how your bank would react to an urgent payment order on a weekend.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The theft left four lessons. The shared network was unaffected: the weak point was the bank’s local environment. Dormant accounts receiving millions were red flags. Weekends and holidays delay the reaction. And responsibility is still disputed between the parties.',
      heading: 'Defence in layers',
      body: 'Local security, account monitoring, fast reaction and clear division of responsibility.',
      defense: 'Ask how your organisation would learn of a payment order nobody authorised.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    print1: 'The payment-order printer',
    print2: 'Manipulated to leave no paper copies (BAE)',
    print3: 'Delays the bank noticing',
    deguito: 'January 2019: the branch manager is convicted',
    others: 'Others charged in 2019: executives and a remittance firm',
    nk: 'A lawsuit alleges North Korean hackers',
    nkproof: 'No names or proof in the sources read',
    rcbc: 'The Philippine bank: “had nothing to do with it”',
    bb: 'Bangladesh: red flags were ignored',
    nyfed: 'The New York Fed: no comment',
    suit: 'The 2019 suit was dismissed in March 2020',
  },
  flow: {
    bank: {
      name: 'Compromised bank system',
      desc: 'Local environment with poor security.',
    },
    swift: {
      name: 'SWIFT network',
      desc: 'Per SWIFT, core services unaffected.',
    },
    fed: {
      name: 'Federal Reserve Bank of New York',
      desc: 'Executes or blocks the orders.',
    },
  },
  places: {
    dhaka: 'Dhaka',
    newyork: 'New York',
    manila: 'Manila',
    colombo: 'Colombo',
  },
  cards: {
    night: {
      kicker: 'Bangladesh Bank',
      main: '4 February 2016',
      caption: 'Payment orders nobody had authorised.',
    },
    orders: {
      kicker: 'Dollars attempted',
      main: '~951 M',
      caption: 'Thirty of the 35 orders were blocked.',
    },
    recovery: {
      kicker: 'Recovered',
      main: '~15 M',
      caption: 'Of the 81 million that reached the Philippines.',
    },
    intro: {
      kicker: 'Bangladesh Bank',
      main: 'February 2016',
      caption: 'An order with the right format is obeyed.',
    },
  },
  docs: {
    withdraw: {
      title: 'The withdrawals',
      stamp: 'PCIJ',
      l1: 'Four accounts, opened in 2015.',
      l2: 'Dormant until February 2016.',
      l3: 'Withdrawn at the counter.',
    },
    casinos: {
      title: 'The casinos',
      stamp: 'Reuters',
      l1: 'Funds diverted to casinos.',
      l2: 'Passed through agents.',
      l3: 'The trail goes cold.',
    },
  },
  milestones: {
    heist: '4 February 2016: the payment orders',
    news: '29 February: the theft becomes known',
    swift: 'April: SWIFT releases an update',
    verdict: '10 January 2019: the branch manager is convicted',
    dismiss: '23 March 2020: Bangladesh’s suit is dismissed',
  },
  measures: {
    local: 'Local environment security',
    reconcile: 'Reconcile records',
    accounts: 'Watch new and dormant accounts',
    freeze: 'Freeze fast',
    cooperate: 'International cooperation',
    segregate: 'Separate payment systems',
  },
  layers: {
    localit: {
      name: 'Local environment',
      desc: 'Hardened and watched.',
    },
    flagsit: {
      name: 'Alerts',
      desc: 'New and dormant accounts.',
    },
    speedit: {
      name: 'Reaction',
      desc: 'Also on weekends.',
    },
    blameit: {
      name: 'Responsibilities',
      desc: 'Defined in advance.',
    },
  },
  ending: {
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
    lessons: {
      local: 'The shared network was unaffected: the weak point was the bank’s local environment.',
      flags: 'Dormant accounts receiving millions were red flags.',
      speed: 'Weekends and holidays delay the reaction.',
      blame: 'Responsibility is still disputed between the parties.',
    },
    protections: {
      local: 'Harden the local environment.',
      reconcile: 'Reconcile records with the payment system.',
      accounts: 'Watch new and dormant accounts.',
      freeze: 'Have a fast-freeze channel.',
      cooperate: 'Cooperate across banks and countries.',
      segregate: 'Separate payment systems from the general network.',
    },
  },
};

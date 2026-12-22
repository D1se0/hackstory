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
    swift: {
      title: 'What SWIFT is',
      narration:
        'A concept needs clarifying. SWIFT is the messaging network that banks around the world use to send each other payment instructions. It does not move the money itself: it carries messages that other institutions carry out. A central bank such as Bangladesh’s keeps part of its reserves in an account at the Federal Reserve Bank of New York, and gives orders on it over this network. If the order looks authentic and has the right format, it is processed.',
      heading: 'A message that looks authentic',
      body: 'A well-formed order is obeyed: that is the starting point of the attack.',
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
    timing: {
      title: 'A well-chosen moment',
      narration:
        'The timing was no accident. In Bangladesh the weekend is Friday and Saturday, and the orders went out on Thursday night. In Manila it was the Chinese New Year holiday and banks were closed. On the eighth of February, the Philippine anti-money-laundering regulator alerted the receiving bank, which froze the accounts on the ninth, when withdrawals had already been made. The world learned of the theft on the twenty-ninth of February, from a Philippine newspaper.',
      heading: 'Days with nobody watching',
      body: 'The chosen date reduced the chances of reacting in time.',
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
    srilanka: {
      title: 'What went wrong for the thieves',
      narration:
        'Almost everything was stopped. Thirty of the thirty-five orders were blocked. Twenty million dollars sent to Sri Lanka were returned, according to the sources, because of a spelling error in the recipient’s name. Reuters and RFA agree on that detail, although no page says exactly what it was. In addition, RFA reports that a fifth account was to receive one hundred and seventy million more, but those orders were never processed.',
      heading: 'One detail, and an enormous difference',
      body: 'A spelling mistake prevented a loss of twenty million.',
    },
    network: {
      title: 'The weak point: the bank itself',
      narration:
        'SWIFT said its network was unaffected. The weak point was in the bank’s local environment, which Bangladeshi police called seriously deficient. The message arrived over a legitimate channel, sent from a compromised system. In practice: the security of a shared system is only as strong as its weakest participant.',
      note: 'Illustrative diagram. Fortune/Reuters. No technical detail.',
      heading: 'Local security',
      body: 'The message arrived over a legitimate channel, sent from a compromised system.',
      technical:
        'SWIFT (Reuters): the malware “has no impact on SWIFT’s network or core messaging services”; “the key defense is that users implement appropriate security measures in their local environments”. Bangladeshi police called the bank’s security “seriously deficient”.',
      defense: 'The security of a shared system is only as strong as its weakest participant.',
    },
    swiftrole: {
      title: 'The role of SWIFT',
      narration:
        'SWIFT said the malware did not affect its network or its core services, and that the key defence is for users to apply appropriate security measures in their local environment. In March it sent a written warning and called banks, and in April it released a software update. Bangladeshi police replied that SWIFT never warned them before the theft. The security firm BAE warned that the techniques used could allow the group to strike again.',
      heading: 'Shared responsibility, shared account',
      body: 'Each party points to another.',
    },
    printer: {
      title: 'So that nobody would see it',
      narration:
        'According to BAE Systems, the malicious program manipulated a printer that produced hard copies of payment orders, so the bank would not notice the attack. Paper review was a control; attacking it delayed anyone noticing. In practice: reconcile payment logs with the messaging system’s database.',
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
        'Eighty-one million dollars ended up in four accounts at a Manila bank, opened months earlier under false identities. Another twenty million, sent to Sri Lanka, was returned. A fake account dormant for months is a signal nobody looked at. In practice: review dormant accounts that suddenly receive large sums.',
      note: 'Fortune/Reuters, RFA and PCIJ. Approximate location.',
      heading: 'From the central bank to Manila',
      body: 'A fake account dormant for months is a signal nobody looked at.',
      technical:
        'Reuters: 81 million to the Philippines. PCIJ: four fictitious accounts at RCBC, opened in May 2015 and dormant. The 20 million to Sri Lanka was reversed because of a spelling error (Reuters/RFA).',
      defense: 'Review dormant accounts that suddenly receive large sums.',
    },
    accounts: {
      title: 'Dormant accounts',
      narration:
        'The receiving accounts in Manila were opened in May two thousand and fifteen under fictitious identities and lay dormant until February two thousand and sixteen. PCIJ gives four amounts adding up to about eighty-one million; RFA gives others, which shows that the figures per account differ. A remittance firm converted the money to pesos. A timeline from the anti-money-laundering regulator, cited by PCIJ, names two casinos as recipients of nearly fifty million.',
      heading: 'A signal nobody looked at',
      body: 'Unused accounts that suddenly receive millions are a classic alert.',
    },
    casinos: {
      title: 'Casinos and withdrawals',
      narration:
        'Within hours the money was withdrawn and passed to casinos and their agents, where the trail goes cold. By the time the accounts were frozen, it had already left. Every hour counts when money crosses borders. In practice: fast-freeze channels between banks and regulators are decisive.',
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
    junket: {
      title: 'Those who returned something',
      narration:
        'Of the eighty-one million, about fifteen were recovered. A casino junket operator returned part to the Philippine regulator in two thousand and sixteen, but the sources differ: RFA says a little under ten million; PCIJ, four point six million and four hundred and fifty million pesos. And according to PCIJ, the Philippine Department of Justice dismissed cases against two people for lack of evidence. Recovering money that crosses borders and casinos is very hard.',
      heading: 'Recovering is harder than stealing',
      body: 'The figures for what was returned differ between sources.',
    },
    who: {
      title: 'Who answered?',
      narration:
        'The only person convicted was the manager of a Philippine bank branch, for money laundering. North Korean hackers are mentioned, but in the sources read it is an allegation in a lawsuit, not a proven fact. Whoever moved the money paid; whoever stole it remains unidentified in these sources. In practice: a networked theft needs financial tracing and cross-border cooperation.',
      note: 'RFA and PCIJ. Explanatory console.',
      heading: 'One conviction and many questions',
      body: 'Whoever moved the money paid; whoever stole it remains unidentified in these sources.',
      technical:
        'PCIJ/RFA: Maia Deguito, former branch manager, convicted in January 2019 of eight counts of money laundering; she appealed. Others charged in 2019: executives and owners of a remittance firm. RFA: the 2019 suit alleges “the conspirators included North Korean hackers”, without naming them.',
      defense: 'A networked theft needs financial tracing and cross-border cooperation.',
    },
    charges: {
      title: 'Who was charged',
      narration:
        'The former branch manager, Maia Deguito, was convicted on the tenth of January two thousand and nineteen on eight counts of money laundering. RFA speaks of a sentence of up to fifty-six years and a fine of one hundred and nine million dollars; PCIJ says each count carries four to seven years. She appealed, and her lawyer said she is being used as a scapegoat. In two thousand and nineteen, bank executives and the owners of a remittance firm were charged. These are charges.',
      heading: 'Convictions and charges, different things',
      body: 'Only one person had been convicted.',
    },
    blame: {
      title: 'Each party, its version',
      narration:
        'The Philippine bank says it had nothing to do with it. Bangladesh says it ignored red flags and sued. A New York court dismissed that suit in two thousand and twenty. Sharing a network also means sharing blame. In practice: define in advance who answers for what in a shared payments system.',
      note: 'Fortune/Reuters, RFA and PCIJ. Explanatory console.',
      heading: 'Disputed responsibilities',
      body: 'Sharing a network also means sharing blame.',
      technical:
        'RFA: RCBC says it “had nothing to do” with the theft. Bangladesh Bank: the accounts “set off a virtual fireworks show of red flags”. PCIJ: the 2019 suit was dismissed on 23 March 2020; an appeal was filed in April 2020, with no result in the sources read.',
      defense: 'Define in advance who answers for what in a shared payments system.',
    },
    lawsuit: {
      title: 'The New York courts',
      narration:
        'Bangladesh sued the Philippine bank in New York on the thirty-first of January two thousand and nineteen. The one-hundred-and-three-page suit said the accounts had set off a virtual fireworks show of red flags. The Philippine bank denied it and called it a political stunt. On the twenty-third of March two thousand and twenty the court dismissed it; Bangladesh appealed. Separately, the Federal Reserve Bank of New York signed an agreement with Bangladesh for technical help in litigation.',
      heading: 'A suit that did not prosper',
      body: 'The result of the appeal is not in the sources read.',
    },
    swiftfix: {
      title: 'Four years later',
      narration:
        'From the theft to the dismissal of the suit, more than four years passed. SWIFT released an update and warned banks soon after. In practice: a prompt warning to all participants limits the damage of the next attempt.',
      note: 'Dates from Fortune/Reuters, RFA and PCIJ.',
      heading: 'Timeline',
      body: 'SWIFT released an update and warned banks soon after.',
      technical:
        '4 Feb 2016: payment orders; 29 Feb: the theft becomes known; April: SWIFT releases an update; 10 Jan 2019: Deguito convicted; 23 Mar 2020: the Bangladesh suit dismissed.',
      defense: 'A prompt warning to all participants limits the damage of the next attempt.',
    },
    gaps: {
      title: 'What we do not know',
      narration:
        'There are gaps worth stating. The United States Department of Justice’s two thousand and eighteen complaint could not be read, nor could the SecurityWeek page, which returned an access error. The sources read contain no public proof of who the hackers were: the North Korea claim is an allegation in a lawsuit. Nor is the result of Bangladesh’s appeal recorded, or what the recipient’s spelling error was.',
      heading: 'What is known and what is assumed',
      body: 'Allegations are marked as such.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Local environment security, reconciling records, watching new and dormant accounts, freezing fast, cooperating across countries and separating payment systems. SWIFT insisted on local security; the reports, on ignored red flags. In practice: test how your bank would react to an urgent payment order on a weekend.',
      heading: 'What the sources recommend',
      body: 'SWIFT insisted on local security; the reports, on ignored red flags.',
      technical:
        'SWIFT: “the key defense is that users implement appropriate security measures in their local environments”. Reuters: reconcile records with the database. RFA and PCIJ: red flags on the receiving accounts were ignored.',
      defense: 'Test how your bank would react to an urgent payment order on a weekend.',
    },
    checklist: {
      title: 'What can be done',
      narration:
        'The sources suggest several measures. Strengthen the security of the local environment: firewalls, switches and networks that are properly configured, something the police criticised at the bank. Reconcile the records of orders with the messaging database. Watch new and dormant accounts that receive large amounts. Have channels to freeze funds fast, even on weekends and holidays. And cooperate with other countries, because money crosses borders in hours.',
      heading: 'Simple measures, applied late',
      body: 'Some measures are simple; they failed in practice.',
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
    x_timing_1: 'Thursday night: the orders go out (Bangladesh time)',
    x_timing_2: 'Friday and Saturday: weekend in Bangladesh',
    x_timing_3: 'Chinese New Year in Manila: banks closed (PCIJ)',
    x_timing_4: '29 February: the Philippine press breaks the news (RFA)',
    x_srilanka_1: '30 of the 35 orders blocked (Reuters)',
    x_srilanka_2: '$20 million to Sri Lanka: returned because of a spelling error',
    x_srilanka_3: 'The specific error is not in the pages read',
    x_srilanka_4: 'A fifth account was to receive $170 million: not processed (RFA)',
    x_swiftrole_1: 'SWIFT: the malware does not affect its core network',
    x_swiftrole_2: 'March: written warning; April: software update',
    x_swiftrole_3: 'Bangladesh police: SWIFT never warned beforehand',
    x_swiftrole_4: 'BAE: they could strike again with the same techniques',
    x_accounts_1: 'Accounts opened in May 2015, under fictitious identities',
    x_accounts_2: 'Dormant until February 2016',
    x_accounts_3: 'Figures per account: PCIJ and RFA differ',
    x_accounts_4: 'Casino recipients per the regulator (PCIJ): ~$50M',
    x_junket_1: 'Recovered: about 15 million of 81',
    x_junket_2: 'A casino junket operator returned part in 2016',
    x_junket_3: 'RFA: a little under $10M; PCIJ: $4.6M and 450M pesos',
    x_junket_4: 'Two cases dismissed for lack of evidence (PCIJ)',
    x_charges_1: '10 January 2019: the former manager convicted on 8 counts of laundering',
    x_charges_2: 'RFA: up to 56 years; PCIJ: 4 to 7 years per count',
    x_charges_3: 'She appealed; her lawyer speaks of a scapegoat',
    x_charges_4: '2019: executives and remittance-firm owners charged',
    x_lawsuit_1: '31 January 2019: suit in New York (103 pages)',
    x_lawsuit_2: '“A fireworks show of red flags” (the suit)',
    x_lawsuit_3: '23 March 2020: dismissed; Bangladesh appeals',
    x_lawsuit_4: 'Result of the appeal: not recorded',
    x_gaps_1: 'Department of Justice complaint (2018): could not be read',
    x_gaps_2: 'Authorship: North Korea is an allegation in the suit',
    x_gaps_3: 'Bangladesh’s appeal: no result in the sources',
    x_gaps_4: 'The specific spelling error: not recorded',
    x_checklist_1: 'Strengthen local security: firewalls, switches, networks',
    x_checklist_2: 'Reconcile records with the messaging database',
    x_checklist_3: 'Watch new and dormant accounts with large amounts',
    x_checklist_4: 'Freeze fast, also on weekends',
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
    swift: {
      kicker: 'A key idea',
      main: 'An order with the right format is obeyed',
      caption: 'A general description of interbank messaging.',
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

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
    keys: {
      title: 'How a bitcoin is kept',
      narration:
        'Before going on, a key idea. A bitcoin is not stored in a bank or in a particular file: it is controlled by whoever holds the private key that allows it to be moved. An exchange keeps the keys of thousands of customers. It may hold them in wallets connected to the internet, which are convenient but more exposed, or in cold storage, disconnected. If someone copies a key, they can move the coins, and the blockchain does not allow undoing it. That is why, in this business, custody is everything.',
      heading: 'Whoever holds the key holds the coins',
      body: 'A general explanation; it describes no technical detail of Mt. Gox.',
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
    worth: {
      title: 'How much it was worth',
      narration:
        'The figures need understanding. When the loss was announced, the eight hundred and fifty thousand bitcoin were worth about four hundred and seventy-three million dollars, and were seven percent of all that existed. But the price of bitcoin changed a lot afterwards. In June two thousand and eighteen, what remained in the company’s hands, nearly one hundred and seventy thousand bitcoin and as many Bitcoin Cash, was worth about one point two billion dollars at that day’s prices. That is why how creditors would be repaid mattered so much.',
      heading: 'A figure that depends on the day',
      body: 'The same estate was worth very different amounts depending on the moment chosen.',
      note: 'Fortune (22 Jun 2018).',
    },
    custody: {
      title: 'Who keeps the key',
      narration:
        'At an exchange, customers leave their coins in its care. If whoever keeps them loses the keys, or the keys are copied, the coins are gone. A bitcoin is controlled by whoever holds the key; there is no office to complain to. In practice: do not leave on a platform more than you can afford to lose.',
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
        'A blockchain analysis indicated that Mt. Gox had lost all its bitcoin by mid-two thousand and thirteen, eight months before saying so. A business without reserves can keep appearing normal until someone asks to withdraw. In practice: ask for proof of reserves: accounts should add up in plain view.',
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
    finder: {
      title: 'Who found the coins',
      narration:
        'Fortune says it was Karpelès himself who found those two hundred thousand bitcoin, on the seventh of March two thousand and fourteen, after analysing the blockchain. They were in an old file. Other sources speak of a cold wallet, and the versions differ on the detail. What is clear is the consequence: they were customers’ only hope of getting anything back, and the rest, about six hundred and fifty thousand, was deemed stolen.',
      heading: 'A find with different versions',
      body: 'Cloud file or cold wallet: sources differ.',
    },
    thieves: {
      title: 'Who took them?',
      narration:
        'US prosecutors charged a man with laundering half a million bitcoin stolen from Mt. Gox, but not with stealing them, and he denies it. Following the money does not always lead to whoever stole it. In practice: a trail on a public chain helps, but does not replace an investigation.',
      note: 'Fortune (2018). It is a charge, not a conviction. Explanatory console.',
      heading: 'A theft without a clear author',
      body: 'Following the money does not always lead to whoever stole it.',
      technical:
        'Fortune: Alexander Vinnik was charged by federal prosecutors with laundering 530,000 Mt. Gox bitcoin; he denies it and is not charged with stealing from Mt. Gox.',
      defense: 'A trail on a public chain helps, but does not replace an investigation.',
    },
    vinnik: {
      title: 'Following the money',
      narration:
        'Fortune explains that the analytics firm Chainalysis, hired by the bankruptcy trustee, investigated the trail of the coins. Its head said the attackers’ profits were only about twenty million dollars. A researcher, Kim Nilsson, estimated there were links to one hundred thousand more bitcoin than the prosecutors alleged. These are third-party estimates, not proven facts, and the man accused of laundering half a million bitcoin denies it.',
      heading: 'Following the money is not enough',
      body: 'Third-party estimates against an unproven charge.',
    },
    willy: {
      title: 'An uncomfortable hypothesis',
      narration:
        'Leaked records suggested an internal account was artificially inflating its balance. Some critics speculated there was fraud, although it is not proven. A huge loss admits several explanations; only an investigation separates them. In practice: separate who holds custody from who trades, and audit it.',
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
    trustee: {
      title: 'A process that takes years',
      narration:
        'The process was long. By late May two thousand and eighteen the trustee held a little over two hundred thousand bitcoin. The civil rehabilitation petition was filed in November two thousand and seventeen, an examiner recommended it in February, and the court approved it on the twenty-second of June two thousand and eighteen. The trustee said there were no plans to reopen the exchange, and warned that the distribution plan could take a year or more to become final.',
      heading: 'Justice, at another pace',
      body: 'Years between the bankruptcy and the first payments.',
    },
    arrest: {
      title: 'The CEO in court',
      narration:
        'Mt. Gox’s CEO, Mark Karpelès, was arrested in two thousand and fifteen and tried for data manipulation and embezzlement. He said he was also a victim. The charges were not about the missing bitcoin, but about their management. In practice: management responsibility and external theft are different things: tell them apart.',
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
        'On the fifteenth of March two thousand and nineteen, a Tokyo court found him guilty of manipulating data and acquitted him of embezzlement. Two and a half years, suspended for four. It could not be determined that he took customer funds, because a proper accounting system was lacking. In practice: clear accounting protects both customers and whoever manages.',
      note: 'NBC (Reuters), ITPro and Cointelegraph. He appealed; prosecutors, per one source, dropped theirs.',
      heading: 'Guilty of one thing, innocent of another',
      body: 'It could not be determined that he took customer funds, because a proper accounting system was lacking.',
      technical:
        'NBC: a 2.5-year sentence suspended for 4; guilty of data manipulation, innocent of embezzlement. ITPro: the court could not determine embezzlement for lack of a proper accounting system; prosecutors had sought 10 years.',
      defense: 'Clear accounting protects both customers and whoever manages.',
    },
    court: {
      title: 'What the ruling said',
      narration:
        'According to ITPro, the court found it proven that about thirty-three and a half million dollars were transferred to an account at a Dallas exchange, in twenty-one payments, against the company’s interests, and that records were manipulated. It could not determine embezzlement, because there was no proper accounting system. Prosecutors sought ten years; the sentence was suspended for four years because he had no prior record. Karpelès announced he would appeal his conviction.',
      heading: 'What was proven and what was not',
      body: 'An acquittal for lack of accounting, not evidence of innocence.',
    },
    timeline: {
      title: 'From bankruptcy to verdict',
      narration:
        'From finding the two hundred thousand bitcoin to the verdict, five years passed, and creditors were still waiting. A bankruptcy of this kind is measured in years, not months. In practice: a contingency plan must account for months or years to resolve.',
      note: 'Dates from Fortune, NBC and Cointelegraph.',
      heading: 'Timeline',
      body: 'A bankruptcy of this kind is measured in years, not months.',
      technical:
        '7 Mar 2014: 200,000 bitcoin found; 22 Jun 2018: civil rehabilitation; 15 Mar 2019: sentence.',
      defense: 'A contingency plan must account for months or years to resolve.',
    },
    unknowns: {
      title: 'What we do not know',
      narration:
        'It is honest to point out the gaps. The sources do not distinguish between customers’ bitcoin and the company’s own. There is no conviction for the theft of the six hundred and fifty thousand. The idea of an inside fraud is only a hypothesis from critics. The CNN report could not be read, blocked for legal reasons. And the figure of how much was repaid, or when, is not in these sources.',
      heading: 'A case with many open questions',
      body: 'What is unconfirmed is marked as such.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Well-guarded keys, proof of reserves, separating customer funds, audits, not leaving more than you can afford and supervisory frameworks. When someone else holds the coins, security depends on them. In practice: if you depend on a third party to hold value, demand transparency and verification.',
      heading: 'More trust is not more security',
      body: 'When someone else holds the coins, security depends on them.',
      technical:
        'The measures are general good practice; the sources read do not detail how it should have been prevented.',
      defense:
        'If you depend on a third party to hold value, demand transparency and verification.',
    },
    whatnow: {
      title: 'What to do with your coins',
      narration:
        'If you hold cryptocurrency, there are practical decisions. Do not leave on a platform more than you can afford to lose. Ask how it keeps the keys and whether it publishes proof of its reserves. Consider keeping yourself what you do not need to move, knowing that then the responsibility is yours. And distrust any business that cannot clearly explain where your funds are, because in this case nobody could explain it in time.',
      heading: 'Custody and prudence',
      body: 'No option is free: self-custody has risks too.',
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
    x_finder_1: '7 March 2014: 200,000 bitcoin are found',
    x_finder_2: 'Fortune: in an old file, after analysing the chain',
    x_finder_3: 'Cointelegraph and other sources: a cold wallet',
    x_finder_4: 'The remaining 650,000 are deemed stolen',
    x_vinnik_1: 'Chainalysis, hired by the trustee',
    x_vinnik_2: 'Attackers’ profits: about $20 million, per its head',
    x_vinnik_3: 'Nilsson: links to 100,000 more bitcoin than alleged',
    x_vinnik_4: 'These are estimates, not proven facts',
    x_trustee_1: 'November 2017: civil rehabilitation petition',
    x_trustee_2: 'February 2018: an examiner recommends it',
    x_trustee_3: '22 June 2018: the Tokyo court approves it',
    x_trustee_4: 'No plans to reopen the exchange',
    x_court_1: 'Transfers to a Dallas account: ~$33.5M in 21 payments (Japan Times, via ITPro)',
    x_court_2: 'Records manipulated: proven',
    x_court_3: 'Embezzlement: could not be determined (no proper accounting)',
    x_court_4: 'Sentence: 2.5 years, suspended 4',
    x_unknowns_1: 'Customers’ and own bitcoin: not distinguished',
    x_unknowns_2: 'Theft of the 650,000: no conviction',
    x_unknowns_3: 'Inside fraud: only critics’ hypothesis',
    x_unknowns_4: 'CNN: could not be read (451)',
    x_whatnow_1: 'Do not leave on a platform more than you can lose',
    x_whatnow_2: 'Ask how it keeps the keys',
    x_whatnow_3: 'Ask for proof of reserves',
    x_whatnow_4: 'Keeping it yourself has risks too',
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
    keys: {
      kicker: 'A key idea',
      main: 'Whoever holds the key holds the coins',
      caption: 'A general explanation, not a technical detail of Mt. Gox.',
    },
    worth: {
      kicker: 'Mt. Gox estate in June 2018',
      main: '~$1,200 M',
      caption: 'Nearly 170,000 bitcoin and as many Bitcoin Cash, at that day’s prices (Fortune).',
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

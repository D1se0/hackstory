/** Texts for the extended version of Capital One 2019. */
export const filmEn = {
  title: 'Capital One 2019, in depth',
  subtitle: 'The full story of the cloud breach',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, penalised and disputed are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: '2019',
      narration:
        'Two thousand and nineteen. A big bank entrusts its data to the cloud, promising more agility and lower costs. This is the story of what happens when a wrong configuration leaves the door open.',
      heading: 'The cloud is not magic',
      body: 'It is someone else’s infrastructure, configured by you.',
    },
    cloud: {
      title: 'From the data centre to the cloud',
      narration:
        'Capital One, a large US card bank, was moving operations to the cloud. Moving systems to an outside provider changes who manages what, but not who answers for the security of the data. Who configures, who reviews and who answers?',
      note: 'CFO and CBS. The diagram is a simplification.',
      heading: 'A move with a question',
      body: 'Who configures, who reviews and who answers?',
      technical:
        'CFO: the penalty was based on the bank’s failure to establish effective risk management before migrating its technology operations to the cloud.',
      defense:
        'Moving systems to the cloud requires rethinking risk management, not just location.',
    },
    announce: {
      title: 'July 2019',
      narration:
        'In July two thousand and nineteen, the bank announced that someone had accessed data on about one hundred million card customers and applicants in the United States and about six million in Canada. Figures vary: about 106 million people in total, per the sources.',
      note: 'CyberScoop and Banking Dive. The exact day of the announcement was not read.',
      heading: 'One of the largest bank breaches',
      body: 'Figures vary: about 106 million people in total, per the sources.',
      technical:
        'CyberScoop: about 106 million people in total (100 million in the US and about 6 million in Canada). Banking Dive: “roughly 106 million accounts”. AP: “106 million credit card holders”.',
    },
    data: {
      title: 'What data',
      narration:
        'Among the data were addresses, incomes and dates of birth. Also about one hundred and forty thousand Social Security numbers and about eighty thousand bank account numbers. Full card numbers are not cited in the sources read.',
      note: 'CyberScoop and AP. No data is reproduced.',
      heading: 'Much personal data, little payment data',
      body: 'Full card numbers are not cited in the sources read.',
      technical:
        'CyberScoop: addresses, incomes and dates of birth, and “some Social Security numbers and bank account numbers”. AP: about 140,000 Social Security numbers and about 80,000 bank account numbers.',
      defense: 'Keep only the data you need, and encrypt what you must keep.',
    },
    tip: {
      title: 'A tip from outside',
      narration:
        'According to law enforcement, the bank was alerted by someone who had chatted online with the person who ended up charged. The bank said it fixed the problem on discovery. The bank did not detect it by itself, per these sources.',
      note: 'CBS and Banking Dive. Simulated conversation.',
      heading: 'Discovery by a tip',
      body: 'The bank did not detect it by itself, per these sources.',
      technical:
        'CBS, citing law enforcement: the bank “was tipped off by someone who had been in an online discussion” with the accused and reported it. Banking Dive: the bank said it fixed the issue upon discovery.',
      defense: 'Have a clear channel to receive third-party security reports.',
    },
    config: {
      title: 'A wrong configuration',
      narration:
        'According to Banking Dive, the accused, a former Amazon Web Services employee, built a tool to find misconfigured cloud accounts and used it to download data from more than thirty entities, Capital One among them. Sources speak of a misconfigured firewall.',
      note: 'Banking Dive. Illustrative diagram. The procedure is not explained.',
      heading: 'The flaw was in the configuration',
      body: 'Sources speak of a misconfigured firewall.',
      technical:
        'Banking Dive: the accused “developed a tool” to find misconfigured AWS accounts and used it to download data from “more than 30 entities”, including Capital One; she accessed after “a misconfigured firewall”. AWS denied “all liability” in the class action.',
      defense: 'Automatically review your cloud services’ configuration.',
    },
    motive: {
      title: 'And the money?',
      narration:
        'Sources differ on the motive. One says she installed cryptocurrency mining; another, that there is no evidence she sought to profit from the bank’s data. The sources read do not say whether the data was published or sold.',
      note: 'Banking Dive and AP. Explanatory console.',
      heading: 'A less clear point',
      body: 'The sources read do not say whether the data was published or sold.',
      technical:
        'Banking Dive: she inserted cryptocurrency mining software on new servers and directed the income to her personal wallet. AP: “no evidence has emerged that Thompson sought to benefit financially” from the bank hack.',
      defense: 'Tell what was proven from what is assumed.',
    },
    arrest: {
      title: 'The accused',
      narration:
        'Paige Thompson, a former Amazon Web Services employee, was arrested in July two thousand and nineteen and pleaded not guilty. According to Banking Dive, a jury found her guilty in June two thousand and twenty-two, of wire fraud and five counts of unauthorised access. No sentence had been set when the information read was published.',
      note: 'CBS, AP and Banking Dive. The sentence was not read in the sources.',
      heading: 'A case with a conviction',
      body: 'No sentence had been set when the information read was published.',
      technical:
        'Banking Dive (19 Sep 2022): convicted in June of wire fraud and five counts of unauthorized access to and damaging a protected computer; not yet sentenced. CBS, AP and CFO: she pleaded not guilty in 2019. Prosecutor Nick Brown: “used her hacking skills to steal the personal information of more than 100 million people”.',
      defense: 'Former employees’ cloud access must be revoked and watched.',
    },
    fine: {
      title: 'Eighty million',
      narration:
        'In August two thousand and twenty, the banking regulator fined Capital One eighty million dollars for failing to establish effective risk management before moving to the cloud. The regulator said the shortcomings went back to at least 2015.',
      note: 'CBS, CyberScoop and AP. The Federal Reserve also issued an order.',
      heading: 'A penalty for management, not for the attack',
      body: 'The regulator said the shortcomings went back to at least 2015.',
      technical:
        'CBS and CyberScoop: an $80 million civil penalty on 6 Aug 2020. AP: internal audit missed “numerous weaknesses”. CBS: the board “failed to take action or hold management accountable”. BD: the Federal Reserve issued a cease and desist order.',
    },
    later: {
      title: 'Three years of consequences',
      narration:
        'There was a penalty, a conviction and a one-hundred-and-ninety-million-dollar class action. The regulator ended its order in August two thousand and twenty-two. The bank and AWS denied all liability in the suit.',
      note: 'Banking Dive and CBS. The announcement (July) and verdict (June) dates are simplified.',
      heading: 'Timeline',
      body: 'The bank and AWS denied all liability in the suit.',
      technical:
        'July 2019: announcement. 6 Aug 2020: $80M penalty. June 2022: verdict. 31 Aug 2022: the regulator terminates the order. Banking Dive: Capital One agreed to pay $190M in a class action; the bank and AWS denied “all liability”.',
      defense: 'The consequences of a breach last years.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Assess risk before migrating, review the configuration, give minimum permissions, keep only the data needed, heed outside reports and demand accountability from the board. The regulator pointed to risk management and internal audit.',
      heading: 'What the sources suggest',
      body: 'The regulator pointed to risk management and internal audit.',
      technical:
        'CBS, AP and CyberScoop: the regulator required improved risk management and data security and created an independent committee. The other measures are general good practice; the sources read do not detail technical failures.',
      defense: 'Ask what was reviewed before moving a system to the cloud.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The case left four lessons. Moving systems to the cloud does not move responsibility. The failure, per the sources, was a configuration one. The bank learned of it through an outside tip. And the regulator penalised risk management and internal oversight.',
      heading: 'Defence in layers',
      body: 'Risk management, reviewed configuration, a channel for tips and board oversight.',
      defense:
        'Before moving a system to the cloud, define who reviews its configuration and how often.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    tip1: 'Someone chats online with the person later charged',
    tip2: 'That person alerts the bank',
    tip3: 'The bank fixes the problem and alerts authorities',
    crypto: 'Banking Dive: cryptocurrency mining on new servers',
    nofin: 'AP: no evidence of financial gain from the bank’s data',
    notpub: 'The sources read do not say if the data was published or sold',
  },
  layers: {
    bank: {
      name: 'The bank',
      desc: 'Answers to customers and regulators.',
    },
    cloud: {
      name: 'The cloud provider',
      desc: 'Provides the infrastructure.',
    },
    config: {
      name: 'The configuration',
      desc: 'Who defines it and who reviews it.',
    },
    data: {
      name: 'Customer data',
      desc: 'What must be protected.',
    },
    cloudit: {
      name: 'Risks',
      desc: 'Assessed before migrating.',
    },
    configit: {
      name: 'Configuration',
      desc: 'Reviewed automatically.',
    },
    tipit: {
      name: 'Tips',
      desc: 'A channel to receive them.',
    },
    boardit: {
      name: 'Oversight',
      desc: 'By the board and audit.',
    },
  },
  flow: {
    tool: {
      name: 'Search for exposed accounts',
      desc: 'Per Banking Dive, with her own tool.',
    },
    misconfig: {
      name: 'Wrong configuration',
      desc: 'A misconfigured firewall.',
    },
    data: {
      name: 'Customer data',
      desc: 'Downloaded.',
    },
  },
  cards: {
    announce: {
      kicker: 'People affected',
      main: '~106 M',
      caption: 'About 100 million in the US and 6 million in Canada.',
    },
    fine: {
      kicker: 'Regulator’s penalty',
      main: '$80 M',
      caption: '6 August 2020, for risk management.',
    },
    intro: {
      kicker: 'Capital One',
      main: '2019',
      caption: 'A bank, the cloud and a wrong configuration.',
    },
  },
  docs: {
    common: {
      title: 'Common data',
      stamp: 'CyberScoop',
      l1: 'Addresses.',
      l2: 'Incomes.',
      l3: 'Dates of birth.',
    },
    sensitive: {
      title: 'Sensitive data',
      stamp: 'AP',
      l1: '~140,000 Social Security numbers.',
      l2: '~80,000 bank account numbers.',
      l3: 'Not reproduced.',
    },
    charged: {
      title: 'Arrested',
      stamp: 'July 2019',
      l1: 'Former AWS employee.',
      l2: 'Pleaded not guilty.',
      l3: 'CBS, AP and CFO.',
    },
    verdict: {
      title: 'Guilty',
      stamp: 'June 2022',
      l1: 'Wire fraud.',
      l2: 'Five counts of unauthorised access.',
      l3: 'Sentence not read in the sources.',
    },
  },
  milestones: {
    july: 'July 2019: the bank announces the breach',
    occ: '6 August 2020: $80M penalty',
    jury: 'June 2022: verdict',
    end: '31 August 2022: the regulator ends the order',
  },
  measures: {
    risk: 'Assess risks before migrating',
    config: 'Review the configuration',
    least: 'Minimum permissions',
    minimize: 'Keep only what is needed',
    report: 'Heed outside reports',
    audit: 'Audit and board',
  },
  ending: {
    stats: {
      people: {
        value: '~{{n, number}} M',
        label: 'people affected (CyberScoop)',
      },
      ssn: {
        value: '~{{n, number}}',
        label: 'Social Security numbers (AP)',
      },
      fine: {
        value: '${{n, number}}M',
        label: 'regulator’s penalty (2020)',
      },
      class: {
        value: '${{n, number}}M',
        label: 'class action settlement (Banking Dive)',
      },
    },
    lessons: {
      cloud: 'Moving systems to the cloud does not move responsibility.',
      config: 'The failure, per the sources, was a configuration one.',
      tip: 'The bank learned of it through an outside tip.',
      board: 'The regulator penalised risk management and internal oversight.',
    },
    protections: {
      risk: 'Assess risks before migrating.',
      config: 'Review configuration automatically.',
      least: 'Give only the permissions needed.',
      minimize: 'Keep only the data you need.',
      report: 'Heed third-party reports.',
      audit: 'Require audit and board oversight.',
    },
  },
};

/** Texts for the extended version of Colonial Pipeline. */
export const filmEn = {
  title: 'Colonial Pipeline, in depth',
  subtitle: 'The full story of the ransomware that left the east coast without gasoline',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is confirmed and what the press reported are told apart on screen. No attribution is claimed beyond the ransomware’s name. The images are diagrams; there is no code or real amounts.',
  steps: {
    friday: {
      title: '7 May 2021',
      narration:
        'The seventh of May two thousand and twenty-one. A company almost nobody knows shuts down its pipeline. In the days that follow, filling stations across several states on the US east coast will run out of fuel, and the chief executive will have to decide whether to pay the criminals. This is the story of Colonial Pipeline.',
      heading: 'An invisible company',
      body: 'Most people had never heard of Colonial. Until the fuel stopped arriving.',
    },
    artery: {
      title: 'A fuel artery',
      narration:
        'Colonial Pipeline moves gasoline, diesel and jet fuel from the Gulf Coast to the eastern United States. According to the press, it is a system of more than five thousand five hundred miles, about eight thousand eight hundred and fifty kilometres. It supplies filling stations, depots and airports, and runs nonstop.',
      note: 'Press figures; the 45 % is an estimate.',
      heading: 'More than 8,800 kilometres of pipe',
      body: 'It is one of the largest pipeline networks in the country.',
      technical:
        'The press describes it as a system of more than 5,500 miles that delivers over a hundred million gallons a day, with around 45 % of the east coast’s fuel.',
      defense:
        'When a company is a piece millions of people depend on, its security stops being only its own.',
    },
    depends: {
      title: 'What so many people depend on',
      narration:
        'Filling stations, delivery fleets, airports and emergency services depend on that fuel. There are not many quick alternatives: tanker trucks cannot replace a pipeline of that scale. That is why a problem at a single company becomes a regional problem.',
      note: 'Illustrative diagram based on what the press describes.',
      heading: 'A single point',
      body: 'The efficiency a big pipeline provides is also its fragility: everything passes through the same place.',
      defense: 'Identify which of your services are a single point of failure and what plan B is.',
    },
    itot: {
      title: 'Two worlds in one company',
      narration:
        'Like almost any industrial company, it has two networks: the one for the office and billing, and the one that controls pumps and valves. One is the usual IT: email, billing, computers. The other governs physical equipment. They must be separate, though they need each other.',
      note: 'Illustrative diagram of the IT and OT separation.',
      heading: 'IT and OT',
      body: 'The more separate they are, the less a failure in one can drag the other.',
      technical:
        'In jargon, IT is information technology and OT operational technology. CISA recommends segmenting them and testing manual controls.',
      defense:
        'Separate the office network from the industrial one and limit what can cross between them.',
    },
    vpn: {
      title: 'A forgotten account',
      narration:
        'The attackers get in with the credentials of an old remote connection that should no longer have been used and that did not ask for a second factor. Nothing sophisticated had to be broken: a valid password on an access that, apparently, the team did not even have located was enough.',
      note: 'According to the chief executive before the Senate (8 June 2021), as reported by the press.',
      heading: 'A door nobody watched',
      body: 'A valid password is, to a system, indistinguishable from its owner.',
      technical:
        'The chief executive spoke of an old VPN profile, without multi-factor authentication. The company closed it afterwards. The testimony text could not be read: it is cited via the press.',
      defense:
        'Require a second factor on all remote access and review which old accesses are still alive.',
    },
    forgotten: {
      title: 'What was not in the inventory',
      narration:
        'The access they got in through was not in the team’s analyses. The company watched its known accesses, and the attacker used the one that was not. An incomplete inventory is a blind spot. What is not known cannot be protected.',
      note: 'Per Bank Info Security, the IT team was unaware of that VPN.',
      heading: 'The door without an inventory',
      body: 'Security starts with knowing what you have. Without that, everything else rests on assumptions.',
      technical:
        'According to the press, the IT team did not know the VPN the attackers used existed. The chief executive stated it had since been closed.',
      defense: 'Inventory and review all remote accesses, including old ones.',
    },
    darkside: {
      title: 'DarkSide enters the network',
      narration:
        'Inside the network, the attackers launch a ransomware called DarkSide against the company’s IT systems. The attack affected the IT network, the one used to run the business. The systems that control the fuel were not, according to CISA, directly affected.',
      note: 'Explanatory console based on the CISA advisory; these are not real commands.',
      heading: 'A ransomware in the office',
      body: '“DarkSide” is the name of the program as stated by CISA. Nothing more is asserted here about who was behind it.',
      technical:
        'CISA indicates DarkSide was deployed against the IT network and that there was no indication the actor had moved to OT systems.',
      defense: 'Having isolated, tested backups is what lets you not depend on the ransom.',
    },
    ransom: {
      title: 'The ransom note',
      narration:
        'The demand appears: a payment in bitcoin in exchange for recovering the systems. It is the message the victim sees: pay, or stay without systems. Notes are similar in almost every case. This is a recreation: it includes no amounts, addresses or real contact details.',
      note: 'Simplified recreation: it includes no amounts, addresses or real contact details.',
      heading: 'A demand for money',
      body: 'The clock’s pressure is part of the method: the longer without systems, the harder it is to say no.',
      technical:
        'The company told the FBI it had received and paid a demand of about 75 bitcoin, equivalent to about 4.4 million dollars.',
      defense:
        'Before paying, consult the authorities: CISA and the FBI do not recommend paying criminals.',
    },
    shutdown: {
      title: 'Shutting down to prevent spread',
      narration:
        'Although the control systems were not affected, the company decides to stop the pipeline for safety. Stopping was the safe option, but it meant halting fuel delivery. A company with its IT network compromised does not know how far the attack went. If you cannot separate with confidence what is compromised from what is critical, the only way out is to stop.',
      note: 'Per CISA: it proactively disconnected some OT systems.',
      heading: 'A prudent decision, with a cost',
      body: 'Uncertainty has a price. Here it was paid in days of stoppage.',
      technical:
        'CISA indicates the company proactively disconnected certain OT systems to ensure their safety, and that there was no indication of lateral movement toward them.',
      defense: 'Decide in advance what threshold of doubt justifies stopping an essential service.',
    },
    shortages: {
      title: 'Empty filling stations',
      narration:
        'With the pipeline stopped and fear of shortages, people buy fuel in desperation. Some filling stations run out. The press reported shortages in Alabama, Florida, Georgia, North Carolina and South Carolina, when the shutdown reached four days.',
      note: 'Illustrative diagram. Fuel shortages in several states, per the press.',
      heading: 'The domino effect',
      body: 'For most people, the attack arrived as queues and empty pumps. Part of the problem came from panic buying.',
      technical:
        'The press reported shortages in Alabama, Florida, Georgia, North Carolina and South Carolina.',
      defense: 'Clear, timely information reduces panic and its effects.',
    },
    pay: {
      title: 'To pay or not to pay',
      narration:
        'The chief executive authorizes payment of about seventy-five bitcoin. For him, it was a hard decision, but he considered it necessary for the country. Paying feeds the criminals and guarantees nothing, but with service stopped the pressure was enormous. Authorities still advise against it.',
      note: 'Per the chief executive, as reported by Axios and the press.',
      heading: 'An uncomfortable decision',
      body: 'There is no easy answer: both options carry a real cost.',
      technical:
        'The demand was about 75 bitcoin, around 4.4 million dollars at the then exchange rate. CISA and the FBI do not encourage paying a ransom to criminals.',
      defense:
        'Define in advance, with legal and security advice, how a payment will be decided, before being under pressure.',
    },
    timeline: {
      title: 'Five days of stoppage',
      narration:
        'The pipeline stops on the seventh of May and restarts on the twelfth, though full normality takes a few more days. The restart came five days later, and several more were needed for the supply chain to normalize. On the seventh of June, the Department of Justice announced the seizure of part of the ransom.',
      note: 'Dates per the press and the Department of Justice.',
      heading: 'From attack to return',
      body: 'Stopping is quick. Starting again with guarantees is not.',
      technical:
        'The restart was around 17:00 (Eastern time) on 12 May. By 15 May all systems were back to normal, per the press.',
      defense:
        'Calculate how long your service takes to come back after an attack, not just how long it takes to stop.',
    },
    days: {
      title: 'Five days',
      narration:
        'Five days. It is the time between the pipeline being stopped and restarted. For infrastructure of this size, it is short; for someone looking for fuel in a filling station queue, it was an eternity. The difference between those perceptions is part of what makes these crises so hard to manage.',
      heading: 'Short and long',
      body: 'The perception of damage depends on where you are in the chain.',
    },
    seized: {
      title: 'Following the money',
      narration:
        'On the seventh of June the Department of Justice announces it has recovered more than sixty bitcoin of the ransom, following its movements. Bitcoin can be traced on a public ledger. The authorities followed the movements to a wallet whose key they held. It was the first major operation of their ransomware task force.',
      note: 'Figures from the Department of Justice (63.7 bitcoin, about 2.3 million dollars). The body of the release could not be read.',
      heading: 'Money leaves a trace',
      body: 'That money can be followed does not mean it is always recovered. Here, a part was.',
      technical: 'The DOJ seized 63.7 bitcoin, about 2.3 million dollars, of roughly 75 paid.',
      defense: 'Alerting authorities early increases the chances of recovering something.',
    },
    directive: {
      title: 'Making reporting mandatory',
      narration:
        'On the twenty-seventh of May, the TSA requires pipeline companies to report cyberattacks and review their defences. Until then, the sector only had voluntary recommendations. After the attack, some measures became mandatory: reporting to CISA, designating a coordinator available around the clock and reporting gaps within thirty days.',
      note: 'TSA security directive, per S&P Global and the press.',
      heading: 'The government’s response',
      body: 'When voluntary is not enough, mandatory steps in. The incident hastened that step.',
      technical:
        'Companies had to report incidents to CISA, designate a cybersecurity coordinator available 24 hours and review their practices, reporting gaps within 30 days.',
      defense: 'Reporting an incident to the authorities helps protect other companies too.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Colonial left four lessons. An old account without a second factor was enough to get in. Separating IT and OT meant the pipeline’s control did not fall. Paying is a terrible decision: it is best prepared before the crisis. And a single company can be a point of failure for millions of people.',
      heading: 'Defence in layers',
      body: 'Second factor, inventory, separation and practice: four simple layers.',
      defense: 'Start by knowing who can get in from outside and with what.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'A second factor on remote access, a complete inventory, separated networks and isolated backups reduce the risk of an attack like this. Practising manual controls and alerting authorities early complete the picture. No measure is magic: it is the sum of them all.',
      heading: 'The basics, done well',
      body: 'No measure is magic: it is the sum of second factor, segmentation, inventory, backups and response practice.',
      technical:
        'CISA recommends requiring MFA, segmenting IT and OT, keeping isolated and tested backups, restricting remote access and regularly testing manual controls.',
      defense: 'Check today who can get in from outside and with what.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    inside: 'The attackers are inside the office network',
    deploy: 'They launch the DarkSide ransomware',
    it: 'The IT systems are affected',
    ot: 'Pipeline control: no sign of direct impact',
    decide: 'The chief executive authorizes payment',
    amount: 'About 75 bitcoin, around 4.4 million dollars',
    advice: 'CISA and the FBI do not recommend paying criminals',
    fbi: 'The company reports it to the FBI',
    tsa: '27 May 2021: TSA security directive',
    report: 'Report incidents to CISA',
    coordinator: 'Designate a coordinator available 24 hours',
    review: 'Review practices and report gaps within 30 days',
  },
  ransom: {
    title: 'Your systems are encrypted!',
    body: 'If you want them back, you must pay in bitcoin. (Recreation: this screen does nothing and includes no real amounts or addresses).',
    pay: 'Payment in bitcoin (recreation)',
  },
  milestones: {
    attack: '7 May: the attack',
    restart: '12 May: service resumes',
    seized: '7 June: the DOJ recovers part of the ransom',
  },
  measures: {
    mfa: 'Second factor on remote access',
    inventory: 'Inventory all accesses',
    segment: 'Separate IT and OT',
    backups: 'Isolated, tested backups',
    manual: 'Practise manual controls',
    report: 'Alert authorities early',
  },
  grid: {
    stations: {
      title: 'Filling stations (illustrative)',
      ok: 'With fuel',
      damaged: 'Out of stock',
    },
  },
  layers: {
    it: {
      name: 'Information technology (IT)',
      desc: 'Email, billing and office computers.',
    },
    ot: {
      name: 'Operational technology (OT)',
      desc: 'Equipment that governs pumps and valves. It must be separate from the above.',
    },
    mfaon: {
      name: 'Second factor',
      desc: 'On all remote access, old ones too.',
    },
    knowit: {
      name: 'Inventory',
      desc: 'Knowing which accesses exist.',
    },
    splitit: {
      name: 'Separated networks',
      desc: 'IT and OT, with little crossing between them.',
    },
    rehearse: {
      name: 'Practise',
      desc: 'Manual controls and a response plan.',
    },
  },
  flow: {
    oldvpn: {
      name: 'An old access',
      desc: 'A VPN profile with no second factor that nobody had located.',
    },
    login: {
      name: 'A valid password',
      desc: 'To the system, the attacker is its owner.',
    },
    itnet: {
      name: 'The IT network',
      desc: 'They enter with a valid password.',
    },
    itdown: {
      name: 'IT compromised',
      desc: 'The office network, affected.',
    },
    scope: {
      name: 'How far did it go?',
      desc: 'The company cannot be sure.',
    },
    stop: {
      name: 'The pipeline, stopped',
      desc: 'Control systems were not affected; it is shut down as a precaution.',
    },
  },
  docs: {
    carries: {
      title: 'What it carries',
      stamp: 'Press',
      l1: 'Gasoline, diesel and jet fuel.',
      l2: 'From the Gulf Coast to the eastern US.',
      l3: 'Around 45 % of the east coast’s fuel (estimate).',
    },
    relies: {
      title: 'Who depends on it',
      stamp: 'Risk',
      l1: 'Filling stations, delivery fleets and airports.',
      l2: 'Few quick alternatives.',
      l3: 'A single point of failure for a whole region.',
    },
    known: {
      title: 'Known accesses',
      stamp: 'Watched',
      l1: 'Those in the team’s analyses.',
      l2: 'With controls and a second factor.',
      l3: 'The company reviewed them.',
    },
    unknown: {
      title: 'The forgotten access',
      stamp: 'Not inventoried',
      l1: 'An old VPN profile, without multi-factor authentication.',
      l2: 'Per the press, the IT team did not know it existed.',
      l3: 'The company closed it afterwards.',
    },
    follow: {
      title: 'The trail',
      stamp: 'DOJ',
      l1: 'Bitcoin moves on a public ledger.',
      l2: 'Authorities followed the movements.',
      l3: 'To a wallet whose key they held.',
    },
    recovered: {
      title: 'What was recovered',
      stamp: '7 June',
      l1: '63.7 bitcoin, about 2.3 million dollars.',
      l2: 'Out of roughly 75 paid.',
      l3: 'First major operation of their ransomware task force.',
    },
  },
  cards: {
    friday: {
      kicker: 'Friday',
      main: '7 May 2021',
      caption: 'A company almost nobody knew shuts down its pipeline.',
    },
    artery: {
      kicker: 'One of the largest pipeline networks',
      main: '8,850 km',
      caption:
        'More than 5,500 miles per the press, with around 45 % of the east coast’s fuel (estimate).',
    },
    days: {
      kicker: 'From stoppage to restart',
      main: '5 days',
      caption: 'From 7 to 12 May 2021; full normality took a few more days.',
    },
  },
  ending: {
    stats: {
      miles: {
        value: '~{{n, number}}',
        label: 'miles of pipeline (press)',
      },
      days: {
        value: '{{n, number}}',
        label: 'days until service resumed',
      },
      btc: {
        value: '~{{n, number}}',
        label: 'bitcoin paid (about 4.4 million dollars)',
      },
      recovered: {
        value: '{{n, number}}',
        label: 'bitcoin recovered by the DOJ (about 2.3 million)',
      },
    },
    lessons: {
      oldaccess: 'An old account without a second factor was enough to get in.',
      segment: 'Separating IT and OT meant the pipeline’s control did not fall.',
      pay: 'Paying is a terrible decision: prepare it before the crisis.',
      dependency: 'A single company can be a point of failure for millions of people.',
    },
    protections: {
      mfa: 'Require a second factor on all remote access.',
      inventory: 'Inventory and close accesses no longer used.',
      segment: 'Segment the IT network from the industrial one.',
      backups: 'Keep isolated backups and test them.',
      manual: 'Practise operating without the IT systems.',
      report: 'Report promptly to the authorities.',
    },
  },
};

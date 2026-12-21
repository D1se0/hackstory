/** Texts of the Colonial Pipeline cinematic. */
export const filmEn = {
  title: 'Colonial Pipeline',
  subtitle: 'The ransomware that left the East Coast short of gasoline',
  intro:
    'Educational re-enactment based on the sources listed at the end. Screens are simulated, timings are compressed and no reproducible technical detail is shown.',
  steps: {
    pipeline: {
      title: 'A fuel artery',
      narration:
        'Colonial Pipeline moves gasoline, diesel and jet fuel from the Gulf Coast to the eastern United States.',
      note: 'Figures from the press; the 45% is an estimate.',
      heading: 'More than 5,500 miles of pipe',
      body: 'It is one of the largest pipeline networks in the country. It supplies filling stations, depots and airports, and it runs non-stop.',
      technical:
        'The press describes a system of more than 5,500 miles delivering over a hundred million gallons a day, carrying around 45% of the East Coast’s fuel.',
      defense:
        'When a company is a piece millions of people depend on, its security stops being only its own business.',
    },
    itot: {
      title: 'Two worlds in one company',
      narration:
        'Like almost every industrial company, it has two networks: the office and billing one, and the one that controls pumps and valves.',
      note: 'Illustrative diagram of the IT/OT separation.',
      heading: 'IT and OT',
      body: 'One is ordinary computing: email, billing, computers. The other drives physical equipment. They should be kept apart, even though they need each other.',
      technical:
        'In the jargon, IT is information technology and OT is operational technology. CISA recommends segmenting them and testing manual controls.',
      defense: 'The more separate they are, the less a failure in one can drag down the other.',
    },
    vpn: {
      title: 'A forgotten account',
      narration:
        'The attackers get in with the credentials of an old remote connection that was no longer supposed to be used and asked for no second factor.',
      note: 'According to the CEO before the Senate (8 June 2021), as reported by the press.',
      heading: 'A door nobody was watching',
      body: 'Nothing sophisticated had to be broken: a valid password on an access point that, apparently, the team did not even have on its radar was enough.',
      technical:
        'The CEO spoke of a legacy VPN profile with no multi-factor authentication. According to the press, that access did not show up in the IT team’s scans. The company shut it down afterwards.',
      defense:
        'Require a second factor on every remote access and review which old accesses are still alive.',
    },
    darkside: {
      title: 'DarkSide enters the network',
      narration:
        'Inside the network, the attackers launch a ransomware called DarkSide against the company’s IT systems.',
      note: 'Explanatory console based on CISA’s advisory; these are not real commands.',
      heading: 'Ransomware in the office',
      body: 'The attack hit the company’s IT network, the one used to run the business. The systems that control the fuel were not, according to CISA, directly affected.',
      technical:
        'CISA says DarkSide was deployed against the IT network and that there was no indication the actor moved laterally to OT systems.',
      defense: 'Isolated, tested backups are what let you avoid depending on the ransom.',
    },
    ransom: {
      title: 'The ransom note',
      narration:
        'The demand appears: a payment in bitcoin in exchange for getting the systems back.',
      note: 'Simplified re-enactment: it includes no real amounts, addresses or contact details.',
      heading: 'A demand for money',
      body: 'It is the message the victim sees: pay, or stay without systems. Notes look alike in almost every case.',
      technical:
        'The company told the FBI it had received and paid a demand of about 75 bitcoin, equivalent to around 4.4 million dollars.',
      defense:
        'Before paying, consult the authorities: CISA and the FBI do not encourage paying criminals.',
    },
    shutdown: {
      title: 'Shutting down to stop the spread',
      narration:
        'Although the control systems were not affected, the company decides to stop the pipeline as a safety measure.',
      note: 'According to CISA: it proactively disconnected certain OT systems.',
      heading: 'A prudent decision, at a cost',
      body: 'Stopping was the safe option, but it meant halting fuel deliveries. A company with its IT network compromised cannot tell how far the attack has gone.',
      technical:
        'CISA says the company proactively disconnected certain OT systems to ensure their safety, and that there were no indications of lateral movement into them.',
      defense:
        'If you cannot confidently separate what is compromised from what is critical, the only way out is to stop.',
    },
    shortages: {
      title: 'Empty gas stations',
      narration:
        'With the pipeline stopped and fear of shortages, people buy fuel in a rush. Some stations run out of stock.',
      note: 'Illustrative diagram. Fuel shortages in several states, according to the press.',
      heading: 'The domino effect',
      body: 'For most people, the attack arrived as queues and empty pumps. Part of the problem came from panic buying.',
      technical:
        'The press reported shortages in Alabama, Florida, Georgia, North Carolina and South Carolina, as the shutdown entered its fourth day.',
      defense: 'Clear, timely information reduces panic and its effects.',
    },
    pay: {
      title: 'To pay or not to pay',
      narration:
        'The CEO authorises paying about 75 bitcoin. To him it was a hard decision, but one he considered necessary for the country.',
      note: 'According to the CEO, as reported by Axios and the press.',
      heading: 'An uncomfortable decision',
      body: 'Paying feeds criminals and guarantees nothing, but with the service down the pressure was enormous. Authorities still advise against it.',
      technical:
        'The demand was about 75 bitcoin, around 4.4 million dollars at the time. CISA and the FBI do not encourage paying a ransom to criminals.',
      defense:
        'Decide in advance, with legal and security advice, how a payment would be decided, before you are under pressure.',
    },
    timeline: {
      title: 'Five days offline',
      narration:
        'The pipeline stops on 7 May and restarts on the 12th, although full normality takes a few more days.',
      note: 'Dates according to the press and the Department of Justice.',
      heading: 'From attack to return',
      body: 'The restart came five days later, and several more were needed for the supply chain to normalise.',
      technical:
        'The restart was around 5 p.m. Eastern on 12 May. By 15 May all systems were back to normal, per the press. On 7 June the DOJ announced the seizure of part of the ransom.',
      defense:
        'Work out how long your service takes to come back after an attack, not just how fast it goes down.',
    },
    seized: {
      title: 'Following the money',
      narration:
        'On 7 June the Department of Justice announces it recovered more than sixty bitcoin of the ransom by following its movements.',
      note: 'Figures from the Department of Justice (63.7 bitcoin, about 2.3 million dollars).',
      heading: 'Money leaves a trail',
      body: 'Bitcoin can be traced on a public ledger. The authorities followed the movements to a wallet whose key they held.',
      technical:
        'The DOJ seized 63.7 bitcoin, about 2.3 million dollars, of roughly 75 paid. It was the first major operation of its ransomware task force.',
      defense: 'Reporting early to the authorities raises the chances of recovering something.',
    },
    directive: {
      title: 'Forcing reports',
      narration:
        'On 27 May the TSA requires pipeline companies to report cyberattacks and review their defences.',
      note: 'TSA security directive, per S&P Global and the press.',
      heading: 'The government’s response',
      body: 'Until then the sector had only voluntary recommendations. After the attack, some measures became mandatory.',
      technical:
        'Companies had to notify incidents to CISA, designate a cybersecurity coordinator available around the clock, and review their practices, reporting gaps within 30 days.',
      defense: 'Reporting an incident to the authorities helps protect other companies too.',
    },
    forgotten: {
      title: 'What was not in the inventory',
      narration:
        'The access they used was not in the team’s scans. What is not known cannot be protected.',
      note: 'Illustrative diagram; per Bank Info Security, the IT team did not know about that VPN.',
      heading: 'The door with no inventory',
      body: 'The company watched its known accesses, and the attacker used the one that was not. An incomplete inventory is a blind spot.',
      technical:
        'According to the press, the IT team did not know the VPN the attackers used existed. The CEO stated it had since been shut down.',
      defense: 'Inventory and review every remote access, old ones included.',
    },
    defense: {
      title: 'How the risk is reduced',
      narration:
        'A second factor on remote access, a full inventory, separated networks and isolated backups reduce the risk of an attack like this.',
      heading: 'The basics, done well',
      body: 'No single measure is magic: it is the sum of a second factor, segmentation, inventory, backups and rehearsed response.',
      technical:
        'CISA recommends requiring MFA, segmenting IT and OT, keeping isolated and tested backups, restricting remote access and regularly testing manual controls.',
      defense: 'Check today who can get in from outside, and with what.',
    },
  },
  nodes: {
    itsystems: 'IT systems',
    decision: 'Decision to stop',
    opsystems: 'Pipeline control',
    colonial: 'Colonial',
    wallet: 'Bitcoin wallet',
    fbi: 'FBI',
    scan: 'IT scans',
    known: 'Known accesses',
    unknown: 'Forgotten access',
    inventory: 'Inventory',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    inside: 'The attackers are inside the office network',
    deploy: 'They launch the DarkSide ransomware',
    it: 'IT systems are affected',
    ot: 'Pipeline control: no indication of direct impact',
    decide: 'The CEO authorises the payment',
    amount: 'About 75 bitcoin, around 4.4 million dollars',
    advice: 'CISA and the FBI do not encourage paying criminals',
    fbi: 'The company reports it to the FBI',
    tsa: '27 May 2021: TSA security directive',
    report: 'Notify incidents to CISA',
    coordinator: 'Designate a coordinator available around the clock',
    review: 'Review practices and report gaps within 30 days',
  },
  counters: {
    recovered: 'bitcoin recovered by the DOJ',
  },
  ransom: {
    title: 'Your systems are encrypted!',
    body: 'If you want them back, you must pay in bitcoin. (Re-enactment: this screen does nothing and includes no real amounts or addresses.)',
    pay: 'Bitcoin payment (re-enactment)',
  },
  milestones: {
    attack: '7 May: the attack',
    restart: '12 May: service resumes',
    seized: '7 June: the DOJ recovers part of the ransom',
  },
  measures: {
    mfa: 'A second factor on remote access',
    inventory: 'Inventory every access',
    segment: 'Separate IT and OT',
    backups: 'Isolated, tested backups',
    manual: 'Practise manual controls',
    report: 'Notify the authorities early',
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
      oldaccess: 'One old account with no second factor was enough to get in.',
      segment: 'Separating IT and OT kept the pipeline’s control from falling.',
      pay: 'Paying is a terrible decision: prepare for it before the crisis.',
      dependency: 'One company can be a point of failure for millions of people.',
    },
    protections: {
      mfa: 'Require a second factor on every remote access.',
      inventory: 'Inventory and close accesses no longer in use.',
      segment: 'Segment the IT network from the industrial one.',
      backups: 'Make isolated backups and test them.',
      manual: 'Practise operating without the IT systems.',
      report: 'Notify the authorities early.',
    },
  },
  cards: {
    artery: {
      kicker: 'One of the largest pipeline networks',
      main: '5,500 miles',
      caption:
        'More than 5,500 miles per the press, carrying about 45% of the East Coast’s fuel (an estimate).',
    },
  },
  layers: {
    it: {
      name: 'Information technology (IT)',
      desc: 'Email, billing and office computers.',
    },
    ot: {
      name: 'Operational technology (OT)',
      desc: 'Equipment that runs pumps and valves. It must be kept apart from the other.',
    },
  },
  flow: {
    oldvpn: {
      name: 'An old access',
      desc: 'A VPN profile with no second factor that nobody had on record.',
    },
    itnet: {
      name: 'The IT network',
      desc: 'They get in with a valid password.',
    },
    shut: {
      name: 'The pipeline, shut down',
      desc: 'Control systems were not affected; it is closed as a precaution.',
    },
  },
  grid: {
    stations: {
      title: 'Filling stations (illustrative)',
      ok: 'With fuel',
      damaged: 'Out of stock',
    },
  },
};

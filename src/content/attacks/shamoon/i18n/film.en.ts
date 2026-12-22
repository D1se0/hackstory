/** Texts for the Shamoon cinematic. */
export const filmEn = {
  title: 'Shamoon',
  subtitle: 'The virus that erased thirty thousand computers',
  intro:
    'Educational recreation based on the sources cited at the end. The screens are simulated, times are compressed and no code or technique is shown.',
  steps: {
    aug15: {
      title: '15 August 2012',
      narration:
        'On the fifteenth of August two thousand and twelve, thousands of computers at the oil company Saudi Aramco stop working. It is one of the largest data destructions at a company.',
      note: 'Date per the CCDCOE and NBC.',
      heading: 'An attack to destroy',
      body: 'It sought neither money nor secrets: it sought to make machines useless.',
      technical:
        'The CCDCOE places the attack on 15 Aug 2012; NBC cites Aramco’s confirmation on 27 Aug.',
    },
    announce: {
      title: 'An earlier claim',
      narration:
        'A group calling itself Cutting Sword of Justice announced the attack online and said it was retaliation against the Saudi regime. Aramco confirmed it afterwards.',
      note: 'NBC and CFR. “Cutting Sword of Justice” is the name the group used. Explanatory console.',
      heading: 'A political message',
      body: 'The attackers presented it as a protest, not a crime.',
      technical:
        'NBC: the attackers announced the time in a 15 Aug post; Aramco confirmed on 27 Aug that about 30,000 machines were infected. CFR: they said they acted in retaliation against the Al Saud regime.',
      defense: 'A public claim does not prove who is behind it: it can be a cover.',
    },
    wipe: {
      title: 'Data erased',
      narration:
        'The program overwrote data and left the machines useless. On screen, an image of a burning American flag.',
      note: 'Illustrative diagram. No technique is shown.',
      heading: 'No copy to recover',
      body: 'When the damage is deletion, only what was already stored elsewhere saves you.',
      technical:
        'The CCDCOE says it erased data on three-quarters of the corporate computers; Unit 42 describes an image of a burning American flag.',
      defense: 'Isolated backups decide whether you recover or not.',
    },
    scale: {
      title: 'About thirty thousand machines',
      narration:
        'Aramco acknowledged that about thirty thousand computers had been infected. Other sources give slightly different figures.',
      note: 'NBC (30,000, confirmed by Aramco) and CFR (about 35,000).',
      heading: 'A figure that varies with who counts',
      body: 'Counts of affected machines rest on different definitions.',
      technical:
        'NBC, citing Aramco: about 30,000 machines. CCDCOE: over 30,000 rendered useless and had to be replaced. CFR: about 35,000.',
    },
    offline: {
      title: 'The office network, switched off',
      narration:
        'Aramco switched off its corporate network: no email or internet for its employees. Oil production continued, because it depended on isolated systems.',
      note: 'Illustrative diagram. Per the CCDCOE and NBC.',
      heading: 'A network apart from the one that produces',
      body: 'Separation between offices and production limited the damage to the administrative side.',
      technical:
        'CCDCOE: Aramco shut its internal network; production and exploration were not affected because they depend on isolated systems. NBC: “did not affect oil production or other essential systems”.',
      defense: 'Separate the administrative network from the one that controls production.',
    },
    restore: {
      title: 'Starting over',
      narration:
        'At the end of August Aramco said it had restored its main internal services. The machines were cleaned and returned to work. It did not say whether data was stolen.',
      note: 'NBC and CCDCOE. Explanatory console.',
      heading: 'Months of work behind one phrase',
      body: '“Restored” does not count how much work it cost nor whether something was lost forever.',
      technical:
        'NBC: “the workstations have since been cleaned and restored to service”; the company did not say whether data was destroyed or stolen. The CCDCOE: at the end of August Aramco published that it had restored its main network services.',
      defense:
        'Practise rebuilding from scratch: it is the most expensive part of a destructive attack.',
    },
    rasgas: {
      title: 'Another company, soon after',
      narration:
        'Less than two weeks later, the Qatari gas company RasGas was also knocked offline, by an attack suspected to be of the same kind.',
      note: 'CFR. Explanatory console. It could not be checked against a second source.',
      heading: 'A regional pattern',
      body: 'Energy companies in the Gulf shared similar risks.',
      technical:
        'CFR: “less than two weeks after the Aramco incident, the Qatari gas giant RasGas was also knocked offline by suspected state-sponsored attackers”.',
      defense:
        'If it happens to a competitor, assume it can happen to you and review your own defences.',
    },
    insider: {
      title: 'A possible insider',
      narration:
        'The CCDCOE says the virus was launched by a company insider with privileged access. Other sources read do not confirm this claim.',
      note: 'Only the CCDCOE says it; it was not checked.',
      heading: 'Who holds the keys',
      body: 'An attack from within is hard to stop with outside barriers.',
      technical:
        'CCDCOE: launched “by a company insider with privileged access to Aramco’s network”. No other source read supports it; the CCDCOE itself adds that neither researchers nor officials have published the attackers’ names.',
      defense: 'Limit privileges and log who can do what on critical systems.',
    },
    attrib: {
      title: 'Iran?',
      narration:
        'US intelligence sources attributed the attack to Iran, but without offering concrete evidence. Nobody has identified or arrested the authors.',
      note: 'CCDCOE (citing The New York Times) and CFR. Attribution unproven. Explanatory console.',
      heading: 'An attribution without public evidence',
      body: 'The hypothesis is plausible, but the texts read do not demonstrate it.',
      technical:
        'CCDCOE: US intelligence officials considered the perpetrator to be Iran, “although they offered no specific evidence”. CFR adds that Iran may have been responding to an earlier attack with a program called “Wiper” on its Oil Ministry.',
      defense: 'Treat any attribution without public evidence with caution.',
    },
    shamoon2: {
      title: 'Four years later, again',
      narration:
        'In November two thousand and sixteen a variant appears, Shamoon 2, which erases data at organizations in Saudi Arabia. It spreads using stolen administrator credentials.',
      note: 'Unit 42 (November 2016 and January 2017). Those sources do not assert attribution to a country.',
      heading: 'The same method, with credentials',
      body: 'Stealing an administrator’s key opens every door that key opens.',
      technical:
        'Unit 42: samples set to begin wiping on 17 Nov 2016 at 20:45, and a second organization on 29 Nov at 01:30. It spreads across the local network with stolen administrator credentials. The actors are described as “likely associated” with the Shamoon campaign. The CCDCOE says it was reportedly launched from Iran.',
      defense: 'Protect administrator accounts and detect their unusual use.',
    },
    timeline: {
      title: 'From 2012 to 2017',
      narration:
        'Twelve days passed from the first attack to its confirmation. Four years later it came back with another variant, and analysts described it in January two thousand and seventeen.',
      note: 'Dates from NBC, the CCDCOE and Unit 42.',
      heading: 'Timeline',
      body: 'A destructive attack can repeat years later with the same name and improved tools.',
      technical:
        '15 Aug 2012: attack; 27 Aug: Aramco confirms; 17 and 29 Nov 2016: Shamoon 2; 9 Jan 2017: analysis of the second wave (Unit 42).',
      defense: 'Review incidents in your sector: what happened to others can happen to you.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Isolated backups, separating offices from production, limiting privileges, monitoring, rehearsing recovery and having a plan.',
      heading: 'Against a data wiper',
      body: 'Since you cannot negotiate with a wiper, defence is not losing the only things that matter: data and the time to recover.',
      technical:
        'The measures are general good practice; the sources read do not detail Aramco’s own.',
      defense:
        'Test today whether your backups can be restored without relying on the main network.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    claim: 'A group announces the attack online',
    pastebin: 'It posts the attack time in advance',
    motive: 'It says it acts against the Saudi regime',
    clean: 'The machines are cleaned',
    restored: 'Aramco: internal services restored by end of August',
    nodata: 'It does not say whether data was stolen',
    ras1: 'Less than two weeks later: RasGas, offline',
    ras2: 'Suspected state-backed attackers (CFR)',
    intel: 'US sources: the author would be Iran',
    noevid: 'No concrete evidence',
    wiper: 'Iran may have been responding to an earlier attack (CFR)',
    names: 'Nobody has identified the authors',
  },
  nodes: {
    office1: 'Office computer',
    office2: 'Office computer',
    office3: 'Office computer',
    corp: 'Corporate network',
    plant: 'Production (isolated)',
  },
  disk: {
    boot: 'Boot record',
    index: 'File index',
    files: 'Company data',
    ok: 'The computer boots and finds every item',
    noboot: 'The computer can no longer boot',
    lost: 'The data has been overwritten',
    checking: 'Overwriting (diagram)',
  },
  cards: {
    aug15: {
      kicker: 'The attack',
      main: '15 August 2012',
      caption: 'Thousands of Saudi Aramco computers stop working.',
    },
    scale: {
      kicker: 'Infected machines',
      main: '~30,000',
      caption: 'Figure confirmed by Aramco (NBC); other sources give up to 35,000.',
    },
  },
  docs: {
    claim: {
      title: 'The claim',
      stamp: 'CCDCOE',
      l1: 'Launched by a person in the company.',
      l2: 'With privileged access to the network.',
      l3: 'Only this source says so.',
    },
    unknown: {
      title: 'What is not known',
      stamp: 'Unidentified',
      l1: 'Nobody has published the attackers’ names.',
      l2: 'None were identified or arrested.',
      l3: 'No link to any state has been proven.',
    },
    nov: {
      title: 'November 2016',
      stamp: 'Unit 42',
      l1: 'Wiping scheduled for 17 November.',
      l2: 'A second organization on the 29th.',
      l3: 'An image of a child, Alan Kurdi, on screen.',
    },
    creds: {
      title: 'How it spreads',
      stamp: 'Unit 42',
      l1: 'Across the local network.',
      l2: 'With stolen administrator credentials.',
      l3: 'Actors “likely associated” with Shamoon.',
    },
  },
  milestones: {
    attack: '15 August 2012: the attack',
    confirm: '27 August: Aramco confirms',
    sh2a: '17 November 2016: Shamoon 2',
    sh2b: '29 November 2016: second organization',
    unit42: '9 January 2017: analysis of the second wave',
  },
  measures: {
    backup: 'Isolated backups',
    segment: 'Separate offices and production',
    privileges: 'Limit privileges',
    monitor: 'Monitor the network',
    restore: 'Rehearse recovery',
    plan: 'Response plan',
  },
  ending: {
    stats: {
      computers: {
        value: '~{{n, number}}',
        label: 'machines infected in 2012, per Aramco (NBC)',
      },
      days: {
        value: '{{n, number}}',
        label: 'days until Aramco’s public confirmation',
      },
      years: {
        value: '{{n, number}}',
        label: 'years until Shamoon’s return (2016)',
      },
      orgs: {
        value: '{{n, number}}',
        label: 'Saudi organizations in the first two waves of Shamoon 2',
      },
    },
    lessons: {
      wiper:
        'A destructive attack asks for no ransom: only what was already stored elsewhere survives.',
      segment: 'Separating the office network from production protected production.',
      recover: 'Rebuilding thousands of machines takes weeks.',
      attrib: 'Attribution to a state still lacks public evidence.',
    },
    protections: {
      backup: 'Keep isolated backups and check they restore.',
      segment: 'Separate the administrative network from production.',
      privileges: 'Limit privileges and protect administrator accounts.',
      monitor: 'Monitor the network for unusual use.',
      restore: 'Rehearse recovery from scratch.',
      plan: 'Have a response plan.',
    },
  },
};

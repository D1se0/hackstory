/** Texts for the extended version of the Ukraine power grid 2015. */
export const filmEn = {
  title: 'Ukraine power grid 2015, in depth',
  subtitle: 'The full story of the first blackout caused by a cyberattack',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is official, reported and unconfirmed are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: 'Winter 2015',
      narration:
        'Winter two thousand and fifteen, in western Ukraine. In the cold, hundreds of thousands of people lose electricity, and operators themselves watch someone move the controls from outside. This is the story of the Ukraine power-grid blackout.',
      heading: 'A blackout with outside hands',
      body: 'It was a moment when a cyberattack had immediate physical effects.',
    },
    grid: {
      title: 'How power reaches your home',
      narration:
        'To understand the attack, it helps to know how electricity arrives. Power stations generate it, high-voltage lines carry it, and distribution companies deliver it to homes and businesses through substations. In each substation there are breakers that open and close. Operators handle them from control centres, with screens and computer systems. In Ukraine, the regional distribution companies are called oblenergos. They were the target.',
      heading: 'A physical system with a computer brain',
      body: 'Breakers are handled from screens: that is where the way in was.',
    },
    dec23: {
      title: '23 December 2015',
      narration:
        'On the twenty-third of December two thousand and fifteen, in western Ukraine, the lights go out in hundreds of thousands of homes. This time the cause is neither a fault nor a storm. It is considered one of the first blackouts caused by a cyberattack.',
      note: 'Date per CISA and the CCDCOE.',
      heading: 'A blackout in midwinter',
      body: 'It is considered one of the first blackouts caused by a cyberattack.',
      technical:
        'CISA: the outages of 23 Dec 2015 were caused by external attackers, per interviews with company personnel.',
    },
    first: {
      title: 'The first time?',
      narration:
        'Experts reacted with caution and astonishment. A researcher at the firm iSight spoke of a pretty strong consensus that there had been a blackout caused by a computer network attack. Another, at Trend Micro, said it was the first time there was proof and a malicious program could be tied to a particular outage. Meanwhile, Ukraine’s security service said it had thwarted the program, which clashes with the outage that did occur.',
      heading: 'A milestone debated in technical circles',
      body: 'The quotes are from experts cited by Reuters.',
    },
    map: {
      title: 'Western Ukraine',
      narration:
        'Most of the blackout hit the Ivano-Frankivsk region. Three regional electric distribution companies were affected. Ukrainian companies call them “oblenergos”: regional power companies.',
      note: 'CFR and CISA. Approximate location.',
      heading: 'Three distributors',
      body: 'Ukrainian companies call them “oblenergos”: regional power companies.',
      technical:
        'CISA: three regional electric power distribution companies (oblenergos) suffered outages. The attacks at each occurred within 30 minutes of each other, per personnel.',
    },
    entry: {
      title: 'The key, before the attack',
      narration:
        'Operators believe the attackers had obtained legitimate credentials beforehand, and that the first step may have been an email with a malicious attachment. The exact role of the suspected program was still being assessed. A coordinated attack requires prior reconnaissance time. In practice: protect credentials with two-factor and detect unusual use.',
      note: 'Illustrative diagram. Per CISA; the exact route is not known.',
      heading: 'Months of preparation',
      body: 'A coordinated attack requires prior reconnaissance time.',
      technical:
        'CISA: each company had BlackEnergy, reportedly delivered by email with Office attachments; it “is suspected” to have been an entry vector, but its role “remains unknown”. The companies believe the attackers had acquired legitimate credentials beforehand.',
      defense: 'Protect credentials with two-factor and detect unusual use.',
    },
    blackenergy: {
      title: 'BlackEnergy, a role to be clarified',
      narration:
        'All three companies had a program called BlackEnergy, which according to reports arrived through emails with Office attachments. CISA says it is suspected to have been an entry vector, but that its role remains unknown. NATO’s Cooperative Cyber Defence Centre of Excellence believes the first phase used an updated version, sent to specific individuals to obtain administrator credentials. And CISA adds that the attack was synchronised and coordinated, probably after extensive reconnaissance.',
      heading: 'A piece that does not quite fit',
      body: 'What exactly BlackEnergy did is still unclear.',
    },
    breakers: {
      title: 'Human hands, remotely',
      narration:
        'According to CISA, outside people opened the substation breakers remotely, using the control tools themselves. Operators watched the cursor move without touching it. No program was needed to cut the power: using the legitimate control panel was enough. In practice: limit and watch remote access to control systems: operator-controlled and time-limited.',
      note: 'Illustrative diagram. CISA speaks of remote operation by “multiple external humans”.',
      heading: 'Using the system against itself',
      body: 'No program was needed to cut the power: using the legitimate control panel was enough.',
      technical:
        'CISA: “malicious remote operation of the breakers was conducted by multiple external humans”, using OS-level remote administration tools or the control system’s client software, over virtual private networks.',
      defense:
        'Limit and watch remote access to control systems: operator-controlled and time-limited.',
    },
    remote: {
      title: 'Three companies in half an hour',
      narration:
        'According to CISA, the attacks on the three companies occurred less than thirty minutes apart. The companies themselves reported that the attackers used the operating system’s remote administration tools or the control system’s client software, over virtual private networks. They believe the attackers had obtained legitimate credentials beforehand. Several outside people acted at once. It was not a program that cut the power, but human hands with borrowed legitimate access.',
      heading: 'Legitimate access, illegitimate use',
      body: 'What the companies told CISA; the technical evidence could not be reviewed.',
    },
    dark: {
      title: 'About two hundred and twenty-five thousand customers',
      narration:
        'About two hundred and twenty-five thousand customers lost power. The outage lasted up to six hours in some areas. Figures differ depending on who counts and what is counted.',
      note: 'CISA and CCDCOE (≈225,000); CFR says over 230,000. Duration from CFR only.',
      heading: 'One figure, several sources',
      body: 'Figures differ depending on who counts and what is counted.',
      technical:
        'CISA: about 225,000 customers, per the six affected organizations it interviewed. CFR: over 230,000 residents and up to six hours in some areas.',
    },
    phones: {
      title: 'Overloaded phones',
      narration:
        'As the lights went out, customer-service phone lines filled with fake calls. That way customers could not report the outage. A company flying blind takes longer to know what is going on. In practice: have alternative channels for customer reports and between teams.',
      note: 'CFR and CCDCOE. Explanatory console.',
      heading: 'Cutting communication too',
      body: 'A company flying blind takes longer to know what is going on.',
      technical:
        'CFR: the attackers flooded the call lines “to prevent customers from reporting the incident”; the CCDCOE describes it as a telephone denial of service.',
      defense: 'Have alternative channels for customer reports and between teams.',
    },
    devices: {
      title: 'Hindering recovery',
      narration:
        'The attackers disabled substation devices, disconnected backup power systems and erased data on machines. Everything pointed to making the return to normal harder. Besides cutting the power, getting it back on was made harder. In practice: prepare a recovery that does not depend on the attacked systems.',
      note: 'CISA. Explanatory console. No technical detail.',
      heading: 'Damaging recovery',
      body: 'Besides cutting the power, getting it back on was made harder.',
      technical:
        'CISA: serial-to-Ethernet devices at substations were made inoperable by corrupting their firmware; disconnects of servers’ backup power systems were scheduled “to interfere with restoration”; all three companies reported the KillDisk wiper at the end of the attack.',
      defense: 'Prepare a recovery that does not depend on the attacked systems.',
    },
    killdisk: {
      title: 'The wiper program',
      narration:
        'All three companies reported the KillDisk program at the end of the attack. CISA explains that it corrupts the machines’ boot record and that, in at least one case, the control screens of remote units were overwritten. In addition, devices that convert serial communications to Ethernet at substations were rendered useless when their firmware was corrupted. In January two thousand and sixteen, according to Reuters, researchers had not yet determined whether the wiping was meant to cut the power or only to hide the attack.',
      heading: 'Erasing to hinder and to hide',
      body: 'Its exact purpose remains undetermined.',
    },
    manual: {
      title: 'Restoring by hand',
      narration:
        'Operators restored service by switching controls to manual mode and sending staff to substations. Even so, they kept operating with constraints. Knowing how to operate without automation made it possible to get the lights back. In practice: keep the ability to operate manually and rehearse it.',
      note: 'CCDCOE and CISA.',
      heading: 'What saved the day was manual',
      body: 'Knowing how to operate without automation made it possible to get the lights back.',
      technical:
        'CCDCOE: restoration required manual intervention by on-site operators and switching the control centre from automatic to manual mode. CISA: service was restored but the companies continued under constrained operations.',
      defense: 'Keep the ability to operate manually and rehearse it.',
    },
    constrained: {
      title: 'Starting again by hand',
      narration:
        'The outage was resolved, but not without cost. The CCDCOE explains that manual intervention by operators on the ground was needed, switching the control centre from automatic to manual mode, because the attackers had damaged the firmware of the control system’s manufacturer. And CISA adds that, after service was restored, all affected companies continued under constrained operations. The lights came back, but normality took longer.',
      heading: 'Recovery is not a switch',
      body: 'Operating by hand is rehearsed; automation sometimes becomes a risk.',
    },
    wider: {
      title: 'A disputed reach',
      narration:
        'CISA said that besides the three affected companies, there were intrusions at three other organizations without operational impact. ESET spoke of at least two more utilities with similar programs. There is no official confirmation that the attack was wider than described.',
      note: 'CISA (official) and ESET (via Reuters, unconfirmed).',
      heading: 'What is recorded and what is claimed',
      body: 'There is no official confirmation that the attack was wider than described.',
      technical:
        'CISA: three companies affected and three other organizations intruded on without operational impact. Fortune/Reuters: ESET said it found similar programs at at least two other utilities, unnamed; no official confirmation.',
    },
    attrib: {
      title: 'Who?',
      narration:
        'Ukraine’s security service blamed Russia. In two thousand and twenty-one, the United States officially attributed the activity to Russian state-level actors. The lack of complete public evidence remains a caution. CISA acknowledged it could not independently review all the technical evidence. In practice: tell an official attribution from complete public proof.',
      note: 'Reuters (via Fortune), the CCDCOE and CISA. The Kremlin did not respond in the texts read.',
      heading: 'An official attribution, without trial',
      body: 'CISA acknowledged it could not independently review all the technical evidence.',
      technical:
        'Reuters: the SBU blamed Russia. CCDCOE: suspected actor, Sandworm. CISA (update of 20 Jul 2021): the US Government attributes the activity to Russian actors. CISA (2016): “was not able to independently review technical evidence”. No Kremlin response appears in the texts read.',
      defense: 'Tell an official attribution from complete public proof.',
    },
    sbu: {
      title: 'What each party said',
      narration:
        'Ukraine’s security service blamed Russia and spoke of Russian security services, but also said it had thwarted the program, which does not fit with the blackout. The Kremlin did not respond to Reuters’ queries; no explicit denial appears in the texts read. The CCDCOE suspects the Sandworm group and says the purpose may have been to test capabilities. The United States attributed it in two thousand and twenty-one to Russian actors, although in two thousand and sixteen CISA admitted it could not independently review the technical evidence.',
      heading: 'Attributing is a reasoned conclusion',
      body: 'None of the parties provided complete public proof.',
    },
    timeline: {
      title: 'From darkness to attribution',
      narration:
        'From the blackout to the official US attribution, more than five years passed. The lights came back in hours; the truth, in pieces. In practice: document your incidents: conclusions arrive years later.',
      note: 'Dates from CISA and Fortune/Reuters.',
      heading: 'Timeline',
      body: 'The lights came back in hours; the truth, in pieces.',
      technical:
        '23 Dec 2015: attack; 31 Dec: Reuters reports the SBU blaming Russia; 5 Jan 2016: ESET speaks of more utilities; 20 Jul 2021: CISA updates its alert and attributes the activity to Russian actors.',
      defense: 'Document your incidents: conclusions arrive years later.',
    },
    gaps: {
      title: 'What remains unknown',
      narration:
        'It is useful to point out what is not known. The E-ISAC and SANS report and the CyOTE study could not be read, so there are no details from them. The sources give neither the time of the attack nor the number of substations. The customer figure varies: about two hundred and twenty-five thousand per CISA and more than two hundred and thirty thousand per the CFR, with no source. And that more utilities were affected is only a claim by ESET.',
      heading: 'Honesty about limits',
      body: 'Each gap is marked; nothing is filled from memory.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Asset inventory, isolating control networks, limiting remote access, strong authentication, application allow lists and a manual operation plan. Almost all are classic; the hard part is applying them to systems that must always run. In practice: check whether your control systems are reachable from corporate networks or the internet.',
      heading: 'CISA’s recommendations',
      body: 'Almost all are classic; the hard part is applying them to systems that must always run.',
      technical:
        'CISA recommends isolating control networks from untrusted ones, limiting remote access (operator-controlled and time-limited), strong multi-factor authentication, application whitelisting and contingency plans to operate or shut down safely.',
      defense:
        'Check whether your control systems are reachable from corporate networks or the internet.',
    },
    checklist: {
      title: 'CISA’s list, point by point',
      narration:
        'CISA proposes concrete measures. An asset inventory and a contingency plan that assumes the control system may work against the safe operation of the process. Application allow lists on operating screens and servers. Isolating industrial networks from untrusted ones, with data diodes where possible. Remote access controlled by the operator and time-limited, with no persistent vendor connections. Strong multi-factor authentication. And care with modems, especially insecure.',
      heading: 'Old measures, hard to apply',
      body: 'Almost all are basic; the hard part is doing them in systems that cannot stop.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The blackout left four lessons. What was used was legitimate remote access, with credentials obtained beforehand. Communication with customers and recovery were attacked too. Knowing how to operate by hand made it possible to restore power. And official attribution came years later, without complete public proof.',
      heading: 'Defence in layers',
      body: 'Controlled remote access, alternative communication, manual operation and caution in attributing.',
      defense: 'Start by knowing who can get into your control systems from outside.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    calls1: 'Customer-service lines, overloaded',
    calls2: 'Customers cannot report the outage',
    calls3: 'Per CFR and the CCDCOE',
    fw: 'Substation devices, made inoperable',
    ups: 'Backup power systems, disconnected',
    wiper: 'Data erased on system machines',
    restore: 'To interfere with restoration (CISA)',
    sbu: 'Ukraine’s SBU blames Russia',
    sandworm: 'CCDCOE: suspected actor, Sandworm',
    us: '20 July 2021: the US attributes it to Russian actors',
    nocheck: 'In 2016, CISA could not independently review the evidence',
    x_first_1: 'iSight: “pretty strong consensus” it was a network attack',
    x_first_2: 'Trend Micro: the first time with proof tying malware to an outage',
    x_first_3: 'The SBU said it had thwarted the program',
    x_first_4: 'But the outage happened, as the utility states',
    x_blackenergy_1: 'All three companies: BlackEnergy, via emails with attachments',
    x_blackenergy_2: 'CISA: suspected entry vector; role “unknown”',
    x_blackenergy_3: 'CCDCOE: sent to individuals to obtain credentials',
    x_blackenergy_4: 'Synchronised attack, after extensive reconnaissance',
    x_remote_1: 'Attacks less than 30 minutes apart',
    x_remote_2: 'Remote administration tools, over a virtual private network',
    x_remote_3: 'Legitimate credentials obtained beforehand, per the companies',
    x_remote_4: 'Several outside people at once',
    x_killdisk_1: 'KillDisk, at the end of the attack, at all three companies',
    x_killdisk_2: 'Corrupts the boot record (CISA)',
    x_killdisk_3: 'Substation devices, useless because of their firmware',
    x_killdisk_4: 'Purpose: cut the power or hide the attack?',
    x_constrained_1: 'Operators at substations, on the ground',
    x_constrained_2: 'Control centre: from automatic to manual',
    x_constrained_3: 'Manufacturer firmware, damaged by the attackers',
    x_constrained_4: 'Afterwards: constrained operations (CISA)',
    x_sbu_1: 'SBU: blames Russia, but says it thwarted the program',
    x_sbu_2: 'Kremlin: no response in the texts read',
    x_sbu_3: 'CCDCOE: the Sandworm group; purpose, perhaps a test',
    x_sbu_4: 'US (2021): Russian actors; CISA (2016): evidence not reviewed',
    x_gaps_1: 'E-ISAC/SANS report and CyOTE study: could not be read',
    x_gaps_2: 'Time of the attack and number of substations: not recorded',
    x_gaps_3: 'Customers: ~225,000 (CISA) versus >230,000 (CFR, unsourced)',
    x_gaps_4: 'More utilities affected: only ESET',
    x_checklist_1: 'Asset inventory and contingency plan',
    x_checklist_2: 'Allow lists on operating screens and servers',
    x_checklist_3: 'Industrial networks isolated; data diodes if possible',
    x_checklist_4: 'Remote access limited and time-bound; multi-factor',
  },
  nodes: {
    remote: 'External operator',
    center: 'Control centre',
    sub1: 'Substation',
    sub2: 'Substation',
    sub3: 'Substation',
  },
  places: {
    ivano: 'Ivano-Frankivsk',
    kyiv: 'Kyiv',
  },
  flow: {
    mail: {
      name: 'An email with an attachment',
      desc: 'Suspected first step; unconfirmed.',
    },
    credentials: {
      name: 'Legitimate credentials',
      desc: 'Obtained beforehand, per the companies.',
    },
    remote: {
      name: 'Remote access',
      desc: 'From outside, with the system’s own tools.',
    },
  },
  cards: {
    dec23: {
      kicker: 'Western Ukraine',
      main: '23 December 2015',
      caption: 'One of the first blackouts attributed to a cyberattack.',
    },
    dark: {
      kicker: 'Customers without power',
      main: '~225,000',
      caption: 'CISA and CCDCOE; CFR says over 230,000. Up to six hours in some areas.',
    },
    grid: {
      kicker: 'A simple idea',
      main: 'If it is run from one screen, it can be run from another',
      caption: 'A general explanation of remote control of a power grid.',
    },
    intro: {
      kicker: 'Ukraine',
      main: 'Winter 2015',
      caption: 'Hundreds of thousands of people without power.',
    },
  },
  docs: {
    hands: {
      title: 'By hand',
      stamp: 'CCDCOE',
      l1: 'Operators at substations.',
      l2: 'Control centre in manual mode.',
      l3: 'With no automation to get in the way.',
    },
    after: {
      title: 'Afterwards',
      stamp: 'CISA',
      l1: 'Service restored.',
      l2: 'Constrained operations for a while.',
      l3: 'No specific timeframe in the alert.',
    },
    cisa: {
      title: 'The official',
      stamp: 'CISA',
      l1: 'Three companies, with outages.',
      l2: 'Three other organizations, intruded without impact.',
      l3: 'It could not review the technical evidence.',
    },
    eset: {
      title: 'The claim',
      stamp: 'ESET · Reuters',
      l1: 'Similar programs at at least two other utilities.',
      l2: 'Not named.',
      l3: 'No official confirmation.',
    },
  },
  milestones: {
    attack: '23 December 2015: the blackout',
    reuters: '31 December: the SBU blames Russia (Reuters)',
    eset: '5 January 2016: ESET speaks of more utilities',
    us: '20 July 2021: CISA attributes the activity to Russian actors',
  },
  measures: {
    inventory: 'Asset inventory',
    isolate: 'Isolate control networks',
    remote: 'Limit remote access',
    mfa: 'Strong authentication',
    whitelist: 'Application allow lists',
    manual: 'Manual operation plan',
  },
  layers: {
    remoteit: {
      name: 'Remote access',
      desc: 'Limited and watched.',
    },
    commsit: {
      name: 'Communication',
      desc: 'Alternative channels with customers.',
    },
    manualit: {
      name: 'Manual operation',
      desc: 'Rehearsed and possible.',
    },
    proofit: {
      name: 'Caution',
      desc: 'Attribution with proof.',
    },
  },
  ending: {
    stats: {
      customers: {
        value: '~{{n, number}}',
        label: 'customers without power (CISA)',
      },
      utilities: {
        value: '{{n, number}}',
        label: 'regional power companies affected',
      },
      minutes: {
        value: '<{{n, number}}',
        label: 'minutes between the attacks on each company',
      },
      hours: {
        value: '≤{{n, number}}',
        label: 'hours of outage in some areas (CFR)',
      },
    },
    lessons: {
      remote: 'What was used was legitimate remote access, with credentials obtained beforehand.',
      comms: 'Communication with customers and recovery were attacked too.',
      manual: 'Knowing how to operate by hand made it possible to restore power.',
      attrib: 'Official attribution came years later, without complete public proof.',
    },
    protections: {
      inventory: 'Keep an asset inventory.',
      isolate: 'Isolate control networks from corporate ones and the internet.',
      remote: 'Limit and watch remote access, operator-controlled and time-limited.',
      mfa: 'Use strong multi-factor authentication.',
      whitelist: 'Allow only the applications needed.',
      manual: 'Rehearse manual operation.',
    },
  },
};

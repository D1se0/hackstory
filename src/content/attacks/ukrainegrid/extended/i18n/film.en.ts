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
        'Operators believe the attackers had obtained legitimate credentials beforehand, and that the first step may have been an email with a malicious attachment. The exact role of the suspected program was still being assessed. A coordinated attack requires prior reconnaissance time.',
      note: 'Illustrative diagram. Per CISA; the exact route is not known.',
      heading: 'Months of preparation',
      body: 'A coordinated attack requires prior reconnaissance time.',
      technical:
        'CISA: each company had BlackEnergy, reportedly delivered by email with Office attachments; it “is suspected” to have been an entry vector, but its role “remains unknown”. The companies believe the attackers had acquired legitimate credentials beforehand.',
      defense: 'Protect credentials with two-factor and detect unusual use.',
    },
    breakers: {
      title: 'Human hands, remotely',
      narration:
        'According to CISA, outside people opened the substation breakers remotely, using the control tools themselves. Operators watched the cursor move without touching it. No program was needed to cut the power: using the legitimate control panel was enough.',
      note: 'Illustrative diagram. CISA speaks of remote operation by “multiple external humans”.',
      heading: 'Using the system against itself',
      body: 'No program was needed to cut the power: using the legitimate control panel was enough.',
      technical:
        'CISA: “malicious remote operation of the breakers was conducted by multiple external humans”, using OS-level remote administration tools or the control system’s client software, over virtual private networks.',
      defense:
        'Limit and watch remote access to control systems: operator-controlled and time-limited.',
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
        'As the lights went out, customer-service phone lines filled with fake calls. That way customers could not report the outage. A company flying blind takes longer to know what is going on.',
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
        'The attackers disabled substation devices, disconnected backup power systems and erased data on machines. Everything pointed to making the return to normal harder. Besides cutting the power, getting it back on was made harder.',
      note: 'CISA. Explanatory console. No technical detail.',
      heading: 'Damaging recovery',
      body: 'Besides cutting the power, getting it back on was made harder.',
      technical:
        'CISA: serial-to-Ethernet devices at substations were made inoperable by corrupting their firmware; disconnects of servers’ backup power systems were scheduled “to interfere with restoration”; all three companies reported the KillDisk wiper at the end of the attack.',
      defense: 'Prepare a recovery that does not depend on the attacked systems.',
    },
    manual: {
      title: 'Restoring by hand',
      narration:
        'Operators restored service by switching controls to manual mode and sending staff to substations. Even so, they kept operating with constraints. Knowing how to operate without automation made it possible to get the lights back.',
      note: 'CCDCOE and CISA.',
      heading: 'What saved the day was manual',
      body: 'Knowing how to operate without automation made it possible to get the lights back.',
      technical:
        'CCDCOE: restoration required manual intervention by on-site operators and switching the control centre from automatic to manual mode. CISA: service was restored but the companies continued under constrained operations.',
      defense: 'Keep the ability to operate manually and rehearse it.',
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
        'Ukraine’s security service blamed Russia. In two thousand and twenty-one, the United States officially attributed the activity to Russian state-level actors. The lack of complete public evidence remains a caution. CISA acknowledged it could not independently review all the technical evidence.',
      note: 'Reuters (via Fortune), the CCDCOE and CISA. The Kremlin did not respond in the texts read.',
      heading: 'An official attribution, without trial',
      body: 'CISA acknowledged it could not independently review all the technical evidence.',
      technical:
        'Reuters: the SBU blamed Russia. CCDCOE: suspected actor, Sandworm. CISA (update of 20 Jul 2021): the US Government attributes the activity to Russian actors. CISA (2016): “was not able to independently review technical evidence”. No Kremlin response appears in the texts read.',
      defense: 'Tell an official attribution from complete public proof.',
    },
    timeline: {
      title: 'From darkness to attribution',
      narration:
        'From the blackout to the official US attribution, more than five years passed. The lights came back in hours; the truth, in pieces.',
      note: 'Dates from CISA and Fortune/Reuters.',
      heading: 'Timeline',
      body: 'The lights came back in hours; the truth, in pieces.',
      technical:
        '23 Dec 2015: attack; 31 Dec: Reuters reports the SBU blaming Russia; 5 Jan 2016: ESET speaks of more utilities; 20 Jul 2021: CISA updates its alert and attributes the activity to Russian actors.',
      defense: 'Document your incidents: conclusions arrive years later.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Asset inventory, isolating control networks, limiting remote access, strong authentication, application allow lists and a manual operation plan. Almost all are classic; the hard part is applying them to systems that must always run.',
      heading: 'CISA’s recommendations',
      body: 'Almost all are classic; the hard part is applying them to systems that must always run.',
      technical:
        'CISA recommends isolating control networks from untrusted ones, limiting remote access (operator-controlled and time-limited), strong multi-factor authentication, application whitelisting and contingency plans to operate or shut down safely.',
      defense:
        'Check whether your control systems are reachable from corporate networks or the internet.',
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

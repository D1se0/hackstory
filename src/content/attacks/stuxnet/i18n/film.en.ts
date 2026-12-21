/** Texts of the Stuxnet film. */
export const filmEn = {
  title: 'Stuxnet',
  subtitle: 'The first known cyberattack that broke machines',
  intro:
    'Educational re-creation based on the sources listed at the end. Screens are simulated and timings are compressed.',
  steps: {
    context: {
      title: 'Natanz, Iran',
      narration:
        'At Natanz, thousands of centrifuges enrich uranium. Iran’s nuclear programme worries half the world.',
      heading: 'A facility in the crosshairs',
      body: 'Enriching uranium makes fuel for power plants and, taken much further, material for weapons. Iran said its programme was civilian; many countries did not trust that. Stopping Natanz with bombs would have meant war.',
      technical:
        'The plant used IR-1 centrifuges, grouped in cascades of 164 machines. They spin at tens of thousands of revolutions per minute and are delicate.',
      defense:
        'Critical facilities are political targets. Their defence has to assume patient, well-funded attackers.',
    },
    airgap: {
      title: 'Cut off from the internet',
      narration:
        'The computers that control the machines are not connected to the internet. There is no way in from outside.',
      heading: 'The “air gap”',
      body: 'Physically separating a network from the internet is called an air gap. It is good protection, but not absolute: software and data still have to get in somehow.',
      technical:
        'The machines are run by programmable logic controllers (PLCs). These are programmed from Windows computers with Siemens Step 7 software, usually engineering laptops.',
      defense:
        'Know every way things enter the isolated network: sticks, laptops, updates and visitors.',
    },
    usb: {
      title: 'The USB stick',
      narration:
        'Someone carries the infection across the gap: probably on a USB stick or a contractor’s computer.',
      note: 'How it got in has never been confirmed. This is the most accepted explanation, not a proven fact.',
      heading: 'Jumping the gap',
      body: 'Researchers believe the attack arrived through third parties with access to the plant. In 2024 the Dutch newspaper De Volkskrant reported that an engineer recruited by his country’s intelligence service had helped to get it in.',
      technical:
        'According to one of the paper’s sources, it travelled inside water pumps. Other experts doubt that. Symantec traced the infections to five organisations targeted in 2009 and 2010.',
      defense:
        'Suppliers and contractors are part of your network even when they are not on it. Check their computers and sticks before they connect.',
    },
    shortcut: {
      title: 'Looking is enough',
      narration:
        'When the stick’s folder is opened, Windows tries to draw an icon. That alone runs the worm.',
      note: 'Explanatory console: it describes what happens; these are not real commands.',
      heading: 'The shortcut flaw',
      body: 'Nobody had to open any file. A crafted shortcut abused the way Windows loaded its icon to run code.',
      technical:
        'This is vulnerability CVE-2010-2568, fixed by bulletin MS10-046. The 2010 versions used it; the earliest known one, from 2009, relied on USB autorun.',
      defense:
        'Disabling autorun, allowing only approved programs and keeping Windows updated greatly reduces this risk.',
    },
    disguise: {
      title: 'Signed and trusted',
      narration:
        'Part of the worm is signed with certificates stolen from two real manufacturers. Windows trusts it.',
      heading: 'Stolen certificates',
      body: 'A digital signature says “this company made it and nobody has changed it”. With stolen keys, the malware looked like legitimate software. It also hid its own files.',
      technical:
        'The drivers were signed with certificates from Realtek and later JMicron. Both were revoked in July 2010.',
      defense:
        'A valid signature does not mean something is safe. Signing keys belong in protected hardware.',
    },
    spread: {
      title: 'Finding a way',
      narration:
        'Once inside, it spreads through printers, shared folders, engineering projects and new USB sticks.',
      heading: 'Four zero-days',
      body: 'A zero-day is a flaw the vendor does not know about yet, so there is no patch. Using four at once had never been seen and pointed to a very well-resourced attacker.',
      technical:
        'Besides the shortcut flaw, it used one in the print spooler (MS10-061), two to gain privileges and an older, already fixed one (MS08-067). It updated itself between computers on the same network.',
      defense:
        'Segmenting the network and watching for odd behaviour helps even against flaws nobody knows about.',
    },
    world: {
      title: 'Loose in the world',
      narration:
        'The worm ends up far from its target: around 100,000 infected computers, most of them in Iran.',
      note: 'Lines are illustrative and do not show real routes. The counter is an animation.',
      heading: 'Collateral damage',
      body: 'A program that copies itself is hard to contain. That is what got it discovered: it showed up on computers that had nothing to do with Natanz.',
      technical:
        'Symantec counted about 100,000 computers as of 29 September 2010: close to 60% in Iran, 18% in Indonesia and 10% in India.',
    },
    target: {
      title: 'Are you my victim?',
      narration:
        'On every computer it asks very precise questions. If the installation does not match, it sabotages nothing.',
      note: 'Explanatory console: it summarises the checks; it is not real code.',
      heading: 'A precision weapon',
      body: 'Stuxnet only released its payload on one very specific setup: Siemens software, certain controllers and a particular kind of variable-speed motor.',
      technical:
        'It looked for frequency converters from two makers, Vacon (Finland) and Fararo Paya (Tehran), running within a very specific range. It watched for days before acting.',
      defense:
        'An attacker knowing a plant this well implies earlier reconnaissance. Blueprints and configurations are sensitive information.',
    },
    plc: {
      title: 'Inside the controller',
      narration:
        'Having found its target, it changes the controller’s instructions and hides the change from the engineers.',
      heading: 'The first PLC rootkit',
      body: 'The controller is what actually moves valves and motors. If an engineer asked to see its program, the infected computer showed the original version.',
      technical:
        'Stuxnet replaced the library Step 7 uses to talk to the PLC, so it could filter what was read and written.',
      defense:
        'Compare the controller’s real program with a reference copy from an independent, trusted computer.',
    },
    overpressure: {
      title: 'First sabotage: pressure',
      narration:
        'An early version records normal readings and replays them on screen while the real pressure climbs.',
      note: 'Early version of the attack. Relative values (100 = normal) and compressed timings.',
      heading: 'A film of normality',
      body: 'The controller recorded what the sensors measured and replayed it in a loop. In the control room everything looked fine, and no alarms went off, while valves closed and pressure grew.',
      technical:
        'According to Langner, 21 seconds of signals were recorded. The goal did not seem to be destroying the machines at once, but wearing them out without raising suspicion.',
      defense:
        'Measuring what matters with a second, independent system reveals that the main screen is lying.',
    },
    speed: {
      title: 'Second sabotage: speed',
      narration:
        'The 2009 version spins the centrifuges far above normal and, weeks later, brings them almost to a halt.',
      note: 'This second attack did not fake the readings, although it is often told that way. Timings heavily compressed.',
      heading: 'Speed up, slow down',
      body: 'Sharp changes in speed put the rotors through vibration and stress that can break them. It did this only occasionally, so the failures looked like bad luck.',
      technical:
        'The motor frequency went from 1,064 to 1,410 Hz for about 15 minutes. About 27 days later it dropped to 2 Hz and climbed back up.',
      defense:
        'Physical safety limits should live in the equipment itself, out of reach of the software that controls it.',
    },
    damage: {
      title: 'How much damage?',
      narration:
        'Between late 2009 and early 2010, Iran removes about a thousand centrifuges. The pattern fits Stuxnet.',
      note: 'This is an estimate based on inspections, not a confirmed figure.',
      heading: 'A number with asterisks',
      body: 'The ISIS institute, working from data of the UN nuclear agency, suggested Stuxnet could explain those replacements. Its authors warned that questions remained open.',
      technical:
        'About 1,000 IR-1 machines out of some 9,000 installed. Other possible causes have been pointed out, such as that model’s own unreliability.',
    },
    discovery: {
      title: 'Discovered',
      narration:
        'In June 2010 a small Belarusian company raises the alarm. Months later its purpose becomes clear.',
      heading: 'From odd virus to weapon',
      body: 'At first it looked like just another worm with a new trick. Analysis by several research teams revealed it was after industrial systems.',
      technical:
        'The oldest known sample of the worm dates from June 2009. VirusBlokAda reported it on 17 June 2010, and Microsoft released the shortcut fix on 2 August.',
      defense:
        'Sharing samples and indicators between companies and agencies made it possible to understand it and protect against it.',
    },
    attribution: {
      title: 'Who did it?',
      narration:
        'The press attributes it to the United States and Israel. No government has officially acknowledged it.',
      note: 'Attribution based on press investigations; there is no official acknowledgement.',
      heading: 'Operation Olympic Games',
      body: 'In 2012 the New York Times reported, citing anonymous sources, that it was part of a secret programme begun under George W. Bush and accelerated under Barack Obama, together with Israel.',
      technical:
        'The technical evidence shows a large and very well-informed team, but on its own it does not identify a country.',
    },
    defense: {
      title: 'What we learned',
      narration:
        'Isolation is not enough. Control what comes in, watch the controllers and measure in two ways.',
      heading: 'Defence in depth',
      body: 'No single measure would have guaranteed anything. Several layers together make an attack like this much harder to carry out and easier to spot.',
      technical:
        'There are now dedicated guides for industrial technology, such as NIST SP 800-82.',
      defense: 'Start with an inventory: you cannot protect a controller you do not know you have.',
    },
  },
  places: {
    natanz: 'Natanz',
    tehran: 'Tehran',
    vienna: 'Vienna (UN inspectors)',
    iran: 'Iran',
    indonesia: 'Indonesia',
    india: 'India',
    azerbaijan: 'Azerbaijan',
    pakistan: 'Pakistan',
  },
  nodes: {
    realtek: 'Realtek signature',
    jmicron: 'JMicron signature',
    driver: 'Fake driver',
    windows: 'Windows',
    usa: 'US (per press)',
    israel: 'Israel (per press)',
    weapon: 'Stuxnet',
    natanz: 'Natanz',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    plug: 'Someone plugs in a USB stick',
    browse: 'They open the folder to see what is inside',
    icon: 'Windows reads a shortcut to draw its icon…',
    flaw: 'Flaw: drawing the icon runs code',
    run: 'The worm is already in',
    noclick: 'Nobody opened a single file',
    siemens: 'Is there Siemens industrial software?',
    controller: 'Does it drive the kind of controller I want?',
    drives: 'Are those particular motors connected?',
    no: 'No match: do not sabotage, keep copying',
    yes: 'Match: target found',
  },
  progress: {
    match: 'Comparing the installation',
  },
  counters: {
    hosts: 'infected computers',
    replaced: 'centrifuges (estimate)',
  },
  control: {
    real: 'What happens in the machine hall',
    screen: 'What the operator sees',
    live: 'Live readings',
    looping: 'Recording replayed in a loop',
    pressure: {
      label: 'Pressure (100 = normal)',
      unit: '%',
    },
    speed: {
      label: 'Motor frequency',
      unit: 'Hz',
    },
  },
  milestones: {
    sample: 'Oldest known sample',
    found: 'VirusBlokAda raises the alarm',
    advisory: 'Microsoft advisory and first certificate revoked',
    patch: 'MS10-046 patch',
    analysis: 'Symantec publishes its analysis',
  },
  measures: {
    removable: 'Control sticks and laptops',
    allowlist: 'Approved programs only',
    contractors: 'Require security from suppliers',
    integrity: 'Verify controller programs',
    sensors: 'Independent sensors and alarms',
    segmentation: 'Separate and monitor networks',
  },
  ending: {
    stats: {
      zerodays: {
        value: '{{n, number}}',
        label: 'zero-day vulnerabilities',
      },
      hosts: {
        value: '~{{n, number}}',
        label: 'infected computers',
      },
      iran: {
        value: '~{{n, number}}%',
        label: 'of them in Iran',
      },
      centrifuges: {
        value: '~{{n, number}}',
        label: 'centrifuges replaced (estimate)',
      },
    },
    lessons: {
      physical: 'Software can break real machines.',
      airgap: 'Being off the internet is not being safe.',
      trust: 'Trusted signatures, screens and suppliers can also deceive.',
      escape: 'A digital weapon escapes, gets analysed and others learn from it.',
    },
    protections: {
      removable: 'Limit and check USB sticks and outside computers.',
      inventory: 'Keep an inventory of controllers, versions and connections.',
      allowlist: 'Let control computers run only what is approved.',
      integrity: 'Regularly compare controller logic with the reference copy.',
      sensors: 'Keep safeguards and measurements the control software cannot touch.',
      suppliers: 'Agree on and verify contractors’ and suppliers’ security.',
    },
  },
  flow: {
    web: {
      name: 'Internet',
      desc: 'No direct path to the plant.',
    },
    engineering: {
      name: 'Engineering computers',
      desc: 'Windows with Siemens Step 7 software, often laptops.',
    },
    plcs: {
      name: 'Controllers (PLC)',
      desc: 'Programmed from those machines.',
    },
    machines: {
      name: 'The machines',
      desc: 'The controllers move valves and motors.',
    },
  },
  docs: {
    third: {
      title: 'The most accepted view',
      stamp: 'Hypothesis',
      l1: 'It arrived through third parties with access to the plant.',
      l2: 'Symantec traced infections to five organizations.',
      l3: 'How it got in has not been confirmed.',
    },
    dutch: {
      title: 'Another version',
      stamp: 'Unconfirmed',
      l1: 'De Volkskrant (2024): an engineer recruited by Dutch intelligence.',
      l2: 'Per an anonymous source, he would have helped introduce it.',
      l3: 'Other experts doubt it.',
    },
  },
  cards: {
    zerodays: {
      kicker: 'Flaws the vendor did not know',
      main: '4',
      caption:
        'Using four “zero-days” at once was unheard of and a sign of a well-resourced attacker (the count is disputed).',
    },
  },
  layers: {
    engineer: {
      name: 'The engineer',
      desc: 'Asks to see the controller’s program.',
    },
    library: {
      name: 'The swapped library',
      desc: 'Filters what is read and written: it shows the original version.',
    },
    controller: {
      name: 'The controller',
      desc: 'Runs the modified program.',
    },
  },
};

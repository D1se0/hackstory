/** Texts for the extended version of Triton 2017. */
export const filmEn = {
  title: 'Triton 2017, in depth',
  subtitle: 'The full story of the attack on a plant’s safety systems',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, assessed and alleged are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: '2017',
      narration:
        'Two thousand and seventeen. In an industrial plant there are systems meant for one thing: preventing a catastrophe when everything else fails. This is the story of an attack that aimed right at them.',
      heading: 'Attacking the protector',
      body: 'Rarely has an attack tried to disable the last barrier.',
    },
    plant: {
      title: 'How an industrial plant works',
      narration:
        'A chemical plant or a refinery runs continuous processes: temperature, pressure and flows that must stay within limits. A control system adjusts them in real time. Engineers program it from engineering workstations. If that system fails, another layer comes into play, designed to protect people and the surroundings. Understanding these two layers, control and safety, is the key to why this case worried specialists so much.',
      heading: 'Two layers, two functions',
      body: 'A general explanation of industrial architecture.',
    },
    sis: {
      title: 'The last barrier',
      narration:
        'In an industrial plant, the control system runs the process. Above it, a safety instrumented system watches independently and, if something goes out of limits, brings the plant to a safe state or shuts it down. It is the layer that stops a fault becoming an accident.',
      note: 'Google/Mandiant (2017). Simplified diagram.',
      heading: 'A system for when everything fails',
      body: 'It is the layer that stops a fault becoming an accident.',
      technical:
        'Mandiant: a safety system is “an autonomous control system that independently monitors the status of the process under control”. If the process leaves safe limits, it tries to return it to a safe state or performs a safe shutdown.',
    },
    whosafe: {
      title: 'Who watches whom',
      narration:
        'Mandiant defines the safety system as an autonomous control system that independently monitors the state of the process. The key word is independent: it does not obey the normal control system, and so it can act even if that fails. If the process goes outside safe limits, it tries to return it to a safe state or performs a safe shutdown. Tampering with it is especially delicate, because it is the last thing between a fault and an accident.',
      heading: 'The last barrier',
      body: 'Being independent is what makes it valuable, and a target.',
    },
    shutdown: {
      title: 'June 2017',
      narration:
        'In June two thousand and seventeen, the safety system of a Middle East plant halted the facility. It looked like one more shutdown. Later investigations found something very different. In August there was another, and more systems tripped.',
      note: 'MIT Technology Review and CISA (2022).',
      heading: 'A shutdown that was not normal',
      body: 'In August there was another, and more systems tripped.',
      technical:
        'MIT Technology Review: the activity “triggered a response from a safety system in June 2017, which brought the plant to a halt”, and in August more systems tripped. Mandiant: the system initiated a safe shutdown when code between redundant units failed a validation check.',
    },
    victim: {
      title: 'Which plant?',
      narration:
        'No source identifies the victim with certainty. The press speaks of a petrochemical plant in Saudi Arabia; US authorities speak of a foreign refinery in the Middle East. Experts did not name it, to protect information sharing.',
      note: 'MIT Technology Review, CSO and CISA (2022). Location approximate.',
      heading: 'A nameless victim',
      body: 'Experts did not name it, to protect information sharing.',
      technical:
        'MIT Technology Review and CSO: a petrochemical plant in Saudi Arabia, per the incident responder; no source names the company. Mandiant (2017): “a critical infrastructure organization”, no location. CISA (2022): “a foreign oil refinery”.',
    },
    victim2: {
      title: 'The unnamed victim',
      narration:
        'A striking detail: the victim has never been officially identified. The press speaks of a Saudi petrochemical plant, according to the account of the response lead; CISA says only a foreign refinery. This discrepancy is kept as it is.',
      heading: 'No proper name',
      body: 'Press and CISA do not say the same, and it is flagged.',
    },
    access: {
      title: 'Months of patience',
      narration:
        'According to the sources, the attackers had been inside the corporate network for a while. Up to almost a year before reaching the workstation used to program the safety system. The office network and the safety network should not be the same. In practice: separate the safety network from the control and corporate ones.',
      note: 'Illustrative diagram. MIT Technology Review and CSO (FireEye, 2019). How is not explained.',
      heading: 'From the office to the plant',
      body: 'The office network and the safety network should not be the same.',
      technical:
        'MIT Technology Review: the intruders appear to have been inside the corporate network since 2014. CSO (FireEye): almost a year in the network before reaching the safety system’s engineering workstation.',
      defense: 'Separate the safety network from the control and corporate ones.',
    },
    framework: {
      title: 'A tool for safety systems',
      narration:
        'The program, known as Triton, Trisis or HatMan, was designed to interact with safety controllers of one specific brand. It was the first time anything like it had been seen. Attacking the last barrier is different from attacking the process. In practice: treat safety systems as a target, not only production ones.',
      note: 'Mandiant and Canada (alert AL17-015). The claim of being a first is the analysts’.',
      heading: 'Aiming at what protects',
      body: 'Attacking the last barrier is different from attacking the process.',
      technical:
        'Mandiant: “an attack framework built to interact with Triconex Safety Instrumented System controllers”. Canada (AL17-015): code “specifically crafted to compromise the operation of Schneider-Electric branded Triconex industrial safety controller devices”, also called TRITON, TRISIS and HatMan.',
      defense: 'Treat safety systems as a target, not only production ones.',
    },
    names: {
      title: 'One program, three names',
      narration:
        'The program has several names depending on who tells it. Mandiant describes it as an attack framework designed to interact with Triconex safety controllers. Canada’s alert calls it TRITON, TRISIS and HatMan, and says it was designed specifically to compromise the operation of Schneider Electric controllers. They are several names for the same thing, and it is worth knowing so as not to think they are different cases when reading reports from different firms.',
      heading: 'One case, several names',
      body: 'Each security firm names things in its own way.',
    },
    mistake: {
      title: 'A mistake gave them away',
      narration:
        'Analysts believe an attacker error made the safety system halt the plant, and that is how they were discovered. Their long-term goal may have been to cause physical damage. The attacker’s failure triggered precisely the protection they wanted to bypass. In practice: an unexpected shutdown deserves a full investigation, not just a restart.',
      note: 'Mandiant, MIT Technology Review and CSO. Explanatory console.',
      heading: 'The barrier worked',
      body: 'The attacker’s failure triggered precisely the protection they wanted to bypass.',
      technical:
        'Mandiant (moderate confidence): the attacker “inadvertently shut down operations while developing the ability to cause physical damage”. CSO: the attack “failed because an error made by the attackers triggered an emergency shutdown”. MIT: the worst case, hydrogen sulfide release or explosions, is not a finding.',
      defense: 'An unexpected shutdown deserves a full investigation, not just a restart.',
    },
    moderate: {
      title: 'What moderate confidence means',
      narration:
        'Mandiant says, with moderate confidence, that the attacker inadvertently shut down operations while developing the capability to cause physical damage. That expression matters: it is an assessment, not a proven fact. The aim of causing damage is a conclusion by analysts. And the worst possible scenario, a toxic gas release or explosions, cited by MIT, is not a finding: nobody says it was close to happening. Separating the assessed from the verified is part of rigour.',
      heading: 'Assessment versus fact',
      body: 'The worst case is not a finding.',
    },
    alert: {
      title: 'From shutdown to alert',
      narration:
        'Between the shutdowns and the analysis being published, six months passed. In two thousand and nineteen, FireEye reported a second, unnamed facility. Another unnamed target, with no further public detail. In practice: share what you discover with other operators: what happened to you may happen to them.',
      note: 'MIT Technology Review, Mandiant, CSO. June and August dates simplified to the first of the month.',
      heading: 'Timeline',
      body: 'Another unnamed target, with no further public detail.',
      technical:
        'June and August 2017: shutdowns (MIT). 14 Dec 2017: Mandiant analysis. 21 Dec 2017: Canada alert. 10 Apr 2019: CSO reports FireEye found “a second critical infrastructure facility”, unnamed.',
      defense:
        'Share what you discover with other operators: what happened to you may happen to them.',
    },
    second: {
      title: 'A second facility',
      narration:
        'In April two thousand and nineteen, CSO reported that FireEye found a second critical infrastructure facility, unnamed, which had been attacked with the same tools. That changes how the case reads: it was not an isolated incident, but a capability used more than once. But there are limits: the source is a single one, the facility is not identified and there are no details about the outcome. It is told with that caution.',
      heading: 'Not an isolated case',
      body: 'One source, with no name for the facility.',
    },
    attrib: {
      title: 'Who?',
      narration:
        'In two thousand and seventeen nobody attributed the attack. In two thousand and eighteen, FireEye linked a scientific institute in Moscow. In two thousand and twenty-two, the United States charged an employee of that institute. These are charges, without trial. Analysts added that they found no definitive proof the institute developed the program. In practice: when an attribution is official, still distinguish a charge from a conviction.',
      note: 'Mandiant, MIT Technology Review and CISA (2022). Explanatory console.',
      heading: 'An official attribution, without conviction',
      body: 'Analysts added that they found no definitive proof the institute developed the program.',
      technical:
        'Mandiant (2017): “we have not attributed the incident to a threat actor”. MIT: FireEye (2018) found an IP address registered to the Moscow institute, but “hadn’t found specific evidence proving definitively”. CISA (AA22-083A): US indictment (24 Mar 2022) of an institute employee for “attempt to access U.S. protected computer networks and to cause damage to an energy facility”. No Russian response appears in the texts read.',
      defense: 'When an attribution is official, still distinguish a charge from a conviction.',
    },
    indict: {
      title: 'An indictment is not a verdict',
      narration:
        'CISA records that, on the twenty-fourth of March two thousand and twenty-two, the United States charged an employee of the Moscow institute with attempting to access protected US networks and cause damage to an energy facility. It is an indictment: there is no trial. Of FireEye’s earlier attribution, based on an IP address registered to the institute, MIT says it found no conclusive evidence. No response from Russia appears in the texts read. And Mandiant, in two thousand and seventeen, did not attribute the incident.',
      heading: 'Three levels of certainty',
      body: 'The firm’s attribution, an indictment, and no trial.',
    },
    keyswitch: {
      title: 'A physical key',
      narration:
        'The controllers have a physical switch. Manufacturers recommend not leaving it in program mode except during scheduled work, and keeping the safety network isolated. A physical switch is not changed from the internet. In practice: check today which position your safety controllers’ keys are in.',
      note: 'Mandiant and Canada (Schneider guidance).',
      heading: 'The barrier that is not software',
      body: 'A physical switch is not changed from the internet.',
      technical:
        'Mandiant: “on Triconex controllers, keys should not be left in the PROGRAM mode other than during scheduled programming events”. Canada (Schneider guidance): safety networks isolated using zones and conduits per IEC 62443; controllers should never be left in “Program” mode; an alarm at the operator station if they are.',
      defense: 'Check today which position your safety controllers’ keys are in.',
    },
    keys: {
      title: 'The physical key',
      narration:
        'A surprisingly simple measure is the physical key. Mandiant says that on Triconex controllers the keys must not be left in program mode except during scheduled work. Schneider’s guidance cited by Canada adds that an alarm should sound at the operator station if they are. It is a barrier that does not depend on software: someone has to turn something by hand. That is the underlying idea: some defences must be physical.',
      heading: 'A defence that is not code',
      body: 'Some barriers must depend on a person.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Isolate the safety network, watch the key position, protect engineering workstations, monitor industrial traffic, require strong authentication and share what is learned. Most come from Mandiant, Schneider and CISA. In practice: ask who can reach your plant’s safety network from the office.',
      heading: 'Recommendations from the sources',
      body: 'Most come from Mandiant, Schneider and CISA.',
      technical:
        'Mandiant: segregate safety networks, engineering workstations without dual connections, physical keys, application whitelisting and traffic monitoring. CISA (2022): segment IT from industrial systems, multi-factor authentication for remote access and intrusion detection.',
      defense: 'Ask who can reach your plant’s safety network from the office.',
    },
    measures: {
      title: 'Mandiant’s and CISA’s measures',
      narration:
        'Mandiant recommends separating safety networks from others, avoiding dual-homed engineering workstations, using physical keys, application allow lists and monitoring traffic. CISA, in two thousand and twenty-two, adds segmenting information-technology systems from industrial ones, multi-factor authentication on remote access and intrusion detection. None is sophisticated. The hard part is applying them well and maintaining them for decades in plants that cannot be stopped.',
      heading: 'The basics, maintained',
      body: 'Doing the simple things well prevents most problems.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The case left four lessons. Attacking the safety system is attacking the last barrier. An attacker mistake triggered the protection and gave them away. Neither the victim nor the origin is confirmed by the sources. And the two thousand and twenty-two indictment is just that: a charge, without trial.',
      heading: 'Defence in layers',
      body: 'Isolate the safety network, watch the physical keys and share what is discovered.',
      defense: 'Review who can reach your industrial safety network from the office.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    err1: 'An attacker mistake triggers the protection',
    err2: 'The safety system halts the plant',
    err3: 'That is how the intrusion is found',
    none: '2017: nobody attributes the attack (Mandiant)',
    inst: '2018: FireEye links a Moscow scientific institute',
    indict: '24 March 2022: the US charges an institute employee',
    unproven: 'A charge, without trial; no Russian response in the texts read',
    x_whosafe_1: 'Mandiant: an autonomous system that independently monitors',
    x_whosafe_2: 'If the process leaves limits: returns it to a safe state',
    x_whosafe_3: 'Or performs a safe shutdown',
    x_whosafe_4: 'It is the last thing between a fault and an accident',
    x_names_1: 'Mandiant: attack framework for Triconex controllers',
    x_names_2: 'Canada (AL17-015): TRITON, TRISIS and HatMan',
    x_names_3: 'Designed for Schneider Electric controllers',
    x_names_4: 'Same case: different names per firm',
    x_moderate_1: 'Moderate confidence: it is an assessment',
    x_moderate_2: 'Aim of causing physical damage: analysts’ conclusion',
    x_moderate_3: 'Worst case (MIT): not a finding',
    x_moderate_4: 'Separate the assessed from the verified',
    x_second_1: 'June and August 2017: shutdowns (MIT)',
    x_second_2: '14 December 2017: Mandiant analysis',
    x_second_3: '21 December 2017: Canada’s alert',
    x_second_4: '10 April 2019: CSO, a second unnamed facility',
    x_victim2_1: 'Press: Saudi petrochemical plant (response lead’s account)',
    x_victim2_2: 'CISA: “foreign refinery”',
    x_victim2_3: 'No official victim name',
    x_victim2_4: 'The discrepancy is kept unresolved',
    x_indict_1: '2017, Mandiant: did not attribute the incident',
    x_indict_2: '2018, FireEye: an institute IP, no conclusive evidence (MIT)',
    x_indict_3: '24 March 2022: US indictment of an employee',
    x_indict_4: 'No trial; no response from Russia in the texts read',
    x_keys_1: 'Keys out of program mode, except scheduled work',
    x_keys_2: 'Alarm at the operator station if they are',
    x_keys_3: 'Physical barrier: someone must turn it',
    x_keys_4: 'It does not depend on software',
    x_measures_1: 'Safety networks separated from others',
    x_measures_2: 'Engineering workstations without dual connection',
    x_measures_3: 'Allow lists and traffic monitoring',
    x_measures_4: 'CISA: segment IT/industrial, multi-factor, detection',
  },
  layers: {
    process: {
      name: 'The process',
      desc: 'What the plant produces.',
    },
    control: {
      name: 'Control system',
      desc: 'Operates it day to day.',
    },
    safety: {
      name: 'Safety system',
      desc: 'Independent: brings the plant to a safe state.',
    },
    physical: {
      name: 'Physical protections',
      desc: 'Valves and barriers that do not rely on software.',
    },
    barrierit: {
      name: 'Isolation',
      desc: 'Separate safety network.',
    },
    mistakeit: {
      name: 'Physical key',
      desc: 'Out of program mode.',
    },
    unnamedit: {
      name: 'Monitoring',
      desc: 'Of industrial traffic.',
    },
    chargeit: {
      name: 'Sharing',
      desc: 'Share what is discovered.',
    },
  },
  flow: {
    corp: {
      name: 'Corporate network',
      desc: 'With intruders for a long time.',
    },
    workstation: {
      name: 'Engineering workstation',
      desc: 'Where the safety system is programmed.',
    },
    sis: {
      name: 'Safety system',
      desc: 'The final target.',
    },
  },
  places: {
    gulf: 'Middle East',
  },
  cards: {
    shutdown: {
      kicker: 'Middle East plant',
      main: 'June 2017',
      caption: 'A shutdown that looked like any other.',
    },
    plant: {
      kicker: 'Two layers',
      main: 'One runs the process; the other stops it if it is dangerous',
      caption: 'A general explanation of industrial architecture.',
    },
    intro: {
      kicker: 'Triton',
      main: '2017',
      caption: 'An attack on the last safety barrier.',
    },
  },
  docs: {
    tool: {
      title: 'The tool',
      stamp: 'Mandiant',
      l1: 'Attack framework for safety controllers.',
      l2: 'Called Triton, Trisis or HatMan.',
      l3: 'For one specific brand.',
    },
    goal: {
      title: 'The goal',
      stamp: 'Mandiant · MIT',
      l1: 'Ability to cause physical damage (moderate confidence).',
      l2: 'Worst case: toxic gas release or explosion.',
      l3: 'Not a finding.',
    },
    keys: {
      title: 'The key',
      stamp: 'Mandiant',
      l1: 'A physical switch on each controller.',
      l2: 'Do not leave it in program mode.',
      l3: 'Alarm if it is.',
    },
    segment: {
      title: 'Segmentation',
      stamp: 'Schneider',
      l1: 'Isolated safety networks.',
      l2: 'Zones and conduits (IEC 62443).',
      l3: 'No access from the office.',
    },
  },
  milestones: {
    june: 'June 2017: the first shutdown',
    august: 'August 2017: another shutdown',
    dec: '14 December 2017: Mandiant analysis',
    second: '10 April 2019: a second facility, unnamed',
  },
  measures: {
    segregate: 'Isolate the safety network',
    key: 'Watch the physical key',
    workstation: 'Protect engineering workstations',
    monitor: 'Monitor industrial traffic',
    mfa: 'Strong authentication',
    share: 'Share what is learned',
  },
  ending: {
    stats: {
      months: {
        value: '{{n, number}}',
        label: 'shutdowns in 2017 (June and August)',
      },
      since: {
        value: '{{n}}',
        label: 'year since which, per MIT, they were in the corporate network',
      },
      second: {
        value: '{{n, number}}',
        label: 'known facilities affected (the second, unnamed)',
      },
      rewards: {
        value: '${{n, number}}M',
        label: 'US reward offered (CISA, 2022)',
      },
    },
    lessons: {
      barrier: 'Attacking the safety system is attacking the last barrier.',
      mistake: 'An attacker mistake triggered the protection and gave them away.',
      unnamed: 'Neither the victim nor the origin is confirmed by the sources.',
      charge: 'The 2022 indictment is just that: a charge, without trial.',
    },
    protections: {
      segregate: 'Isolate the safety network from control and corporate ones.',
      key: 'Keep controllers out of program mode.',
      workstation: 'Protect engineering workstations.',
      monitor: 'Monitor industrial traffic.',
      mfa: 'Require strong authentication on remote access.',
      share: 'Share what you discover with other operators.',
    },
  },
};

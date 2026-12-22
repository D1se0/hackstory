/** Texts for the extended version of Kaseya 2021. */
export const filmEn = {
  title: 'Kaseya 2021, in depth',
  subtitle: 'The full story of the ransomware delivered through IT providers',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, charged and disputed are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: 'July 2021',
      narration:
        'July two thousand and twenty-one. Many small businesses depend on an IT provider that takes care of everything. This is the story of what happened when the tool that provider used to manage its customers became the way in for ransomware.',
      heading: 'The shared link',
      body: 'The convenience of delegating makes the provider a valuable target.',
    },
    trust: {
      title: 'A chain of trust',
      narration:
        'Many small businesses do not run their own IT: they outsource it to managed service providers. Those providers use remote management tools, such as Kaseya VSA, with administrator permissions over their customers. If the provider’s tool falls, the provider’s customers fall.',
      note: 'CyberScoop and ITPro. Simplified diagram.',
      heading: 'A permission that is inherited',
      body: 'If the provider’s tool falls, the provider’s customers fall.',
      technical:
        'CyberScoop: Kaseya VSA is a platform “used by managed service providers” (MSPs), who hold administration privileges with their clients. ITPro: a key function is pushing software and automated IT tasks, which made it a route to the customers of Kaseya’s customers.',
      defense: 'Ask your IT provider what tools it uses and how it protects them.',
    },
    friday: {
      title: 'Friday, 2 July 2021',
      narration:
        'On the second of July two thousand and twenty-one, just before the US Fourth of July holiday weekend, systems at companies in many countries begin to be encrypted. A long weekend reduces the staff available to respond.',
      note: 'CISA, Rapid7 and CyberScoop.',
      heading: 'The worst moment to get help',
      body: 'A long weekend reduces the staff available to respond.',
      technical:
        'CISA: since 2 July 2021 it has been responding, with the FBI, to the attack. Rapid7: its detections began “on Friday, July 2, 2021”. CyberScoop: the attack occurred just before the Fourth of July weekend.',
    },
    spread: {
      title: 'From provider to customer',
      narration:
        'A vulnerability in Kaseya VSA’s on-premises software made it possible to reach providers and, through them, their customers. It is a supply chain attack. Whoever trusts a provider inherits its risks.',
      note: 'Illustrative diagram. CISA and Rapid7. The technique is not explained.',
      heading: 'One point, many victims',
      body: 'Whoever trusts a provider inherits its risks.',
      technical:
        'CISA: the attack leveraged “a vulnerability in the software of Kaseya VSA on-premises products” against providers and their customers. Rapid7: “evidence points to a supply chain attack targeting Kaseya VSA patch management and monitoring software”.',
      defense: 'Limit what a management tool can do at each customer.',
    },
    shutdown: {
      title: 'Switching off to stop it',
      narration:
        'Kaseya shut down its cloud servers and recommended customers with their own servers shut down theirs. On the eleventh of July it began restoring services and released a patch. Shutting down the service slowed the damage, but left customers without remote management.',
      note: 'CISA. Explanatory console.',
      heading: 'Cutting before it spreads',
      body: 'Shutting down the service slowed the damage, but left customers without remote management.',
      technical:
        'CISA: “On July 2, 2021, Kaseya shut down their SaaS servers and recommended Kaseya VSA customers shutdown their on-premises VSA servers”; “On July 11, 2021, Kaseya began the restoration of their SaaS servers and released a patch for on-premise VSA servers”. Kaseya said there was no evidence SaaS customers were compromised.',
      defense: 'Prepare a plan to shut down management tools without being left blind.',
    },
    numbers: {
      title: 'How many?',
      narration:
        'Kaseya said fewer than sixty of its customers were compromised directly and fewer than fifteen hundred businesses suffered the knock-on impact. Other sources spoke of more. When the victim is the chain, counting is hard.',
      note: 'Kaseya (via Rapid7), CyberScoop, Bloomberg and TechCrunch. Figures differ.',
      heading: 'One figure, several sources',
      body: 'When the victim is the chain, counting is hard.',
      technical:
        'Kaseya (6 Jul, via Rapid7): fewer than 60 direct customers and fewer than 1,500 downstream businesses. CyberScoop: Kaseya, 800 to 1,500; Huntress, closer to 2,000; Sophos, 145 US victims. Bloomberg: over 1,000 organisations in 11 countries. Incident responders: thousands across over 18 countries.',
    },
    ransom: {
      title: 'Seventy million',
      narration:
        'The criminals offered a single key to decrypt every victim’s systems in exchange for seventy million dollars. Offering one key to all victims was unusual because of the amount.',
      note: 'Simplified recreation: it includes no amounts from the real note, addresses or contact details.',
      heading: 'One price for all victims',
      body: 'Offering one key to all victims was unusual because of the amount.',
      technical:
        'Rapid7 (citing AP): REvil offered a “blanket decryption for all victims” in exchange for $70 million. TechCrunch: the attack “carried a ransom demand of $70 million”.',
      defense:
        'Before paying, consult the authorities; paying does not guarantee getting the data back.',
    },
    key: {
      title: 'A key from a third party',
      narration:
        'In late July, Kaseya said it had obtained a decryption key from a trusted third party and was distributing it to those affected. It declined to say whether it had paid. Emsisoft confirmed the key worked.',
      note: 'CyberScoop and ITPro.',
      heading: 'A key without explanation',
      body: 'Emsisoft confirmed the key worked.',
      technical:
        'CyberScoop (22 Jul): Kaseya obtained a key for “hundreds of victims” from a “trusted third party” and its spokesperson declined to say whether it paid. ITPro (23 Jul): it “didn’t reveal... whether any money changed hands”; Emsisoft confirmed the key works.',
      defense: 'Decryptors are a last resort, not a plan.',
    },
    revil: {
      title: 'The group vanishes',
      narration:
        'About ten days later, the REvil group disappeared from the internet. In November, the United States charged two people over its attacks. These are charges, without trial in the sources read. The United States and Russia said they did not know why the group went dark.',
      note: 'ITPro, CyberScoop and TechCrunch. The Justice Department release could not be read. Explanatory console.',
      heading: 'Attribution and justice, in part',
      body: 'The United States and Russia said they did not know why the group went dark.',
      technical:
        'ITPro: REvil “vanished from the internet” about ten days later, with theories of internal fallout, law enforcement action or an exit scam. CyberScoop: the White House did not formally pin the attack on REvil; the US and Russia said they did not know why it went dark. TechCrunch (8 Nov 2021): a 22-year-old Ukrainian, arrested in Poland, and a Russian were charged; $6.1 million was seized; the State Department offers up to $10 and $5 million. All are charges.',
      defense: 'Tell a charge from a conviction.',
    },
    timeline: {
      title: 'Four months',
      narration:
        'From the attack to the charges, a little over four months passed. Technical recovery was much faster than the judicial one.',
      note: 'CISA, CyberScoop and TechCrunch.',
      heading: 'Timeline',
      body: 'Technical recovery was much faster than the judicial one.',
      technical:
        '2 Jul 2021: attack and shutdown. 11 Jul: restoration and patch (CISA). 22 Jul: key from a third party (CyberScoop). 8 Nov: charges (TechCrunch).',
      defense: 'Rehearse how you would restore your systems in a week.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Isolated backups, multi-factor authentication on every account, least privilege, provider accounts outside administrator groups, a dedicated private network and preserved logs. Almost all of it is basic; the hard part is requiring it of providers too.',
      heading: 'What CISA recommends',
      body: 'Almost all of it is basic; the hard part is requiring it of providers too.',
      technical:
        'CISA: backups “up to date and air-gapped from the network”; multi-factor authentication “on every account”; least privilege on admin accounts. For providers: accounts out of administrator groups, a dedicated VPN, verify and disable service-provider accounts when unused, and preserve logs.',
      defense: 'Ask your IT provider to explain how it protects itself.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The attack left four lessons. Whoever trusts a provider inherits its risks. A Friday before a holiday weekend reduces response capacity. The key came from a third party, with no knowing whether money changed hands. And the two thousand and twenty-one charges are not convictions.',
      heading: 'Defence in layers',
      body: 'Isolated backups, strong authentication, least privilege and providers that protect themselves.',
      defense: 'Ask your IT provider for a written plan for a crisis weekend.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    shut1: '2 July 2021: Kaseya shuts down its cloud servers',
    shut2: 'It recommends customers with their own servers shut down theirs',
    shut3: '11 July: restoration begins',
    shut4: 'A patch is released for on-premises servers',
    dark: 'REvil vanishes from the internet, about ten days later',
    deny: 'The US and Russia say they do not know why',
    charges: '8 November 2021: the US charges two people',
    trial: 'These are charges: no trial in the sources read',
  },
  ransom: {
    title: 'Your systems are encrypted!',
    body: 'If you want them back, you must pay in bitcoin. (Re-enactment: this screen does nothing and includes no real amounts or addresses.)',
    pay: 'Bitcoin payment (re-enactment)',
  },
  layers: {
    customers: {
      name: 'The provider’s customers',
      desc: 'Small businesses that outsource their IT.',
    },
    msp: {
      name: 'Managed service provider',
      desc: 'With administrator permissions over its customers.',
    },
    vsa: {
      name: 'Remote management tool',
      desc: 'Pushes software and tasks remotely.',
    },
    vendor: {
      name: 'The tool’s maker',
      desc: 'Its flaw reaches the whole chain.',
    },
    chainit: {
      name: 'Providers',
      desc: 'That protect themselves.',
    },
    weekendit: {
      name: 'Response',
      desc: 'Also on weekends.',
    },
    keyit: {
      name: 'Backups',
      desc: 'Isolated and tested.',
    },
    chargeit: {
      name: 'Caution',
      desc: 'With charges and attributions.',
    },
  },
  nodes: {
    vendor: 'Compromised software',
    msp1: 'Provider A',
    msp2: 'Provider B',
    c1: 'Customer',
    c2: 'Customer',
    c3: 'Customer',
    c4: 'Customer',
  },
  cards: {
    friday: {
      kicker: 'Eve of 4 July',
      main: '2 July 2021',
      caption: 'A Friday, before a holiday weekend.',
    },
    numbers: {
      kicker: 'Businesses affected (Kaseya)',
      main: '<1,500',
      caption: 'Other sources speak of more; figures differ.',
    },
    intro: {
      kicker: 'Kaseya',
      main: 'July 2021',
      caption: 'A management tool as the way in.',
    },
  },
  docs: {
    third: {
      title: 'The key',
      stamp: 'CyberScoop',
      l1: 'From a “trusted third party”.',
      l2: 'For hundreds of victims.',
      l3: 'Emsisoft confirmed it works.',
    },
    unknown: {
      title: 'What was not said',
      stamp: 'ITPro',
      l1: 'Where it came from.',
      l2: 'Whether money changed hands.',
      l3: 'Kaseya did not explain.',
    },
  },
  milestones: {
    attack: '2 July 2021: the attack',
    patch: '11 July: restoration and patch',
    key: '22 July: key from a third party',
    charges: '8 November: US charges',
  },
  measures: {
    detect: 'Detection tool',
    backups: 'Isolated backups',
    mfa: 'Multi-factor on every account',
    least: 'Least privilege',
    msp: 'Controlled provider accounts',
    logs: 'Preserve logs',
  },
  ending: {
    stats: {
      direct: {
        value: '<{{n, number}}',
        label: 'direct customers compromised (Kaseya)',
      },
      downstream: {
        value: '<{{n, number}}',
        label: 'downstream businesses affected (Kaseya)',
      },
      ransom: {
        value: '${{n, number}}M',
        label: 'demanded for a key for all victims',
      },
      days: {
        value: '{{n, number}}',
        label: 'days from the attack to restoration and patch',
      },
    },
    lessons: {
      chain: 'Whoever trusts a provider inherits its risks.',
      weekend: 'A Friday before a holiday weekend reduces response capacity.',
      key: 'The key came from a third party, with no knowing whether money changed hands.',
      charge: 'The 2021 charges are not convictions.',
    },
    protections: {
      detect: 'Use the detection tools the vendor publishes.',
      backups: 'Keep isolated, tested backups.',
      mfa: 'Require multi-factor authentication on every account.',
      least: 'Apply least privilege.',
      msp: 'Control provider accounts and their access.',
      logs: 'Preserve logs.',
    },
  },
};

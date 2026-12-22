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
    msp: {
      title: 'What a managed service provider is',
      narration:
        'Many small companies have no IT team of their own. They hire a managed service provider, which looks after their computers from outside. To do so, the provider needs administrator privileges over its customers’ machines. That trust is useful, but it concentrates risk: whoever gets control of the provider’s tools can reach all its customers at once. It is exactly the kind of single point of failure this case brought into view.',
      heading: 'An intermediary with keys to many houses',
      body: 'A general explanation of the business model.',
    },
    trust: {
      title: 'A chain of trust',
      narration:
        'Many small businesses do not run their own IT: they outsource it to managed service providers. Those providers use remote management tools, such as Kaseya VSA, with administrator permissions over their customers. If the provider’s tool falls, the provider’s customers fall. In practice: ask your IT provider what tools it uses and how it protects them.',
      note: 'CyberScoop and ITPro. Simplified diagram.',
      heading: 'A permission that is inherited',
      body: 'If the provider’s tool falls, the provider’s customers fall.',
      technical:
        'CyberScoop: Kaseya VSA is a platform “used by managed service providers” (MSPs), who hold administration privileges with their clients. ITPro: a key function is pushing software and automated IT tasks, which made it a route to the customers of Kaseya’s customers.',
      defense: 'Ask your IT provider what tools it uses and how it protects them.',
    },
    vsa: {
      title: 'What Kaseya VSA does',
      narration:
        'CyberScoop describes Kaseya VSA as a platform used by managed service providers. ITPro explains that a key function is installing software and automated IT tasks on machines. It is a tool designed to administer many computers from one place, and that is why it is so powerful. That same capability made it, according to ITPro, a route to Kaseya’s customers’ customers. How it was abused is not explained here.',
      heading: 'A powerful tool',
      body: 'The technique is not described.',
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
    holiday: {
      title: 'A Friday before a long weekend',
      narration:
        'Rapid7 says its detections began on Friday the second of July two thousand and twenty-one. CISA, for its part, has been responding alongside the FBI since that same day. CyberScoop notes it happened just before the US Fourth of July weekend. A holiday weekend usually means fewer people watching in companies. The sources read do not say the date was chosen for that reason, and it is not asserted here.',
      heading: 'A delicate moment',
      body: 'The sources do not say the date was chosen on purpose.',
    },
    spread: {
      title: 'From provider to customer',
      narration:
        'A vulnerability in Kaseya VSA’s on-premises software made it possible to reach providers and, through them, their customers. It is a supply chain attack. Whoever trusts a provider inherits its risks. In practice: limit what a management tool can do at each customer.',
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
        'Kaseya shut down its cloud servers and recommended customers with their own servers shut down theirs. On the eleventh of July it began restoring services and released a patch. Shutting down the service slowed the damage, but left customers without remote management. In practice: prepare a plan to shut down management tools without being left blind.',
      note: 'CISA. Explanatory console.',
      heading: 'Cutting before it spreads',
      body: 'Shutting down the service slowed the damage, but left customers without remote management.',
      technical:
        'CISA: “On July 2, 2021, Kaseya shut down their SaaS servers and recommended Kaseya VSA customers shutdown their on-premises VSA servers”; “On July 11, 2021, Kaseya began the restoration of their SaaS servers and released a patch for on-premise VSA servers”. Kaseya said there was no evidence SaaS customers were compromised.',
      defense: 'Prepare a plan to shut down management tools without being left blind.',
    },
    shutdown2: {
      title: 'Shutting down to contain',
      narration:
        'The containment decision was drastic. According to CISA, on the second of July Kaseya shut down its software-as-a-service servers and advised customers to shut down their on-premises servers. It meant stopping the tool to stop the damage, even at the cost of leaving customers without it. On the eleventh of July restoration of the cloud servers began and a patch was released for on-premises ones. Kaseya said there was no evidence that customers of its cloud service were compromised.',
      heading: 'Stopping the tool',
      body: 'Nine days between the shutdown and the restoration.',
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
    count: {
      title: 'Counting victims is hard',
      narration:
        'The affected figures do not match. Kaseya said on the sixth of July that fewer than sixty direct customers and fewer than fifteen hundred downstream companies were affected. CyberScoop records that Kaseya spoke of between eight hundred and fifteen hundred, Huntress of nearly two thousand, and Sophos of one hundred and forty-five victims in the United States. Bloomberg spoke of more than a thousand organisations in eleven countries, and incident responders, of thousands in more than eighteen countries. They are marked as discrepant.',
      heading: 'Figures that do not match',
      body: 'Each source counts in a different way.',
    },
    ransom: {
      title: 'Seventy million',
      narration:
        'The criminals offered a single key to decrypt every victim’s systems in exchange for seventy million dollars. Offering one key to all victims was unusual because of the amount. In practice: before paying, consult the authorities; paying does not guarantee getting the data back.',
      note: 'Simplified recreation: it includes no amounts from the real note, addresses or contact details.',
      heading: 'One price for all victims',
      body: 'Offering one key to all victims was unusual because of the amount.',
      technical:
        'Rapid7 (citing AP): REvil offered a “blanket decryption for all victims” in exchange for $70 million. TechCrunch: the attack “carried a ransom demand of $70 million”.',
      defense:
        'Before paying, consult the authorities; paying does not guarantee getting the data back.',
    },
    seventy: {
      title: 'A single demand',
      narration:
        'The attackers demanded seventy million dollars in exchange for a key that would work for all victims. It is a different form of ransomware: instead of negotiating victim by victim, a single demand for all. It was an uncommon scale, and the reason the case was followed so closely. What happened next with the key is told in the next step, with due caution.',
      heading: 'A ransom at scale',
      body: 'One key for all victims.',
    },
    key: {
      title: 'A key from a third party',
      narration:
        'In late July, Kaseya said it had obtained a decryption key from a trusted third party and was distributing it to those affected. It declined to say whether it had paid. Emsisoft confirmed the key worked. In practice: decryptors are a last resort, not a plan.',
      note: 'CyberScoop and ITPro.',
      heading: 'A key without explanation',
      body: 'Emsisoft confirmed the key worked.',
      technical:
        'CyberScoop (22 Jul): Kaseya obtained a key for “hundreds of victims” from a “trusted third party” and its spokesperson declined to say whether it paid. ITPro (23 Jul): it “didn’t reveal... whether any money changed hands”; Emsisoft confirmed the key works.',
      defense: 'Decryptors are a last resort, not a plan.',
    },
    keyq: {
      title: 'A key from a third party',
      narration:
        'CyberScoop reports that, on the twenty-second of July, Kaseya obtained a key for hundreds of victims from a trusted third party, and its spokesperson would not say whether it paid. ITPro adds that it did not reveal where it came from or whether money was involved. Emsisoft confirmed the key worked. One must be precise: it is not asserted that Kaseya paid, nor that it denied it; it simply did not say.',
      heading: 'What was not said',
      body: 'Whether there was a payment is unknown.',
    },
    revil: {
      title: 'The group vanishes',
      narration:
        'About ten days later, the REvil group disappeared from the internet. In November, the United States charged two people over its attacks. These are charges, without trial in the sources read. The United States and Russia said they did not know why the group went dark. In practice: tell a charge from a conviction.',
      note: 'ITPro, CyberScoop and TechCrunch. The Justice Department release could not be read. Explanatory console.',
      heading: 'Attribution and justice, in part',
      body: 'The United States and Russia said they did not know why the group went dark.',
      technical:
        'ITPro: REvil “vanished from the internet” about ten days later, with theories of internal fallout, law enforcement action or an exit scam. CyberScoop: the White House did not formally pin the attack on REvil; the US and Russia said they did not know why it went dark. TechCrunch (8 Nov 2021): a 22-year-old Ukrainian, arrested in Poland, and a Russian were charged; $6.1 million was seized; the State Department offers up to $10 and $5 million. All are charges.',
      defense: 'Tell a charge from a conviction.',
    },
    vanish: {
      title: 'An unexplained disappearance',
      narration:
        'ITPro reports that REvil vanished from the internet about ten days later, with theories of internal problems, police action or an exit scam. CyberScoop adds that the White House did not formally attribute the attack to REvil, and that the United States and Russia said they did not know why it went dark. On the eighth of November two thousand and twenty-one, according to TechCrunch, a twenty-two-year-old Ukrainian, arrested in Poland, and a Russian were charged; these are charges, without trial, and are not named.',
      heading: 'Theories, not facts',
      body: 'Charges are not convictions.',
    },
    timeline: {
      title: 'Four months',
      narration:
        'From the attack to the charges, a little over four months passed. Technical recovery was much faster than the judicial one. In practice: rehearse how you would restore your systems in a week.',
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
        'Isolated backups, multi-factor authentication on every account, least privilege, provider accounts outside administrator groups, a dedicated private network and preserved logs. Almost all of it is basic; the hard part is requiring it of providers too. In practice: ask your IT provider to explain how it protects itself.',
      heading: 'What CISA recommends',
      body: 'Almost all of it is basic; the hard part is requiring it of providers too.',
      technical:
        'CISA: backups “up to date and air-gapped from the network”; multi-factor authentication “on every account”; least privilege on admin accounts. For providers: accounts out of administrator groups, a dedicated VPN, verify and disable service-provider accounts when unused, and preserve logs.',
      defense: 'Ask your IT provider to explain how it protects itself.',
    },
    providers: {
      title: 'Measures for companies and providers',
      narration:
        'CISA recommends up-to-date backups isolated from the network, multi-factor authentication on every account and least privilege on administrator accounts. For managed service providers it adds: accounts outside administrator groups, a dedicated VPN, verifying and disabling service accounts when not in use, and keeping logs. These are measures applicable to any organisation that depends on a third party with access to its systems.',
      heading: 'Trusting, but limiting',
      body: 'A CISA list, applicable to customers and providers.',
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
    x_vsa_1: 'Platform used by managed service providers',
    x_vsa_2: 'Installs software and automated tasks (ITPro)',
    x_vsa_3: 'Administers many machines from one place',
    x_vsa_4: 'A route to customers’ customers',
    x_holiday_1: 'Friday 2 July 2021: first detections (Rapid7)',
    x_holiday_2: 'That day: CISA and the FBI begin responding',
    x_holiday_3: 'Just before the 4 July weekend (CyberScoop)',
    x_holiday_4: 'It is not asserted that it was on purpose',
    x_shutdown2_1: '2 July: Kaseya shuts down its cloud servers',
    x_shutdown2_2: 'Advises shutting down on-premises servers',
    x_shutdown2_3: '11 July: restoration begins and a patch is released',
    x_shutdown2_4: 'No evidence of cloud-customer compromise (Kaseya)',
    x_count_1: 'Kaseya (6 Jul): <60 direct customers and <1,500 downstream',
    x_count_2: 'CyberScoop: Kaseya 800–1,500; Huntress ~2,000; Sophos 145 in the US',
    x_count_3: 'Bloomberg: >1,000 organisations in 11 countries',
    x_count_4: 'Incident responders: thousands in >18 countries',
    x_keyq_1: '22 July: Kaseya obtains a key from a trusted third party',
    x_keyq_2: 'The spokesperson would not say whether it paid (CyberScoop)',
    x_keyq_3: 'Emsisoft confirms the key works',
    x_keyq_4: 'Neither payment nor denial is asserted',
    x_vanish_1: 'ITPro: REvil “vanished from the internet” about ten days later',
    x_vanish_2: 'Theories: internal problems, police action or an exit scam',
    x_vanish_3: 'White House: no formal attribution to REvil (CyberScoop)',
    x_vanish_4: '8 Nov 2021: two charged (TechCrunch); no trial, not named',
    x_providers_1: 'Up-to-date backups isolated from the network',
    x_providers_2: 'Multi-factor on every account; least privilege',
    x_providers_3: 'Providers: dedicated VPN and accounts outside admin groups',
    x_providers_4: 'Disable unused service accounts; keep logs',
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
    msp: {
      kicker: 'A key idea',
      main: 'Whoever controls the provider reaches all its customers',
      caption: 'A general explanation of the managed-services model.',
    },
    seventy: {
      kicker: 'Demanded for a key for all victims',
      main: '$70M',
      caption: 'A single demand, instead of negotiating victim by victim.',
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

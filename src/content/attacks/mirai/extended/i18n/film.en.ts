/** Texts for the extended version of Mirai. */
export const filmEn = {
  title: 'Mirai, in depth',
  subtitle: 'The full story of the army of cameras and routers that took down half the internet',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is confirmed, reported and disputed is told apart on screen. The images are diagrams; there is no code or real commands.',
  steps: {
    summer: {
      title: 'Summer 2016',
      narration:
        'Summer of two thousand and sixteen. In homes and businesses there are cameras, video recorders and routers connected to the internet that almost nobody watches. Within weeks, hundreds of thousands of them will obey the same orders without their owners knowing, and one of the biggest attacks in history will knock half the internet offline. This is the story of Mirai.',
      heading: 'Devices nobody looks at',
      body: 'They are small, cheap and installed to be forgotten. That, precisely, is what made them so useful to an attacker.',
    },
    things: {
      title: 'Connected things',
      narration:
        'In two thousand and sixteen there are cameras, video recorders and routers connected to the internet in homes and businesses. They are devices installed and forgotten: they have no screen, nobody updates them and many still use the password they left the factory with. Each looks harmless. Together, they are an enormous resource.',
      note: 'Illustrative diagram: each cell is a device; these are not real figures.',
      heading: 'The internet of things',
      body: 'A device with no screen does not warn you when something goes wrong. That is why a factory password can last for years.',
      technical:
        'CISA noted that many of these devices are unprotected or poorly protected, and that this was enough to control hundreds of thousands.',
      defense:
        'If a device connects to the internet, change its password before using it, even if it has no screen.',
    },
    factory: {
      title: 'The factory password',
      narration:
        'Why were they so easy to control? Because they left the factory with a known username and password, and almost nobody changed them. Besides, many had remote access open, meant so a technician could get in. Access useful to the installer is, for an attacker, a door with the key in it.',
      heading: 'Convenience against security',
      body: 'A password that is the same on thousands of devices is not a password: it is public information.',
      technical:
        'CISA describes devices with default credentials and exposed remote access as the root of the problem.',
      defense:
        'Change the password and close the remote access you do not use: then Mirai has nowhere to get in.',
    },
    scan: {
      title: 'Search and get in',
      narration:
        'Mirai walks the internet looking for devices with remote access open and tries a short list of factory passwords. It uses no sophisticated flaws. It knocks on millions of addresses and, if a device answers with its usual password, it gets in. Once inside, it stays in memory and starts looking for more.',
      note: 'Explanatory console: it describes what happens; these are not real commands.',
      heading: 'A very simple worm',
      body: 'It does not need to be clever: it needs to be persistent. With millions of attempts, it is enough that some devices still use their factory password.',
      technical:
        'CISA mentions a short list of 62 common username and password combinations. According to CISA, Mirai lives in memory: a reboot removes it, but if the device keeps the same password it is quickly infected again.',
      defense: 'Disable remote access you do not use and change factory passwords.',
    },
    sixtytwo: {
      title: 'Sixty-two combinations',
      narration:
        'According to CISA, the list Mirai used was short: sixty-two common username and password combinations. No more is needed when thousands of manufacturers use the same values. It is one of the most uncomfortable lessons of the case: sophistication was not the problem, but the lack of the most basic things.',
      heading: 'The basics, missing',
      body: 'An attack this simple only works if there are a great many unprotected devices.',
      technical:
        'The figure of 62 combinations is the one CISA gives in its alert of 14 October 2016.',
    },
    memory: {
      title: 'Clean, but not safe',
      narration:
        'A curious detail: Mirai lives only in the device’s memory. If you reboot it, it disappears. But if it keeps the same password, it falls again within minutes, because other infected devices keep searching. Rebooting without changing the password is like closing a door without turning the key.',
      heading: 'A reboot is not enough',
      body: 'Removing the symptom without closing the entrance only buys a few minutes.',
      technical:
        'According to CISA, Mirai does not persist across reboots; the device is exposed again if it keeps the password.',
      defense: 'Reboot the device and, before reconnecting it, change the password.',
    },
    spread: {
      title: 'A very fast spread',
      narration:
        'On the first of August two thousand and sixteen it starts searching. Each infected device starts looking for more victims, so the spread grows by itself. According to the two thousand and seventeen study, within ten minutes there were eleven thousand infected, and in twenty hours, sixty-four thousand five hundred.',
      note: 'Recreation: device positions are illustrative.',
      heading: 'Each device searches for others',
      body: 'Growth that feeds on itself is slow at first and dizzying afterwards.',
      technical:
        'The USENIX study measured the first trace on 1 August 2016: in 10 minutes there were 11,000 infected and, in 20 hours, 64,500.',
      defense:
        'Rebooting an infected device cleans it, but only helps if you then change the password.',
    },
    growth: {
      title: 'The spread curve',
      narration:
        'Seen as a chart, the pattern is clear. Ten minutes after the first trace, eleven thousand devices. Twenty hours later, sixty-four thousand five hundred. The curve is illustrative, but the two marked points are real, according to the USENIX study. It is what happens when every victim becomes an attacker.',
      note: 'Illustrative curve; the two marked points are figures from the USENIX study.',
      heading: 'Two reliable points',
      body: 'Between them only a trend can be drawn: the study does not publish every minute.',
      technical:
        'USENIX study: 11,000 infected at 10 minutes and 64,500 at 20 hours after the first trace.',
    },
    where: {
      title: 'A borderless botnet',
      narration:
        'Infected devices were mostly in Brazil, Colombia, Vietnam, China and South Korea, far from their victims. The owners of those cameras did not know their device was attacking someone on the other side of the world. Mirai used devices belonging to hundreds of thousands of people without their knowledge.',
      note: 'Spread of infections measured on 21 September 2016.',
      heading: 'Attackers far from the victims',
      body: 'Every insecure device does not only expose its owner: it can be used against third parties anywhere.',
      technical:
        'That day, Brazil accounted for 15 % of infections, Colombia 14 %, Vietnam 12.5 %, China 6.5 % and South Korea 6 %. It depended on the manufacturer and each country’s market.',
      defense:
        'Every insecure device can be used against third parties: protect yours for everyone else’s sake.',
    },
    control: {
      title: 'Devices under orders',
      narration:
        'Infected devices wait for orders from a control server. When one arrives, they all attack the same target at once. One server commands and thousands of devices obey. None does much on its own, but together they send so much traffic that the victim cannot serve anyone else.',
      heading: 'An army of devices',
      body: 'The strength is not in each piece, but in all of them pushing at once.',
      technical:
        'It is a distributed denial-of-service (DDoS) attack: flooding a service with requests until it cannot answer the legitimate ones.',
      defense:
        'Companies defend with mitigation services that absorb junk traffic; for an individual, the defence is not being part of the army.',
    },
    crowd: {
      title: 'A shop with too many people',
      narration:
        'Picture a shop with a single door. If ten thousand people who are not going to buy anything suddenly walk in, real customers cannot get through. The shop is not broken: it is still open, but nobody can be served. That is a distributed denial of service: so many fake visitors that the real ones do not fit.',
      heading: 'The door metaphor',
      body: 'The hard part is not noticing that something is wrong, but telling customers from the crowd without shutting the door on everyone.',
      technical:
        'Attackers do not need to break into the service: exhausting its capacity is enough.',
      defense:
        'Absorbing traffic in a large network and filtering the excess is the usual defence.',
    },
    krebs: {
      title: 'KrebsOnSecurity',
      narration:
        'In September two thousand and sixteen, a botnet of this kind attacks the website of security journalist Brian Krebs with more than six hundred and twenty gigabits per second. It was an enormous scale for the time. An attack like that is not stopped by your own firewall: you need a traffic-distribution network prepared to absorb it.',
      note: 'Figure from CISA. The chart is a recreation.',
      heading: 'An enormous scale',
      body: 'When junk traffic exceeds what any server can receive, the defence cannot sit in the server.',
      technical: 'CISA puts the attack at more than 620 Gbps.',
      defense: 'An attack of this scale requires large-scale mitigation, not your own firewall.',
    },
    claim: {
      title: 'What is known and what is claimed',
      narration:
        'CISA attributes the attacks on Krebs and on OVH to Mirai. The alleged author boasted of using more than three hundred and eighty thousand devices. But that is his own claim, and it is unverified. It pays to separate what technical sources measure from what attackers brag about: they need not match.',
      note: 'The 380,000-device figure is a claim by the alleged author, unverified.',
      heading: 'Separating data from boasting',
      body: 'Attackers seek notoriety. Their figures work as a hint, not as proof.',
      technical:
        'CISA attributes the attacks on Krebs and OVH to Mirai. The 380,000 figure is a claim, not a measurement.',
      defense: 'In an incident report, always distinguish what was measured from what was stated.',
    },
    ovh: {
      title: 'OVH, in France',
      narration:
        'That same month, French provider OVH suffers an even larger attack: at least one point one terabits per second, and possibly one point five. OVH is a web-hosting provider, so an attack on it can affect many customers at once. Large providers already invest in extra capacity to absorb attacks like this.',
      note: 'Figure from CISA (“at least 1.1 Tbps, possibly 1.5”).',
      heading: 'Even bigger',
      body: 'When the target is a provider, the damage multiplies: every customer depends on it.',
      technical:
        'CISA attributes the attacks on Krebs and OVH to Mirai. For OVH it gives a figure of at least 1.1 Tbps, which could reach 1.5.',
      defense: 'Large providers already invest in extra capacity to absorb attacks like this.',
    },
    release: {
      title: 'The code goes public',
      narration:
        'On the thirtieth of September someone publishes Mirai’s code on a forum. From that day, anyone can build their own botnet. Two weeks later, CISA publishes its alert. And a week after that the most famous attack arrives. The sequence is a lesson: when the code is public, defences have to focus on what makes it possible.',
      note: 'Dates: USENIX study (2017) and CISA alert.',
      heading: 'When the weapon is public',
      body: 'With the code in everyone’s sight, anyone could build their own botnet. And the most famous attack was still to come.',
      technical:
        'The code was published on 30 September 2016 on the Hackforums forum, according to the USENIX study. CISA published its alert on 14 October.',
      defense: 'Here, what makes it possible is passwords and exposed access.',
    },
    dns: {
      title: 'The internet’s address book',
      narration:
        'To visit a website, your browser first asks a naming service, the DNS, where it is. If that service does not respond, nobody finds anything. The websites do not go down: they keep working. But without the address book that translates their name into an address, nobody knows how to get there.',
      note: 'Simplified diagram.',
      heading: 'A point many depend on',
      body: 'A failure in a shared piece is felt across hundreds of sites at once.',
      technical:
        'Dyn was one of the DNS providers to which many major websites delegated their name. Flooding it prevented users from resolving those addresses.',
      defense:
        'Companies can use more than one DNS provider so one failure does not leave their site unreachable.',
    },
    dyn: {
      title: '21 October',
      narration:
        'That morning, Mirai floods Dyn’s servers, in Manchester, New Hampshire. It was not a single blow but two waves. After the first, the service recovered; the second knocked it down again. The two thousand and seventeen study counted about one hundred and seven thousand five hundred attacking addresses.',
      note: 'Recreation: timings are compressed.',
      heading: 'The attack that changed everything',
      body: 'One wave after another forces the defender to start over just when they thought they had won.',
      technical:
        'A set of 107,500 addresses supplied by Dyn matched 71 % of those scanning for Mirai.',
      defense:
        'A provider facing a wave can route and filter traffic, but there is a limit: capacity.',
    },
    dynfacts: {
      title: 'What is confirmed and what is doubtful',
      narration:
        'Dyn confirmed that Mirai was the main source of the traffic, with floods over the naming port. The set of addresses it supplied matched seventy-one percent of those scanning for Mirai. A figure of one point two terabits per second was also mentioned, one Dyn said it could not verify. Telling one from the other is part of the work.',
      note: 'According to Computerworld, the USENIX study and Dyn itself.',
      heading: 'Figures with caution',
      body: 'In the first days of an incident many figures circulate. Those later confirmed tend to be less spectacular.',
      technical:
        'Dyn confirmed Mirai as the main source of traffic, with floods over port 53. The 1.2 Tbps figure could not be verified.',
    },
    outage: {
      title: 'Half the internet, offline',
      narration:
        'For many users, Twitter, Netflix, PayPal and other sites stop loading for hours, even though they were still running. Dyn describes attacks between eleven ten and thirteen twenty, universal time, and between fifteen fifty and seventeen hundred. To users it seemed the internet was breaking. In reality, the problem was a single piece.',
      note: 'Times in UTC. List of sites per the press and the USENIX study.',
      heading: 'A failure in the address book',
      body: 'The effect was disproportionate: one small piece, dozens of services affected.',
      technical:
        'Dyn describes attacks between 11:10 and 13:20 UTC and between 15:50 and 17:00 UTC. The USENIX study counted 23 attack commands against Dyn between 11:07 and 16:55 UTC.',
      defense: 'It pays to know which external providers your service depends on.',
    },
    authors: {
      title: 'Who and why',
      narration:
        'Three people pleaded guilty to creating and running Mirai. They admitted creating and running the botnet, and received probation and the obligation to cooperate with the FBI. But on who attacked Dyn, the sources consulted say nothing. The sentences are for the botnet, not for that attack.',
      note: 'The sentences are for the botnet; the sources consulted give no attribution for the Dyn attack.',
      heading: 'Sentences without prison',
      body: 'A conviction for creating a tool is not a conviction for every later use of it.',
      technical:
        'They pleaded guilty on 8 December 2017 and were sentenced in Alaska in September 2018. Some sources give a different date for the ruling.',
      defense:
        'Even if the code is public and there are convictions, the defence remains the same as ever.',
    },
    sentence: {
      title: 'The penalties and the open questions',
      narration:
        'The sentence was five years of probation, two thousand five hundred hours of community service and one hundred twenty-seven thousand dollars in restitution, in light of their cooperation with the FBI. On the Dyn attack, the USENIX study observed commands against Dyn and against PlayStation servers, and suggests the target may have been an online game. It is a hypothesis.',
      note: 'The online-game hypothesis is from the USENIX study; it is not confirmed.',
      heading: 'A hypothesis, not a verdict',
      body: 'A theory being reasonable does not make it a fact. Here there is no attribution of the Dyn attack.',
      technical: 'The sources consulted do not attribute the Dyn attack to any specific person.',
    },
    variants: {
      title: 'A plague of copies',
      narration:
        'With the code public, variants and many different botnets appear. The study counted four hundred and eighty-four distinct control servers and around sixty-four thousand attack commands in six months. Liberia’s telecom, Lonestar Cell, was its most attacked victim. Mirai stopped being one specific attack and became a family.',
      note: 'Data from the USENIX study (August 2016 – February 2017).',
      heading: 'It was not the end',
      body: 'When a tool is copied, it can no longer be stopped by removing its author.',
      technical:
        'The study detected 484 distinct control servers and about 64,000 attack commands in six months.',
      defense:
        'The best defence is still the same: devices should not leave the factory with known passwords.',
    },
    peak: {
      title: 'Six hundred thousand infections',
      narration:
        'At its highest point, in late November two thousand and sixteen, the study counted six hundred thousand infections. It is the figure that gives an idea of how far the problem went: not one attack, but an entire ecosystem of compromised devices, aimed at whoever someone decided.',
      note: 'USENIX study (2017).',
      heading: 'The peak',
      body: 'That figure is not the number of devices in a single attack, but the measured peak of infections.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Mirai left four lessons. A factory password is an open door. Millions of modest devices add up to an enormous weapon. If many depend on a single piece, that piece is the target. And publishing an attack’s code multiplies the copies. None requires new technology: they require care with the everyday.',
      heading: 'Defence in layers',
      body: 'Each measure is small. Together, they stop a forgotten device from becoming part of an army.',
      technical:
        'If a device is already infected, CISA advises disconnecting it, rebooting it and changing the password before reconnecting it.',
      defense: 'Change, close, update and separate.',
    },
    defense: {
      title: 'How to prevent it',
      narration:
        'Changing passwords, closing access you do not use and updating devices cuts off at the root how Mirai spreads. Disabling UPnP on the router, rebooting and changing the password if a device is infected, and choosing manufacturers who care about security complete the picture. Mirai needed nothing sophisticated, and neither does the defence.',
      heading: 'The basics change almost everything',
      body: 'With the basic measures, each device stops being a piece of the army.',
      technical:
        'The most effective defence is the one that prevents millions of devices from sharing the same password.',
      defense: 'Check today which devices in your home are connected and what password they have.',
    },
  },
  places: {
    brazil: 'Brazil',
    colombia: 'Colombia',
    vietnam: 'Vietnam',
    china: 'China',
    korea: 'South Korea',
    ovh: 'OVH (France)',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    seek: 'It looks for devices with remote access open',
    try: 'It tries a short list of factory passwords',
    enter: 'The password is the factory one: it gets in',
    hide: 'It stays in memory and hides its process',
    again: 'It starts looking for more devices',
    public: 'Mirai’s code has been public since 30 September 2016',
    variants: 'Variants and distinct botnets appear',
    servers: '484 control servers in six months (USENIX study)',
    liberia: 'Liberian telecom Lonestar Cell, the most attacked',
    still: 'Some variants add router flaws',
  },
  progress: {
    infect: 'Infected devices',
  },
  counters: {
    devices: 'infected devices',
    gbps: 'gigabits per second',
    ips: 'addresses attacking Dyn',
  },
  botnet: {
    target: 'Target',
    normal: 'Working',
    saturated: 'Saturated',
    recovered: 'Recovered',
  },
  milestones: {
    start: 'Mirai starts searching for devices',
    krebs: 'Attack on KrebsOnSecurity',
    source: 'The code is published',
    alert: 'CISA alert',
    dyn: 'Attack on Dyn',
    wave1: 'First wave · 11:10–13:20 UTC',
    twitter: 'Twitter',
    netflix: 'Netflix',
    paypal: 'PayPal',
    wave2: 'Second wave · 15:50–17:00 UTC',
    code: 'The code is published on a forum',
    plea: 'They plead guilty',
    sentence: 'Probation and cooperating with the FBI',
    unknown: 'Who attacked Dyn: unattributed',
  },
  measures: {
    password: 'Change the factory password',
    remote: 'Close remote access you do not use',
    updates: 'Update the device',
    upnp: 'Disable UPnP on the router',
    reboot: 'Reboot and change the password if infected',
    vendors: 'Choose manufacturers who care about security',
  },
  grid: {
    devices: {
      title: 'Connected cameras, recorders and routers (illustrative)',
      ok: 'Password changed',
      infected: 'Factory password',
    },
  },
  layers: {
    c2: {
      name: 'Control server',
      desc: 'It gives an order.',
    },
    swarm: {
      name: 'Thousands of devices',
      desc: 'None does much on its own.',
    },
    victim: {
      name: 'The target',
      desc: 'It receives so much traffic it cannot serve anyone else.',
    },
    change: {
      name: 'Change the password',
      desc: 'Before using any connected device.',
    },
    closeaccess: {
      name: 'Close access',
      desc: 'Remote access and UPnP that are not used.',
    },
    updatefw: {
      name: 'Update',
      desc: 'When the manufacturer releases a patch.',
    },
    separate: {
      name: 'A separate network',
      desc: '“Smart” devices away from what matters.',
    },
  },
  flow: {
    browser: {
      name: 'Your browser',
      desc: 'It asks where the site you want is.',
    },
    names: {
      name: 'Naming service (DNS)',
      desc: 'It translates the name into an address. Dyn was one of them.',
    },
    site: {
      name: 'The website',
      desc: 'It keeps working, but if the naming service falls, nobody reaches it.',
    },
    found: {
      name: 'Device found',
      desc: 'It answers with its factory password.',
    },
    inmem: {
      name: 'Lives in memory',
      desc: 'It is not stored on the device.',
    },
    reboot: {
      name: 'Reboot',
      desc: 'It cleans it for a while.',
    },
    again: {
      name: 'Falls again',
      desc: 'If it keeps the password, other devices reinfect it.',
    },
  },
  docs: {
    forgotten: {
      title: 'Forgotten devices',
      stamp: 'CISA',
      l1: 'Cameras, recorders and routers.',
      l2: 'Installed and forgotten: no screen, no updates.',
      l3: 'Many unprotected or poorly protected.',
    },
    defaults: {
      title: 'Factory settings',
      stamp: 'Risk',
      l1: 'Known username and password.',
      l2: 'Remote access open for the technician.',
      l3: 'A door with the key in it.',
    },
    shop: {
      title: 'The shop',
      stamp: 'Metaphor',
      l1: 'A shop with a single door.',
      l2: 'Ten thousand people walk in who are not going to buy.',
      l3: 'Real customers cannot get through.',
    },
    queue: {
      title: 'Denial of service',
      stamp: 'DDoS',
      l1: 'The service is not broken: it is full.',
      l2: 'Nobody can be served.',
      l3: 'The defence is to absorb and filter.',
    },
    cisaattr: {
      title: 'What CISA says',
      stamp: 'Attributed',
      l1: 'The attacks on Krebs and OVH are attributed to Mirai.',
      l2: 'More than 620 Gbps against Krebs.',
      l3: 'At least 1.1 Tbps against OVH.',
    },
    boast: {
      title: 'What is boasted',
      stamp: 'Unverified',
      l1: 'The alleged author said he used more than 380,000 devices.',
      l2: 'It is his own claim.',
      l3: 'It is unverified.',
    },
    confirmed: {
      title: 'What is confirmed',
      stamp: 'Dyn',
      l1: 'Mirai was the main source of traffic.',
      l2: 'Floods over the naming port (53).',
      l3: '107,500 addresses; 71 % overlap with Mirai’s.',
    },
    unverified: {
      title: 'What could not be verified',
      stamp: 'Doubtful',
      l1: '1.2 Tbps was mentioned.',
      l2: 'Dyn said it could not verify that figure.',
      l3: 'It should be treated with caution.',
    },
    terms: {
      title: 'The sentence',
      stamp: '2018',
      l1: 'Five years of probation.',
      l2: '2,500 hours of community service and $127,000.',
      l3: 'For their cooperation with the FBI.',
    },
    hypo: {
      title: 'A hypothesis',
      stamp: 'USENIX',
      l1: 'Commands against Dyn and against PlayStation servers.',
      l2: 'The target may have been an online game.',
      l3: 'Not confirmed: there is no attribution.',
    },
  },
  cards: {
    summer: {
      kicker: 'August',
      main: '1 August 2016',
      caption: 'Mirai starts searching for devices with the factory password.',
    },
    sixtytwo: {
      kicker: 'CISA',
      main: '62',
      caption: 'Common username and password combinations. No more was needed.',
    },
    peak: {
      kicker: 'USENIX study',
      main: '600,000',
      caption: 'Infections at its peak, in late November 2016.',
    },
  },
  charts: {
    growth: {
      title: 'Infected devices after the first trace (illustrative curve)',
      from: 'First trace',
      to: '20 hours',
      ten: '10 minutes · 11,000 (USENIX)',
      twenty: '20 hours · 64,500 (USENIX)',
    },
  },
  ending: {
    stats: {
      peak: {
        value: '{{n, number}}',
        label: 'infections at its peak, in late 2016',
      },
      krebs: {
        value: '+{{n, number}} Gbps',
        label: 'against KrebsOnSecurity (CISA)',
      },
      ovh: {
        value: '+{{n, number}} Gbps',
        label: 'at least, against OVH (CISA)',
      },
      dyn: {
        value: '{{n, number}}',
        label: 'attacking addresses against Dyn (USENIX study)',
      },
    },
    lessons: {
      password: 'A factory password is an open door.',
      scale: 'Millions of modest devices add up to an enormous weapon.',
      single: 'If many depend on a single piece, that piece is the target.',
      public: 'Publishing an attack’s code multiplies the copies.',
    },
    protections: {
      change: 'Change each device’s password before using it.',
      remote: 'Close remote access you do not need.',
      update: 'Update the firmware when there is a patch.',
      upnp: 'Disable UPnP on the router if you do not need it.',
      segment: 'Put “smart” devices on a separate network.',
      buy: 'Buy from manufacturers who publish updates.',
    },
  },
};

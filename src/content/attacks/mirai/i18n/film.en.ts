/** Texts of the Mirai cinematic. */
export const filmEn = {
  title: 'Mirai',
  subtitle: 'The army of cameras and routers that took down half the internet',
  intro:
    'Educational re-enactment based on the sources listed at the end. Screens are simulated and timings are compressed.',
  steps: {
    things: {
      title: 'Connected things',
      narration:
        'In 2016, cameras, video recorders and routers sit online in homes and offices. Hardly anyone changes their factory password.',
      heading: 'The internet of things',
      body: 'They are small devices that get installed and forgotten: no screen, nobody updates them, and many still use the password they shipped with.',
      technical:
        'CISA pointed out that many of these devices are unsecured or weakly secured, and that this was enough to take over hundreds of thousands of them.',
      defense:
        'If a device connects to the internet, change its password before using it, even if it has no screen.',
    },
    scan: {
      title: 'Search and enter',
      narration:
        'Mirai sweeps the internet looking for devices with remote access left open and tries a short list of factory passwords.',
      note: 'Explanatory console: it describes what happens, these are not real commands.',
      heading: 'A very simple worm',
      body: 'It uses no sophisticated flaws. It knocks on the door of millions of addresses and, if a device answers to its usual password, it gets in.',
      technical:
        'CISA mentions a short list of 62 common username and password combinations. According to CISA, Mirai lives in memory: rebooting the device removes it, but if the password is unchanged it is quickly infected again.',
      defense:
        'Turn off remote access you do not use and change factory passwords: Mirai then has no way in.',
    },
    spread: {
      title: 'A very fast spread',
      narration:
        'On 1 August 2016 it starts searching. Within twenty hours it has already infected tens of thousands of devices.',
      note: 'Re-enactment: the positions of the devices are illustrative.',
      heading: 'Each device looks for others',
      body: 'Every infected device starts searching for more victims, so the infection grows on its own.',
      technical:
        'The 2017 study measured the first trace on 1 August 2016: 11,000 infected within 10 minutes and 64,500 within 20 hours.',
      defense:
        'Rebooting an infected device cleans it, but it only helps if you then change the password.',
    },
    where: {
      title: 'A botnet without borders',
      narration:
        'The infected devices were mostly in Brazil, Colombia, Vietnam, China and South Korea, far from their victims.',
      note: 'Distribution of infections measured on 21 September 2016.',
      heading: 'Attackers far from the victims',
      body: 'The owners of those cameras did not know their device was attacking someone on the other side of the world. Mirai used the devices of hundreds of thousands of people without their knowledge.',
      technical:
        'That day, Brazil held 15% of the infections, Colombia 14%, Vietnam 12.5%, China 6.5% and South Korea 6%. It depended on the manufacturer and market of each country.',
      defense:
        'An insecure device does not only expose its owner: it can be used against others anywhere.',
    },
    control: {
      title: 'Devices at their command',
      narration:
        'The infected devices wait for orders from a control server. When one arrives, they all attack the same target at once.',
      heading: 'An army of devices',
      body: 'One control server gives the orders and thousands of devices obey. None does much alone, but together they send so much traffic that the victim cannot serve anyone else.',
      technical:
        'This is a distributed denial-of-service (DDoS) attack: flooding a service with requests until it cannot answer the legitimate ones.',
      defense:
        'Companies defend with mitigation services that absorb junk traffic; for individuals, the defence is not being part of the army.',
    },
    krebs: {
      title: 'KrebsOnSecurity',
      narration:
        'In September 2016 a botnet of this kind hits the website of a security journalist with more than 620 gigabits per second.',
      note: 'Figure from CISA. The graphic is a re-enactment.',
      heading: 'An enormous scale',
      body: 'The website of security journalist Brian Krebs received an attack of enormous scale for the time.',
      technical:
        'CISA puts the attack at more than 620 Gbps. The purported author boasted of using over 380,000 devices; that is his own claim and is unverified.',
      defense:
        'An attack at this scale cannot be stopped by your own firewall: you need a traffic-distribution network built to absorb it.',
    },
    ovh: {
      title: 'OVH, in France',
      narration:
        'That same month, French provider OVH suffers an even bigger attack, of at least 1.1 terabits per second.',
      note: 'Figure from CISA ("at least 1.1 Tbps, possibly 1.5").',
      heading: 'Even bigger',
      body: 'OVH is a web hosting provider: an attack on it can affect many customers at once.',
      technical:
        'CISA attributes the attacks on Krebs and OVH to Mirai. For OVH it gives a figure of at least 1.1 Tbps, possibly up to 1.5.',
      defense: 'Large providers already invest in spare capacity to absorb attacks like these.',
    },
    release: {
      title: 'The code goes public',
      narration:
        'On 30 September someone publishes Mirai’s code on a forum. From that day, anyone can build their own botnet.',
      note: 'Dates: USENIX study (2017) and CISA alert.',
      heading: 'When the weapon is public',
      body: 'With the code in plain sight, anyone could set up their own botnet. And the most famous attack was still to come.',
      technical:
        'The code was published on 30 September 2016 on the Hackforums forum, according to the USENIX study. CISA issued its alert on 14 October.',
      defense:
        'When a threat’s code is public, defences must focus on what makes it possible: here, passwords and exposed access.',
    },
    dns: {
      title: 'The internet’s address book',
      narration:
        'To open a website, your browser first asks a naming service (DNS) where it is. If that service does not answer, nobody finds anything.',
      note: 'Simplified diagram.',
      heading: 'One piece many depend on',
      body: 'The websites do not go down: they keep working. But without the "address book" that turns their name into an address, nobody knows how to reach them.',
      technical:
        'Dyn was one of the DNS providers that many major websites relied on for their name. Flooding it stopped users from resolving those addresses.',
      defense:
        'Companies can use more than one DNS provider so that one failing does not leave their site unreachable.',
    },
    dyn: {
      title: '21 October',
      narration:
        'That morning, Mirai floods the servers of Dyn, in Manchester, New Hampshire. Two waves arrive, from about 107,000 attacking addresses.',
      note: 'Re-enactment: timings are compressed.',
      heading: 'The attack that changed everything',
      body: 'It was not a single blow but two waves. After the first the service recovered; the second knocked it down again.',
      technical:
        'Dyn confirmed Mirai as the main source of the traffic, with floods on port 53. A set of 107,500 addresses supplied by Dyn matched 71% of those scanning for Mirai. 1.2 Tbps was also mentioned, a figure Dyn said it could not verify.',
      defense:
        'A provider facing a wave can route and filter traffic, but there is a limit: capacity.',
    },
    outage: {
      title: 'Half the internet, offline',
      narration:
        'For many users, Twitter, Netflix, PayPal and other sites stop loading for hours, even though they were still running.',
      note: 'Times in UTC. List of sites according to the press and the USENIX study.',
      heading: 'A fault in the address book',
      body: 'To users, it looked like the internet was breaking. In fact the problem was one single piece that many sites depended on.',
      technical:
        'Dyn describes attacks between 11:10 and 13:20 UTC and between 15:50 and 17:00 UTC. The USENIX study counted 23 attack commands against Dyn between 11:07 and 16:55 UTC.',
      defense: 'It pays to know which outside providers your service depends on.',
    },
    authors: {
      title: 'Who and why',
      narration:
        'Three people pleaded guilty to creating and running Mirai. As for who attacked Dyn, the sources consulted say nothing.',
      note: 'The sentences are for the botnet; the sources consulted do not link them to the attack on Dyn.',
      heading: 'Sentences without prison',
      body: 'They admitted creating and running the botnet. They received probation, community service and an obligation to cooperate with the FBI.',
      technical:
        'On the Dyn attack, the USENIX study saw commands against Dyn and against PlayStation servers, and suggests the target may have been an online game: that is a hypothesis. They pleaded guilty on 8 December 2017 and were sentenced in Alaska in September 2018: five years of probation, 2,500 hours of community service and 127,000 dollars in restitution, in light of their cooperation with the FBI. Some sources give another date for the ruling.',
      defense:
        'Even with public code and convictions, the defence is the usual one: devices without factory passwords.',
    },
    variants: {
      title: 'A plague of copies',
      narration: 'With the code public, variants and many different botnets appear.',
      note: 'Data from the USENIX study (August 2016 – February 2017).',
      heading: 'It was not the end',
      body: 'Mirai stopped being one specific attack and became a family of botnets.',
      technical:
        'The study detected 484 distinct control servers and about 64,000 attack commands in six months. Liberian telecom Lonestar Cell was its most attacked victim. Infections peaked at 600,000 in late November 2016.',
      defense:
        'The best defence is still the same: devices must not leave the factory with known passwords.',
    },
    defense: {
      title: 'How to prevent it',
      narration:
        'Changing passwords, closing access you do not use and updating devices cuts off the way Mirai spreads.',
      heading: 'The basics change almost everything',
      body: 'Mirai needed nothing sophisticated. With the basic measures, each device stops being a piece of the army.',
      technical:
        'If a device is already infected, CISA advises disconnecting it, rebooting it and changing the password before reconnecting it.',
      defense: 'Check today which devices at home are online and what password they use.',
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
    seek: 'Looks for devices with remote access left open',
    try: 'Tries a short list of factory passwords',
    enter: 'The password is the factory one: it gets in',
    hide: 'Stays in memory and hides its process',
    again: 'Starts searching for more devices',
    public: 'Mirai’s code has been public since 30 September 2016',
    variants: 'Variants and different botnets appear',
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
    saturated: 'Overwhelmed',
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
    code: 'The code is posted on a forum',
    plea: 'They plead guilty',
    sentence: 'Probation and cooperating with the FBI',
    unknown: 'Who attacked Dyn: unattributed',
  },
  measures: {
    password: 'Change the factory password',
    remote: 'Close remote access you do not use',
    updates: 'Update the device',
    upnp: 'Turn off UPnP on the router',
    reboot: 'Reboot and change the password if infected',
    vendors: 'Choose makers that care about security',
  },
  ending: {
    stats: {
      peak: {
        value: '{{n, number}}',
        label: 'infections at its peak, late 2016',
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
        label: 'addresses attacking Dyn (USENIX study)',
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
      update: 'Update the firmware when a patch exists.',
      upnp: 'Turn off UPnP on your router if you do not need it.',
      segment: 'Put "smart" devices on a separate network.',
      buy: 'Buy from makers that publish updates.',
    },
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
      desc: 'Gives one order.',
    },
    swarm: {
      name: 'Thousands of devices',
      desc: 'None does much on its own.',
    },
    victim: {
      name: 'The target',
      desc: 'Gets so much traffic it cannot serve anyone else.',
    },
  },
  flow: {
    browser: {
      name: 'Your browser',
      desc: 'Asks where the site you want is.',
    },
    names: {
      name: 'Name service (DNS)',
      desc: 'Turns the name into an address. Dyn was one of them.',
    },
    site: {
      name: 'The website',
      desc: 'Keeps working, but if the name service falls, nobody can reach it.',
    },
  },
};

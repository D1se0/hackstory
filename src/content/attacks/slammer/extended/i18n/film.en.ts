/** Texts for the extended version of SQL Slammer. */
export const filmEn = {
  title: 'SQL Slammer, in depth',
  subtitle: 'The full story of the worm that circled the internet in ten minutes',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what was read and what was not are told apart on screen. The images are diagrams; the packet’s content and any code are not shown.',
  steps: {
    jan25: {
      title: 'Saturday, 25 January 2003',
      narration:
        'Saturday, the twenty-fifth of January two thousand and three. Shortly before half past five in the morning, universal time, a program of only a few hundred bytes starts travelling across the internet. In ten minutes it will have reached almost every vulnerable server on the planet. This is the story of SQL Slammer.',
      heading: 'Ten minutes',
      body: 'The fastest worm of its time left hardly any margin to react.',
    },
    whatsql: {
      title: 'What SQL Server is',
      narration:
        'SQL Server is a Microsoft database program: it stores and organises information for other applications, from online shops to companies’ internal systems. It normally sits behind other services, and is rarely visible to the user. That is why, when thousands of these servers were saturated at once, many things stopped working without anyone understanding why. A service that is not seen is also a service that is hard to remember to patch.',
      heading: 'A component almost nobody sees',
      body: 'A general explanation of the affected program.',
    },
    patch: {
      title: 'A six-month-old patch',
      narration:
        'On the twenty-fourth of July two thousand and two, Microsoft publishes a fix for a serious flaw in the SQL Server resolution service. Six months later, many servers still do not have it. The problem was not that no solution existed, but that it did not reach every place in time.',
      note: 'Microsoft bulletin MS02-039. Explanatory console.',
      heading: 'The fix already existed',
      body: 'The difference between a week and six months to patch is decided by the organization, not the vendor.',
      technical:
        'MS02-039, published 24 Jul 2002, fixes several buffer overruns in the SQL Server 2000 resolution service. Microsoft later noted that the patch also protects against Slammer.',
      defense:
        'A patch that is not installed protects nothing: keep track of which ones are missing.',
    },
    size: {
      title: 'A tiny worm',
      narration:
        'The worm was three hundred and seventy-six bytes long. With headers, a single packet of four hundred and four. It fitted in less space than a short text message, and that largely explains its speed.',
      note: 'Figures from the CAIDA technical report.',
      heading: 'All in one packet',
      body: 'No files or emails: a single packet was enough to infect a vulnerable server.',
      technical: 'CAIDA: 376 bytes, or 404 with headers, in a single UDP packet sent to port 1434.',
      defense: 'Database services should not be reachable from anywhere on the internet.',
    },
    launch: {
      title: 'Trying at random',
      narration:
        'Each infected server spent its time sending the same packet to random addresses. Each hit was a new server sending packets. It did not depend on a person opening anything: it was enough for the server to be on and reachable from outside. The packet’s content is not shown here.',
      note: 'Illustrative diagram: the packet’s content is not shown.',
      heading: 'A chain that needs nobody',
      body: 'Propagation needed no human intervention, which is why it was so fast.',
      defense: 'What does not need to be reachable from outside should not be.',
    },
    grid: {
      title: 'Ten minutes',
      narration:
        'On any network, the result looks like this. At first, a few infected machines. Then, most of them. CAIDA calculated that, in ten minutes, over ninety percent of vulnerable machines were infected. Whoever was not exposed, or already had the patch, stayed out.',
      note: 'Illustrative diagram: each cell represents a vulnerable server.',
      heading: 'Saturating the vulnerable',
      body: 'When almost everything vulnerable is infected, the worm stops growing: it has no one left to reach.',
      technical: 'CAIDA: over 90% of vulnerable hosts were infected within 10 minutes.',
    },
    speed: {
      title: 'Every eight and a half seconds',
      narration:
        'The number of infected machines doubled every eight point five seconds, give or take a second. For comparison, the Code Red worm took almost forty minutes to double. No human team can respond in that margin: only defences set up in advance arrived in time.',
      note: 'CAIDA figures; the curve is illustrative. The comparison with Code Red is from the IEEE article, seen in searches but not read.',
      heading: 'Faster than anyone can react',
      body: 'The curve is exponential: the hard part is seeing it in time.',
      technical:
        'CAIDA: the size doubled every 8.5 ± 1 seconds. It began shortly before 05:30 UTC on Saturday 25 Jan 2003.',
      defense: 'With a worm like this, the defence has to be in place before it starts.',
    },
    limit: {
      title: 'The network, saturated',
      narration:
        'The infected servers sent so many packets that they filled the connections. The network choked on the worm’s own traffic. Many sites lost connectivity as their bandwidth was saturated, and there were reports of backbone disruption, although most providers stayed stable.',
      note: 'Illustrative diagram.',
      heading: 'Damage through excess traffic',
      body: 'Nothing needed to be deleted: saturating the links was enough to stop the other services.',
      technical:
        'CAIDA: many sites lost connectivity as their bandwidth was saturated; there were reports of backbone disruption, although most providers stayed stable.',
      defense: 'Limit anomalous outbound traffic and segment the network to contain the excess.',
    },
    nopayload: {
      title: 'No destructive payload',
      narration:
        'The worm did not delete or steal anything. Its only job was to spread, and that was enough to cause the damage. A program with no intention to destroy can paralyse services just through the amount of traffic it generates. Worth remembering when planning: not every incident is theft or deletion.',
      note: 'Per CAIDA. Explanatory console.',
      heading: 'The damage was the noise',
      body: 'Availability is security too.',
      technical:
        'CAIDA stresses that it carried no destructive payload; beyond looking for new machines to infect, it did nothing else.',
      defense:
        'Plan also for failures that are neither theft nor deletion: saturation is real damage.',
    },
    count: {
      title: 'An impossible count',
      narration:
        'At least seventy-five thousand servers were counted, perhaps many more. Many infected machines could not be seen from outside, and each observer saw only part of the traffic. The figures are a floor, not a ceiling, and should be read that way.',
      note: 'CAIDA figures.',
      heading: 'Minimums, not totals',
      body: 'Measuring an epidemic while it happens is nearly impossible; counts are refined afterwards.',
      technical:
        'CAIDA: at least 75,000 hosts, “perhaps considerably more”; 74,856 distinct addresses observed in the first 30 minutes, a figure the report says is lower than the real one.',
    },
    peak: {
      title: 'Fifty-five million',
      narration:
        'At its peak, the worm sent more than fifty-five million probes per second across the whole internet, in under three minutes. A single infected machine reached twenty-six thousand probes per second.',
      note: 'Figures from the CAIDA report.',
      heading: 'A storm of packets',
      body: 'Each infected machine multiplied the noise of all the others.',
      technical:
        'CAIDA: over 55 million scans per second in under 3 minutes; the largest rate seen from a single host was 26,000 per second.',
    },
    outages: {
      title: 'ATMs, flights and elections',
      narration:
        'Many Bank of America ATMs went down, Continental Airlines cancelled flights and Microsoft products could not be activated. The CAIDA report also mentions interference with elections, without further detail. Even those not using SQL Server noticed, because they depended on services that did.',
      note: 'Bank of America, Continental and Microsoft: InfoWorld. Elections: CAIDA, without further detail. Explanatory console.',
      heading: 'Everyday systems, affected',
      body: 'The damage came through dependencies nobody had drawn on a diagram.',
      technical:
        'InfoWorld cites a good portion of Bank of America’s ATMs failing, Microsoft products that could not be activated and flights cancelled by Continental. CAIDA mentions cancelled flights, interference with elections and ATM failures, without detail.',
      defense:
        'Know which third-party services your service depends on and what happens if they fail.',
    },
    monday: {
      title: 'Three days’ head start',
      narration:
        'One company, Siebel Systems, managed to keep the worm out for three days, until it got in the following Monday. The anecdote recalls an important idea: containing a worm on the internal network is hard, and a single infected machine connecting is enough to undo the defence.',
      note: 'Anecdote from InfoWorld (2010).',
      heading: 'A perimeter that holds, until it does not',
      body: 'The worm got in when someone connected an already infected machine to the network.',
      technical:
        'InfoWorld states that Siebel Systems kept the worm out for three days before it got in the following Monday.',
      defense: 'Watch what connects to the network: an infected laptop jumps any perimeter.',
    },
    bulletin: {
      title: 'An updated bulletin',
      narration:
        'CAIDA and Microsoft report that Microsoft updated its bulletin on the thirty-first of January two thousand and three, a week after the outbreak, and noted that the patch published on the twenty-fourth of July two thousand and two also protects against this worm. That is, the solution had existed for months, but had not been applied on thousands of servers. The key phrase is not “new flaw” but “unapplied patch”, and that is the most cited lesson of the case.',
      heading: 'The solution already existed',
      body: 'The patch of 24 Jul 2002 also protected against Slammer.',
    },
    korea: {
      title: 'An uneven distribution',
      narration:
        'Of the victims CAIDA could observe, eleven point eight percent were in South Korea, one of the most connected countries. Reach depended on how many unpatched servers there were in each place, not on who the target was, because there was none.',
      note: 'Table 1 of the CAIDA report: share of observed victims, not of affected infrastructure.',
      heading: 'Where there were more vulnerable servers',
      body: 'There was no target: there was exposure.',
      technical:
        'CAIDA: South Korea accounted for 11.82% of observed victims. The report does not assess the impact on its infrastructure.',
      defense: 'An exposed unpatched server is a target, wherever it is.',
    },
    noauthor: {
      title: 'Who did it: not recorded',
      narration:
        'CAIDA measures the spread in detail, but this case presents a gap worth stating. There is no source read on the worm’s authorship, so none is asserted here. Nor is any motive attributed. And South Korea’s percentage, eleven point eight two percent, is the share of observed victims, not a damage balance. Distinguishing the measured from the assumed is part of telling a story well.',
      heading: 'The measured and the assumed',
      body: 'There is no source read on authorship.',
    },
    ghost: {
      title: 'The ghost of Slammer',
      narration:
        'Seven years later, around two hundred infected machines were still detected every day. Forgotten servers keep sending the same packet to random addresses, and their traffic usually ranked in the top ten of the daily log. An infection can outlive everyone who forgot about it.',
      note: 'InfoWorld (2010), citing the SANS Internet Storm Center. Explanatory console.',
      heading: 'A trace that does not fade',
      body: 'Some infected machines stayed connected with nobody looking at them.',
      technical:
        'InfoWorld (21 Oct 2010): the SANS Internet Storm Center detected about 200 infected hosts daily and the worm’s traffic usually ranked in the top ten of its daily list.',
      defense: 'Forgotten servers are the ones that stay infected: inventory them and retire them.',
    },
    unreadsl: {
      title: 'What could not be read',
      narration:
        'There is one more limit. The Register could not be read, and what depended on that source is not asserted. The anecdote of the company that managed to keep the worm out for three days comes from InfoWorld, from two thousand and ten. And the comparison with an earlier worm, Code Red, which took thirty-seven minutes to reach its peak, comes from the summary of an IEEE article, not read. Marking these limits keeps the story honest.',
      heading: 'Each fact, with its source',
      body: 'Code Red (37 min) comes from an unread IEEE summary.',
    },
    timeline: {
      title: 'Six months and ten minutes',
      narration:
        'Six months separated the patch from the worm, and ten minutes were enough for it to reach almost everything vulnerable. Six days later Microsoft updated its bulletin, and seven years on the trace was still detected. The time it took to patch is what decided the outcome.',
      note: 'Dates from Microsoft, CAIDA and InfoWorld.',
      heading: 'Timeline',
      body: 'From patch to outbreak, six months; from outbreak to saturation, minutes.',
      technical:
        'Patch on 24 Jul 2002; outbreak on 25 Jan 2003, shortly before 05:30 UTC; Microsoft updated its bulletin on 31 Jan 2003; InfoWorld still saw it in 2010.',
      defense: 'Measure how long you take to apply a critical patch and shorten it.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Slammer left four lessons. The patch existed six months earlier and was not installed. A worm like this acts faster than people can react. With no destructive payload, the traffic was enough to cause the damage. And forgotten servers stay infected years later.',
      heading: 'Defence in layers',
      body: 'Patch, do not expose, segment and forget nothing.',
      defense: 'Start by learning which database servers are reachable from the internet.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Patch in time, do not expose database services, segment the network, keep an inventory, watch for anomalous traffic and have a response plan. With a worm that takes minutes, what was not prepared in advance cannot be prepared in time.',
      heading: 'Before it starts',
      body: 'The best response to a fast worm is the one decided before it existed.',
      technical:
        'CERT/CC and Microsoft advised applying the patch; perimeter filters limit unwanted traffic to database services.',
      defense: 'Check today which database servers are reachable from the internet.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    bulletin: '24 July 2002: bulletin MS02-039 and patch',
    months: 'Six months pass',
    unpatched: 'Many servers remain unpatched',
    patchworked: 'The patch also protected against Slammer',
    nopay: 'No destructive payload',
    onlyscan: 'It only looks for new machines to infect',
    damage: 'The damage: traffic saturating networks',
    atm: 'Bank of America ATMs, affected (InfoWorld)',
    flights: 'Continental Airlines cancels flights (InfoWorld)',
    activation: 'Microsoft products cannot be activated (InfoWorld)',
    elections: 'Interference with elections (CAIDA, no detail)',
    sans: 'SANS: ~200 infected hosts a day (2010)',
    seven: 'Seven years on, the trace remains',
    top10: 'Among the top ten of daily traffic',
    x_bulletin_1: '24 Jul 2002: Microsoft publishes the patch (MS02-039)',
    x_bulletin_2: '25 Jan 2003: the outbreak',
    x_bulletin_3: '31 Jan 2003: Microsoft updates its bulletin',
    x_bulletin_4: 'The patch also protected against Slammer',
    x_noauthor_1: 'Authorship: no source read, not asserted',
    x_noauthor_2: 'Motive: not attributed',
    x_noauthor_3: 'South Korea: 11.82% of observed victims',
    x_noauthor_4: 'It is not a damage balance',
    x_unreadsl_1: 'The Register: could not be read',
    x_unreadsl_2: 'Anecdote of the company that held it off three days: InfoWorld (2010)',
    x_unreadsl_3: 'Code Red (37 min): IEEE summary, not read',
    x_unreadsl_4: 'Each fact, with its source',
  },
  nodes: {
    s1: 'Infected server',
    s2: 'Infected server',
    s3: 'Infected server',
    edge: 'Network router',
    net: 'Internet',
  },
  flow: {
    packet: {
      name: 'A packet',
      desc: '376 bytes, a single send.',
    },
    random: {
      name: 'Random addresses',
      desc: 'Each infected machine tries nonstop.',
    },
    newhost: {
      name: 'A new infected host',
      desc: 'Which starts trying as well.',
    },
  },
  charts: {
    growth: {
      title: 'Infected hosts in the first minutes (illustrative curve)',
      from: '05:30 UTC',
      to: '+10 minutes',
      doubling: 'Doubles every 8.5 seconds',
      ten: 'Over 90% of the vulnerable',
    },
  },
  cards: {
    jan25: {
      kicker: 'Saturday',
      main: '25 January 2003',
      caption: 'It begins to spread shortly before 05:30 UTC.',
    },
    size: {
      kicker: 'Size of the worm',
      main: '376 bytes',
      caption: 'It fitted in a single 404-byte UDP packet including headers.',
    },
    peak: {
      kicker: 'Peak',
      main: '55 million',
      caption: 'Probes per second across the internet, in under three minutes (CAIDA).',
    },
    korea: {
      kicker: 'Observed victims in South Korea',
      main: '11.82%',
      caption: 'Share of the victims CAIDA could observe, not a damage assessment.',
    },
    whatsql: {
      kicker: 'A key idea',
      main: 'A service that is not seen is also a service that gets forgotten',
      caption: 'A general explanation; the patch had been available for six months.',
    },
  },
  docs: {
    lower: {
      title: 'The minimum count',
      stamp: 'CAIDA',
      l1: 'At least 75,000 hosts.',
      l2: '74,856 distinct addresses in 30 minutes.',
      l3: '“Perhaps considerably more”.',
    },
    caveat: {
      title: 'Why it is a floor',
      stamp: 'CAIDA',
      l1: 'Many infected hosts could not be seen from outside.',
      l2: 'Each observer saw only part of the traffic.',
      l3: 'The report itself says the real figure is larger.',
    },
    siebel: {
      title: 'A company that held out',
      stamp: 'InfoWorld',
      l1: 'Siebel Systems kept the worm out for three days.',
      l2: 'It got in the following Monday.',
      l3: 'Little more is given.',
    },
    lesson: {
      title: 'The lesson',
      stamp: 'Perimeter',
      l1: 'An infected machine that connects jumps any defence.',
      l2: 'Watch what enters the network, not just what comes from outside.',
      l3: 'Segment so a failure does not spread.',
    },
  },
  milestones: {
    patch: '24 July 2002: MS02-039 patch',
    outbreak: '25 January 2003: the outbreak',
    update: '31 January 2003: bulletin updated',
    ghost: '21 October 2010: still detected',
  },
  measures: {
    patch: 'Patch in time',
    exposure: 'Do not expose databases',
    segment: 'Segment the network',
    inventory: 'Server inventory',
    watch: 'Watch anomalous traffic',
    plan: 'Response plan',
  },
  grid: {
    hosts: {
      title: 'A network’s vulnerable servers (illustrative)',
      ok: 'Not infected',
      infected: 'Infected',
    },
  },
  layers: {
    patchit: {
      name: 'Patch',
      desc: 'Apply in time what is already fixed.',
    },
    exposeit: {
      name: 'Do not expose',
      desc: 'Databases are not for the internet.',
    },
    segmentit: {
      name: 'Segment',
      desc: 'So a failure does not spread.',
    },
    forgotit: {
      name: 'Forget nothing',
      desc: 'Inventory and retire the old.',
    },
  },
  ending: {
    stats: {
      seconds: {
        value: '{{n, number}} s',
        label: 'to double the number of infected machines (CAIDA)',
      },
      minutes: {
        value: '{{n, number}} min',
        label: 'to infect over 90% of vulnerable servers',
      },
      hosts: {
        value: '≥{{n, number}}',
        label: 'infected hosts, at minimum (CAIDA)',
      },
      bytes: {
        value: '{{n, number}}',
        label: 'bytes: the size of the worm',
      },
    },
    lessons: {
      patch: 'The patch existed six months earlier and was not installed.',
      speed: 'A worm like this acts faster than people can react.',
      payload: 'With no destructive payload, the traffic was enough to cause the damage.',
      ghost: 'Forgotten servers stay infected years later.',
    },
    protections: {
      patch: 'Apply critical patches quickly.',
      exposure: 'Do not leave database services reachable from the internet.',
      segment: 'Segment the network to contain traffic.',
      inventory: 'Keep an inventory and retire what is forgotten.',
      watch: 'Watch for anomalous traffic.',
      plan: 'Prepare a response plan before the incident.',
    },
  },
};

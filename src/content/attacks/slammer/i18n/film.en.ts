/** Texts for the SQL Slammer cinematic. */
export const filmEn = {
  title: 'SQL Slammer',
  subtitle: 'The worm that circled the internet in ten minutes',
  intro:
    'Educational recreation based on the sources cited at the end. The screens are simulated, times are compressed and no code or packet content is shown.',
  steps: {
    patch: {
      title: 'A six-month-old patch',
      narration:
        'On the twenty-fourth of July two thousand and two, Microsoft publishes a fix for a serious flaw in SQL Server. Six months later, many servers still do not have it.',
      note: 'Microsoft bulletin MS02-039. Explanatory console.',
      heading: 'The fix already existed',
      body: 'The problem was not that no solution existed, but that it did not reach every server in time.',
      technical:
        'MS02-039, published 24 Jul 2002, fixes several buffer overruns in the SQL Server 2000 resolution service. Microsoft later noted that the patch also protects against Slammer.',
      defense:
        'A patch that is not installed protects nothing: keep track of which ones are missing.',
    },
    tiny: {
      title: 'A tiny worm',
      narration:
        'The worm was three hundred and seventy-six bytes long. It fitted entirely in a single packet, less than a short text message.',
      note: 'Figures from the CAIDA technical report.',
      heading: 'All in one packet',
      body: 'No files or emails: a single packet was enough for a vulnerable server to be infected.',
      technical: 'CAIDA: 376 bytes, or 404 with headers, in a single UDP packet sent to port 1434.',
      defense: 'Database services should not be reachable from anywhere on the internet.',
    },
    launch: {
      title: 'Trying at random',
      narration:
        'Each infected server spent its time sending the same packet to random addresses. Each hit was a new server sending packets.',
      note: 'Illustrative diagram: the packet’s content is not shown.',
      heading: 'A chain that needs nobody',
      body: 'It did not depend on a person opening anything. It was enough for the server to be on and reachable.',
      defense: 'What does not need to be reachable from outside should not be.',
    },
    speed: {
      title: 'Every eight and a half seconds',
      narration:
        'The number of infected machines doubled every eight point five seconds. In ten minutes it had reached more than ninety percent of the vulnerable servers.',
      note: 'CAIDA figures; the curve is illustrative.',
      heading: 'Faster than anyone can react',
      body: 'No human team can respond in that margin. Only defences set up in advance arrived in time.',
      technical:
        'CAIDA: the size doubled every 8.5 ± 1 seconds and over 90% of vulnerable hosts were infected within 10 minutes. It began shortly before 05:30 UTC on Saturday 25 Jan 2003.',
      defense: 'With a worm like this, the defence has to be in place before it starts.',
    },
    limit: {
      title: 'The network, saturated',
      narration:
        'The infected servers sent so many packets that they filled the connections. The network choked on the worm’s own traffic.',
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
        'The worm did not delete or steal anything. Its only job was to spread, and that was enough to cause the damage.',
      note: 'Per CAIDA. Explanatory console.',
      heading: 'The damage was the noise',
      body: 'A program with no intention to destroy can paralyse services just through the amount of traffic it generates.',
      technical:
        'CAIDA stresses that it carried no destructive payload; beyond looking for new machines to infect, it did nothing else.',
      defense:
        'Plan also for failures that are neither theft nor deletion: saturation is real damage.',
    },
    outages: {
      title: 'ATMs, flights and elections',
      narration:
        'Many Bank of America ATMs went down, Continental Airlines cancelled flights and the CAIDA report even cites interference with elections.',
      note: 'Bank of America, Continental and Microsoft: InfoWorld. Elections: CAIDA, without further detail. Explanatory console.',
      heading: 'Everyday systems, affected',
      body: 'Even those not using SQL Server noticed, because they depended on services that did.',
      technical:
        'InfoWorld cites a good portion of Bank of America’s ATMs failing, Microsoft products that could not be activated and flights cancelled by Continental. CAIDA mentions cancelled flights, interference with elections and ATM failures, without detail.',
      defense:
        'Know which third-party services your service depends on and what happens if they fail.',
    },
    korea: {
      title: 'An uneven distribution',
      narration:
        'Of the victims CAIDA could observe, eleven point eight percent were in South Korea, one of the most connected countries.',
      note: 'Table 1 of the CAIDA report: share of observed victims, not of affected infrastructure.',
      heading: 'Where there were more vulnerable servers',
      body: 'Reach depended on how many unpatched servers there were in each place, not on who the target was.',
      technical:
        'CAIDA: South Korea accounted for 11.82% of observed victims. The report does not assess the impact on its infrastructure.',
      defense: 'An exposed unpatched server is a target, wherever it is.',
    },
    count: {
      title: 'An impossible count',
      narration:
        'At least seventy-five thousand servers were counted, perhaps many more. At its peak, the worm sent more than fifty-five million probes per second.',
      note: 'CAIDA figures.',
      heading: 'Minimums, not totals',
      body: 'Many infected machines could not be seen from outside. The numbers are a floor, not a ceiling.',
      technical:
        'CAIDA: at least 75,000 hosts, “perhaps considerably more”; 74,856 distinct addresses observed in 30 minutes; over 55 million scans per second in under 3 minutes.',
    },
    ghost: {
      title: 'The ghost of Slammer',
      narration:
        'Seven years later, around two hundred infected machines were still detected every day. Forgotten servers keep sending the same packet.',
      note: 'InfoWorld (2010), citing the SANS Internet Storm Center. Explanatory console.',
      heading: 'A trace that does not fade',
      body: 'Some infected machines stayed connected with nobody looking at them.',
      technical:
        'InfoWorld (21 Oct 2010): the SANS Internet Storm Center detected about 200 infected hosts daily and the worm’s traffic usually ranked in the top ten of its daily list.',
      defense: 'Forgotten servers are the ones that stay infected: inventory them and retire them.',
    },
    timeline: {
      title: 'Six months and ten minutes',
      narration:
        'Six months separated the patch from the worm, and ten minutes were enough for it to reach almost everything vulnerable.',
      note: 'Dates from Microsoft, CAIDA and InfoWorld.',
      heading: 'Timeline',
      body: 'The time it took to patch is what decided the outcome.',
      technical:
        'Patch on 24 Jul 2002; outbreak on 25 Jan 2003, shortly before 05:30 UTC; Microsoft updated its bulletin on 31 Jan 2003; InfoWorld still saw it in 2010.',
      defense: 'Measure how long you take to apply a critical patch and shorten it.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Patch in time, do not expose database services, segment the network, keep an inventory, watch for anomalous traffic and have a response plan.',
      heading: 'Before it starts',
      body: 'With a worm that takes minutes, what was not prepared in advance cannot be prepared in time.',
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
    size: {
      kicker: 'Size of the worm',
      main: '376 bytes',
      caption: 'It fitted in a single 404-byte UDP packet including headers.',
    },
    korea: {
      kicker: 'Observed victims in South Korea',
      main: '11.82%',
      caption: 'Share of the victims CAIDA could observe, not a damage assessment.',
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
    peak: {
      title: 'The peak',
      stamp: 'CAIDA',
      l1: 'Over 55 million scans per second.',
      l2: 'In under 3 minutes.',
      l3: 'A single host reached 26,000 per second.',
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

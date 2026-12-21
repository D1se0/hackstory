/** Texts for the extended version of BlueKeep. */
export const filmEn = {
  title: 'BlueKeep, in depth',
  subtitle: 'The full story of the worm everyone feared and that never arrived',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: mass-spread scenarios are hypothetical, because BlueKeep did not cause a worm. The images are diagrams; there is no code or real commands.',
  steps: {
    spring: {
      title: 'May 2019',
      narration:
        'May two thousand and nineteen. Microsoft releases a fix for a flaw that, in its own words, could turn into a worm like WannaCry. For months, half the world holds its breath. This is the story of BlueKeep, the worm everyone feared and that, at least so far, never arrived.',
      heading: 'A threat that did not arrive',
      body: 'It is an unusual story: that of a foretold disaster that did not happen, and of what we can learn precisely from that.',
    },
    rdp: {
      title: 'Controlling a PC from afar',
      narration:
        'Windows Remote Desktop lets you control a computer from somewhere else. Administrators and support providers use it daily to work without travelling. It is very practical, and that is why many companies leave it open to the internet. But a service open to the internet is within reach of anyone who looks for it.',
      heading: 'A very practical door',
      body: 'The convenient and the secure do not always coincide. Every convenience opened to the outside is also an opportunity for others.',
      technical: 'It is known as RDP and listens on port 3389.',
      defense:
        'A remote administration service should not be exposed directly to the internet: better behind a VPN.',
    },
    port: {
      title: 'Port 3389',
      narration:
        'Each network service listens on a port, like a numbered mailbox. The one for remote desktop is three thousand three hundred and eighty-nine. Before BlueKeep it was already a common way in for attackers, usually by guessing passwords. Searching for machines with that port open is something done constantly across the internet.',
      heading: 'A well-known mailbox',
      body: 'A port being well known is not a flaw: leaving it open without need is.',
      technical:
        'Before BlueKeep it was already a common way in for attackers, usually by guessing passwords.',
      defense: 'If you do not need the service from outside, close it.',
    },
    exposure: {
      title: 'A door inward',
      narration:
        'Seen in layers: inside is the office with its machines and data. In the middle, the remote desktop service. And outside, the whole internet. If the service is open, nothing else stands between the outside and the inside. Everything depends on that service having no flaws, and on nobody guessing the passwords.',
      heading: 'A single barrier',
      body: 'When one service is the only protection, any flaw in it is a flaw of the whole system.',
      defense: 'Add layers: VPN, strong authentication and a separate network.',
    },
    flaw: {
      title: 'A flaw before sign-in',
      narration:
        'In two thousand and nineteen a flaw is discovered in that service. A stranger can exploit it without a password and without anyone clicking anything. Normally you must identify yourself to reach a machine. Here the flaw was before that step: the server could be attacked by whoever knocked on its door.',
      note: 'Simplified diagram: it does not show how the flaw is exploited.',
      heading: 'CVE-2019-0708, “BlueKeep”',
      body: 'It is like a doorman who, before asking for ID, is already influenced by whoever approaches.',
      technical:
        'Microsoft describes it as a remote code execution flaw with no authentication and no user interaction.',
      defense:
        'Requiring authentication before the service processes anything (NLA) closes this type of attack.',
    },
    affected: {
      title: 'Who was affected',
      narration:
        'The flaw affected Windows 7, Windows Server 2008 and 2008 R2, and also XP and Server 2003, which no longer received support. Windows 8 and later versions were not affected. In other words: the problem was concentrated in veteran systems, precisely those hardest to update in industrial and business environments.',
      heading: 'The veteran in the crosshairs',
      body: 'Old systems accumulate known flaws and, once out of support, stop receiving fixes.',
      technical:
        'According to Microsoft: Windows 7, Server 2008 and 2008 R2, plus XP and Server 2003. Windows 8 and later are not affected.',
      defense: 'Plan the retirement of unsupported systems before a crisis demands it.',
    },
    wormgrid: {
      title: 'The fear: a worm',
      narration:
        'If an infected machine can attack other vulnerable machines on its own, the spread becomes unstoppable. That is what Microsoft feared. Since BlueKeep required no password or click, it could serve as the basis for a worm, as EternalBlue had done with WannaCry. What you see is a hypothetical scenario: it is not what happened.',
      note: 'Hypothetical scenario: not what happened.',
      heading: 'What “wormable” means',
      body: 'A worm jumps from machine to machine with nobody’s help. A worm’s speed outpaces any human response.',
      technical:
        'Microsoft warned that the flaw could turn into a worm and urged updating as soon as possible. That it is possible in theory does not mean it happened: that mass attack did not occur.',
      defense: 'When a flaw allows automatic spread, the patch is urgent, not routine.',
    },
    patch: {
      title: '14 May 2019',
      narration:
        'On the fourteenth of May, Microsoft releases the fix and, unusually, also for Windows XP and Server 2003, which no longer received support. Supported systems with automatic updates were protected on their own. For the rest, Microsoft published the patches and asked people to install them.',
      note: 'Explanatory console: it describes what happens; these are not real commands.',
      heading: 'A patch that reaches the old',
      body: 'Fixing unsupported systems is an exception. It is best not to count on it.',
      technical:
        'The update for XP and Server 2003 is KB4500331. Machines nobody updated stayed unprotected.',
      defense:
        'Turn on automatic updates and retire unsupported systems or isolate them from the internet.',
    },
    scan: {
      title: 'Almost a million exposed',
      narration:
        'Two weeks later, a researcher scans the internet and finds about nine hundred and fifty thousand vulnerable machines, open to anyone. The patch already existed, but hundreds of thousands of machines had not applied it. And that only counts those visible from the internet: inside internal networks, the number could be much larger.',
      note: 'Figure from Robert Graham (Errata Security), estimated after repeating the scan.',
      heading: 'The window is still open',
      body: 'A published patch is not an applied patch. The difference between them is the risk.',
      technical:
        'Graham looked for machines with port 3389 open and checked which were vulnerable: about 950,000 after repeating the scan.',
      defense:
        'Measure your own exposure: knowing which services are visible from the internet is the first step.',
    },
    caveats: {
      title: 'A figure with nuances',
      narration:
        'That figure should be read with care. It is an estimate. Some of the machines that responded could have been decoys set up by researchers. And more than one million two hundred thousand others required prior authentication, so they could not be checked: they might or might not be vulnerable. Exposure figures are guidance, not a census.',
      note: 'According to the Errata Security analysis.',
      heading: 'Measuring with humility',
      body: 'A good figure comes with its limits. Hiding them does more harm than having no figure.',
      technical: 'In Graham’s analysis, 1,235,448 machines required NLA and could not be checked.',
      defense: 'When you cite an estimate, also cite its margin of error.',
    },
    warnings: {
      title: 'Warnings and more warnings',
      narration:
        'Microsoft, researchers and the NSA itself ask people to update. The warnings pile up over weeks: the patch on the fourteenth of May, the scan on the twenty-eighth, the NSA advisory on the fourth of June. For an agency like the NSA to publish an advisory to patch one specific flaw is not common. It was done because the risk of a worm was real.',
      note: 'Dates: Microsoft, Errata Security and NSA.',
      heading: 'An unusual alarm',
      body: 'When several different sources say the same thing, it pays to listen.',
      technical:
        'The NSA published its advisory on 4 June 2019 and also asked to enable NLA or disable the service if not needed. CISA echoed it the same day.',
      defense: 'Heeding a warning in time is the cheapest thing an organization can do.',
    },
    module: {
      title: 'A public tool',
      narration:
        'On the sixth of September a public module appears to exploit the flaw. Crashes of the remote desktop service shoot up. Having a public tool brings the attack within reach of many more people. But the first version was unreliable: rather than infect, it often just crashed the machine.',
      note: 'Figures from Microsoft (November 2019 report).',
      heading: 'When there are tools, there are attempts',
      body: 'An unstable public exploit is already a risk: a crashed machine is also an outage.',
      technical:
        'Microsoft notes that service crashes went from 10 to 100 a day from 6 September and that the module “appears unstable”.',
      defense: 'Watch for unexpected restarts and crashes on servers with remote desktop.',
    },
    crashes: {
      title: 'Ten, a hundred',
      narration:
        'The signal shows in a single chart: before the sixth of September, about ten service crashes a day; afterwards, a hundred. It is a tenfold increase due not to a successful attack, but to many failed attempts. That the module was unstable was, in a way, a stroke of luck for the victims.',
      note: 'Illustrative chart; the two marked values are figures from Microsoft.',
      heading: 'A hint, not an infection',
      body: 'An attack’s failures leave traces. Those traces are gold for whoever is watching.',
      technical: 'Microsoft: from 10 to 100 service crashes a day since 6 September 2019.',
    },
    first: {
      title: '2 November',
      narration:
        'The second of November two thousand and nineteen. A researcher sees his decoys restarting nonstop. Someone is attempting a mass attack, but not with a worm. The attackers went through a list of machines with remote desktop exposed and tried to get into them. Where they succeeded, they installed a program to mine cryptocurrency.',
      note: 'Based on Microsoft’s report and the specialist press.',
      heading: 'The first real attacks',
      body: 'What arrived was not an epidemic, but an attack aimed at a list.',
      technical:
        'Kevin Beaumont warned on 2 November 2019 of his decoy’s crashes. According to Microsoft, they were human operators and the same group had earlier run mining campaigns without BlueKeep.',
      defense: 'An exposed, unpatched service ends up being found by whoever looks for it.',
    },
    operator: {
      title: 'An operator and a list',
      narration:
        'The scheme was simple. A human operator had a list of addresses with remote desktop exposed. A server went through them one by one, trying to exploit the flaw. Where it worked, it installed a cryptocurrency-mining program. There was no automatic spread: each machine attacked was so because it was on the list.',
      note: 'High-level diagram based on Microsoft’s report.',
      heading: 'Miners, not ransomware',
      body: 'The goal was to earn money from other people’s computing power, quietly.',
      technical:
        'Microsoft describes them as human operators; the same group had earlier run mining campaigns without BlueKeep.',
      defense:
        'A machine that suddenly runs slowly with the CPU maxed out may be mining for someone else.',
    },
    noworm: {
      title: 'It did not spread by itself',
      narration:
        'Infected machines did not attack others on their own: everything depended on an operator’s list. With no automatic spread, the damage was limited to the machines on the list and the feared epidemic did not occur. Why a worm never emerged is not established in the sources consulted.',
      note: 'Researchers’ analysis reported by BleepingComputer.',
      heading: 'An attack, not a worm',
      body: 'The difference is enormous: an attack is measured in machines; a worm, in proportions.',
      technical:
        'Traffic analysis showed no self-propagation: the attacking server took addresses from a list.',
      defense: 'Do not depend on a “serious” flaw never being exploited: luck is not a plan.',
    },
    forgotten: {
      title: 'Forgotten machines',
      narration:
        'Among the vulnerable were devices placed by suppliers and third parties that nobody watched. The company updated its own machines. But a server installed by a supplier, and forgotten, stayed open and unpatched. A complete inventory of what is visible from the internet is the only thing that finds it.',
      note: 'Illustrative diagram based on Microsoft’s report.',
      heading: 'The PC missing from the inventory',
      body: 'The risk was not where everyone looked, but in the corner nobody remembered.',
      technical:
        'Microsoft notes that many unpatched machines could be “unattended” remote desktop devices placed by vendors. And that BlueKeep can be exploited without leaving obvious traces.',
      defense:
        'Keep an inventory of everything visible from the internet, including what others install.',
    },
    nla: {
      title: 'Asking for identity first',
      narration:
        'With network-level authentication, NLA, the attacker must identify themselves before reaching the vulnerable service. NLA moves the identity check to the start. Whoever has no credentials does not even get to talk to the weak part of the service. The NSA recommended it as a stopgap until the patch is applied.',
      heading: 'A simple barrier',
      body: 'Putting the identity check first is a general principle: what cannot be touched cannot be broken.',
      technical: 'In Graham’s analysis, 1,235,448 machines required NLA and could not be checked.',
      defense:
        'Enable NLA, restrict access to remote desktop and apply the patch: they are layers, not alternatives.',
    },
    window: {
      title: '172 days',
      narration:
        'Between the patch and the first mass attacks nearly six months passed: one hundred and seventy-two days. Whoever updated in that time was spared. This time there was time. There is not always: in other cases, attacks arrive within hours or days of the flaw being published.',
      note: 'Days between 14 May and 2 November 2019.',
      heading: 'The window of opportunity',
      body: 'Every day without applying the patch is margin given away.',
      technical:
        'On 14 May, the patch. On 6 September, a public module. On 2 November, the first observed mass attack.',
      defense: 'Count the days since the patch came out.',
    },
    warning: {
      title: 'A warning, not the end',
      narration:
        'Microsoft warned that, over time, the flaw could be used for worse things than mining cryptocurrency. As of Microsoft’s report, there were no verified attacks with ransomware or other harmful programs. The warning stood: that there has been little harm so far is no reason to leave a serious flaw unfixed.',
      note: 'State as of November 2019, per Microsoft.',
      heading: 'What did not happen, yet',
      body: 'The absence of catastrophe does not prove the absence of risk.',
      technical:
        'Microsoft writes that the exploit “will likely be used to deliver more damaging payloads than miners” and that improvements making it more effective could not be ruled out.',
      defense: 'Fix serious flaws even if they have not yet caused harm.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'BlueKeep left four lessons. The time between patch and attack is margin: use it. An administration service open to the internet is an open door. What is forgotten or old is where the way in is. And that the worst did not happen does not mean it was impossible.',
      heading: 'Defence in layers',
      body: 'No measure suffices alone. Together, they stop a serious flaw from becoming a crisis.',
      defense: 'Patch, enable NLA, do not expose the service and know what you have.',
    },
    defense: {
      title: 'How to prevent it',
      narration:
        'Updating, enabling NLA, not exposing the service and knowing which machines you have closes the door to this kind of flaw. Retiring unsupported systems and watching for strange access complete the picture. BlueKeep was not a catastrophe, but it was a rehearsal: it shows the world knows what has to be done, and sometimes does not quite do it.',
      heading: 'Fewer doors, better watched',
      body: 'There is no magic measure. It is the sum of patching, restricting, inventorying and watching.',
      technical:
        'The measures Microsoft and the NSA recommended were applying the patch, enabling NLA and disabling the service if not needed.',
      defense: 'Check today which remote desktops you have open to the internet.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    date: '14 May 2019: Microsoft releases the fix',
    legacy: 'Also for Windows XP and Server 2003, already out of support',
    unaffected: 'Windows 8 and later are not affected',
    auto: 'With automatic updates, you are protected',
    rest: 'Whoever does not update stays exposed',
    tool: '6 September 2019: a public module appears',
    crashes: 'Service crashes go from 10 to 100 a day',
    unstable: 'The module is unstable: it often just crashes the machine',
    waiting: 'There is still no reliable mass attack',
    miners: 'The first attacks install cryptocurrency miners',
    noransom: 'No verified ransomware as of November',
    worse: 'Microsoft warns: it could be used for something worse',
    traces: 'And it can be exploited without obvious traces',
  },
  counters: {
    days: 'days between the patch and the first mass attacks',
  },
  milestones: {
    patch: 'Microsoft releases the patch',
    scan: 'Almost a million machines exposed',
    nsa: 'NSA advisory',
    module: 'Public module',
    attacks: 'First mass attacks',
  },
  measures: {
    patch: 'Apply the patch',
    nla: 'Enable NLA',
    exposure: 'Do not expose remote desktop',
    inventory: 'Inventory what is visible from the internet',
    legacy: 'Retire unsupported systems',
    monitor: 'Watch for strange access and crashes',
  },
  grid: {
    hypo: {
      title: 'Hypothetical worm scenario (did not happen)',
      ok: 'Untouched',
      infected: 'Infected (hypothetical)',
    },
    inventory: {
      title: 'A company’s machines (illustrative)',
      ok: 'In the inventory',
      isolated: 'Forgotten: installed by a third party',
    },
  },
  layers: {
    office: {
      name: 'The office',
      desc: 'The organization’s machines and data.',
    },
    rdpservice: {
      name: 'Remote desktop',
      desc: 'The service that allows entry from outside.',
    },
    wild: {
      name: 'The internet',
      desc: 'Anyone can knock on the door.',
    },
    patchit: {
      name: 'Patch',
      desc: 'As soon as possible: every day counts.',
    },
    nlaon: {
      name: 'Enable NLA',
      desc: 'Identity first, service after.',
    },
    hide: {
      name: 'Do not expose the service',
      desc: 'Behind a VPN, not on the internet.',
    },
    know: {
      name: 'Know what you have',
      desc: 'An inventory of what is visible from outside.',
    },
  },
  flow: {
    stranger: {
      name: 'A stranger',
      desc: 'No password or click from anyone.',
    },
    prelogin: {
      name: 'Before sign-in',
      desc: 'The flaw sits before identity is requested.',
    },
    server: {
      name: 'The server',
      desc: 'May end up running whatever the attacker wants.',
    },
    oplist: {
      name: 'The operator’s list',
      desc: 'Addresses with remote desktop exposed.',
    },
    oprun: {
      name: 'The attack server',
      desc: 'Goes through the list one by one.',
    },
    opminer: {
      name: 'Cryptocurrency miner',
      desc: 'Where it works, it installs a mining program.',
    },
    intruder: {
      name: 'An attacker',
      desc: 'With no valid credentials.',
    },
    gate: {
      name: 'NLA',
      desc: 'Asks for identity before letting anyone through.',
    },
    service: {
      name: 'The vulnerable service',
      desc: 'It never even talks to someone who has not identified themselves.',
    },
  },
  docs: {
    remote: {
      title: 'Remote desktop',
      stamp: 'RDP',
      l1: 'Controlling a computer from somewhere else.',
      l2: 'Used daily to work without travelling.',
      l3: 'Many companies leave it open to the internet.',
    },
    usage: {
      title: 'Who uses it',
      stamp: 'Use',
      l1: 'System administrators.',
      l2: 'Support providers.',
      l3: 'And, before BlueKeep, those guessing passwords.',
    },
    versions: {
      title: 'Affected versions',
      stamp: 'Microsoft',
      l1: 'Windows 7, Server 2008 and 2008 R2.',
      l2: 'Also XP and Server 2003, out of support.',
      l3: 'An exceptional patch covered them.',
    },
    notaffected: {
      title: 'Not affected',
      stamp: 'Protected',
      l1: 'Windows 8 and later.',
      l2: 'With automatic updates, they were protected on their own.',
      l3: 'The rest had to install the patch.',
    },
    decoys: {
      title: 'The decoys',
      stamp: 'Caution',
      l1: 'An estimate: about 950,000 machines.',
      l2: 'Some could be researchers’ decoys.',
      l3: 'Others could not be checked.',
    },
    nlacount: {
      title: 'Those requiring NLA',
      stamp: 'Unchecked',
      l1: '1,235,448 machines required prior authentication.',
      l2: 'It could not be known whether they were vulnerable.',
      l3: 'A guide figure, not a census.',
    },
    analysis: {
      title: 'An attack, not a worm',
      stamp: 'Analysis',
      l1: 'Traffic showed no self-propagation.',
      l2: 'The attacking server took addresses from a list.',
      l3: 'Why a worm never emerged is not established in the sources consulted.',
    },
    unknown: {
      title: 'What is not known',
      stamp: 'Open',
      l1: 'Why a worm did not appear.',
      l2: 'Whether it could be used for something worse in future.',
      l3: 'Microsoft does not rule it out.',
    },
  },
  cards: {
    spring: {
      kicker: 'Spring',
      main: '14 May 2019',
      caption: 'Microsoft releases the BlueKeep fix.',
    },
    port: {
      kicker: 'The remote desktop port',
      main: '3389',
      caption:
        'Known as RDP. Before BlueKeep it was already a common way in for attackers, usually by guessing passwords.',
    },
    exposed: {
      kicker: 'Vulnerable machines in view',
      main: '950,000',
      caption:
        'Estimate by Robert Graham (Errata Security) after repeating the scan. Some could be decoys, and those requiring NLA could not be checked.',
    },
    first: {
      kicker: 'First mass attacks',
      main: '2 November 2019',
      caption: 'A researcher sees his decoys fall: someone attacks a list of machines.',
    },
  },
  charts: {
    crashes: {
      title: 'Daily remote desktop service crashes (Microsoft figures)',
      from: 'Before 6 September',
      to: 'After',
      before: '~10 a day',
      after: '~100 a day',
    },
  },
  ending: {
    stats: {
      exposed: {
        value: '~{{n, number}}',
        label: 'vulnerable machines seen from the internet',
      },
      days: {
        value: '{{n, number}}',
        label: 'days between the patch and the first mass attack',
      },
      crashes: {
        value: '{{n, number}}',
        label: 'daily service crashes after the public module',
      },
      nla: {
        value: '{{n, number}}',
        label: 'machines with NLA, which could not be checked',
      },
    },
    lessons: {
      window: 'The time between patch and attack is margin: use it.',
      exposure: 'An administration service open to the internet is an open door.',
      legacy: 'What is forgotten or old is where the way in is.',
      luck: 'That the worst did not happen does not mean it was impossible.',
    },
    protections: {
      patch: 'Apply security patches as soon as they come out.',
      nla: 'Enable NLA on remote desktop.',
      close: 'Do not expose RDP to the internet: use a VPN.',
      inventory: 'Keep an inventory of what is visible from outside.',
      replace: 'Replace or isolate unsupported systems.',
      watch: 'Watch for restarts, crashes and anomalous access.',
    },
  },
};

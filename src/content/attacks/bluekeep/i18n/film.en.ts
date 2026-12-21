/** Texts of the BlueKeep cinematic. */
export const filmEn = {
  title: 'BlueKeep',
  subtitle: 'The worm everyone feared and that never came',
  intro:
    'Educational re-enactment based on the sources listed at the end. Screens are simulated, timings are compressed and the mass-infection scenarios are hypothetical: BlueKeep did not cause a worm.',
  steps: {
    context: {
      title: 'Running a PC from afar',
      narration:
        'Windows Remote Desktop lets you control a computer from somewhere else. Many companies leave it open to the internet.',
      heading: 'A very handy door',
      body: 'Administrators and support providers use it daily to work without travelling. But a service open to the internet is within reach of anyone who looks for it.',
      technical:
        'It is known as RDP and listens on port 3389. Even before BlueKeep it was a common way in for attackers, usually by guessing passwords.',
      defense:
        'A remote administration service should not face the internet directly: better behind a VPN.',
    },
    flaw: {
      title: 'A flaw before sign-in',
      narration:
        'In 2019 a flaw is found in that service. A stranger can exploit it without a password and without anyone clicking anything.',
      note: 'Simplified diagram: it does not show how the flaw is exploited.',
      heading: 'CVE-2019-0708, "BlueKeep"',
      body: 'Normally you must identify yourself to reach a computer. Here the flaw sat before that step: the server could be attacked by anyone who knocked on its door.',
      technical:
        'Microsoft describes it as an unauthenticated remote code execution flaw needing no user interaction, in Windows 7, Windows Server 2008 and 2008 R2, and also in XP and Server 2003. Windows 8 and later are not affected.',
      defense:
        'Requiring authentication before the service processes anything (NLA) shuts down this kind of attack.',
    },
    worm: {
      title: 'The fear: a worm',
      narration:
        'If an infected computer can attack other vulnerable computers on its own, the spread becomes unstoppable. That is what Microsoft feared.',
      note: 'Hypothetical scenario: it is not what happened.',
      heading: 'What "wormable" means',
      body: 'A worm jumps from computer to computer with nobody’s help. Since BlueKeep needed no password or click, it could serve as the basis for one, as EternalBlue did for WannaCry.',
      technical:
        'Microsoft warned the flaw could become a worm and urged updating at once. Being possible in theory does not mean it happened: that mass attack did not occur.',
      defense: 'When a flaw allows automatic spread, the patch is urgent, not routine.',
    },
    patch: {
      title: '14 May 2019',
      narration:
        'Microsoft releases the fix and, unusually, also for Windows XP and Server 2003, which no longer received support.',
      note: 'Explanatory console: it describes what happens, these are not real commands.',
      heading: 'A patch that reaches the old',
      body: 'Supported systems with automatic updates were protected on their own. For the rest, Microsoft published the patches and asked people to install them.',
      technical:
        'The update for XP and Server 2003 is KB4500331. Computers that nobody updated stayed unprotected.',
      defense:
        'Turn on automatic updates and retire unsupported systems, or isolate them from the internet.',
    },
    scan: {
      title: 'Nearly a million exposed',
      narration:
        'Two weeks later, a researcher scans the internet and finds about 950,000 vulnerable computers, open to anyone.',
      note: 'Figure from Robert Graham (Errata Security), estimated after repeating the scan.',
      heading: 'The window is still open',
      body: 'A patch existed, but hundreds of thousands of computers had not applied it. And that only counts the ones visible from the internet.',
      technical:
        'Graham looked for computers with port 3389 open and checked which were vulnerable: about 950,000 after rescanning. Some could be honeypots, and those requiring NLA could not be checked.',
      defense:
        'Measure your own exposure: knowing which services are visible from the internet is the first step.',
    },
    warnings: {
      title: 'Warnings and more warnings',
      narration:
        'Microsoft, researchers and even the NSA urge people to update. The warnings pile up over weeks.',
      note: 'Dates: Microsoft, Errata Security and NSA.',
      heading: 'An unusual alarm',
      body: 'It is not common for an agency like the NSA to publish an advisory to patch one specific flaw. It did so because the risk of a worm was real.',
      technical:
        'The NSA published its advisory on 4 June 2019 and also urged turning on NLA or disabling the service if not needed. CISA echoed it the same day.',
      defense: 'Heeding a warning in time is the cheapest thing an organisation can do.',
    },
    module: {
      title: 'A public tool',
      narration:
        'On 6 September a public module to exploit the flaw appears. Crashes of the remote desktop service shoot up.',
      note: 'Figures from Microsoft (November 2019 report).',
      heading: 'Where there are tools, there are attempts',
      body: 'A public tool brings attacks within reach of far more people. But the first version was unreliable: rather than infecting, it often just crashed the computer.',
      technical:
        'Microsoft notes the service crashes went from 10 to 100 a day from 6 September and that the module "appears to be unstable". How it works is not detailed here.',
      defense:
        'An unstable public exploit is already a risk: a crashed computer is also an outage.',
    },
    first: {
      title: '2 November',
      narration:
        'A researcher sees his decoys restarting non-stop. Someone is attacking en masse, but not with a worm.',
      note: 'Based on Microsoft’s report and the specialist press.',
      heading: 'The first real attacks',
      body: 'The attackers went down a list of computers with remote desktop exposed and tried to get in. Where they succeeded, they installed a cryptocurrency miner.',
      technical:
        'Kevin Beaumont reported on 2 November 2019 the crashes of his decoy. According to Microsoft, they were human operators, and the same group had run mining campaigns without BlueKeep before.',
      defense: 'An exposed, unpatched service ends up found by whoever looks for it.',
    },
    noworm: {
      title: 'It did not spread on its own',
      narration:
        'Infected computers did not attack others by themselves: everything depended on an operator’s list.',
      note: 'Researchers’ analysis reported by BleepingComputer.',
      heading: 'An attack, not a worm',
      body: 'Without automatic spread, the damage stayed limited to the computers on the list and the feared epidemic did not happen.',
      technical:
        'Traffic analysis showed no self-propagation: the attacking server took addresses from a list. Why it never became a worm is not established in the sources consulted.',
      defense: 'Do not count on a "serious" flaw never being exploited: luck is not a plan.',
    },
    forgotten: {
      title: 'Forgotten machines',
      narration:
        'Among the vulnerable were devices placed by suppliers and third parties that nobody was watching.',
      note: 'Illustrative diagram based on Microsoft’s report.',
      heading: 'The PC missing from the inventory',
      body: 'The company kept its own computers updated. But a server installed by a supplier, and forgotten, stayed open and unpatched.',
      technical:
        'Microsoft notes that many unpatched machines could be "unmonitored" remote desktop appliances placed by suppliers. And that BlueKeep can be exploited without leaving obvious traces.',
      defense:
        'Keep an inventory of everything visible from the internet, including what others install.',
    },
    nla: {
      title: 'Asking for identity first',
      narration:
        'With network-level authentication (NLA), the attacker must identify themselves before reaching the vulnerable service.',
      heading: 'A simple barrier',
      body: 'NLA moves the identity check to the start. Without credentials, an attacker cannot even talk to the weak part of the service.',
      technical:
        'In Graham’s scan, 1,235,448 computers required NLA and could not be checked. The NSA recommended turning it on as an interim measure until patching.',
      defense:
        'Turn on NLA, restrict access to remote desktop and apply the patch: they are layers, not alternatives.',
    },
    window: {
      title: '172 days',
      narration:
        'Between the patch and the first mass attacks almost six months went by. Whoever updated in that time was spared.',
      note: 'Days between 14 May and 2 November 2019.',
      heading: 'The window of opportunity',
      body: 'This time there was time. There is not always: in other cases, attacks arrive within hours or days of a flaw being published.',
      technical:
        'On 14 May, the patch. On 6 September, a public module. On 2 November, the first mass attack observed. Those who had patched were left out.',
      defense:
        'Count the days since the patch came out: each day without applying it is margin given away.',
    },
    warning: {
      title: 'A warning, not the end',
      narration:
        'Microsoft warned that, in time, the flaw could be used for things worse than mining cryptocurrency.',
      note: 'Status in November 2019, according to Microsoft.',
      heading: 'What has not happened, yet',
      body: 'As of Microsoft’s report, there were no verified attacks with ransomware or other harmful programs. The warning still stood.',
      technical:
        'Microsoft writes that the exploit "will likely be used to deliver payloads more impactful and damaging than coin miners" and that improvements making it more effective could not be ruled out.',
      defense: 'Little damage so far is no reason to leave a serious flaw unfixed.',
    },
    defense: {
      title: 'How to prevent it',
      narration:
        'Updating, turning on NLA, not exposing the service and knowing what machines you have closes the door on flaws like this.',
      heading: 'Fewer doors, better watched',
      body: 'BlueKeep was not a catastrophe, but it was a rehearsal: it shows the world knows what to do, and sometimes does not fully do it.',
      technical:
        'The measures Microsoft and the NSA recommended were applying the patch, turning on NLA and disabling the service if not needed.',
      defense: 'Check today which remote desktops you have open to the internet.',
    },
  },
  nodes: {
    internet: 'Internet',
    stranger: 'Stranger',
    login: 'Sign-in',
    server: 'Remote server',
    first: 'First server',
    pc1: 'Computer A',
    pc2: 'Computer B',
    pc3: 'Computer C',
    pc4: 'Computer D',
    pc5: 'Computer E',
    operator: 'Attack operator',
    list: 'List of machines',
    target1: 'Machine on the list',
    target2: 'Machine on the list',
    target3: 'Machine on the list',
    company: 'Company',
    patched: 'Patched server',
    box: 'Forgotten machine',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    date: '14 May 2019: Microsoft releases the fix',
    legacy: 'Also for Windows XP and Server 2003, no longer supported',
    unaffected: 'Windows 8 and later are not affected',
    auto: 'With automatic updates, you are protected',
    rest: 'Whoever does not update stays exposed',
    tool: '6 September 2019: a public module appears',
    crashes: 'Service crashes go from 10 to 100 a day',
    unstable: 'The module is unstable: it often just crashes the computer',
    waiting: 'There is still no reliable mass attack',
    miners: 'The first attacks install cryptocurrency miners',
    noransom: 'No verified ransomware up to November',
    worse: 'Microsoft warns: it could be used for something worse',
    traces: 'And it can be exploited without obvious traces',
  },
  counters: {
    days: 'days between the patch and the first mass attacks',
  },
  milestones: {
    patch: 'Microsoft releases the patch',
    scan: 'Nearly a million computers exposed',
    nsa: 'NSA advisory',
    module: 'Public module',
    attacks: 'First mass attacks',
  },
  measures: {
    patch: 'Apply the patch',
    nla: 'Turn on NLA',
    exposure: 'Do not expose remote desktop',
    inventory: 'Inventory what is visible from the internet',
    legacy: 'Retire unsupported systems',
    monitor: 'Watch for odd access and crashes',
  },
  ending: {
    stats: {
      exposed: {
        value: '~{{n, number}}',
        label: 'vulnerable computers seen from the internet',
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
        label: 'computers with NLA, which could not be checked',
      },
    },
    lessons: {
      window: 'The time between patch and attack is margin: use it.',
      exposure: 'An administration service open to the internet is an open door.',
      legacy: 'What is forgotten or old is where attackers get in.',
      luck: 'That the worst did not happen does not mean it was impossible.',
    },
    protections: {
      patch: 'Apply security patches as soon as they are out.',
      nla: 'Turn on NLA for remote desktop.',
      close: 'Do not expose RDP to the internet: use a VPN.',
      inventory: 'Keep an inventory of what is visible from outside.',
      replace: 'Replace or isolate unsupported systems.',
      watch: 'Watch for restarts, crashes and odd logins.',
    },
  },
  cards: {
    port: {
      kicker: 'The remote desktop port',
      main: '3389',
      caption:
        'Known as RDP. Before BlueKeep it was already a common way in for attackers, usually by guessing passwords.',
    },
    exposed: {
      kicker: 'Vulnerable machines in plain view',
      main: '950,000',
      caption:
        'Estimate by Robert Graham (Errata Security) after repeating the scan. Some could be decoys, and those requiring NLA could not be checked.',
    },
  },
  docs: {
    analysis: {
      title: 'An attack, not a worm',
      stamp: 'Analysis',
      l1: 'The traffic showed no self-propagation.',
      l2: 'The attacking server took its addresses from a list.',
      l3: 'Why it never became a worm is not established in the sources consulted.',
    },
  },
  flow: {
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
      desc: 'Never even talks to someone who has not identified themselves.',
    },
  },
};

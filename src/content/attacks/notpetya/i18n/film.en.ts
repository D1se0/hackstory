/** Texts of the NotPetya film. */
export const filmEn = {
  title: 'NotPetya',
  subtitle: 'The fake ransom that wrecked half the world',
  intro:
    'Educational re-creation based on the sources listed at the end. Screens are simulated and timings are compressed.',
  steps: {
    context: {
      title: 'Ukraine, 2017',
      narration:
        'Ukraine has been in conflict with Russia for years, under repeated cyberattacks. Many companies use the same tax program.',
      heading: 'A country in the crosshairs',
      body: 'M.E.Doc was a Ukrainian accounting program used to file taxes. Any company doing business there might have it installed, including branches of multinationals.',
      technical:
        'The attack broke out on 27 June, the eve of a national holiday. Ukraine had already suffered attacks on its power grid in 2015 and 2016.',
      defense:
        'Software that is mandatory or very widespread in a country is a very attractive target and deserves special care.',
    },
    backdoor: {
      title: 'A door in the update',
      narration:
        'Months earlier, attackers get into M.E.Doc’s maker and hide a backdoor in its updates.',
      heading: 'Supply-chain attack',
      body: 'Instead of attacking each victim, they attacked their supplier. The updates customers installed in good faith carried the backdoor inside.',
      technical:
        'ESET found the backdoor in updates from April, May and June 2017. CISA says it had been in the development environment since 14 April.',
      defense:
        'Software makers must protect how they build and ship. Customers should watch what programs do after updating.',
    },
    update: {
      title: '27 June',
      narration: 'That morning an update arrives like any other. Behind it comes NotPetya.',
      note: 'Explanatory console: it describes what happens; these are not real commands.',
      heading: 'Normality as a disguise',
      body: 'Users saw nothing odd: the usual program updating from its usual server.',
      technical:
        'Microsoft saw the first infections start from M.E.Doc’s update process. The company was a victim too: the attackers used stolen credentials.',
      defense:
        'Third-party programs hardly ever need administrator rights. The fewer they have, the less harm they can do.',
    },
    exploit: {
      title: 'An old acquaintance',
      narration:
        'To jump to other computers it uses EternalBlue, the same flaw as WannaCry. The patch had existed since March.',
      heading: 'EternalBlue, again',
      body: 'Just six weeks after WannaCry there were still computers not updated. But this time updating was not enough.',
      technical:
        'It used EternalBlue and EternalRomance, two SMBv1 flaws fixed by bulletin MS17-010 on 14 March 2017.',
      defense: 'Applying MS17-010 and disabling SMBv1 closes this route.',
    },
    credentials: {
      title: 'With your own keys',
      narration:
        'It also steals passwords held in memory and walks into patched computers as if it were an administrator.',
      heading: 'The real accelerator',
      body: 'If an administrator had signed in on an infected computer, their credentials opened many others. No flaw is needed when you hold the key.',
      technical:
        'It reused credentials and active sessions, and copied itself using legitimate Windows administration tools.',
      defense:
        'Separate, limited administrator accounts, a different local password on every computer and protection for credentials in memory.',
    },
    boot: {
      title: 'Going for the boot record',
      narration:
        'On each computer it overwrites the boot record, the first thing read when it is switched on.',
      note: 'Simplified diagram of a disk; it does not show its real structure.',
      heading: 'No boot, no Windows',
      body: 'The boot record is the front door of the disk. Once changed, the next restart loads the attacker’s program instead of Windows.',
      technical:
        'It modified the master boot record (MBR) and scheduled a restart. Before that it also encrypted files and cleared system logs.',
      defense: 'UEFI Secure Boot and an up-to-date system make this kind of tampering harder.',
    },
    fakecheck: {
      title: 'The fake repair',
      narration:
        'On restart a supposed disk check appears. It is really encrypting the index of every file.',
      note: 'Re-created screen. The files are still there, but nobody knows where each one is.',
      heading: 'Losing the index',
      body: 'A disk keeps an index with the position of every file. It is like tearing out the catalogue and page numbers of a whole library: the books exist but cannot be found.',
      technical: 'It encrypted the master file table (MFT) of the NTFS file system.',
      defense:
        'If an unexpected disk check shows up on many computers at once, take them off the network and raise the alarm. Only backups bring them back.',
    },
    ransom: {
      title: 'The ransom note',
      narration:
        'The demand appears: 300 dollars in bitcoin. It looks like more ransomware. It is not.',
      note: 'Simplified re-creation: no real payment addresses.',
      heading: 'A convincing costume',
      body: 'The note asked for money and promised a key. For the first few hours many people took it for ordinary crime.',
      technical: 'The name comes from its imitation of Petya, an earlier ransomware.',
      defense: 'Paying never guarantees anything. Here, recovering the data was also impossible.',
    },
    nopay: {
      title: 'Paying was useless',
      narration:
        'The contact mailbox is blocked almost at once and, above all, each victim’s code cannot decrypt anything.',
      note: 'Explanatory console: these are not real commands.',
      heading: 'A wiper in disguise',
      body: 'Real ransomware needs to be able to give the data back in order to get paid. NotPetya kept nothing that would allow it: its real effect was destruction.',
      technical:
        'CISA found no relationship between the encryption key and the ID shown to the victim. Cisco Talos concluded the intent was destructive, not financial.',
      defense: 'Against destructive software, the only way out is backups and rebuilding.',
    },
    world: {
      title: 'Out of control',
      narration:
        'Through multinationals’ internal networks it jumps from Ukraine to dozens of countries. Even Russian firms fall.',
      note: 'Lines are illustrative and do not show real routes. The counter is an animation.',
      heading: 'Global collateral damage',
      body: 'One office in Ukraine connected to the rest of the company was enough to carry the infection worldwide.',
      technical:
        'Microsoft counted more than 12,500 affected computers in Ukraine and saw infections in another 64 countries.',
    },
    maersk: {
      title: 'Maersk and the server in Ghana',
      narration:
        'Shipping giant Maersk loses its global network. A server in Ghana, offline because of a power cut, saves it.',
      heading: 'Saved by a blackout',
      body: 'The malware got in through a computer in Odesa and spread across the group, ports included. Every server managing users went down except one in Ghana, disconnected at that moment. It was the starting point for rebuilding everything.',
      technical:
        'Maersk rebuilt about 4,000 servers and 45,000 computers in roughly ten days; full recovery took close to two months.',
      defense:
        'Keep offline copies even of what seems redundant, such as identity servers, and rehearse restoring them.',
    },
    bill: {
      title: 'The bill',
      narration:
        'Factories, deliveries and ports stop. The White House will put the damage at more than 10 billion dollars.',
      note: 'Company figures as they reported them, compiled by Columbia University.',
      heading: 'The cost of a single day',
      body: 'The damage reached far beyond computers: production of medicines and vaccines disrupted, shipments halted and, at Chernobyl, radiation checks done by hand.',
      technical:
        'In 2023 a New Jersey appeals court sided with Merck: its insurers could not refuse to pay by calling it an “act of war”.',
    },
    attribution: {
      title: 'Who did it?',
      narration:
        'The United States and the United Kingdom blame the Russian military. Russia denies it. In 2020 six officers are charged.',
      note: 'Charges without a verdict: the accused have not been tried.',
      heading: 'Attribution',
      body: 'In February 2018 the British and American governments attributed NotPetya to the Russian military. The Kremlin rejected the accusation as groundless.',
      technical:
        'In October 2020 the United States charged six officers of Unit 74455 of the GRU, Russian military intelligence.',
    },
    defense: {
      title: 'What we learned',
      narration:
        'Separating networks, limiting administrators and keeping offline backups is the difference between a scare and ruin.',
      heading: 'Contain and rebuild',
      body: 'You cannot always stop the way in, least of all when it comes through a supplier. What decides it is how far it can reach and how long it takes to come back.',
      technical:
        'At Maersk, weak segmentation and old systems had already been flagged before the attack.',
      defense: 'Ask today: if every computer were wiped tomorrow, where would we start?',
    },
  },
  places: {
    kyiv: 'Kyiv',
    odesa: 'Odesa',
    ukraine: 'Ukraine',
    denmark: 'Denmark',
    russia: 'Russia',
    netherlands: 'Netherlands',
    usa: 'US',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    date: '27 June 2017',
    available: 'The tax program checks for updates',
    signed: 'It comes from the usual server',
    hidden: 'It carries a hidden backdoor',
    inside: 'The attackers are already in',
    pay: 'The victim decides to pay',
    proof: 'They must send proof to an email address',
    mailbox: 'The provider has closed that mailbox',
    random: 'The code shown is unrelated to the key',
    nokey: 'Nobody can bring the files back',
    wiper: 'It was not a kidnapping: it was destruction',
  },
  progress: {
    install: 'Installing the update',
    check: 'Repairing the file system…',
  },
  counters: {
    countries: 'countries',
    billion: 'billion $ (estimate)',
  },
  disk: {
    boot: 'Boot record',
    index: 'File index',
    files: 'Your files',
    ok: 'The computer starts and finds every file',
    noboot: 'The computer can no longer start Windows',
    lost: 'The computer can no longer use its files',
    checking: 'Do not turn off your computer (fake)',
  },
  ransom: {
    title: 'Your files are encrypted!',
    body: 'To recover them, send 300 dollars in bitcoin and email the proof. (Re-creation: this screen does nothing).',
    pay: 'US$300 in bitcoin (re-creation)',
  },
  milestones: {
    merck: 'Merck: about $870M',
    fedex: 'FedEx (TNT): about $400M',
    maersk: 'Maersk: $250–300M',
    mondelez: 'Mondelēz: nearly $190M',
    chernobyl: 'Chernobyl: radiation checked by hand',
    attack: 'The attack',
    governments: 'UK and US attribute it to Russia',
    denial: 'The Kremlin denies it',
    charges: 'Six GRU officers charged',
  },
  measures: {
    segmentation: 'Separated networks',
    privileges: 'Few, well-protected administrators',
    updates: 'Patched, with SMBv1 gone',
    offline: 'Offline backups',
    suppliers: 'Watch third-party software',
    rebuild: 'A rehearsed rebuild plan',
  },
  ending: {
    stats: {
      countries: {
        value: '+{{n, number}}',
        label: 'countries besides Ukraine',
      },
      machines: {
        value: '+{{n, number}}',
        label: 'computers in Ukraine',
      },
      damage: {
        value: '+${{n, number}}M',
        label: 'in damage (estimate)',
      },
      maersk: {
        value: '{{n, number}}',
        label: 'computers reinstalled at Maersk',
      },
    },
    lessons: {
      supply: 'A trusted update can be the way in.',
      credentials: 'A patched computer still falls if the attacker has the password.',
      wiper: 'A ransom note does not mean anything can be recovered.',
      collateral: 'A digital weapon aimed at one country hits half the world.',
    },
    protections: {
      segment: 'Separate networks by country, site and function.',
      admin: 'Limit administrator accounts and never reuse passwords.',
      update: 'Update and retire old protocols.',
      backup: 'Keep offline backups, identity servers included.',
      vendors: 'Control what your suppliers’ software can do.',
      plan: 'Rehearse rebuilding the network from scratch.',
    },
  },
  flow: {
    dev: {
      name: 'The vendor',
      desc: 'The attackers get into M.E.Doc’s environment, from 14 April per CISA.',
    },
    update: {
      name: 'The update',
      desc: 'It carries a hidden backdoor (ESET found it in April, May and June).',
    },
    clients: {
      name: 'The customers',
      desc: 'They install it with trust, like any other.',
    },
  },
  cards: {
    weeks: {
      kicker: 'After WannaCry',
      main: '6 weeks',
      caption:
        'Machines were still missing patch MS17-010, released on 14 March 2017. But this time updating was not enough.',
    },
  },
  docs: {
    keys: {
      title: 'With your own keys',
      stamp: 'Credentials',
      l1: 'It steals the passwords held in memory.',
      l2: 'It walks into already-patched machines as if it were an administrator.',
      l3: 'That is why updating was not enough.',
    },
  },
  grid: {
    servers: {
      title: 'The group’s identity servers (illustrative)',
      ok: 'The one in Ghana, offline',
      damaged: 'Down',
    },
  },
};

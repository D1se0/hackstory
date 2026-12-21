/** Texts for the extended version of NotPetya. */
export const filmEn = {
  title: 'NotPetya, in depth',
  subtitle: 'The full story of the fake hijacking that swept half the world',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is confirmed, reported and disputed is told apart on screen. The images are diagrams; there is no code or real commands.',
  steps: {
    morning: {
      title: 'Tuesday, 27 June',
      narration:
        'Tuesday, the twenty-seventh of June, two thousand and seventeen. In Ukraine it is the eve of a national holiday and many offices are working as usual. Within hours, computers in companies, banks and public bodies will start showing a fake disk check and, afterwards, a ransom note. This is the story of NotPetya, the attack that looked like a hijacking and was in fact destruction.',
      heading: 'An ordinary day',
      body: 'Nothing announced what was about to happen. The attack did not ask permission: it arrived inside something everyone trusted.',
    },
    ukraine: {
      title: 'A country in the crosshairs',
      narration:
        'Ukraine had been in conflict with Russia for years and suffering cyberattacks. In two thousand and fifteen and two thousand and sixteen its power grid had already been attacked. That matters for what comes next: the country was a known testing ground, and many international companies had a small office there connected to the rest of the group.',
      heading: 'A small office, a large network',
      body: 'A local subsidiary is usually connected to the company’s central network. If the small one falls, the large one is a single jump away.',
      technical:
        'The attacks on Ukraine’s power grid took place in 2015 and 2016, as covered in the case sources.',
      defense: 'Treat every site, however small, as a possible door into the rest of the network.',
    },
    medoc: {
      title: 'The tax program',
      narration:
        'M.E.Doc was a Ukrainian accounting program for filing taxes. Any company doing business in the country could have it installed, including the subsidiaries of multinationals. That made it a very attractive target: there was no need to attack each company, it was enough to reach the one that made the program and wait for everyone to update.',
      heading: 'Everybody’s software',
      body: 'When a program is mandatory or nearly so, its vendor concentrates enormous trust. That trust is what the attacker wanted to inherit.',
      technical: 'ESET and Cisco Talos documented M.E.Doc’s role as the initial way in.',
      defense:
        'Software widely used in a country is a priority target: it deserves special review.',
    },
    supply: {
      title: 'A supply chain attack',
      narration:
        'Instead of attacking each victim, the attackers attacked their supplier. They broke into the company that made the program and hid a backdoor in its updates. Then the company itself sent those updates to all its customers, who installed them with confidence, like any other. The messenger was legitimate; the package was not.',
      heading: 'Trust as a vector',
      body: 'A signed update downloaded from the usual server is what any defence teaches you to accept. Here, that rule turned against its users.',
      technical: 'ESET found the backdoor in updates from April, May and June 2017.',
      defense: 'Watch what programs do after updating, not just where they come from.',
    },
    dates: {
      title: 'Three dates',
      narration:
        'To see how it all came together, look at three dates. On the fourteenth of March, Microsoft fixes a serious flaw in the file-sharing protocol. On the fourteenth of April, according to CISA, the attackers were already in the program company’s development environment. And on the twenty-seventh of June, that backdoor is used to launch the attack. There were weeks of margin.',
      note: 'The 14 April date is the one CISA gives for the development environment.',
      heading: 'Weeks of margin',
      body: 'The patch existed before the attackers entered the vendor. Even so, applying it would not have stopped everything, as we will see.',
    },
    update: {
      title: 'The morning of the 27th',
      narration:
        'That morning an update arrives like any other. For users there is nothing odd: the usual program, updating from its usual server. But this time the update carries the way in hidden inside. Microsoft observed that the first infections came from the M.E.Doc update process. Behind it comes NotPetya.',
      note: 'Explanatory console: it describes what happens; these are not real commands.',
      heading: 'The ordinary as a disguise',
      body: 'A threat that looks like the everyday raises no suspicion. That is why defence cannot depend only on recognizing the odd.',
      technical: 'The company itself was a victim: the attackers used stolen credentials.',
      defense:
        'Third-party programs almost never need administrator rights. The fewer they have, the less harm they can do.',
    },
    weeks: {
      title: 'Six weeks after WannaCry',
      narration:
        'To jump to other machines it uses EternalBlue, the same flaw WannaCry had exploited six weeks earlier. The patch had existed since March and yet there were still machines not updated. But, as we will see next, updating was not enough. NotPetya had another way of moving.',
      heading: 'EternalBlue, again',
      body: 'Only six weeks after WannaCry, there were still unpatched machines. The earlier lesson had not been fully learned.',
      technical:
        'It used EternalBlue and EternalRomance, two SMBv1 flaws fixed by bulletin MS17-010 on 14 March 2017.',
      defense: 'Applying MS17-010 and disabling SMBv1 closes that route.',
    },
    paths: {
      title: 'Three ways to move',
      narration:
        'NotPetya combined several routes to get from one machine to another. The first, the file-sharing protocol flaw on unpatched machines. The second, credentials: passwords and sessions it found in memory. And the third, copying itself using legitimate Windows administration tools. If one route did not work, it tried the next.',
      note: 'High-level description, with no reproducible details.',
      heading: 'Several keys',
      body: 'A defender who closes a single door finds the attacker has others. That is why defence is a sum of layers.',
      technical:
        'It reused credentials and active sessions, and copied itself with legitimate Windows administration tools.',
      defense:
        'Close all three: patches, limited administrator accounts and control of administration tools.',
    },
    keys: {
      title: 'With your own keys',
      narration:
        'It also steals passwords stored in memory and enters patched machines as if it were an administrator. If an administrator was signed in on an infected machine, their credentials worked to enter many others. No flaw is needed when you hold the key. That was the real accelerator of the attack.',
      heading: 'The real accelerator',
      body: 'A perfectly patched machine falls all the same if the attacker presents valid credentials.',
      technical: 'This explains why the infection reached machines that were up to date.',
      defense:
        'Separate, limited administrator accounts, different local passwords on every machine and protection of credentials in memory.',
    },
    spread: {
      title: 'A network falling from inside',
      narration:
        'Inside a corporate network, the advance is fast. An infected machine tries its neighbours, and each neighbour its own. Without internal separation, a single connected office can end up being the whole company. It is a matter of minutes, not days, and often there is no time to react.',
      note: 'Illustrative diagram: each cell represents a machine; these are not real figures.',
      heading: 'No internal walls',
      body: 'A flat network is like a building without fire doors: what lights up in one room reaches them all.',
      defense: 'Segment the network: an infected machine should not see all the others.',
    },
    boot: {
      title: 'Attack on the boot',
      narration:
        'On each machine it overwrites the boot record, the first thing a computer reads when it turns on. It is the entry point of the disk. Once changed, the next restart no longer loads Windows but the attacker’s program. That is why the computer, without warning, schedules a restart.',
      note: 'Simplified diagram of a disk; it does not represent its real structure.',
      heading: 'No boot, no Windows',
      body: 'Changing the disk’s entry point is more drastic than encrypting documents: the computer does not even start.',
      technical:
        'It modified the master boot record (MBR) and scheduled a restart. Beforehand, it also encrypted files and erased system logs.',
      defense:
        'Secure boot (UEFI Secure Boot) and an up-to-date system make this kind of tampering harder.',
    },
    fakecheck: {
      title: 'The fake repair',
      narration:
        'On restart a supposed disk check appears. It looks like routine repair, and many users wait. In reality, the program is encrypting the index of all the files. The files are still there, but the computer no longer knows where each one is. It is like tearing out the index of an entire library.',
      note: 'Recreated screen. The files are still there, but nobody knows where each one is.',
      heading: 'Losing the index',
      body: 'A disk keeps an index with the position of each file. Without it, the books are there, but cannot be found.',
      technical: 'It encrypted the master file table (MFT) of the NTFS file system.',
      defense:
        'If you see an unexpected disk check on many machines at once, disconnect them from the network and report it. Only backups recover.',
    },
    ransom: {
      title: 'The ransom note',
      narration:
        'Then the demand appears: three hundred dollars in bitcoin. It looks like just another ransomware. In the first hours, many thought it was ordinary crime, and some companies began to consider paying. It is not.',
      note: 'Simplified recreation: it includes no real payment addresses.',
      heading: 'A convincing disguise',
      body: 'The note asked for money and promised a key. Everything was designed to look like an ordinary hijacking.',
      technical: 'The name comes from imitating Petya, an earlier ransomware.',
      defense:
        'Paying never guarantees anything. Here, moreover, recovering the data was impossible.',
    },
    nopay: {
      title: 'Paying did not help',
      narration:
        'The contact mailbox is blocked almost at once. But above all, the code shown to each victim is of no use for decrypting anything. A real ransomware needs to be able to return the data so that people pay. NotPetya kept nothing that allowed it: its real effect was to destroy.',
      note: 'Explanatory console: these are not real commands.',
      heading: 'A disguised wiper',
      body: 'Everything that looked like a business was scenery. The aim was to leave the machines useless.',
      technical:
        'CISA found no link between the encryption key and the identifier shown to the victim. Cisco Talos concluded the intent was destructive, not financial.',
      defense: 'Against a destructive program, the only way out is backups and rebuilding.',
    },
    evidence: {
      title: 'What the analysts concluded',
      narration:
        'Several teams analysed the program separately and reached similar conclusions. CISA found no link between the encryption key and the code shown to the victim. Cisco Talos concluded the intent was destructive, not financial. In other words: even if someone had paid, nobody could give them their files back.',
      note: 'Per CISA and Cisco Talos.',
      heading: 'A technical conclusion, not an opinion',
      body: 'Telling a ransomware from a wiper matters: it changes the response, the communication and even what an insurance policy covers.',
      technical: 'That distinction was later discussed in court, as we will see.',
      defense: 'Before paying anything, confirm with experts what kind of threat it is.',
    },
    world: {
      title: 'Out of control',
      narration:
        'Through the multinationals’ internal networks it jumps from Ukraine to dozens of countries. Even Russian companies fall. An office in Ukraine connected to the rest of the company was enough to carry the infection around the world. Microsoft counted more than twelve and a half thousand affected machines in Ukraine and detected infections in another sixty-four countries.',
      note: 'Lines are illustrative: they show no real routes. The counter is an animation.',
      heading: 'Global collateral damage',
      body: 'A weapon aimed at one country hit half the world. Company networks do not know about borders.',
      technical:
        'Microsoft counted more than 12,500 affected machines in Ukraine and detected infections in another 64 countries.',
    },
    maerskflow: {
      title: 'Maersk and the Ghana server',
      narration:
        'Shipping company Maersk loses its worldwide network. The virus came in through a machine in Odesa and spread to the whole group, including the ports. All the servers that manage users fell, except one in Ghana, which was offline at that moment because of a power cut. That copy was used to start rebuilding everything.',
      note: 'Per the Columbia University (SIPA) case study.',
      heading: 'Saved by a blackout',
      body: 'The survival of a single server decided the speed of recovery. It was chance, not a plan.',
      technical:
        'Identity servers manage who can sign in and with what permissions: without them, nobody logs in to anything.',
      defense: 'Keep disconnected copies even of what looks redundant, such as identity servers.',
    },
    servers: {
      title: 'One server out of a hundred',
      narration:
        'Picture the group’s identity servers as a grid. When the attack advances, almost all fall at once. One remains, the one in Ghana, intact because it was switched off. It is the difference between starting from scratch and starting from a copy.',
      note: 'Illustrative diagram: it does not represent the real number of servers.',
      heading: 'The one that did not fall',
      body: 'Resilience sometimes depends on a detail as small as an unplugged cable.',
      defense: 'Plan for that chance: always keep a copy outside the network.',
    },
    rebuild: {
      title: 'Rebuilding from scratch',
      narration:
        'Maersk had to rebuild about four thousand servers and forty-five thousand computers. The first phase took about ten days, and full recovery took nearly two months. During that time, the company kept moving cargo with manual procedures. It was a record-time rebuild, and still a costly one.',
      note: 'Figures per the Columbia University (SIPA) case study.',
      heading: 'Ten days and two months',
      body: 'Recovering is not switching back on: it is reinstalling, reconfiguring and checking, machine by machine.',
      technical:
        'Lack of segmentation and old systems had already been flagged at Maersk before the attack.',
      defense:
        'Rehearse the rebuild before you need it: how many machines, who does them and in what order.',
    },
    bill: {
      title: 'The bill',
      narration:
        'Factories, shipments and ports stop. The White House will put the damage at more than ten billion dollars. By company, according to their own statements: Merck, about eight hundred and seventy million; FedEx, through TNT, about four hundred; Maersk, between two hundred and fifty and three hundred; Mondelēz, almost one hundred and ninety. And at Chernobyl, radiation checks done by hand.',
      note: 'Figures per company as stated by them, collected by Columbia University.',
      heading: 'The cost of a single day',
      body: 'The damage reached far beyond the computer: drug and vaccine production interrupted, shipments halted and manual radiation monitoring.',
      technical:
        'The White House figure is an estimate. The company figures are what they declared, not audits.',
    },
    court: {
      title: 'An act of war?',
      narration:
        'Merck’s insurer refused to pay, claiming it was an act of war, a common exclusion in policies. Years later, in two thousand and twenty-three, a New Jersey appeals court sided with Merck: the exclusion did not cover this case. It is an example of how a cyberattack can end up argued in court for years.',
      note: 'Per specialist press (Insurance Journal, 2023).',
      heading: 'The legal cost',
      body: 'When an attack is attributed to a state, contracts fill with new questions. Who covers what stops being obvious.',
      technical: 'The ruling concerns a specific policy and its wording; it is not a general rule.',
      defense:
        'Review what your cyber insurance excludes and whether an attack attributed to a state triggers it.',
    },
    attribution: {
      title: 'Who did it?',
      narration:
        'The United States and the United Kingdom point at the Russian military in February two thousand and eighteen. Russia denies it. In October two thousand and twenty, the United States files charges against six officers of a Russian military intelligence unit. These are accusations: the accused have not been tried.',
      note: 'Accusations without a verdict: the accused have not been tried.',
      heading: 'Attribution',
      body: 'In February 2018, the British and American governments attributed NotPetya to the Russian military. The Kremlin rejected the accusation as unfounded.',
      technical:
        'In October 2020, the United States filed charges against six officers of GRU unit 74455, Russian military intelligence.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'NotPetya left four lessons. Watch what vendors’ software does. Limit administrators and do not reuse passwords. Separate networks so one failure does not spread. And keep disconnected backups, including those of the systems that manage users. None of this is exotic: it is the basics, sustained over time.',
      heading: 'Defence in layers',
      body: 'No measure is enough on its own. Together, they stop a small office from being the door to ruin.',
      technical:
        'At Maersk, lack of segmentation and old systems had already been flagged before the attack.',
      defense: 'Ask today: if all the machines were wiped tomorrow, where would we start from?',
    },
    defense: {
      title: 'Contain and rebuild',
      narration:
        'You cannot always stop the way in, least of all when it comes through a vendor. What is decisive is how far it can go and how long it takes to come back. Separated networks, few well-protected administrators, patches up to date, disconnected backups, watching third-party software and a rehearsed rebuild plan. That is the difference between a scare and ruin.',
      heading: 'The basics, done well',
      body: 'There is no magic measure. It is the sum of segmenting, limiting, updating, backing up, watching and rehearsing.',
      technical: 'A rehearsed rebuild plan reduces weeks to days.',
      defense:
        'Check today which administrator accounts exist, which backups are disconnected and when you last rehearsed restoring.',
    },
  },
  places: {
    kyiv: 'Kyiv',
    odesa: 'Odesa',
    chernobyl: 'Chernobyl',
    ukraine: 'Ukraine',
    denmark: 'Denmark',
    russia: 'Russia',
    netherlands: 'Netherlands',
    usa: 'USA',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    date: '27 June 2017',
    available: 'The tax program looks for updates',
    signed: 'It comes from the usual server',
    hidden: 'It carries a hidden backdoor',
    inside: 'The attackers are already inside',
    pay: 'The victim decides to pay',
    proof: 'They must send the receipt to an email address',
    mailbox: 'The provider has closed that mailbox',
    random: 'The code shown has no relation to the key',
    nokey: 'Nobody can give the files back',
    wiper: 'It was not a hijacking: it was destruction',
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
    checking: 'Do not switch off the machine (false)',
  },
  ransom: {
    title: 'Your files are encrypted!',
    body: 'If you want them back, send 300 dollars in bitcoin and the receipt by email. (Recreation: this screen does nothing).',
    pay: 'US$300 in bitcoin (recreation)',
  },
  milestones: {
    patch: 'Microsoft releases the fix (MS17-010)',
    devaccess: 'Attackers in the development environment (CISA)',
    attack: 'The attack',
    merck: 'Merck: about $870M',
    fedex: 'FedEx (TNT): about $400M',
    maersk: 'Maersk: $250–300M',
    mondelez: 'Mondelēz: almost $190M',
    chernobyl: 'Chernobyl: radiation measured by hand',
    governments: 'UK and US attribute it to Russia',
    denial: 'The Kremlin denies it',
    charges: 'Charges against six GRU officers',
  },
  measures: {
    segmentation: 'Separated networks',
    privileges: 'Few, well-protected administrators',
    updates: 'Patches up to date, SMBv1 off',
    offline: 'Disconnected backups',
    suppliers: 'Watch third-party software',
    rebuild: 'A rehearsed rebuild plan',
  },
  layers: {
    smbflaw: {
      name: 'The protocol flaw',
      desc: 'On unpatched machines: EternalBlue and EternalRomance.',
    },
    stolen: {
      name: 'Stolen credentials',
      desc: 'Passwords and sessions it finds in memory.',
    },
    admintools: {
      name: 'Administration tools',
      desc: 'It copies itself using legitimate Windows utilities.',
    },
    vendor: {
      name: 'Watch the vendors',
      desc: 'What their software does after updating.',
    },
    privileges: {
      name: 'Limited administrators',
      desc: 'Separate accounts and different local passwords.',
    },
    segments: {
      name: 'Separated networks',
      desc: 'So one failure does not reach every site.',
    },
    backups: {
      name: 'Disconnected backups',
      desc: 'Also of the servers that manage users.',
    },
  },
  flow: {
    dev: {
      name: 'The vendor',
      desc: 'The attackers enter M.E.Doc’s company, from 14 April per CISA.',
    },
    update: {
      name: 'The update',
      desc: 'It carries a hidden backdoor (ESET found it in April, May and June).',
    },
    clients: {
      name: 'The customers',
      desc: 'They install it with confidence, like any other.',
    },
    trusted: {
      name: 'Inside the network',
      desc: 'A trusted program opens the door from within.',
    },
    odesa: {
      name: 'Odesa',
      desc: 'The virus enters through a machine at the Ukrainian office.',
    },
    group: {
      name: 'The whole group',
      desc: 'It spreads to the worldwide network, ports included.',
    },
    ghana: {
      name: 'A server in Ghana',
      desc: 'Offline because of a power cut: the only intact copy.',
    },
    rebuild: {
      name: 'The rebuild',
      desc: 'Everything else is remade from that copy.',
    },
  },
  grid: {
    spread: {
      title: 'A corporate network falling (illustrative)',
      ok: 'Untouched',
      infected: 'Infected',
    },
    servers: {
      title: 'The group’s identity servers (illustrative)',
      ok: 'Ghana’s, offline',
      damaged: 'Down',
    },
  },
  docs: {
    program: {
      title: 'M.E.Doc',
      stamp: 'Accounting',
      l1: 'Ukrainian program for filing taxes.',
      l2: 'Many companies doing business in the country had it installed.',
      l3: 'Including subsidiaries of multinationals.',
    },
    reach: {
      title: 'The reach',
      stamp: 'Target',
      l1: 'There was no need to attack each company.',
      l2: 'It was enough to reach the one that made the program.',
      l3: 'And wait for everyone to update.',
    },
    keys: {
      title: 'With your own keys',
      stamp: 'Credentials',
      l1: 'It steals passwords stored in memory.',
      l2: 'It enters already patched machines as if it were an administrator.',
      l3: 'That is why updating was not enough.',
    },
    admin: {
      title: 'The signed-in administrator',
      stamp: 'Risk',
      l1: 'If an administrator had signed in on an infected machine…',
      l2: '…their credentials worked on many others.',
      l3: 'No flaw is needed when you hold the key.',
    },
    cisa: {
      title: 'CISA',
      stamp: 'Analysis',
      l1: 'It found no link between the encryption key and the identifier shown.',
      l2: 'That is: that code is of no use for decrypting.',
      l3: 'Even if paid, there was no way to return the data.',
    },
    talos: {
      title: 'Cisco Talos',
      stamp: 'Conclusion',
      l1: 'It concluded the intent was destructive.',
      l2: 'Not financial.',
      l3: 'The ransom note was a disguise.',
    },
    scale: {
      title: 'The scale',
      stamp: 'SIPA',
      l1: 'About 4,000 servers.',
      l2: 'About 45,000 computers.',
      l3: 'Rebuilt by the shipping company.',
    },
    time: {
      title: 'The time',
      stamp: 'SIPA',
      l1: 'About ten days for the first phase.',
      l2: 'Nearly two months for full recovery.',
      l3: 'Meanwhile, manual procedures.',
    },
    merckcase: {
      title: 'Merck’s insurance',
      stamp: '2023',
      l1: 'The insurer cited a war-act exclusion.',
      l2: 'A New Jersey appeals court sided with Merck.',
      l3: 'The exclusion did not cover this case.',
    },
    war: {
      title: 'A specific ruling',
      stamp: 'Caution',
      l1: 'It concerns one policy and its wording.',
      l2: 'It is not a general rule.',
      l3: 'Check what your insurance excludes.',
    },
  },
  cards: {
    morning: {
      kicker: 'Tuesday',
      main: '27 June 2017',
      caption: 'An ordinary working day, until it stopped being one.',
    },
    weeks: {
      kicker: 'After WannaCry',
      main: '6 weeks',
      caption:
        'There were still machines without patch MS17-010, released on 14 March 2017. But this time updating was not enough.',
    },
  },
  ending: {
    stats: {
      countries: {
        value: '+{{n, number}}',
        label: 'countries besides Ukraine',
      },
      machines: {
        value: '+{{n, number}}',
        label: 'machines in Ukraine',
      },
      damage: {
        value: '+{{n, number}}M $',
        label: 'in damage (estimate)',
      },
      maersk: {
        value: '{{n, number}}',
        label: 'computers reinstalled at Maersk',
      },
    },
    lessons: {
      supply: 'A trusted update can be the way in.',
      credentials: 'A patched machine falls all the same if the attacker has the password.',
      wiper: 'A ransom note does not mean anything can be recovered.',
      collateral: 'A digital weapon aimed at one country hits half the world.',
    },
    protections: {
      segment: 'Separate networks by country, site and function.',
      admin: 'Limit administrator accounts and do not reuse passwords.',
      update: 'Update and retire old protocols.',
      backup: 'Keep disconnected backups, including identity servers.',
      vendors: 'Control what your vendors’ software can do.',
      plan: 'Rehearse how to rebuild the network from scratch.',
    },
  },
};

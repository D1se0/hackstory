import type { filmEs } from './film.es';

/** WannaCry cinematic copy. */
export const filmEn: typeof filmEs = {
  title: 'WannaCry and EternalBlue',
  subtitle: 'The worm that held half the world hostage over one weekend',
  intro:
    'An educational re-enactment based on the sources listed at the end. Screens and consoles are simulated.',
  steps: {
    context: {
      title: 'The world in 2017',
      narration:
        'Hospitals, telcos, factories and universities run on Windows. Many computers have not been updated in a while.',
      heading: 'A connected, unpatched world',
      body: 'In 2017 much of daily life depended on Windows computers. Updating them all is slow and delicate: there are old machines, medical devices and software nobody dares to touch.',
      technical:
        'Support for Windows XP had ended in 2014, yet it was still in use at many organisations.',
      defense:
        'Knowing which machines you have, what they run and who updates them is the first step of any defence.',
    },
    leak: {
      title: 'A weapon gets loose',
      narration:
        'A tool able to exploit a Windows flaw ends up published on the internet by The Shadow Brokers.',
      note: 'The NSA origin has been widely reported but not officially confirmed.',
      heading: 'EternalBlue and The Shadow Brokers',
      body: 'EternalBlue exploited a flaw in the Windows file-sharing service. It has been widely reported that the US intelligence agency NSA developed it. On 14 April 2017, a group called The Shadow Brokers published it.',
      technical:
        'The flaw is tracked as CVE-2017-0144 and affects SMBv1, an old version of the SMB protocol. Researchers attribute the leaked tools to the “Equation Group”, which many link to the NSA.',
      defense:
        'Keeping a vulnerability secret carries a risk: if it leaks, it hits everyone left unprotected. That is why reporting flaws to the vendor matters.',
    },
    patch: {
      title: 'The patch nobody installed',
      narration:
        'Microsoft had already released the fix in March. Many computers never received it.',
      heading: 'MS17-010',
      body: 'On 14 March 2017, a month before the leak, Microsoft published bulletin MS17-010 with the fix. By the time the attack broke out, 59 days had passed.',
      technical:
        'Unsupported systems such as Windows XP or Server 2003 did not get that update through the usual channels at the time.',
      defense:
        'Installing security updates early, starting with network-facing machines, would have closed the door.',
    },
    outbreak: {
      title: '12 May: it begins',
      narration:
        'On Friday 12 May, WannaCry appears. It hunts for computers with file sharing exposed, inside and outside the network.',
      note: 'Re-enacted console: the text is made up and these are not real commands.',
      heading: 'Ransomware that moves by itself',
      body: 'Most ransomware needs someone to open something. WannaCry did not: it looked for other vulnerable computers on its own and jumped to them.',
      technical:
        'It used port 445, the SMB port, scanning the local network and random internet addresses at once. The first signs have been placed in Asia that morning, although the very first machine has not been identified with certainty.',
      defense: 'The file-sharing port should never be exposed to the internet.',
    },
    eternalblue: {
      title: 'How EternalBlue works',
      narration:
        'A message larger than expected overflows its slot in memory and ends up deciding what runs.',
      note: 'Simplified sketch of the concept; it does not depict real memory.',
      heading: 'Overflowing the slot',
      body: 'Picture a mailbox with room for twelve letters. If the postman does not count and pushes in more, the extra ones spill onto whatever is next to it. In a program, “what is next to it” can include information about what to do next.',
      technical:
        'It is a memory-handling flaw in the SMBv1 driver inside the Windows kernel. It allowed remote code execution, with no password and no action from the user.',
      defense:
        'The patch makes the program check sizes properly. Disabling SMBv1 removes the vulnerable code altogether.',
    },
    doublepulsar: {
      title: 'The back door',
      narration:
        'With the flaw open, DoublePulsar is installed: a back door through which the rest of the malware walks in.',
      heading: 'DoublePulsar',
      body: 'DoublePulsar is not the ransomware: it is the door left open to bring it in. It also came from The Shadow Brokers leak.',
      technical:
        'Before attacking, the worm checked whether someone had already installed the door. If so, it used it directly, with no need for EternalBlue.',
      defense:
        'Detection tools can recognise this back door. A machine that has it must be isolated and cleaned, as well as patched.',
    },
    encrypt: {
      title: 'Inside one machine',
      narration:
        'On each computer, documents are encrypted one by one and their extension changes to .WNCRY.',
      note: 'File and process names are invented for the re-enactment.',
      heading: 'Files held hostage',
      body: 'The files are not deleted or sent anywhere: they are transformed so that they can only be recovered with the right key.',
      technical:
        'WannaCry also tried to remove the restore copies Windows keeps on its own, to make recovery harder.',
      defense: 'A backup disconnected from the computer cannot be encrypted or erased from it.',
    },
    keys: {
      title: 'Three locks',
      narration:
        'Each file has its key, that key is locked with another, and only the attacker can open the last one.',
      heading: 'Hybrid encryption',
      body: 'Two techniques are combined. Symmetric encryption is fast and uses one key to lock and unlock. Asymmetric encryption uses two different keys: a public one to lock and a private one to unlock.',
      technical:
        'Each file was encrypted with a random AES-128 key, protected by an RSA-2048 pair generated on each machine. The private half of that pair was in turn encrypted with an attacker public key built into the program.',
      defense:
        'Done properly, this encryption cannot be brute-forced. The defence lies in preventing infection and having backups.',
    },
    spread: {
      title: 'Worldwide contagion',
      narration:
        'Every infected computer hunts for more victims. Within hours, the infection circles the planet.',
      note: 'The lines are illustrative: they show no real routes and no known origin.',
      heading: 'The worm effect',
      body: 'Because every victim becomes an attacker, the number of machines scanning grows very quickly. No person had to be in charge for it to keep going.',
      technical:
        'Estimates range from about 200,000 to 300,000 computers in around 150 countries. The counter animates towards the lower figure; it is not an hour-by-hour measurement.',
      defense: 'Segmenting the network limits how far an infected machine can reach.',
    },
    ransom: {
      title: 'The ransom screen',
      narration:
        'The demand appears: 300 dollars in bitcoin, a countdown and the threat of losing everything.',
      heading: 'Pressure and haste',
      body: 'The note asked for 300 dollars in bitcoin. After a deadline the price doubled to 600, and after seven days it threatened that the files would be unrecoverable. It was available in several languages.',
      technical:
        'Paying guaranteed nothing: according to analysts, the program had no reliable way to tell which victim had paid.',
      defense:
        'Authorities advise against paying. Isolate the machine, report it and recover from backups.',
    },
    impact: {
      title: 'Global impact',
      narration:
        'British hospitals cancel appointments. Telefónica, Renault, FedEx and many other organisations are hit.',
      heading: 'Far more than files',
      body: 'In the UK at least 81 of England’s 236 hospital trusts were affected, and more than 19,000 appointments are estimated to have been cancelled. There were also victims in Spain, France, Germany, Russia, China, Japan and the United States, among other countries.',
      technical:
        'The UK National Audit Office concluded that the affected organisations could have protected themselves with basic IT security measures.',
    },
    killswitch: {
      title: 'The off switch',
      narration:
        'MalwareTech registers a domain the worm was checking. Once it answers, new copies stop.',
      note: 'The domain name is left out: it adds nothing to the explanation.',
      heading: 'The kill switch',
      body: 'Before acting, the program tried to reach a web address that did not exist. If there was no answer, it carried on. When researcher Marcus Hutchins, MalwareTech, registered it, it started answering and new infections stopped without doing harm.',
      technical:
        'It was registered that same 12 May. It did not work on networks that force traffic through a proxy, because the malware ignored it. Over the following days, variants with other addresses appeared, and those were registered too.',
      defense:
        'It was a stroke of luck, not a defence: it decrypted nothing and did not protect against variants without a switch. Machines still needed the patch.',
    },
    response: {
      title: 'Emergency patches',
      narration:
        'Microsoft takes an exceptional step and releases the fix for unsupported versions too.',
      heading: 'The response',
      body: 'On 12–13 May, Microsoft released the update for Windows XP, Windows 8 and Windows Server 2003, which were out of mainstream support.',
      technical: 'It was reported at the time that Windows 10 was not affected by this attack.',
      defense:
        'You cannot count on exceptional patches. Unsupported systems should be replaced or, at the very least, isolated.',
    },
    attribution: {
      title: 'Who did it?',
      narration:
        'Months later, the United States, the United Kingdom and other governments point at North Korea, which denies it.',
      note: 'Official attribution by several governments; not a court finding.',
      heading: 'Lazarus',
      body: 'In December 2017 the United States, the United Kingdom and other countries attributed WannaCry to North Korea. In September 2018 the US Justice Department brought charges against Park Jin Hyok, whom it links to the group known as Lazarus.',
      technical:
        'These are accusations: there has been no trial and North Korea has rejected them. Attributing a cyberattack combines technical clues and intelligence.',
    },
    defense: {
      title: 'Lessons',
      narration:
        'Patch, retire the obsolete, separate networks, back up and watch: that is how you stop a worm.',
      heading: 'Layered defence',
      body: 'No single measure is enough. Together, they keep one forgotten computer from becoming a national crisis.',
      technical:
        'An EDR watches what programs do on each machine and can isolate it when it detects mass encryption.',
      defense:
        'Start with what cuts the most risk: update, disable SMBv1 and check that your backups actually restore.',
    },
  },
  places: {
    hospitals: 'Hospitals',
    telecom: 'Telcos',
    factories: 'Factories',
    universities: 'Universities',
    logistics: 'Logistics',
    asia: 'Asia',
    russia: 'Russia',
    europe: 'Europe',
    india: 'India',
    africa: 'Africa',
    namerica: 'North America',
    samerica: 'South America',
    oceania: 'Oceania',
    uk: 'NHS',
    spain: 'Telefónica',
    france: 'Renault',
    germany: 'Deutsche Bahn',
    china: 'Universities',
    japan: 'Hitachi',
    usa: 'FedEx',
  },
  nodes: {
    worm: 'Infected',
    victim: 'Victim',
    backdoor: 'DoublePulsar',
    payload: 'WannaCry',
  },
  terminal: {
    title: 're-enacted console — 12 May 2017',
  },
  lines: {
    date: 'Friday, 12 May 2017',
    wake: 'the program starts up',
    lan: 'ask the neighbours on the local network',
    wan: 'try random internet addresses',
    open: 'Some machines are sharing files in plain sight',
    unpatched: 'Some still lack the March patch',
    noclick: 'Infected without anyone clicking',
  },
  progress: {
    sweep: 'Scanning (port 445)',
    encrypting: 'Encrypting documents',
    incoming: 'Message received',
  },
  memory: {
    incoming: 'Message arriving over the network',
    reserved: 'Reserved space',
    adjacent: 'Neighbouring memory',
    control: 'What to do next',
    hijacked: 'The message now decides what runs',
    patched: 'With the patch: whatever does not fit is rejected',
  },
  counters: {
    computers: 'computers (estimate)',
    appointments: 'appointments cancelled',
    countries: 'countries',
  },
  processes: {
    system: 'system',
    office: 'office suite',
    wannacry: 'wannacry (re-enactment)',
  },
  files: {
    report: 'report',
    budget: 'budget',
    scan: 'xray',
    agenda: 'schedule',
    records: 'records',
    mail: 'mailbox',
    slides: 'slides',
    backup: 'local_backup',
  },
  ransom: {
    title: 'Your files have been encrypted!',
    body: 'Send the equivalent of 300 dollars in bitcoin. Later the price doubles and, after that, you cannot get them back. (Re-enactment: this screen does nothing.)',
    timer: 'Price goes up in',
    pay: 'US$300 in bitcoin (re-enactment)',
  },
  milestones: {
    patch: 'Microsoft releases MS17-010',
    leak: 'The Shadow Brokers leaks EternalBlue',
    outbreak: 'WannaCry breaks out',
    switch: 'The kill switch goes live',
    emergency: 'Patch for unsupported systems',
    attack: 'The attack',
    governments: 'Several governments blame North Korea',
    charges: 'The United States brings charges',
  },
  measures: {
    patching: 'Patch early',
    smb1: 'Disable SMBv1',
    segmentation: 'Segment the network',
    backups: 'Offline backups',
    edr: 'Detect and isolate (EDR)',
  },
  ending: {
    stats: {
      computers: {
        value: '{{n, number}}+',
        label: 'computers affected (estimates up to 300,000)',
      },
      countries: {
        value: '~{{n, number}}',
        label: 'countries',
      },
      appointments: {
        value: '{{n, number}}+',
        label: 'NHS appointments cancelled (estimate)',
      },
    },
    lessons: {
      patch: 'The fix had existed for almost two months.',
      worm: 'A flaw that needs no clicks spreads at machine speed.',
      legacy: 'Forgotten systems are the way in.',
      luck: 'The kill switch was luck: you cannot plan around it.',
    },
    protections: {
      update: 'Keep systems updated and retire unsupported ones.',
      smb: 'Disable SMBv1 and never expose port 445 to the internet.',
      segment: 'Segment your network to contain outbreaks.',
      backup: 'Keep offline backups and rehearse restoring them.',
      edr: 'Use endpoint detection (EDR) and act on its alerts.',
      plan: 'Have a response plan: whom to call and what to unplug.',
    },
  },
  flow: {
    tool: {
      name: 'The tool',
      desc: 'EternalBlue: a Windows flaw that, as widely reported, the NSA developed.',
    },
    leak: {
      name: 'The leak',
      desc: 'On 14 April 2017, The Shadow Brokers publish it.',
    },
    web: {
      name: 'Within anyone’s reach',
      desc: 'It is out on the internet, with no control over who uses it.',
    },
    may: {
      name: 'The attack',
      desc: 'On 12 May, WannaCry breaks out.',
    },
  },
  cards: {
    gap: {
      kicker: 'Between the patch and the attack',
      main: '59 days',
      caption:
        'Microsoft released MS17-010 on 14 March 2017. By the time the attack hit, 59 days had passed.',
    },
  },
  layers: {
    filekey: {
      name: 'File key',
      desc: 'AES-128, random and different for every file.',
    },
    machinekey: {
      name: 'Machine key',
      desc: 'An RSA-2048 pair created on each machine protects it.',
    },
    attackerkey: {
      name: 'Attacker’s key',
      desc: 'The private half of that pair is locked with a key only the attacker holds.',
    },
  },
  docs: {
    switch: {
      title: 'The switch',
      stamp: '12 May',
      l1: 'Before acting, the program tried to reach an address that did not exist.',
      l2: 'If there was no answer, it carried on.',
      l3: 'MalwareTech registered it and it began to answer.',
      l4: 'New infections stopped without doing harm.',
    },
    limits: {
      title: 'Its limits',
      stamp: 'A stroke of luck',
      l1: 'It did not work on networks that force traffic through a proxy.',
      l2: 'Variants with other addresses appeared; those were registered too.',
      l3: 'It was not a defence: it was luck.',
    },
  },
};

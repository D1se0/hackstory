/** Texts for the extended version of WannaCry. */
export const filmEn = {
  title: 'WannaCry, in depth',
  subtitle: 'The full story of the worm that stopped hospitals',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is confirmed, reported and disputed is told apart on screen. The images are diagrams; there is no code or real commands.',
  steps: {
    friday: {
      title: 'Friday morning',
      narration:
        'Friday, the twelfth of May, two thousand and seventeen. For many people, an ordinary working day. But within hours, computers in hospitals, companies and homes all over the world will start showing the same red screen. This is the story of WannaCry: how it was possible, what happened and what it taught us.',
      heading: 'An ordinary day',
      body: 'Nothing announced what was about to happen. The attack gave no warning: it simply began.',
    },
    world: {
      title: 'A connected world',
      narration:
        'In two thousand and seventeen, hospitals, telecoms, railways, factories and universities relied on computers running Windows. Updating all of them is slow and delicate: there are old machines, medical devices and programs nobody dares to touch. A huge part of that infrastructure still lacked the latest security fix.',
      note: 'The organizations on the map are examples of those affected; the list is not exhaustive.',
      heading: 'Everything depended on the same thing',
      body: 'The more connected the world, the more alike its software is from place to place. That saves costs, but it also means one flaw can be used against many targets at once.',
      technical:
        'Windows XP had stopped receiving regular support in 2014 and was still present in many organizations.',
      defense:
        'Knowing which machines you have, which version they run and who updates them is the first step of any defence.',
    },
    xp: {
      title: 'Software with an expiry date',
      narration:
        'The warning had been in the air for years. In two thousand and fourteen, the British Department of Health and the Cabinet Office wrote to hospitals: it was essential to have robust plans to move away from old software, such as Windows XP, by April two thousand and fifteen. But those were recommendations. There was no way to check they were followed.',
      note: 'Per the UK National Audit Office (NAO), October 2017.',
      heading: 'Warning is not the same as checking',
      body: 'Old software does not stop working overnight: it just stops receiving fixes. As long as nothing fails, the risk stays invisible.',
      technical:
        'The NAO notes that, before 12 May 2017, the Department had no formal mechanism to assess whether local organizations had followed its advice or were prepared for a cyber attack.',
      defense: 'A rule nobody checks is only a wish. Measure whether it is followed.',
    },
    smb: {
      title: 'A file-sharing service',
      narration:
        'To understand the attack you need to know a very ordinary service: the one that lets computers share files and printers on a network. It is called SMB and listens on port four hundred and forty-five. The oldest version, SMBv1, was still switched on in countless machines even though almost nobody needed it. And that service is a door that talks to the network.',
      heading: 'A door almost nobody used',
      body: 'Every active service is a point where someone can try to get in. Those no longer needed should be switched off.',
      technical:
        'The flaw is tracked as CVE-2017-0144 and affects SMBv1. Before it was used in the attack, the service was already a known target.',
      defense: 'Disable SMBv1 and do not expose port 445 to the internet.',
    },
    timeline: {
      title: 'Three dates',
      narration:
        'To see how it all came together, look at three dates. On the fourteenth of March, Microsoft releases the fix for the flaw. On the fourteenth of April, a group called The Shadow Brokers publishes a tool that uses it. And on the twelfth of May, a month later, that tool is part of a program that spreads by itself. There was plenty of time to react.',
      heading: 'A month of margin',
      body: 'The fix comes a month before the leak, and the leak a month before the attack. The attackers only had to wait for someone who had not updated.',
    },
    brokers: {
      title: 'The Shadow Brokers',
      narration:
        'Where did the tool come from? On the fourteenth of April, a group calling itself The Shadow Brokers published attack tools, among them EternalBlue. Researchers link them to a group known as Equation Group, which many connect with the American NSA. The press has widely reported this, but there is no official confirmation. What matters is something else: a flaw kept secret is a risk for everyone if it leaks.',
      note: 'The NSA origin has been widely reported but is not officially confirmed.',
      heading: 'The weapon that got out',
      body: 'When an agency keeps a flaw secret to use it, it assumes nobody else will find it and that it will never leak. In this case, the bet went wrong.',
      technical:
        'Talos and Check Point describe the leaked tools as the source of the exploit and the DoublePulsar backdoor used by WannaCry. Researchers attribute the whole set to “Equation Group”.',
      defense:
        'Keeping a flaw secret has a cost: if it leaks, it affects everyone who is not protected.',
    },
    alerts: {
      title: 'The alerts that were not enough',
      narration:
        'In March and April two thousand and seventeen, NHS Digital issued critical alerts asking organizations to patch. But those were warnings, not orders, and nobody checked they were applied. So there were unpatched machines, and when the twelfth of May came, those machines were the open door.',
      note: 'Per the NAO: the alerts were issued in March and April 2017.',
      heading: 'From warning to open door',
      body: 'An alert only protects if someone acts on it. Without clear owners or checks, the warning stays one more email.',
      technical:
        'NHS Digital told the NAO that all infected organizations shared the same vulnerability and that, even unpatched, properly managed internet-facing firewalls would have prevented infection.',
      defense: 'Turn critical warnings into tasks with an owner, a deadline and a check.',
    },
    morning: {
      title: '12 May, in the morning',
      narration:
        'The first signs appear on Friday morning. Researchers watching the internet with decoy machines notice a rise in scanning of the file-sharing port shortly before five in the morning, US Eastern time. Nobody has identified for certain which machine was infected first. And the most unsettling part: nobody had to click anything.',
      note: 'Recreated console: the text is invented and these are not real commands.',
      heading: 'An attack that starts on its own',
      body: 'Almost all ransomware needs someone to open something. This did not: it looked for vulnerable machines by itself.',
      technical:
        'Talos recorded a rise in scanning on its decoys shortly before 5:00 Eastern time (9:00 UTC). The first infected machine has not been identified with certainty.',
      defense: 'Watching for anomalous traffic to port 445 can give the first signal.',
    },
    chain: {
      title: 'A chain of four pieces',
      narration:
        'WannaCry was not a single program, but a chain. A first file checks a condition and creates a service to keep itself running. That service scans the local network and random internet addresses. When it finds a victim, it relies on the DoublePulsar backdoor. And only then does the final piece come in, the one that encrypts your files and shows the ransom note.',
      note: 'High-level description, based on the Talos and SecureWorks analyses.',
      heading: 'The worm and the hijacker',
      body: 'Separating propagation from encryption lets you change one piece without touching the other. Talos thinks the two parts may have been written by different people.',
      technical:
        'According to Talos, the ransom screen is not itself the ransomware, only the note: encryption runs in the background from another component.',
      defense:
        'Detecting the chain at any link breaks it: the new service, the mass scanning or the encryption.',
    },
    sweep: {
      title: 'Search, jump, repeat',
      narration:
        'Once inside a machine, the worm does two things at once. It asks its neighbours on the local network, and it tries random internet addresses. It is like someone knocking on every door in a building and, at the same time, every door in the city. Each door that gives way becomes a new starting point.',
      heading: 'Two radars at once',
      body: 'Scanning the local network is fast and nearly certain. Scanning the whole internet is slow and a matter of luck. Doing both multiplies the reach.',
      technical:
        'According to Talos, the service has two threads: one scans the local subnet on TCP port 445 and the other random internet addresses.',
      defense: 'Segment the network: an infected machine should not see all the others.',
      note: 'Illustrative diagram: each cell represents a machine; these are not real figures.',
    },
    memory: {
      title: 'How the flaw works',
      narration:
        'And now, the hardest part to explain: how does it get in? A message larger than expected overflows its slot in memory and ends up deciding what runs. This is a diagram of the idea, not a demonstration. What matters is that the service did not properly check the size of what it received, and that the patch consists, precisely, of rejecting what does not fit.',
      note: 'Simplified diagram of the concept; it does not represent real memory.',
      heading: 'Overflowing the slot',
      body: 'Picture a mailbox with room for twelve letters. If the postman does not count and pushes in more, the extras fall onto whatever is next to it. In a program, “what is next to it” can include information about what to do next.',
      technical:
        'It is a memory-management flaw in the Windows kernel’s SMBv1 driver. It allowed code to run remotely, with no password and without the user doing anything.',
      defense:
        'The patch makes the program check sizes properly. Disabling SMBv1 removes the vulnerable code outright.',
    },
    encrypt: {
      title: 'Inside a machine',
      narration:
        'Once inside, the program walks through the machine’s documents and encrypts them one by one. Photos, spreadsheets, databases, mail, compressed backups: the extensions it looks for are those of daily work. Before that, it deletes the restore copies that Windows itself keeps. Files do not vanish or get sent anywhere: they are transformed, and only the right key brings them back.',
      note: 'File and process names are invented for the recreation.',
      heading: 'Hijacked files',
      body: 'Encrypting is not deleting: it is locking with a key someone else holds. That is why the only safe way to recover is a copy the attacker has not reached.',
      technical:
        'Talos and SecureWorks describe deleting shadow copies, hiding files and stopping database services, and a list of extensions covering documents, databases, code, media and backups.',
      defense: 'A copy disconnected from the machine cannot be encrypted or deleted from it.',
    },
    keys: {
      title: 'Three locks',
      narration:
        'The key system is what makes it almost impossible to recover files by yourself. Each file is locked with its own key. That key is stored protected by another, created on each infected machine. And the private half of that second one is, in turn, locked with a third whose counterpart only the attackers hold. SecureWorks found no flaws in the design.',
      note: 'High-level diagram based on the SecureWorks CTU analysis.',
      heading: 'Hybrid encryption',
      body: 'Two techniques are combined. Symmetric encryption is fast and uses the same key to lock and unlock. Asymmetric uses two different keys: a public one to lock and a private one to unlock.',
      technical:
        'Each file is encrypted with a random AES-128 key, protected by an RSA-2048 pair created on each machine. The private half of that pair is in turn encrypted with the attacker’s public key built into the program.',
      defense:
        'Properly applied, this encryption cannot be broken by brute force. The defence lies in preventing infection and in having backups.',
    },
    ransom: {
      title: 'The ransom screen',
      narration:
        'And then the screen appears. It demands the equivalent of three hundred dollars in bitcoin, shows a countdown and threatens to raise the price and, later, to lose the files for good. It is available in several languages. It is a screen designed to provoke haste, just when a person thinks worst.',
      heading: 'Pressure and haste',
      body: 'The note asked for 300 dollars in bitcoin. After a deadline the price doubled, and later it threatened that the files would be unrecoverable. It was available in several languages.',
      technical:
        'According to SecureWorks, the amount was configurable and demands equivalent to 300 and 600 dollars were observed; a timer counted down to the increase (four days) and to the date files would become unrecoverable (seven days).',
      defense:
        'Authorities advise against paying. Isolate the machine, report it and recover from backups.',
    },
    pay: {
      title: 'Did paying help?',
      narration:
        'The question is inevitable: if you paid, did you get your files back? SecureWorks found no evidence that the operators had the capability or intent to decrypt for those who paid. Besides, there was no payment address per victim: victims had to contact the attackers so they could link the payment. Talos puts it this way: criminals have no obligation to hand over keys after being paid.',
      note: 'Per SecureWorks CTU and Talos.',
      heading: 'No guarantees',
      body: 'Paying a criminal is trusting the person who has just hijacked you. And every payment funds the next attack.',
      technical:
        'According to SecureWorks, the program does not use a per-victim payment address, so the attacker relies on the victim getting in touch to link the payment.',
      defense: 'Disconnected, rehearsed backups are the best substitute for a ransom.',
    },
    spreadmap: {
      title: 'Global contagion',
      narration:
        'Each infected machine becomes an attacker. Within hours, the infection circles the planet. The first signs have been placed in Asia that morning, and then victims appear in Europe, the Americas, Africa and Oceania. Nobody was in charge of that spread: it carried on alone, machine to machine, at the speed of networks.',
      note: 'Lines are illustrative: they show no real routes or known origin.',
      heading: 'The worm effect',
      body: 'Because each victim becomes an attacker, the number of machines scanning grows very fast. No one needed to be in charge for it to continue.',
      technical:
        'Estimates range from about 200,000 to 300,000 machines in around 150 countries. The counter is an animation toward the lower figure, not an hour-by-hour measurement.',
      defense: 'Segmenting the network limits how far an infected machine can reach.',
    },
    countries: {
      title: 'More than 150 countries',
      narration:
        'Eight months later, the United States government will summarize the reach like this: hundreds of thousands of computers in hospitals, schools, businesses and homes in more than a hundred and fifty countries. One program, one weekend. An example of what happens when a very widespread flaw meets code that moves by itself.',
      note: 'Quote from Tom Bossert, homeland security adviser, 19 December 2017.',
      heading: 'An unprecedented scale',
      body: 'More than the exact number of machines, the lesson matters: the distance between “a known flaw” and “a global problem” can be a matter of weeks.',
    },
    nhsgrid: {
      title: 'The National Health Service',
      narration:
        'The most visible case was that of the British health service. The national audit counted at least eighty-one of two hundred and thirty-six hospital trusts in England as affected, a little over a third. Of those, thirty-seven were infected and locked out of their devices. Other organizations shut down their email as a precaution.',
      note: 'Illustrative grid: 240 cells for 236 trusts. Figures from the NAO.',
      heading: 'A third of the hospitals',
      body: 'Not all those affected were infected: some switched off systems to avoid catching it. And the NAO admits it does not know how many could not access records because they depended on an infected trust.',
      technical:
        'The NAO notes that a further 603 primary care and other organizations were infected, including 595 GP practices.',
      defense:
        'Measure how much each service depends on others: an isolated system also falls if the one it depends on does.',
    },
    nhsdocs: {
      title: 'What happened in the clinics',
      narration:
        'Behind the figures there are people. NHS England identified six thousand nine hundred and twelve cancelled appointments and estimated more than nineteen thousand in total. Five emergency departments, in London, Essex, Hertfordshire, Hampshire and Cumbria, diverted patients. No organization in the service paid the ransom, and NHS Digital said no patient data was compromised.',
      note: 'Per the NAO (27 October 2017).',
      heading: 'Health, not just files',
      body: 'A cancelled appointment can be a delayed treatment. The NAO also does not know how many ambulances or patients were diverted.',
      technical:
        'By 16 May only two hospitals were still diverting patients. The NAO gives no total cost: the Department admits it does not know what the disruption cost.',
      defense:
        'Define how an essential service will work without its systems: paper, phone and shifts.',
    },
    coordination: {
      title: 'How the response was coordinated',
      narration:
        'The response had highs and lows. There was a national plan, but it had not been tested at local level, and at first it was not clear who should lead. Staff used their own mobiles, including the encrypted WhatsApp app, to coordinate. Even so, the service recovered most of its activity within days: by the sixteenth of May only two hospitals were still diverting patients.',
      note: 'Per the NAO; messages recreated from its findings, not quotes.',
      heading: 'Improvising when the plan is not enough',
      body: 'Plans work if they have been rehearsed. When the usual channels failed, people used what they had to hand.',
      defense: 'Prepare an alternative channel for emergencies and rehearse it before you need it.',
    },
    killswitch: {
      title: 'The switch',
      narration:
        'That same afternoon, a British researcher known as MalwareTech registers a domain the program was querying. Before acting, the worm tried to connect to an address that did not exist. If there was no answer, it carried on. Once registered, it began to answer, and new infections stopped without doing harm. A stroke of luck, as he has told it himself.',
      note: 'The domain name is left out: it adds nothing to the explanation. The original MalwareTech article could not be read.',
      heading: 'A question that got answered',
      body: 'Some programs check whether they are still “in the lab”. Here, a badly thought-out check became an emergency brake.',
      technical:
        'It was registered on 12 May itself. It did not work on networks that force traffic through a proxy, because the malware did not account for it. In the following days variants with other addresses appeared, which were also registered.',
      defense:
        'It was a stroke of luck, not a defence: it decrypted nothing and did not protect against variants without a switch.',
    },
    traffic: {
      title: 'What the researchers saw',
      narration:
        'The domain’s logs made it possible to see the scale. Talos observed the first queries at around seven twenty-four, universal time, and almost ten hours later there were just over fourteen hundred. They are not victims: they are machines asking. But they give an idea of how fast it was growing and how, from then on, the switch was stopping new ones.',
      note: 'Illustrative curve; the two marked points are figures quoted by Talos.',
      heading: 'Measuring what gets stopped',
      body: 'Having a central point everybody queries makes it possible to count and watch, even if that was not the intention.',
      technical:
        'Talos: queries to the domain first observed at 07:24 UTC, just over 1,400 almost ten hours later.',
      defense: 'Telemetry shared between researchers shortens the response.',
    },
    emergency: {
      title: 'An exceptional patch',
      narration:
        'Meanwhile, Microsoft takes an unusual step. Between the twelfth and the thirteenth of May it publishes the fix also for versions that no longer had regular support, such as Windows XP, Windows 8 and Windows Server 2003. As reported at the time, Windows 10 was not affected. It was an exception, and vendors themselves insist it cannot be counted on.',
      heading: 'The exception',
      body: 'Normally, an unsupported system receives no patches. That they existed here was a sign of how serious the situation was.',
      technical:
        'Unsupported systems, such as Windows XP or Server 2003, did not receive the March update through the usual channels.',
      defense:
        'You cannot count on exceptional patches. Unsupported systems must be replaced or, at least, isolated.',
    },
    attribution: {
      title: 'Who did it?',
      narration:
        'Attribution came seven months later. On the nineteenth of December two thousand and seventeen, the United States publicly attributed WannaCry to North Korea, and the United Kingdom, Australia, Canada, New Zealand and Japan joined the condemnation. A year later there were charges against a programmer. But these are accusations: North Korea rejects them and, as the White House itself admitted, nobody knows how much money they raised.',
      note: 'Official attribution by several governments; not a judicial certainty. The Department of Justice release could not be read.',
      heading: 'Lazarus',
      body: 'Attributing a cyberattack combines technical clues with intelligence. Government conclusions are a starting point, not a verdict.',
      technical:
        'These are accusations: there has been no trial and North Korea has rejected them. Bossert said it is not known how much money the attackers raised.',
    },
    lessons: {
      title: 'What the audit concluded',
      narration:
        'The British audit was clear: the attack could have been prevented by following basic security good practice. Implementing the alerts, managing internet-facing firewalls, having a response plan tested locally too, and checking all of it is followed. None of that was exotic. It was the basics, done well and sustained over time.',
      note: 'Per the NAO and NHS Digital.',
      heading: 'Defence in layers',
      body: 'No measure is enough on its own. Together, they stop a forgotten machine from becoming a national crisis.',
      technical:
        'NHS Digital told the NAO that “relatively simple action” would have sufficed, and that managing internet-facing firewalls would have protected organizations even if unpatched.',
      defense:
        'Start with what reduces risk most: update, disable SMBv1 and check that backups can be restored.',
    },
    defense: {
      title: 'How to shut the door on a worm',
      narration:
        'Patch early, retire the obsolete, disable SMBv1, separate networks, keep disconnected backups and watch what programs do. None of these measures is new or spectacular. Their value lies in adding them up: if one fails, the next buys time. That is the difference between an incident that is contained and one that circles the world in a weekend.',
      heading: 'The basics, done well',
      body: 'No measure is magic. It is the sum of updating, reducing exposure, segmenting, backing up and watching.',
      technical:
        'An EDR watches what programs do on each machine and can isolate it on detecting mass encryption.',
      defense:
        'Check today which machines are exposed on port 445, which version they run and when you last tested restoring a backup.',
    },
  },
  places: {
    uk: 'NHS',
    spain: 'Telefónica',
    germany: 'Deutsche Bahn',
    russia: 'Russia',
    china: 'Universities',
    japan: 'Hitachi',
    usa: 'FedEx',
    asia: 'Asia',
    europe: 'Europe',
    india: 'India',
    africa: 'Africa',
    namerica: 'North America',
    samerica: 'South America',
    oceania: 'Oceania',
  },
  terminal: {
    title: 'recreated console — 12 May 2017',
  },
  lines: {
    date: 'Friday, 12 May 2017',
    first: 'Scanning of the file-sharing port rises (shortly before 5:00 Eastern time)',
    honey: 'Researchers’ decoy machines record it',
    nowhere: 'Nobody has identified the first infected machine with certainty',
    noclick: 'Infection with nobody clicking anything',
    chat1: 'The national plan exists, but it has not been tested locally.',
    chat2: 'It is not clear who should lead the response.',
    chat3: 'We coordinate on our own phones, including encrypted WhatsApp.',
    chat4: 'On 16 May, only two hospitals are still diverting patients.',
  },
  progress: {
    encrypting: 'Encrypting documents',
    incoming: 'Message received',
  },
  memory: {
    incoming: 'Message arriving over the network',
    reserved: 'Reserved space',
    adjacent: 'Neighbouring memory',
    control: 'What to do next',
    hijacked: 'The message now decides what runs',
    patched: 'With the patch: what does not fit is rejected',
  },
  counters: {
    computers: 'machines (estimate)',
  },
  processes: {
    system: 'system',
    office: 'office',
    wannacry: 'wannacry (recreation)',
  },
  files: {
    report: 'report',
    budget: 'budget',
    scan: 'x-ray',
    agenda: 'agenda',
    records: 'records',
    mail: 'mail',
    slides: 'slides',
    backup: 'local_backup',
  },
  ransom: {
    title: 'Your files have been encrypted!',
    body: 'Send the equivalent of 300 dollars in bitcoin. Later the price doubles and, later still, you will not be able to recover them. (Recreation: this screen does nothing).',
    timer: 'The price rises in',
    pay: 'US$300 in bitcoin (recreation)',
  },
  milestones: {
    march: 'Microsoft releases the fix (MS17-010)',
    april: 'The Shadow Brokers publish EternalBlue',
    may: 'WannaCry breaks out',
  },
  measures: {
    patching: 'Patch early',
    smb1: 'Disable SMBv1',
    segmentation: 'Segment the network',
    backups: 'Disconnected backups',
    edr: 'Detect and isolate (EDR)',
  },
  layers: {
    share: {
      name: 'File sharing',
      desc: 'Your machine offers folders and printers to the network.',
    },
    smbv1: {
      name: 'SMBv1, the old protocol',
      desc: 'Active on countless machines, though almost nobody needed it.',
    },
    lan: {
      name: 'The network',
      desc: 'Anything listening on port 445 can receive a message.',
    },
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
    alertsfix: {
      name: 'Apply the alerts',
      desc: 'Patch what critical alerts warn about.',
    },
    firewalls: {
      name: 'Internet-facing firewalls',
      desc: 'Properly managed, they would have protected even without the patch.',
    },
    plan: {
      name: 'A plan tested locally too',
      desc: 'Every site knows who leads and how to coordinate.',
    },
    oversight: {
      name: 'Check it is followed',
      desc: 'A formal mechanism to measure whether advice is followed.',
    },
  },
  flow: {
    alert: {
      name: 'Critical alerts',
      desc: 'NHS Digital issues them in March and April 2017.',
    },
    advice: {
      name: 'Only recommendations',
      desc: 'No formal mechanism to check they are applied.',
    },
    unpatched: {
      name: 'Unpatched machines',
      desc: 'With the service open to the network.',
    },
    friday: {
      name: '12 May',
      desc: 'Those machines are the open door.',
    },
    dropper: {
      name: '1. The first file',
      desc: 'Checks a condition and creates a service to persist.',
    },
    worm: {
      name: '2. The worm',
      desc: 'Scans the local network and random internet addresses.',
    },
    backdoor: {
      name: '3. The backdoor',
      desc: 'DoublePulsar: where the rest comes in.',
    },
    cipher: {
      name: '4. The encryption',
      desc: 'Encrypts files and shows the ransom note.',
    },
    ask: {
      name: 'It asks',
      desc: 'Tries to reach an address that did not exist.',
    },
    silence: {
      name: 'No answer',
      desc: 'If nobody replies, it carries on.',
    },
    register: {
      name: 'Someone registers it',
      desc: 'MalwareTech: now the address answers.',
    },
    halt: {
      name: 'It stops',
      desc: 'New infections stop without doing harm.',
    },
  },
  grid: {
    sweep: {
      title: 'A network being scanned (illustrative)',
      ok: 'Untouched',
      isolated: 'Scanned',
      infected: 'Infected',
    },
    trusts: {
      title: 'Hospital trusts in England (NAO: at least 81 of 236 affected)',
      ok: 'Not affected',
      damaged: 'Affected',
    },
  },
  docs: {
    letter: {
      title: 'A 2014 letter',
      stamp: 'NAO',
      l1: 'The Department of Health and the Cabinet Office write to hospitals.',
      l2: 'It is essential to have robust plans to move away from old software, such as Windows XP.',
      l3: 'The deadline: April 2015.',
    },
    oldsoft: {
      title: 'What was not checked',
      stamp: 'No mechanism',
      l1: 'They were advice and guidance.',
      l2: 'Before May 2017 there was no formal mechanism to check compliance.',
      l3: 'Nor to know whether hospitals were prepared.',
    },
    leak: {
      title: 'The publication',
      stamp: '14 April',
      l1: 'A group called The Shadow Brokers publishes attack tools.',
      l2: 'Among them, EternalBlue.',
      l3: 'A month earlier, Microsoft had already released the fix.',
    },
    origin: {
      title: 'The origin',
      stamp: 'Reported',
      l1: 'Researchers link the tools to “Equation Group”.',
      l2: 'Many connect it with the American NSA.',
      l3: 'The press has widely reported it.',
      l4: 'There is no official confirmation.',
    },
    amounts: {
      title: 'The demand',
      stamp: 'SecureWorks',
      l1: 'Configurable amount: demands equivalent to 300 and 600 dollars were observed.',
      l2: 'A timer counted down to the price increase (four days).',
      l3: 'And to the date files would be unrecoverable (seven days).',
    },
    nopay: {
      title: 'No guarantees',
      stamp: 'No evidence',
      l1: 'No evidence the operators could or would decrypt for those who paid.',
      l2: 'There was no payment address per victim: victims had to contact them.',
      l3: 'Talos: criminals have no obligation to hand over keys.',
    },
    care: {
      title: 'A service on hold',
      stamp: 'NAO',
      l1: '6,912 appointments cancelled; more than 19,000 estimated in total.',
      l2: 'Five emergency departments diverted patients: London, Essex, Hertfordshire, Hampshire and Cumbria.',
      l3: 'Two more needed outside help.',
      l4: 'How many ambulances were diverted is not known.',
    },
    paid: {
      title: 'What did not happen',
      stamp: 'Stated',
      l1: 'No organization in the service paid the ransom (Department, NHS England and the NCA).',
      l2: 'NHS Digital: no patient data was compromised or stolen.',
      l3: 'By 16 May only two hospitals were still diverting patients.',
    },
    govs: {
      title: 'December 2017',
      stamp: 'Attribution',
      l1: 'The US publicly attributes WannaCry to North Korea.',
      l2: 'Bossert calls it “a careless and reckless attack”.',
      l3: 'The UK, Australia, Canada, New Zealand and Japan join the condemnation.',
    },
    charges: {
      title: 'The charges',
      stamp: 'Accusation',
      l1: 'In September 2018, the Department of Justice files charges against Park Jin Hyok.',
      l2: 'It links him to the group known as Lazarus.',
      l3: 'There has been no trial.',
    },
    caution: {
      title: 'The caution',
      stamp: 'Prudence',
      l1: 'North Korea rejects it.',
      l2: 'Bossert: it is not known how much money they raised.',
      l3: 'Attribution combines technical clues with intelligence: it is not a verdict.',
    },
  },
  cards: {
    friday: {
      kicker: 'Friday',
      main: '12 May 2017',
      caption: 'An ordinary working day, until it stopped being one.',
    },
    countries: {
      kicker: 'White House, 19 December 2017',
      main: '150+ countries',
      caption:
        'Hundreds of thousands of computers in hospitals, schools, businesses and homes (Tom Bossert).',
    },
    xppatch: {
      kicker: '12 and 13 May 2017',
      main: 'A patch for XP',
      caption: 'Microsoft releases the fix also for Windows XP, Windows 8 and Windows Server 2003.',
    },
  },
  charts: {
    queries: {
      title: 'Queries to the switch domain (illustrative curve)',
      from: 'Morning',
      to: 'Afternoon',
      first: '07:24 UTC · first queries (Talos)',
      later: 'Almost 10 hours later · just over 1,400 (Talos)',
    },
  },
  ending: {
    stats: {
      computers: {
        value: '+{{n, number}}',
        label: 'machines affected (estimates up to 300,000)',
      },
      countries: {
        value: '~{{n, number}}',
        label: 'countries',
      },
      trusts: {
        value: '≥{{n, number}}',
        label: 'of 236 NHS trusts affected (NAO)',
      },
      appointments: {
        value: '+{{n, number}}',
        label: 'NHS appointments cancelled (NHS England estimate)',
      },
    },
    lessons: {
      patch: 'The fix existed almost two months earlier.',
      worm: 'A flaw that needs no clicks spreads at machine speed.',
      legacy: 'Forgotten systems are the way in.',
      luck: 'The kill switch was luck: you cannot plan around it.',
      check: 'A warning nobody checks does not protect.',
    },
    protections: {
      update: 'Keep systems updated and retire those without support.',
      smb: 'Disable SMBv1 and do not expose port 445 to the internet.',
      segment: 'Segment the network to contain contagion.',
      backup: 'Keep disconnected backups and rehearse restoring.',
      edr: 'Use endpoint detection (EDR) and review its alerts.',
      plan: 'Have a tested response plan: whom to call and what to disconnect.',
    },
  },
};

/** Texts for the extended version of ILOVEYOU. */
export const filmEn = {
  title: 'ILOVEYOU, in depth',
  subtitle: 'The full story of the worm that arrived with a declaration of love',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: CERT/CC and GAO figures measure different things and are flagged as such. The suspect was never convicted and is not named. The images are diagrams; there is no worm code.',
  steps: {
    may: {
      title: '4 May 2000',
      narration:
        'The fourth of May two thousand. An ordinary working morning. Millions of people open their email and find a message from someone they know, with a subject line reading “ILOVEYOU”. Within hours, the email of companies and governments in half the world collapses. This is the story of the worm that arrived with a declaration of love.',
      heading: 'An unexpected declaration',
      body: 'Nobody expected a message of affection to be an attack. That was its strength.',
    },
    mail: {
      title: 'Email, in the year 2000',
      narration:
        'In the year two thousand email was already the working tool of millions of people, and the sender was trusted. Receiving an email from a colleague or friend was normal and raised no suspicion. That trust is what the worm took advantage of.',
      note: 'Illustrative diagram.',
      heading: 'A message from someone you know',
      body: 'A mailbox full of familiar senders is the most comfortable place for a deception.',
      technical:
        'The GAO describes it as a message that usually comes “from someone the recipient knows”.',
      defense: 'A known sender does not guarantee that they wrote the message.',
    },
    bait: {
      title: 'An irresistible subject',
      narration:
        'The message said “ILOVEYOU”, carried an attachment that looked like a simple text file and came from someone trusted. Many people opened it. A declaration of love from an acquaintance arouses curiosity, not alarm. The attachment looked harmless, but it was not.',
      note: 'Explanatory console; not the literal content of the message.',
      heading: 'Curiosity and trust',
      body: 'The best deceptions do not frighten: they tempt.',
      technical:
        'CERT/CC describes it as a malicious VBScript program that spread as an email attachment. It looked like a text file.',
      defense: 'Distrust unexpected attachments, even when sent by someone you know.',
    },
    attachment: {
      title: 'Opening the attachment',
      narration:
        'Opening the attachment did not show a letter: it ran a program on the computer of whoever opened it. To the user, the file looked like a document. To the system, it was a program and ran as such. It affected Windows with the Windows Scripting Host enabled.',
      note: 'Illustrative diagram: no code is shown.',
      heading: 'A file that was a program',
      body: 'The gap between what a file looks like and what it is explains much of deception.',
      technical:
        'It affected Windows systems with Windows Scripting Host enabled. CERT/CC asked to disable it and not run scripts received by email.',
      defense: 'Limit what the system runs on its own when opening a message or attachment.',
    },
    spread: {
      title: 'To all your contacts',
      narration:
        'The worm sent itself to all the addresses in all the address books on the infected computer. Each infected computer sent the worm to its owner’s contacts, who in turn sent it to theirs. Each victim was a new sender.',
      note: 'Illustrative diagram. Per CERT/CC and the GAO.',
      heading: 'Every victim, a new sender',
      body: 'Trust between contacts acted as the channel: each acquaintance was a bridge to other acquaintances.',
      technical:
        'The GAO explains it was sent to “all entries in all address books” of the recipient.',
      defense: 'A large contact list multiplies the reach of any infection.',
    },
    melissa: {
      title: 'Fifty versus all',
      narration:
        'There was a precedent: Melissa, a worm from a year earlier. The key difference was reach. Melissa sent itself only to the first fifty addresses in the address book; this one, to all. And it also arrived in the middle of the working week, which made it run faster than its predecessor.',
      heading: 'From fifty to all',
      body: 'A small change in design multiplied the effect.',
      technical:
        'According to the GAO, its predecessor, Melissa, only sent to the first 50 addresses. This one ran faster because it arrived in the middle of the working week.',
    },
    grid: {
      title: 'A wave of email',
      narration:
        'Inside an organization, the result is quick to see. An infected machine sends to its whole address book; each recipient who opens the attachment does the same. Within hours, most machines are affected. It is the chain-letter effect, applied to email.',
      note: 'Illustrative diagram: each cell represents a machine.',
      heading: 'A chain that accelerates',
      body: 'Growth depends on how many contacts each person has, not on the attack’s power.',
      defense: 'Detect anomalous peaks of outgoing and incoming mail.',
    },
    damage: {
      title: 'More than an email',
      narration:
        'Besides email, it copied itself over shared folders, chats and forums, and corrupted image, video and music files. It did not only spread: it damaged the user’s files, and the volume of messages ended up saturating mail servers in many organizations.',
      note: 'Explanatory console, per CERT/CC and the GAO.',
      heading: 'Damage to files and network saturation',
      body: 'Two distinct harms: that of files, which is lost, and that of saturation, which paralyses.',
      technical:
        'CERT/CC cites email, Windows shared resources, IRC and USENET. The GAO states it overwrote image, video and music files.',
      defense: 'Backups allow damaged files to be recovered.',
    },
    hours: {
      title: 'A matter of hours',
      narration:
        'On the fourth of May, by mid-afternoon, CERT/CC was already counting more than three hundred thousand systems affected. By evening, the GAO spoke of more than four hundred and twenty thousand computers. The two figures measure slightly different things, but point at the same: in a single working day it had reached half the world.',
      note: 'Figures from CERT/CC (14:00 Eastern) and the GAO (18:00); they measure slightly different things. The curve is illustrative.',
      heading: 'A one-day epidemic',
      body: 'A worm that sends itself to the whole contact list grows very fast.',
      technical:
        'CERT/CC: more than 250 sites and more than 300,000 systems at 14:00 on 4 May 2000. GAO: more than 400 direct reports and more than 420,000 internet-connected computers at 18:00.',
      defense: 'The sooner it is detected, the less time it has to grow.',
    },
    federal: {
      title: 'In government too',
      narration:
        'It reached most US federal agencies. Email had to be shut down, and some bodies received millions of messages. To stop it, many had to switch off email for a while, which made work much more complicated.',
      note: 'Per the GAO; agency figures are “according to reports”.',
      heading: 'Email off, work stopped',
      body: 'Sometimes the only way to contain a flaw is to give up an essential tool.',
      technical:
        'The GAO notes at least 14 federal agencies were affected, per reports. The Department of Health received about 3 million messages and the Veterans Health Administration 7 million up to 10 May.',
      defense: 'Have an alternative means of communication for when email stops working.',
    },
    alert: {
      title: 'A warning that arrived late',
      narration:
        'The government’s alert centre learned of the worm in the early hours, at five forty-five, but its public warning came at eleven, hours after many agencies were already affected. Of twenty agencies the GAO consulted, only two first heard of it from the federal response centre.',
      note: 'Illustrative diagram. GAO figures.',
      heading: 'An alert that did not travel fast enough',
      body: 'Most agencies learned by other means. The GAO recommended improving how to warn and coordinate.',
      technical: 'The NIPC learned of it at 5:45 and issued the warning at 11:00 on 4 May.',
      defense: 'Define how warnings will reach you and who acts on them.',
    },
    cost: {
      title: 'How much did it cost?',
      narration:
        'The first estimates ranged from one hundred million to more than ten billion dollars. The GAO itself said it had no basis for giving a figure. Counting the cost of a lost working day across millions of companies is nearly impossible. But it warned that the next virus could spread faster and do more damage.',
      note: 'GAO (18 May 2000); the 8.7 billion figure is from analysts cited by Computerworld.',
      heading: 'A figure nobody could fix',
      body: 'The figures that circulate are very disparate estimates.',
      technical:
        'The GAO spoke of between 100 million and more than 10,000 million dollars and noted that damage to systems was relatively limited.',
      defense: 'When you hear a damage figure, look at who calculates it and by what method.',
    },
    trace: {
      title: 'Searching for the author',
      narration:
        'The computer it was launched from could be traced, but not the person. An investigation in Manila pointed to a student as a suspect. The clues led to a home, but police found no computer or modem. Attributing an attack to a person requires stronger evidence than an address.',
      note: 'The suspect was never convicted, so he is not named. Sources: GAO, AP/CBS and Computerworld.',
      heading: 'From a machine to a person',
      body: 'An address points to a machine; a machine, to a home; a home, to several people. Each leap needs evidence.',
      technical:
        'The GAO warned that only the machine can be traced, not the programmer. Philippine police searched a flat on 8 May and detained a second person, released the next day.',
      defense: 'Attributing an attack to a person requires stronger evidence than an address.',
    },
    suspect: {
      title: 'What was said and what was not',
      narration:
        'The main suspect, a former student at a computing school, said he might have released it by accident, but did not say whether he was the author. Police searched a home and found no computer or modem. A suspect is not a culprit, and that is why he is not named here: he was never convicted.',
      note: 'Sources: GAO, AP/CBS and Computerworld. The suspect is not named.',
      heading: 'Suspecting is not proving',
      body: 'The presumption of innocence requires telling these cases with care, even years later.',
      technical:
        'The main suspect said he might have released it by accident, but did not say whether he was the author.',
    },
    timeline: {
      title: 'From outbreak to case closure',
      narration:
        'Between the May outbreak and the case being dropped in August, less than four months passed, with congressional hearings in between. The United States Congress held hearings within days, and Philippine justice dropped the case on the twenty-first of August.',
      note: 'Dates from the GAO, CERT/CC, AP/CBS and Computerworld.',
      heading: 'Timeline',
      body: 'A serious investigation of an incident leaves public lessons.',
      technical:
        'Outbreak on 4 May 2000; search on 8 May; House hearing on 10 May (Rhodes, GAO); Senate hearing on 18 May (Brock, GAO); charges on 29 June; charges dropped on 21 August.',
      defense: 'Document your incidents: lessons are worth it when shared.',
    },
    law: {
      title: 'No law to punish it',
      narration:
        'The suspect was charged with theft, but in August the charges were dropped: there was not enough evidence, and the computer offence was not covered. The Philippines had no specific computer-crime law when it happened. The new law came in June, but could not be applied to earlier events.',
      note: 'Per AP/CBS and Computerworld. Explanatory console.',
      heading: 'A legal gap',
      body: 'Law tends to lag a step behind technology. This was a clear example.',
      technical:
        'On 29 June he was charged with theft, under a rule on card fraud, with a maximum penalty of 20 years. On 21 August the charges were dropped for lack of evidence and because they did not specifically refer to a computer offence.',
      defense: 'Laws have to keep pace with technology; otherwise, attacks go unpunished.',
    },
    lessons: {
      title: 'A pause before opening',
      narration:
        'The simplest lesson is the hardest to apply: pausing for a second before opening an attachment nobody expected. Faced with an unexpected message, even from someone you know, confirm by another route that they sent it before opening anything. The GAO recommended teaching users that attachments are not always what they seem.',
      note: 'Illustrative diagram.',
      heading: 'A second of doubt',
      body: 'Doubting in time costs a second. Not doing so costs much more.',
      technical:
        'CERT/CC advised not opening attachments of unknown origin nor running scripts received by email.',
      defense: 'Confirm unexpected attachments through another channel.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Caution with attachments, antivirus up to date, less automatic execution, detection of mail spikes, alternative communication and training. No measure is enough on its own. The sum of training, tools and a response plan is what stops a worm.',
      heading: 'The basics, done well',
      body: 'Twenty-five years on, the deception changes shape, but the habits that protect are almost the same.',
      technical:
        'The GAO asked for up-to-date antivirus, intrusion detection (for example, alerting if a hundred identical emails suddenly arrive) and alternative communication channels.',
      defense: 'Check today what your machine runs on its own when opening an email.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    from: 'A message arrives from someone you know',
    subject: 'Subject: “ILOVEYOU”',
    attached: 'Attachment: looks like a text file',
    open: 'The user opens it',
    mailall: 'It is sent to every contact in every address book',
    channels: 'Also via shared folders, IRC and USENET',
    files: 'It overwrites image, video and music files',
    workweek: 'It arrives mid-working week: faster than Melissa',
    mostagencies: 'It affects most federal agencies',
    fourteen: 'At least 14 agencies, per reports',
    messages: 'One body: 7 million messages in six days',
    offline: 'Email is switched off to stop it',
    range: 'Initial estimate: from 100 million to over 10 billion dollars',
    nobasis: 'The GAO: no basis for a global figure',
    limited: 'Damage to systems relatively limited',
    next: 'Warning: the next virus could run faster and do more damage',
    theft: '29 June: theft charge (card-fraud law)',
    dropped: '21 August: charges are dropped',
    nolaw: 'The Philippines had no specific computer-crime law',
    retro: 'The new June law could not be applied to earlier events',
  },
  milestones: {
    outbreak: '4 May: the outbreak',
    raid: '8 May: search in Manila',
    senate: '18 May: Senate hearing (GAO)',
    charged: '29 June: theft charges',
    dropped: '21 August: charges dropped',
  },
  measures: {
    attachments: 'Caution with attachments',
    antivirus: 'Antivirus up to date',
    scripts: 'Limit what runs by itself',
    detect: 'Detect mail spikes',
    offline: 'Alternative communication',
    training: 'Train users',
  },
  grid: {
    wave: {
      title: 'An organization’s machines (illustrative)',
      ok: 'Not affected',
      infected: 'With the worm',
    },
  },
  inbox: {
    title: 'Your inbox, year 2000 (illustrative)',
    friend: {
      from: 'A friend',
      subject: 'Look what I’m sending you',
      preview: 'A message from someone you know.',
    },
    colleague: {
      from: 'A coworker',
      subject: 'Fwd: Thursday meeting',
      preview: 'Nothing to raise suspicion.',
    },
    boss: {
      from: 'Your boss',
      subject: 'Budget',
      preview: 'The sender was trusted.',
    },
  },
  layers: {
    pauseit: {
      name: 'Pause',
      desc: 'Confirm the unexpected through another route.',
    },
    toolsit: {
      name: 'Tools',
      desc: 'Antivirus and less automatic execution.',
    },
    detectit: {
      name: 'Detection',
      desc: 'Alert on mail spikes.',
    },
    altchannel: {
      name: 'Alternative plan',
      desc: 'Communicate when email goes down.',
    },
  },
  flow: {
    infectedpc: {
      name: 'Infected machine',
      desc: 'It opens the attachment and runs the program.',
    },
    addressbook: {
      name: 'Address book',
      desc: 'All entries of all address books.',
    },
    contacts: {
      name: 'Contacts',
      desc: 'They receive a message from someone they know.',
    },
    newhosts: {
      name: 'New machines',
      desc: 'Each victim is a new sender.',
    },
    originpc: {
      name: 'Machine of origin',
      desc: 'The machine can be traced.',
    },
    manila: {
      name: 'A home in Manila',
      desc: 'Searched on 8 May; no computer or modem.',
    },
    nobody: {
      name: 'Author undetermined',
      desc: 'No conviction.',
    },
  },
  docs: {
    seems: {
      title: 'What it looked like',
      stamp: 'To the user',
      l1: 'A text document.',
      l2: 'An attached “love letter”.',
    },
    is: {
      title: 'What it was',
      stamp: 'To the system',
      l1: 'A program, and it ran as such.',
      l2: 'It affected Windows with Windows Scripting Host enabled.',
      l3: 'CERT/CC asked to disable it and not run scripts received by email.',
    },
    nipc: {
      title: 'The alert centre',
      stamp: 'GAO',
      l1: 'It learned of the worm at 5:45.',
      l2: 'It issued the warning at 11:00 on 4 May.',
      l3: 'Many agencies were already affected.',
    },
    survey: {
      title: 'The survey',
      stamp: 'GAO',
      l1: 'Twenty agencies were consulted.',
      l2: 'Only two first heard of it from the federal response centre.',
      l3: 'The GAO recommended improving warning and coordination.',
    },
    raid: {
      title: 'The search',
      stamp: '8 May',
      l1: 'Philippine police searched a flat.',
      l2: 'They found no computer or modem.',
      l3: 'A second person was detained and released the next day.',
    },
    words: {
      title: 'The suspect’s words',
      stamp: 'No conviction',
      l1: 'He said he may have released it by accident.',
      l2: 'He did not say whether he was the author.',
      l3: 'He was never convicted: that is why he is not named.',
    },
  },
  cards: {
    may: {
      kicker: 'Thursday',
      main: '4 May 2000',
      caption: 'Millions of people open an email from someone they know.',
    },
    melissa: {
      kicker: 'Melissa, a year earlier',
      main: '50',
      caption:
        'It only sent to the first 50 addresses in the address book. ILOVEYOU, to all of them.',
    },
  },
  charts: {
    day: {
      title: 'Systems affected on 4 May 2000 (illustrative curve)',
      from: 'Morning',
      to: 'Afternoon',
      cert: '14:00 · more than 300,000 systems (CERT/CC)',
      gao: '18:00 · more than 420,000 computers (GAO)',
    },
  },
  ending: {
    stats: {
      hosts: {
        value: '>{{n, number}}',
        label: 'internet-connected computers (GAO, 4 May)',
      },
      reports: {
        value: '>{{n, number}}',
        label: 'direct reports to CERT/CC on the first day',
      },
      agencies: {
        value: '≥{{n, number}}',
        label: 'federal agencies, per reports (GAO)',
      },
      messages: {
        value: '{{n, number}}',
        label: 'messages received by a single body (up to 10 May)',
      },
    },
    lessons: {
      known: 'A known sender does not guarantee a harmless message.',
      looks: 'An attachment is not always what it seems.',
      slow: 'The public warning came when many were already affected.',
      law: 'Without a suitable law, the case ended without a conviction.',
    },
    protections: {
      attachments: 'Distrust unexpected attachments.',
      antivirus: 'Keep antivirus up to date.',
      scripts: 'Limit what runs automatically.',
      detect: 'Alert if many identical emails arrive at once.',
      offline: 'Have an alternative route if email goes down.',
      training: 'Train users so that doubting becomes a habit.',
    },
  },
};

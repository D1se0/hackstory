/** Texts for the ILOVEYOU cinematic. */
export const filmEn = {
  title: 'ILOVEYOU',
  subtitle: 'The worm that arrived with a love letter',
  intro:
    'Educational recreation based on the sources cited at the end. The screens are simulated, the timing is compressed, and no code from the worm is shown.',
  steps: {
    mail: {
      title: 'Email, in the year 2000',
      narration:
        'In 2000, email was already the working tool of millions of people, and the sender was trusted.',
      note: 'Illustrative diagram.',
      heading: 'A message from someone you know',
      body: 'Getting an email from a colleague or a friend was normal and raised no suspicion. The worm took advantage of that trust.',
      technical:
        'The GAO describes it as a message that typically comes “from someone the recipient knows”.',
      defense: 'A known sender does not guarantee that they wrote the message.',
    },
    bait: {
      title: 'An irresistible subject',
      narration:
        'The message said “ILOVEYOU”, carried an attachment that looked like a plain text file, and came from someone trusted. Many people opened it.',
      note: 'Explanatory console; not the literal content of the message.',
      heading: 'Curiosity and trust',
      body: 'A love note from an acquaintance arouses curiosity, not alarm. The attachment looked harmless, but it was not.',
      technical:
        'CERT/CC describes it as a malicious VBScript program spread as an email attachment. It looked like a text file.',
      defense: 'Distrust unexpected attachments, even from someone you know.',
    },
    attachment: {
      title: 'Opening the attachment',
      narration:
        'Opening the attachment did not show a letter: it ran a program on the computer of whoever opened it.',
      note: 'Illustrative diagram: no code is shown.',
      heading: 'A file that was a program',
      body: 'To the user, the file looked like a document. To the system, it was a program and ran as one.',
      technical:
        'It affected Windows systems with Windows Scripting Host enabled. CERT/CC advised disabling it and not running scripts received by email.',
      defense: 'Limit what the system runs on its own when you open a message or attachment.',
    },
    spread: {
      title: 'To all your contacts',
      narration:
        'The worm sent itself to every address in every address book on the infected computer.',
      note: 'Illustrative diagram. Per CERT/CC and the GAO.',
      heading: 'Every victim, a new sender',
      body: 'Each infected computer sent the worm to its owner’s contacts, who in turn sent it to theirs.',
      technical:
        'The GAO explains that it sent itself to “all entries in all of the recipient’s address books”. Its predecessor, Melissa, only did so for the first 50.',
      defense: 'A large address book multiplies the reach of any infection.',
    },
    damage: {
      title: 'More than an email',
      narration:
        'Besides email, it copied itself through shared folders, chats and forums, and damaged image, video and music files.',
      note: 'Explanatory console, per CERT/CC and the GAO.',
      heading: 'File damage and saturated networks',
      body: 'It did not only spread: it damaged users’ files, and the volume of messages overloaded mail servers in many organizations.',
      technical:
        'CERT/CC lists email, Windows file sharing, IRC and USENET. The GAO says it overwrote image, video and music files, and that it outran Melissa because it arrived in the middle of the work week.',
      defense: 'Backups let you recover damaged files.',
    },
    hours: {
      title: 'A matter of hours',
      narration:
        'On 4 May 2000, by mid-afternoon, CERT/CC already counted over three hundred thousand affected systems. By evening, the GAO spoke of more than four hundred thousand.',
      note: 'Figures from CERT/CC (2 pm Eastern) and the GAO (6 pm); they measure slightly different things.',
      heading: 'A one-day epidemic',
      body: 'A worm that sends itself to a whole address book grows very fast. In a single working day it had reached half the world.',
      technical:
        'CERT/CC: over 250 sites and over 300,000 systems at 2 pm on 4-V-2000. GAO: over 400 direct reports and over 420,000 internet hosts at 6 pm.',
      defense: 'The sooner it is detected, the less time it has to grow.',
    },
    federal: {
      title: 'In government too',
      narration:
        'It reached most US federal agencies. Email had to be shut down, and some bodies received millions of messages.',
      note: 'Per the GAO; agency counts are “reportedly”.',
      heading: 'Email off, work stopped',
      body: 'To stop it, many had to turn email off for a while, which made work much harder.',
      technical:
        'The GAO says at least 14 federal agencies were reportedly affected. The Department of Health received about 3 million messages and the Veterans Health Administration 7 million by 10 May (750,000 with Melissa).',
      defense: 'Have an alternative means of communication for when email stops working.',
    },
    warning: {
      title: 'A warning that came late',
      narration:
        'The government alert center learned of the worm in the early morning, but its public notice came hours after many agencies were already hit.',
      note: 'Illustrative diagram. Figures from the GAO.',
      heading: 'An alert that did not travel fast enough',
      body: 'Most agencies found out by other means. The GAO recommended improving how warnings are issued and coordinated.',
      technical:
        'The NIPC learned of it at 5:45 and posted its notice at 11:00 on 4-V. Of 20 agencies the GAO spoke to, only two first heard from the federal response center.',
      defense: 'Define how warnings will reach you and who acts on them.',
    },
    cost: {
      title: 'What did it cost?',
      narration:
        'Early estimates ranged from one hundred million to over ten billion dollars. The GAO itself said it had no basis for a figure.',
      note: 'GAO (18-V-2000); the 8.7 billion figure is from analysts cited by Computerworld.',
      heading: 'A figure nobody could pin down',
      body: 'Counting the cost of a working day lost across millions of companies is almost impossible. The figures in circulation are widely differing estimates.',
      technical:
        'The GAO spoke of between 100 million and over 10 billion dollars and noted that system damage was relatively limited. It warned that the next virus could spread faster and do more damage.',
      defense: 'When you hear a damage figure, check who calculated it and how.',
    },
    trace: {
      title: 'Looking for the author',
      narration:
        'The computer it was launched from could be traced, but not the person. An investigation in Manila pointed to a student as a suspect.',
      note: 'The suspect was never convicted, so is not named. Sources: GAO, AP/CBS and Computerworld.',
      heading: 'From a machine to a person',
      body: 'The leads pointed to Manila. Police searched a home but found neither a computer nor a modem.',
      technical:
        'The GAO warned that only the equipment can be traced, not the programmer. Philippine police searched an apartment on 8-V and arrested a second person, released the next day. The main suspect, a former student at a computer college, said he may have released it by accident but would not say whether he wrote it.',
      defense: 'Attributing an attack to a person takes stronger evidence than an address.',
    },
    timeline: {
      title: 'From outbreak to closed case',
      narration:
        'Less than four months passed between the May outbreak and the case being dropped in August, with congressional hearings in between.',
      note: 'Dates from the GAO, CERT/CC, AP/CBS and Computerworld.',
      heading: 'Timeline',
      body: 'The US Congress held hearings within days, and the Philippine justice system dropped the case in August.',
      technical:
        'Outbreak 4-V-2000; search 8-V; House hearing 10-V (Rhodes, GAO); Senate hearing 18-V (Brock, GAO); charges 29-VI; charges dropped 21-VIII.',
      defense: 'A serious review of an incident leaves public lessons.',
    },
    law: {
      title: 'No law to punish it',
      narration:
        'The suspect was charged with theft, but in August the charges were dropped: evidence was insufficient and computer crime was not covered.',
      note: 'Per AP/CBS and Computerworld. Explanatory console.',
      heading: 'A legal gap',
      body: 'The Philippines had no specific computer-crime law when it happened. A new law came in June, but it could not be applied to earlier events.',
      technical:
        'On 29-VI he was charged with theft under a credit-card fraud statute, with a maximum sentence of 20 years. On 21-VIII the charges were dropped for lack of evidence and because they did not relate specifically to computer crime.',
      defense: 'Laws must keep pace with technology; otherwise attacks go unpunished.',
    },
    trust: {
      title: 'A pause before opening',
      narration:
        'The simplest lesson is the hardest to apply: stop for a second before opening an attachment nobody expected.',
      note: 'Illustrative diagram.',
      heading: 'A second of doubt',
      body: 'For an unexpected message, even from someone you know, confirm by another route that they sent it before opening anything.',
      technical:
        'The GAO recommended teaching users that “e-mail attachments are not always what they seem”. CERT/CC advised not opening attachments of unknown origin or running scripts received by email.',
      defense: 'Confirm unexpected attachments through another channel.',
    },
    defense: {
      title: 'How the risk is reduced',
      narration:
        'Caution with attachments, up-to-date antivirus, less automatic execution, spotting mail spikes, alternative communication, and training.',
      heading: 'The basics, done well',
      body: 'No single measure is enough. The sum of training, tools and a response plan is what stops a worm.',
      technical:
        'The GAO asked for up-to-date antivirus, intrusion detection (for example, an alert if a hundred identical emails suddenly arrive) and alternative communication channels. CERT/CC asked not to run scripts received by email.',
      defense: 'Check today what your computer runs on its own when you open an email.',
    },
  },
  nodes: {
    victim: 'Infected computer',
    book: 'Address book',
    contact1: 'Contact',
    contact2: 'Contact',
    contact3: 'Contact',
    center: 'Alert center',
    alertweb: 'Public notice',
    late: 'Agencies warned',
    hit: 'Agencies already hit',
    investigators: 'Investigators',
    source: 'Source computer',
    home: 'Home searched',
    author: 'Author (undetermined)',
    sender: 'Known sender',
    message: 'Unexpected message',
    pause: 'Confirm before opening',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    from: 'A message arrives from someone you know',
    subject: 'Subject: “ILOVEYOU”',
    attached: 'Attachment: looks like a text file',
    open: 'The user opens it',
    mailall: 'It sends itself to every contact in every address book',
    channels: 'Also via shared folders, IRC and USENET',
    files: 'It overwrites image, video and music files',
    workweek: 'It arrives mid work week: faster than Melissa',
    mostagencies: 'It reaches most federal agencies',
    fourteen: 'At least 14 agencies, reportedly',
    messages: 'One body: 7 million messages in six days',
    offline: 'Email is switched off to stop it',
    range: 'Early estimate: from 100 million to over 10 billion dollars',
    nobasis: 'The GAO: no basis for an overall figure',
    limited: 'System damage relatively limited',
    next: 'Warning: the next virus could spread faster and do more damage',
    theft: '29 June: charged with theft (card-fraud statute)',
    dropped: '21 August: charges dropped',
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
    antivirus: 'Up-to-date antivirus',
    scripts: 'Limit what runs on its own',
    detect: 'Spot mail spikes',
    offline: 'Alternative communication',
    training: 'Train users',
  },
  ending: {
    stats: {
      hosts: {
        value: '>{{n, number}}',
        label: 'internet hosts (GAO, 4 May)',
      },
      reports: {
        value: '>{{n, number}}',
        label: 'direct reports to CERT/CC on day one',
      },
      agencies: {
        value: '≥{{n, number}}',
        label: 'federal agencies, reportedly (GAO)',
      },
      messages: {
        value: '{{n, number}}',
        label: 'messages received by a single body (to 10 May)',
      },
    },
    lessons: {
      known: 'A known sender does not guarantee a harmless message.',
      looks: 'An attachment is not always what it seems.',
      slow: 'The public warning came when many were already hit.',
      law: 'Without a suitable law, the case ended without a conviction.',
    },
    protections: {
      attachments: 'Distrust unexpected attachments.',
      antivirus: 'Keep antivirus up to date.',
      scripts: 'Limit what runs automatically.',
      detect: 'Alert when many identical emails arrive at once.',
      offline: 'Have an alternative route if email goes down.',
      training: 'Train users so doubting becomes a habit.',
    },
  },
  inbox: {
    title: 'Your inbox, year 2000 (illustrative)',
    friend: {
      from: 'A friend',
      subject: 'Look what I am sending you',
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
      preview: 'You trusted whoever sent it.',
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
      l1: 'A program, and it ran as one.',
      l2: 'It affected Windows with Windows Scripting Host enabled.',
      l3: 'CERT/CC advised disabling it and not running scripts received by email.',
    },
  },
  charts: {
    day: {
      title: 'Systems affected on 4 May 2000 (illustrative curve)',
      from: 'Morning',
      to: 'Evening',
      cert: '14:00 · over 300,000 systems (CERT/CC)',
      gao: '18:00 · over 420,000 computers (GAO)',
    },
  },
};

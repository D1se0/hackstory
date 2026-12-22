/** Texts for the extended version of Pegasus. */
export const filmEn = {
  title: 'Pegasus, in depth',
  subtitle: 'The full story of the commercial spyware',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, alleged and disputed are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: 'August 2016',
      narration:
        'August two thousand and sixteen. A phone, which we always carry, is also the working tool of journalists and activists. This is the story of a text message that was not opened, and of what it revealed about commercial surveillance.',
      heading: 'The phone as a target',
      body: 'It holds messages, photos, location and contacts: that is why it is a valuable target.',
    },
    whatis: {
      title: 'What spyware is',
      narration:
        'Spyware is software installed on a device without its owner knowing, to observe what they do. On a phone, that can mean reading messages, seeing contacts or tracking location. Pegasus is a commercial case: a company sells it to governments. What differs from ordinary crime is the target. It does not look for thousands of people to scam them, but for specific people, chosen one by one, such as journalists or rights defenders.',
      heading: 'Targeted surveillance',
      body: 'A general explanation; it does not describe how Pegasus works.',
    },
    sms: {
      title: 'A text message',
      narration:
        'In August two thousand and sixteen, a human rights defender in the Emirates, Ahmed Mansoor, receives text messages promising new secrets about detainees tortured in the country’s prisons, with a link. Instead of tapping it, he forwards them to researchers. Tapping a link would have been enough to infect it. In practice: on an unexpected link that appeals to your curiosity, do not tap it: forward it to someone who can analyse it.',
      note: 'Citizen Lab (2016). Simulated inbox; the text is not the real one.',
      heading: 'Distrust saved the phone',
      body: 'Tapping a link would have been enough to infect it.',
      technical:
        'Citizen Lab: SMS of 10 and 11 August 2016 with a link promising “new secrets”; Mansoor did not tap it and sent them to the lab. TechCrunch places receipt at the lab on 12 August: sources differ on the day.',
      defense:
        'On an unexpected link that appeals to your curiosity, do not tap it: forward it to someone who can analyse it.',
    },
    mansoor: {
      title: 'Who Ahmed Mansoor was',
      narration:
        'Mansoor was a human rights defender in the Emirates. Citizen Lab recalls that he had already been targeted by other spyware: FinFisher in two thousand and eleven and Hacking Team in two thousand and twelve. In other words, it was not the first time someone had tried to monitor him. That experience explains his reflex: when the message arrived with a link and a promise of secrets, instead of opening it he sent it to researchers.',
      heading: 'An experienced target',
      body: 'Mansoor had already been targeted by FinFisher (2011) and Hacking Team (2012).',
    },
    trident: {
      title: 'Three unknown flaws',
      narration:
        'The researchers found that the link would have chained three iPhone flaws Apple did not yet know about, and would have installed spyware. They called it Trident. Three vulnerabilities unknown to the maker: no patch was possible. In practice: install security updates as soon as they come out.',
      note: 'Illustrative diagram. Citizen Lab and TechCrunch. How it works is not explained.',
      heading: 'One zero-day after another',
      body: 'Three vulnerabilities unknown to the maker: no patch was possible.',
      technical:
        'Citizen Lab: a chain of three zero-days (three 2016 CVEs) named Trident. TechCrunch: the first was in Safari. Apple fixed them in iOS 9.3.5.',
      defense: 'Install security updates as soon as they come out.',
    },
    lab: {
      title: 'The lab’s work',
      narration:
        'Citizen Lab is a research group at the University of Toronto. It received Mansoor’s messages and analysed them in an isolated environment. That is how it found that the link led to a chain of three iPhone flaws, three vulnerabilities registered that year. TechCrunch adds that the first was in Safari. The lab did not explain the working step by step, and neither do we here: what matters is the result, a spyware that would have taken control of the phone.',
      heading: 'Analysing without being infected',
      body: 'An isolated environment lets you study an attack without suffering it.',
    },
    patch: {
      title: 'Apple, in ten days',
      narration:
        'Citizen Lab warned Apple on the fifteenth of August, and Apple fixed it within ten days with iOS nine point three point five. The report was published together with the patch. Telling the maker first let them publish with the fix already available. In practice: apply the pending update today.',
      note: 'Citizen Lab and TechCrunch.',
      heading: 'Coordinated disclosure',
      body: 'Telling the maker first let them publish with the fix already available.',
      technical:
        'TechCrunch: Citizen Lab alerted Apple on 15 August; the three flaws were fixed “within the 10 days”. Citizen Lab published the report on 24 August, coinciding with iOS 9.3.5. Apple: “immediately fixed it”.',
      defense: 'Apply the pending update today.',
    },
    zeroday: {
      title: 'What a zero-day is',
      narration:
        'A zero-day is a flaw the maker does not yet know about, so no patch exists. Whoever finds it first has the advantage. When a lab warns the maker before publishing, it turns a secret weapon into a solved problem.',
      heading: 'A secret that expires',
      body: 'Warning the maker makes the flaw stop being useful.',
    },
    vendor: {
      title: 'A company and its product',
      narration:
        'Pegasus is developed by NSO Group, an Israeli company that says it sells only to governments, to investigate crime. Citizen Lab describes it as a government-exclusive lawful-intercept product. A tool meant to investigate crime can be used against opponents. In practice: tell what a maker says from what researchers document.',
      note: 'Citizen Lab and TechCrunch (NSO statement).',
      heading: 'Commercial surveillance',
      body: 'A tool meant to investigate crime can be used against opponents.',
      technical:
        'NSO (2016, via TechCrunch): customers must use it “in a lawful manner” and “only for the prevention and investigation of crimes”. Citizen Lab: describes it as a government-exclusive “lawful intercept” product.',
      defense: 'Tell what a maker says from what researchers document.',
    },
    disclosure: {
      title: 'Why warn before publishing',
      narration:
        'Citizen Lab warned Apple on the fifteenth of August and published on the twenty-fourth, when the fix was already available. This is called coordinated disclosure. It has a cost: for a while only the lab and the maker know. But the alternative is worse, because publishing an unpatched flaw would give other attackers information they did not have. TechCrunch records that Apple said it fixed it immediately.',
      heading: 'Waiting to protect more people',
      body: 'Publishing with the patch ready reduces harm.',
    },
    uae: {
      title: 'Who used it?',
      narration:
        'Citizen Lab concluded the signs pointed to the Emirati government as the likely operator, but did not claim certainty. Mansoor had already been targeted by other spyware. Governments do not usually acknowledge these operations. In practice: attribution in this kind of case is a reasoned conclusion, not a verdict.',
      note: 'Citizen Lab. Approximate location.',
      heading: 'Likely, not proven',
      body: 'Governments do not usually acknowledge these operations.',
      technical:
        'Citizen Lab: the indicators “point to the UAE government as the likely operator”. Mansoor had already been targeted by FinFisher (2011) and Hacking Team (2012). NSO said it had no knowledge of and could not confirm the specific cases.',
      defense: 'Attribution in this kind of case is a reasoned conclusion, not a verdict.',
    },
    zeroclick: {
      title: 'Without tapping anything',
      narration:
        'So-called zero-click attacks need the victim to do nothing. The WhatsApp case, years later, showed this kind of spyware used against more than fourteen hundred users. Distrusting the link is no longer enough. In practice: keep the system and apps up to date; restart regularly.',
      note: 'Amnesty and TechCrunch. Explanatory console. No technical detail.',
      heading: 'The human link stops counting',
      body: 'Distrusting the link is no longer enough.',
      technical:
        'Amnesty: the WhatsApp suit (October 2019) concerns “more than 1,400 users’ devices”. TechCrunch: WhatsApp said over a hundred human rights defenders, journalists and civil-society members were targeted, plus officials and diplomats.',
      defense: 'Keep the system and apps up to date; restart regularly.',
    },
    whatsapp: {
      title: 'The WhatsApp case',
      narration:
        'Years later, WhatsApp’s suit against NSO, filed in October two thousand and nineteen, concerned more than fourteen hundred devices, according to Amnesty. TechCrunch reports that WhatsApp said over a hundred human rights defenders, journalists and civil-society members were targeted, plus officials and diplomats. It is the only case whose outcome has been proven at trial; for the others, the sources read document allegations, not rulings.',
      heading: 'The case that did reach trial',
      body: 'What was proven at trial is limited to the WhatsApp case.',
    },
    court: {
      title: 'The courts',
      narration:
        'In two thousand and twenty-four, a judge held NSO liable for violating computer hacking laws. In two thousand and twenty-five, a jury ordered it to pay more than one hundred and sixty-seven million dollars. NSO says it will consider appealing. The company denies abuse and says it will appeal. In practice: litigation can yield public information victims would not otherwise have.',
      note: 'TechCrunch (2024), Amnesty and Meta (2025). The breakdown of the figure was not read in the sources.',
      heading: 'A first ruling of its kind',
      body: 'The company denies abuse and says it will appeal.',
      technical:
        'TechCrunch: on 20 Dec 2024, Judge Phyllis Hamilton held NSO liable for violating federal and state hacking laws and WhatsApp’s terms. Amnesty (2025): damages of “more than USD 167 million”. NSO said it would examine the verdict and pursue an appeal.',
      defense: 'Litigation can yield public information victims would not otherwise have.',
    },
    dispute: {
      title: 'What is disputed',
      narration:
        'NSO maintains its technology prevents serious crime and terrorism. Amnesty International maintains it has been implicated in severe human rights violations. What was proven at trial is limited to the WhatsApp case. Specific cases of abuse by client governments are documented case by case. In practice: ask for concrete evidence when legitimate use or abuse is claimed.',
      note: 'Amnesty (2025) and TechCrunch (2024). Explanatory console.',
      heading: 'Two opposing accounts',
      body: 'Specific cases of abuse by client governments are documented case by case.',
      technical:
        'NSO (via Amnesty): its technology prevents “serious crime and terrorism” and government agencies use it responsibly. Amnesty: NSO “has been implicated in severe human rights violations against civil society”. Meta: the trial showed NSO “installs and extracts” data and that WhatsApp “was far from NSO’s only target”.',
      defense: 'Ask for concrete evidence when legitimate use or abuse is claimed.',
    },
    gaps: {
      title: 'What we do not know',
      narration:
        'It is worth saying what is missing. The Hacker News page returned an access error, so the verdict’s breakdown between compensatory and punitive damages was not read: only Amnesty’s figure is cited. Nothing was read about Apple’s two thousand and twenty-one suit or the Commerce Department entity list, and they are not asserted. And the day the messages reached the lab differs: Citizen Lab says the tenth or eleventh of August and TechCrunch the twelfth.',
      heading: 'The gaps, in plain sight',
      body: 'What was not read is not asserted.',
    },
    timeline: {
      title: 'Nine years',
      narration:
        'From the first public detection to the jury’s verdict, almost nine years passed. The legal fight was slower than the technical one. In practice: document incidents: useful evidence arrives years later.',
      note: 'Approximate dates from Citizen Lab, Amnesty and Meta.',
      heading: 'Timeline',
      body: 'The legal fight was slower than the technical one.',
      technical:
        '24 Aug 2016: Citizen Lab report; October 2019: WhatsApp suit; 20 Dec 2024: liability declared; May 2025: jury verdict.',
      defense: 'Document incidents: useful evidence arrives years later.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Update the system, do not tap unexpected links, restart regularly, reduce what you keep on the phone, report to someone who can analyse it and demand clear legal frameworks. The first two measures are the ones the sources read cite. In practice: if you are a journalist or activist, contact organisations that analyse devices.',
      heading: 'For the user and for society',
      body: 'The first two measures are the ones the sources read cite.',
      technical:
        'Citizen Lab: “We encourage all Apple users to install the update as soon as possible”. The rest is general good practice; the sources read do not mention Lockdown Mode or restarts.',
      defense: 'If you are a journalist or activist, contact organisations that analyse devices.',
    },
    journalist: {
      title: 'If you could be a target',
      narration:
        'Most people will not be the target of such a tool, and it is important not to panic. But those who are, through their work as journalists or activists, have useful steps. Keep the phone updated. Do not open unexpected links. Keep the minimum. And contact specialised organisations that can analyse the device, as Mansoor did by sending the messages to researchers. The sources read explicitly cite only the update.',
      heading: 'Proportion and prudence',
      body: 'Only the update is explicitly cited in the sources read.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The case left four lessons. Distrusting an attention-grabbing link saved Mansoor’s phone. A patch within ten days shows the value of coordinated disclosure. Zero-click attacks make user caution insufficient. And legitimate use and abuse are disputed: what was proven in court is limited to the WhatsApp case.',
      heading: 'Defence in layers',
      body: 'Update, distrust, reduce what you keep and demand clear legal frameworks.',
      defense: 'Install pending updates today: it is what protects most.',
    },
  },
  inbox: {
    title: 'Messages',
    bait: {
      from: 'Unknown sender',
      subject: 'New secrets about the detainees',
      preview: 'Tap the link to see them.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    zc1: 'Zero-click messages: the victim does nothing',
    zc2: 'More than 1,400 devices, per the WhatsApp suit',
    zc3: 'Among them, human rights defenders and journalists',
    nsosays: 'NSO: prevents serious crime and terrorism',
    amnesty: 'Amnesty: implicated in severe rights violations',
    meta: 'Meta: WhatsApp was not its only target',
    unknown: 'NSO says it will consider appealing',
    x_mansoor_1: '2011: target of FinFisher (Citizen Lab)',
    x_mansoor_2: '2012: target of Hacking Team (Citizen Lab)',
    x_mansoor_3: 'August 2016: messages with a link and a promise',
    x_mansoor_4: 'He does not tap it: he sends them to researchers',
    x_lab_1: 'Messages received by Citizen Lab (Toronto)',
    x_lab_2: 'Analysis in an isolated environment',
    x_lab_3: 'A chain of three 2016 flaws, named Trident',
    x_lab_4: 'Published without reproducible details',
    x_disclosure_1: '15 August: Apple is warned',
    x_disclosure_2: 'Apple fixes within about ten days (iOS 9.3.5)',
    x_disclosure_3: '24 August: report published with the patch',
    x_disclosure_4: 'Alternative: publish without a patch, a greater risk',
    x_whatsapp_1: 'October 2019: WhatsApp sues NSO',
    x_whatsapp_2: 'More than 1,400 devices (Amnesty)',
    x_whatsapp_3: 'Over 100 defenders, journalists and civil society (WhatsApp)',
    x_whatsapp_4: 'Only case with an outcome proven at trial',
    x_gaps_1: 'Verdict breakdown: not read (403)',
    x_gaps_2: 'Apple’s 2021 suit: not read, not asserted',
    x_gaps_3: 'Commerce entity list: not read',
    x_gaps_4: 'Arrival at the lab: 10-11 August (Citizen Lab) vs 12 (TechCrunch)',
    x_journalist_1: 'Keep the phone updated',
    x_journalist_2: 'Do not open unexpected links',
    x_journalist_3: 'Keep the minimum on it',
    x_journalist_4: 'Contact someone who can analyse it',
  },
  flow: {
    link: {
      name: 'Link in a message',
      desc: 'What the victim received.',
    },
    chain: {
      name: 'Three unknown flaws',
      desc: 'No patch available.',
    },
    spy: {
      name: 'Spyware',
      desc: 'It would have installed Pegasus.',
    },
  },
  places: {
    abudhabi: 'United Arab Emirates',
    toronto: 'Toronto',
    cupertino: 'California',
  },
  docs: {
    nso: {
      title: 'The company',
      stamp: 'Citizen Lab',
      l1: 'NSO Group, from Israel.',
      l2: 'Pegasus, a lawful-intercept product.',
      l3: 'Sold only to governments, it says.',
    },
    claims: {
      title: 'What it says',
      stamp: 'TechCrunch',
      l1: 'Lawful use, only against crime.',
      l2: 'Does not confirm specific cases.',
      l3: 'Researchers document abuses.',
    },
    ruling: {
      title: 'The earlier ruling',
      stamp: '20 December 2024',
      l1: 'Liable for violating hacking laws.',
      l2: 'For infecting devices through WhatsApp.',
      l3: 'Lack of transparency in the process.',
    },
    verdict: {
      title: 'The jury',
      stamp: 'May 2025',
      l1: 'More than 167 million dollars.',
      l2: 'Figure from Amnesty International.',
      l3: 'NSO will consider appealing.',
    },
  },
  milestones: {
    sms: '10 August 2016: the SMS to Mansoor',
    apple: '15 August: Apple warned',
    report: '24 August: report and patch',
    mansoor: '24 August 2016: Citizen Lab report',
    suit: 'October 2019: WhatsApp suit',
    ruling: '20 December 2024: liability declared',
    jury: 'May 2025: jury verdict',
  },
  measures: {
    update: 'Update the system',
    links: 'Do not tap unexpected links',
    restart: 'Restart regularly',
    minimize: 'Keep less on the phone',
    report: 'Report to someone who can analyse it',
    law: 'Clear legal frameworks',
  },
  cards: {
    whatis: {
      kicker: 'A key idea',
      main: 'It does not look for everyone: it looks for someone in particular',
      caption: 'A general explanation of targeted surveillance.',
    },
    zeroday: {
      kicker: 'A zero-day',
      main: 'A flaw the maker does not know yet: there is no patch',
      caption: 'General definition; the report is titled “The Million Dollar Dissident”.',
    },
    intro: {
      kicker: 'Pegasus',
      main: 'August 2016',
      caption: 'A text message that was not opened.',
    },
  },
  layers: {
    curiosit: {
      name: 'Caution',
      desc: 'Toward unexpected links.',
    },
    updateit: {
      name: 'Updates',
      desc: 'Always current.',
    },
    clicklessit: {
      name: 'Restarts and minimal data',
      desc: 'Reduce exposure.',
    },
    limitsit: {
      name: 'Legal framework',
      desc: 'Clear and enforceable.',
    },
  },
  ending: {
    stats: {
      flaws: {
        value: '{{n, number}}',
        label: 'unknown flaws chained (Citizen Lab)',
      },
      days: {
        value: '~{{n, number}}',
        label: 'days Apple took to fix them',
      },
      users: {
        value: '>{{n, number}}',
        label: 'users in the WhatsApp suit',
      },
      years: {
        value: '~{{n, number}}',
        label: 'years from detection to verdict',
      },
    },
    lessons: {
      curiosity: 'Distrusting an attention-grabbing link saved Mansoor’s phone.',
      update: 'A patch within ten days shows the value of coordinated disclosure.',
      clickless: 'Zero-click attacks make user caution insufficient.',
      limits:
        'Legitimate use and abuse are disputed: what was proven in court is limited to the WhatsApp case.',
    },
    protections: {
      update: 'Keep the system and apps up to date.',
      links: 'Do not tap unexpected links.',
      restart: 'Restart your phone regularly.',
      minimize: 'Keep only what is needed on the phone.',
      report: 'Report to organisations that analyse devices.',
      law: 'Support clear legal frameworks for surveillance.',
    },
  },
};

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
    sms: {
      title: 'A text message',
      narration:
        'In August two thousand and sixteen, a human rights defender in the Emirates, Ahmed Mansoor, receives text messages promising new secrets about detainees tortured in the country’s prisons, with a link. Instead of tapping it, he forwards them to researchers. Tapping a link would have been enough to infect it.',
      note: 'Citizen Lab (2016). Simulated inbox; the text is not the real one.',
      heading: 'Distrust saved the phone',
      body: 'Tapping a link would have been enough to infect it.',
      technical:
        'Citizen Lab: SMS of 10 and 11 August 2016 with a link promising “new secrets”; Mansoor did not tap it and sent them to the lab. TechCrunch places receipt at the lab on 12 August: sources differ on the day.',
      defense:
        'On an unexpected link that appeals to your curiosity, do not tap it: forward it to someone who can analyse it.',
    },
    trident: {
      title: 'Three unknown flaws',
      narration:
        'The researchers found that the link would have chained three iPhone flaws Apple did not yet know about, and would have installed spyware. They called it Trident. Three vulnerabilities unknown to the maker: no patch was possible.',
      note: 'Illustrative diagram. Citizen Lab and TechCrunch. How it works is not explained.',
      heading: 'One zero-day after another',
      body: 'Three vulnerabilities unknown to the maker: no patch was possible.',
      technical:
        'Citizen Lab: a chain of three zero-days (three 2016 CVEs) named Trident. TechCrunch: the first was in Safari. Apple fixed them in iOS 9.3.5.',
      defense: 'Install security updates as soon as they come out.',
    },
    patch: {
      title: 'Apple, in ten days',
      narration:
        'Citizen Lab warned Apple on the fifteenth of August, and Apple fixed it within ten days with iOS nine point three point five. The report was published together with the patch. Telling the maker first let them publish with the fix already available.',
      note: 'Citizen Lab and TechCrunch.',
      heading: 'Coordinated disclosure',
      body: 'Telling the maker first let them publish with the fix already available.',
      technical:
        'TechCrunch: Citizen Lab alerted Apple on 15 August; the three flaws were fixed “within the 10 days”. Citizen Lab published the report on 24 August, coinciding with iOS 9.3.5. Apple: “immediately fixed it”.',
      defense: 'Apply the pending update today.',
    },
    vendor: {
      title: 'A company and its product',
      narration:
        'Pegasus is developed by NSO Group, an Israeli company that says it sells only to governments, to investigate crime. Citizen Lab describes it as a government-exclusive lawful-intercept product. A tool meant to investigate crime can be used against opponents.',
      note: 'Citizen Lab and TechCrunch (NSO statement).',
      heading: 'Commercial surveillance',
      body: 'A tool meant to investigate crime can be used against opponents.',
      technical:
        'NSO (2016, via TechCrunch): customers must use it “in a lawful manner” and “only for the prevention and investigation of crimes”. Citizen Lab: describes it as a government-exclusive “lawful intercept” product.',
      defense: 'Tell what a maker says from what researchers document.',
    },
    uae: {
      title: 'Who used it?',
      narration:
        'Citizen Lab concluded the signs pointed to the Emirati government as the likely operator, but did not claim certainty. Mansoor had already been targeted by other spyware. Governments do not usually acknowledge these operations.',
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
        'So-called zero-click attacks need the victim to do nothing. The WhatsApp case, years later, showed this kind of spyware used against more than fourteen hundred users. Distrusting the link is no longer enough.',
      note: 'Amnesty and TechCrunch. Explanatory console. No technical detail.',
      heading: 'The human link stops counting',
      body: 'Distrusting the link is no longer enough.',
      technical:
        'Amnesty: the WhatsApp suit (October 2019) concerns “more than 1,400 users’ devices”. TechCrunch: WhatsApp said over a hundred human rights defenders, journalists and civil-society members were targeted, plus officials and diplomats.',
      defense: 'Keep the system and apps up to date; restart regularly.',
    },
    court: {
      title: 'The courts',
      narration:
        'In two thousand and twenty-four, a judge held NSO liable for violating computer hacking laws. In two thousand and twenty-five, a jury ordered it to pay more than one hundred and sixty-seven million dollars. NSO says it will consider appealing. The company denies abuse and says it will appeal.',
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
        'NSO maintains its technology prevents serious crime and terrorism. Amnesty International maintains it has been implicated in severe human rights violations. What was proven at trial is limited to the WhatsApp case. Specific cases of abuse by client governments are documented case by case.',
      note: 'Amnesty (2025) and TechCrunch (2024). Explanatory console.',
      heading: 'Two opposing accounts',
      body: 'Specific cases of abuse by client governments are documented case by case.',
      technical:
        'NSO (via Amnesty): its technology prevents “serious crime and terrorism” and government agencies use it responsibly. Amnesty: NSO “has been implicated in severe human rights violations against civil society”. Meta: the trial showed NSO “installs and extracts” data and that WhatsApp “was far from NSO’s only target”.',
      defense: 'Ask for concrete evidence when legitimate use or abuse is claimed.',
    },
    timeline: {
      title: 'Nine years',
      narration:
        'From the first public detection to the jury’s verdict, almost nine years passed. The legal fight was slower than the technical one.',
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
        'Update the system, do not tap unexpected links, restart regularly, reduce what you keep on the phone, report to someone who can analyse it and demand clear legal frameworks. The first two measures are the ones the sources read cite.',
      heading: 'For the user and for society',
      body: 'The first two measures are the ones the sources read cite.',
      technical:
        'Citizen Lab: “We encourage all Apple users to install the update as soon as possible”. The rest is general good practice; the sources read do not mention Lockdown Mode or restarts.',
      defense: 'If you are a journalist or activist, contact organisations that analyse devices.',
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
    toronto: 'Toronto (Citizen Lab)',
    cupertino: 'California (Apple)',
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

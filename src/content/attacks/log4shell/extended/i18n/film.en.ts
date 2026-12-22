/** Texts for the extended version of Log4Shell. */
export const filmEn = {
  title: 'Log4Shell, in depth',
  subtitle: 'The full story of the flaw that was inside everything',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what was read and what the press reported are told apart on screen. The images are diagrams; the mechanism is not explained and no exploitable string is shown.',
  steps: {
    december: {
      title: 'December 2021',
      narration:
        'December two thousand and twenty-one. A flaw in a library almost nobody had heard of forces half the world to ask a question that seems simple and is not: do we use this, and where? For weeks, security teams work without rest. This is the story of Log4Shell, the flaw that was inside everything.',
      heading: 'An uncomfortable question',
      body: 'The hard part was not fixing the flaw, but finding where it was.',
    },
    library: {
      title: 'A piece nobody saw',
      narration:
        'Almost every program keeps a diary of what it does. Log4j was one of the libraries that wrote it, and it was inside thousands of products. When something fails, someone has to be able to read what happened. That is why almost all applications record their events, and many did it with the same piece.',
      note: 'Illustrative diagram. Description per the CSRB report.',
      heading: 'The programs’ diary',
      body: 'A discreet function, repeated in countless applications, and for that very reason, critical.',
      technical:
        'The CSRB defines Log4j as an open-source logging framework, based on Java, incorporated into thousands of other software packages.',
      defense:
        'What you do not know you use, you cannot watch: it pays to know what pieces your software is made of.',
    },
    where: {
      title: 'One piece inside another',
      narration:
        'Sometimes the library was not in your code, but inside a vendor’s product, which in turn brought it from another. Finding it was detective work. Many companies could not quickly identify where they had vulnerable code, and that, more than the flaw itself, made the response so slow.',
      note: 'Illustrative diagram. CSRB finding.',
      heading: 'Dependencies within dependencies',
      body: 'Modern software is built from other people’s pieces, which in turn use other people’s pieces.',
      technical:
        'The CSRB notes that many companies could not quickly identify where they had vulnerable code and calls for more transparency about software components.',
      defense: 'Keep an inventory of applications and the components they contain.',
    },
    volunteers: {
      title: 'Maintained by volunteers',
      narration:
        'Behind a piece used by industry giants was a small team that worked, largely, out of conviction. Open-source code is maintained by people who often are not paid for it. Companies around the world depended on that work without knowing. The CSRB report speaks of open-source software with few resources and run by volunteers.',
      note: 'The CSRB speaks of open-source software “with few resources and run by volunteers”.',
      heading: 'A small team, enormous use',
      body: 'Digital infrastructure rests, in part, on specific people’s free time.',
      technical:
        'Log4j is an Apache Logging Services project. The CSRB recommends more resources for the security of open-source software.',
      defense:
        'If your company depends on an open project, supporting it is part of your security.',
    },
    notice: {
      title: 'The notice',
      narration:
        'On the twenty-fourth of November two thousand and twenty-one, a researcher on Alibaba Cloud’s security team warns the Apache foundation of a serious flaw. The right thing on finding a flaw like this is to warn privately so it can be fixed before everyone knows. That is how it began.',
      note: 'Date and credit per the press (InfoWorld); the original advisory text could not be read.',
      heading: 'A discreet notice',
      body: 'Responsible disclosure gives the project time to prepare a fix.',
      technical:
        'The press credits the notice to Chen Zhaojun of Alibaba Cloud. The flaw was registered as CVE-2021-44228 and CISA describes it as a remote code execution vulnerability.',
      defense:
        'Have a clear channel for people to warn you of flaws in your software and answer it quickly.',
    },
    flaw: {
      title: 'A diary that obeyed',
      narration:
        'The flaw meant that text received from outside, which should only be noted, could end up being treated as a command. A program receives data from strangers and notes it down. If, when noting it, it interprets it, whoever controls that data controls something in the program. The mechanism is not explained here and no exploitable string is shown.',
      note: 'Illustrative diagram: how it is triggered is not shown.',
      heading: 'What it should note, it interpreted',
      body: 'Confusing data with instructions is one of the oldest families of flaws.',
      technical: 'It was remote code execution in a component that processed input text.',
      defense: 'Always treat what comes from outside as data, never as instructions.',
    },
    public: {
      title: 'The flaw goes public',
      narration:
        'Around the ninth of December the flaw becomes known. Within hours, anyone who wants can look for systems that have it. When a flaw is public, defenders and attackers both know. Whoever moves faster wins: patching or scanning. CISA noted that exploitation was expected to continue for a prolonged period.',
      note: 'Some sources give 10 December. Explanatory console, not real commands.',
      heading: 'The race begins',
      body: 'In that race, defenders start without even knowing where the problem is.',
      technical:
        'CISA indicates malicious actors were scanning networks for vulnerable systems and that exploitation was expected to increase and continue for a prolonged period.',
      defense:
        'When a flaw becomes public, every hour counts: have a process to update in a hurry.',
    },
    probes: {
      title: 'An attack hard to measure',
      narration:
        'The whole internet was scanned looking for systems with the flaw. How much damage it did, nobody knows for certain. Scanning and exploiting is not the same as causing serious harm. With no duty to report, nobody has the complete picture. A good account of this case always distinguishes probes, exploitations and confirmed damage.',
      note: 'Illustrative diagram. There is no reliable count of victims.',
      heading: 'A lot of noise, few figures',
      body: 'Most probes do not become damage. But there is also no way to know how many do.',
      technical:
        'According to the press, the CSRB had no record of significant attacks on critical infrastructure, though critics note the lack of a duty to report limits that conclusion. The full report could not be read.',
      defense: 'Report incidents: without data, it is impossible to know how much risk there is.',
    },
    question: {
      title: 'Do we use it?',
      narration:
        'Many companies could not answer the most basic question: do we use Log4j, and where? Inventories that did not exist had to be reviewed, vendors who did not know either had to be asked, and thousands of machines searched by hand. That was the longest part of the work, and in some organizations it went on for weeks.',
      note: 'CSRB finding.',
      heading: 'The question with no answer',
      body: 'An inventory does not prevent the flaw, but it decides whether you take hours or weeks to know if it affects you.',
      defense: 'If you were asked today which components your application uses, could you answer?',
    },
    patches: {
      title: 'One patch, then another',
      narration:
        'The first fix proved incomplete in some cases. A second one came, and then another for a different problem. Teams that had just patched had to do it again. It is normal for a big flaw to uncover others around it.',
      note: 'Per Apache and CISA. The version of the third fix is from secondary sources.',
      heading: 'Updating was not a one-off',
      body: 'Each new version forced the work of locating and updating to be repeated.',
      technical:
        'Apache states the 2.15.0 fix was incomplete in some non-default configurations; 2.16.0 was released on 13 December. CISA also cites CVE-2021-45105, a denial of service fixed in 2.17.0.',
      defense: 'Follow the project’s advisories after the first patch: later versions may exist.',
    },
    timeline: {
      title: 'From a notice to a worldwide response',
      narration:
        'In less than a month we go from a private email to an emergency directive from the United States government. From the notice to Apache until it was made public about fifteen days passed; four days later there was a fixed version and soon after, an official order. The Review Board’s report came in July.',
      note: 'Dates from Apache, InfoWorld, CISA and the CSRB.',
      heading: 'Timeline',
      body: 'A crisis lived over weeks whose lessons are written over years.',
      technical:
        'Notice to Apache on 24 Nov 2021; public on 9 Dec (other sources, 10); 2.16.0 on 13 Dec; CISA Emergency Directive 22-02 on 17 Dec; CSRB report on 11 Jul 2022.',
      defense:
        'Practise how long it takes you to go from a warning to a patched system: that can be measured.',
    },
    directive: {
      title: 'An emergency order',
      narration:
        'On the seventeenth of December, CISA orders federal agencies to locate and fix their systems within days, and to assume they may have been compromised. It is not usual to ask for something like this. It showed how serious it was: you had to inventory, fix and watch, all at once.',
      note: 'CISA Emergency Directive 22-02. Explanatory console.',
      heading: 'Deadlines of days, not months',
      body: 'Assuming compromise is changing the question: from “have I been attacked?” to “what have they already done?”.',
      technical:
        'By 23 Dec they had to list internet-exposed systems, review and fix, mitigate or remove them, and monitor. By 28 Dec they had to report. CISA closed the directive on 8 Apr 2022 and moved the requirements to BOD 22-01.',
      defense: 'Assuming you may have been breached forces you to look, not just patch.',
    },
    review: {
      title: 'The CSRB’s first report',
      narration:
        'The new Cyber Safety Review Board chooses Log4j for its first report and interviews almost eighty organizations and people. It was created in February two thousand and twenty-two and published nineteen recommendations. It does not seek culprits, but lessons for the future.',
      note: 'CSRB report, 11 July 2022. Summary read; the full report was not.',
      heading: 'Nineteen recommendations',
      body: 'It brings government and companies together to say what needs to change.',
      technical:
        'The CSRB was created in February 2022 and published 19 recommendations on continuing risks, good practices, the software ecosystem and long-term investments.',
      defense: 'Read the CSRB’s recommendations: they serve a small company too.',
    },
    endemic: {
      title: 'A problem that will continue',
      narration:
        'The report calls it an endemic vulnerability: unpatched versions will remain out there for years, perhaps a decade or more. There is forgotten software, abandoned software or software inside devices nobody updates. While it exists, the flaw remains possible. In that sense, the event has not ended.',
      note: 'Quotes from the CSRB summary. Explanatory console.',
      heading: 'The event is not over',
      body: 'Flaws like this do not vanish all at once: they dilute, but persist.',
      technical:
        'The CSRB describes it as “one of the most serious software vulnerabilities in history” and warns that unpatched versions will remain in systems for years, perhaps a decade or more.',
      defense: 'Also review software nobody has touched in years.',
    },
    inventory: {
      title: 'Knowing what your software is made of',
      narration:
        'The best response is to have a list of each application’s components, so you know what to update when the next warning arrives. Like the ingredient list on a food, a component inventory lets you know right away whether an announced flaw affects you. Software bills of materials, SBOMs, go in that direction.',
      note: 'Illustrative diagram.',
      heading: 'An ingredients list',
      body: 'With the list, answering “does it affect us?” takes minutes. Without it, weeks.',
      technical:
        'The CSRB recommends investing in capabilities to identify vulnerable systems, keeping an application inventory and improving software bill of materials (SBOM) tools.',
      defense: 'Ask your vendors which components their products contain.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Log4Shell left four lessons. Many companies did not know where they used the library. A critical piece was maintained by a small, volunteer team. The first patch was not the last. And flaws like this do not vanish all at once: they persist for years.',
      heading: 'Defence in layers',
      body: 'Know what you have, update quickly, watch and sustain what you use.',
      defense: 'Start with the inventory: it shortens the next response the most.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'An inventory, updating quickly, watching outbound traffic, holding vendors to account, having a plan and supporting open source. We do not know what the next library will be, but we do know there will be another. What is prepared today decides how fast you react.',
      heading: 'Getting ready before the next one',
      body: 'Next time it will not be Log4j, but the question will be the same.',
      technical:
        'CISA asked to list exposed systems, fix or mitigate, and watch unexpected outbound traffic. The CSRB adds documented vulnerability-response plans and more support for open source.',
      defense:
        'Find out today whether your organization could answer the question “do we use it?”.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    published: 'The flaw becomes public (around 9 December)',
    scanning: 'The internet is scanned for vulnerable systems',
    actors: 'Malicious actors exploit the window',
    extended: 'CISA: exploitation will continue for a prolonged period',
    first: 'Version 2.15.0: first fix',
    incomplete: 'It proves incomplete in some configurations',
    second: 'Version 2.16.0 (13 December)',
    denial: 'Another flaw, a denial of service, fixed in 2.17.0',
    ed: '17 December 2021: Emergency Directive 22-02',
    list: 'List the systems exposed to the internet',
    monitor: 'Fix, mitigate or remove; assume compromise and watch',
    report: 'Report what was affected before 28 December',
    serious: 'One of the most serious vulnerabilities in history (CSRB)',
    endemic: 'Endemic vulnerability',
    identify: 'Many companies did not know where they had it',
    volunteer: 'Open software: few resources and run by volunteers',
  },
  milestones: {
    reported: '24 November: notice to Apache',
    disclosed: '9 December: made public',
    fixed: '13 December: version 2.16.0',
    directive: '17 December: CISA emergency directive',
    review: '11 July 2022: CSRB report',
  },
  measures: {
    inventory: 'Component inventory',
    update: 'Update quickly',
    egress: 'Watch outbound traffic',
    vendors: 'Hold vendors to account',
    response: 'A documented response plan',
    support: 'Support open source',
  },
  grid: {
    probes: {
      title: 'Probes versus confirmed damage (illustrative; there is no reliable count)',
      ok: 'Not probed',
      isolated: 'Probed',
    },
  },
  layers: {
    app: {
      name: 'Your application',
      desc: 'What you think you use.',
    },
    vendor: {
      name: 'A vendor’s product',
      desc: 'Which in turn brings pieces from others.',
    },
    logger: {
      name: 'Log4j',
      desc: 'Hidden inside, writing the diary.',
    },
    listit: {
      name: 'Know what you have',
      desc: 'An inventory of applications and components.',
    },
    fastit: {
      name: 'Update quickly',
      desc: 'A process for when the warning arrives.',
    },
    watchit: {
      name: 'Watch',
      desc: 'Unexpected outbound traffic.',
    },
    supportit: {
      name: 'Sustain',
      desc: 'Support the open projects you depend on.',
    },
  },
  flow: {
    text: {
      name: 'Outside text',
      desc: 'Data received from a stranger.',
    },
    noted: {
      name: 'The log records it',
      desc: 'It should only write it down.',
    },
    obeyed: {
      name: 'It interprets it',
      desc: 'The text ends up being treated as a command.',
    },
    components: {
      name: 'Component list',
      desc: 'What each application carries inside.',
    },
    alert: {
      name: 'A warning arrives',
      desc: 'A new flaw in a specific piece.',
    },
    update: {
      name: 'What matters is updated',
      desc: 'In minutes, not weeks.',
    },
  },
  docs: {
    csrb: {
      title: 'The programs’ diary',
      stamp: 'Per the CSRB',
      l1: 'Log4j is an open-source logging framework.',
      l2: 'It is based on Java.',
      l3: 'It was built into thousands of other software packages.',
    },
    purpose: {
      title: 'What it is for',
      stamp: 'Logging',
      l1: 'When something fails, someone must be able to read what happened.',
      l2: 'That is why almost all applications record their events.',
      l3: 'Many did so with the same piece.',
    },
    team: {
      title: 'The team',
      stamp: 'Apache',
      l1: 'Log4j is an Apache Logging Services project.',
      l2: 'A small team that works, largely, out of conviction.',
      l3: 'Many are not paid for it.',
    },
    dependence: {
      title: 'The dependence',
      stamp: 'CSRB',
      l1: 'Companies around the world depended on that work.',
      l2: 'The CSRB speaks of open source with few resources.',
      l3: 'It recommends more resources for its security.',
    },
    ask: {
      title: 'The question',
      stamp: 'Do we use it?',
      l1: 'Do we use Log4j?',
      l2: 'Where?',
      l3: 'And our vendors?',
    },
    answers: {
      title: 'The answers',
      stamp: 'CSRB',
      l1: 'Many companies could not quickly identify where they had vulnerable code.',
      l2: 'It had to be searched by hand, machine by machine.',
      l3: 'That was the longest part of the work.',
    },
  },
  cards: {
    december: {
      kicker: 'Goes public',
      main: '9 December 2021',
      caption: 'Some sources give 10 December.',
    },
    notice: {
      kicker: 'A private notice',
      main: '24 Nov 2021',
      caption:
        'Per the press, an Alibaba Cloud researcher warns the Apache foundation. The flaw was registered as CVE-2021-44228.',
    },
    review: {
      kicker: 'CSRB, 11 July 2022',
      main: '19',
      caption:
        'Recommendations on continuing risks, good practices, the software ecosystem and long-term investments.',
    },
  },
  ending: {
    stats: {
      days: {
        value: '~{{n, number}}',
        label: 'days between the notice to Apache and publication',
      },
      recommendations: {
        value: '{{n, number}}',
        label: 'CSRB recommendations',
      },
      organizations: {
        value: '~{{n, number}}',
        label: 'organizations and people interviewed by the CSRB',
      },
      years: {
        value: '{{n, number}}+',
        label: 'years of risk expected by the CSRB',
      },
    },
    lessons: {
      inventory: 'Many companies did not know where they used the library.',
      volunteers: 'A critical piece was maintained by a small, volunteer team.',
      patches: 'The first patch was not the last: they had to update again.',
      endemic: 'Flaws like this do not vanish all at once: they persist for years.',
    },
    protections: {
      inventory: 'Keep an inventory of applications and components.',
      update: 'Have a process to update quickly.',
      egress: 'Watch unexpected outbound traffic.',
      vendors: 'Ask your vendors what they carry inside.',
      response: 'Document how to respond to a vulnerability.',
      support: 'Support the open projects you depend on.',
    },
  },
};

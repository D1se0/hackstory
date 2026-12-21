/** Texts for the Log4Shell cinematic. */
export const filmEn = {
  title: 'Log4Shell',
  subtitle: 'The flaw that was inside everything',
  intro:
    'Educational recreation based on the sources cited at the end. The screens are simulated, the timing is compressed, and neither how the flaw is exploited nor any code is shown.',
  steps: {
    library: {
      title: 'A piece nobody saw',
      narration:
        'Almost every program keeps a diary of what it does. Log4j was one of the libraries that wrote it, and it sat inside thousands of products.',
      note: 'Illustrative diagram. Description per the CSRB report.',
      heading: 'The programs’ diary',
      body: 'When something breaks, someone has to be able to read what happened. That is why almost every application records its events, and many used the same component to do it.',
      technical:
        'The CSRB describes Log4j as an open-source, Java-based logging framework incorporated into thousands of other software packages.',
      defense:
        'You cannot watch what you do not know you use: know which pieces your software is made of.',
    },
    volunteers: {
      title: 'Maintained by volunteers',
      narration:
        'Behind a component that industry giants relied on was a small team that worked, largely, out of conviction.',
      note: 'The CSRB refers to “thinly-resourced, volunteer-led” open-source software.',
      heading: 'A small team, enormous use',
      body: 'Open-source code is maintained by people who often are not paid for it. Companies around the world depended on that work without knowing it.',
      technical:
        'Log4j is a project of Apache Logging Services. The CSRB recommends more resources for open-source software security.',
      defense:
        'If your company depends on an open project, supporting it is part of your security.',
    },
    discovery: {
      title: 'The report',
      narration:
        'On 24 November 2021, a researcher on Alibaba Cloud’s security team alerts the Apache foundation to a serious flaw.',
      note: 'Date and authorship per the press (InfoWorld); the original report could not be read.',
      heading: 'A quiet warning',
      body: 'The right thing to do on finding a flaw like this is to report it privately so it can be fixed before everyone knows. That is how it began.',
      technical:
        'The press credits the report to Chen Zhaojun of Alibaba Cloud. The flaw was registered as CVE-2021-44228 and CISA describes it as a remote code execution vulnerability.',
      defense:
        'Have a clear channel for people to report flaws in your software, and answer it fast.',
    },
    flaw: {
      title: 'A diary that obeyed',
      narration:
        'The flaw meant that text received from outside, which should only have been noted down, could end up treated as an order.',
      note: 'Illustrative diagram: how it is triggered is not shown.',
      heading: 'What it should record, it interpreted',
      body: 'A program receives data from strangers and records it. If, while recording, it interprets that data, whoever controls the data controls part of the program.',
      technical:
        'It was remote code execution in a component that processed input text. The mechanism is not explained here and no usable string is shown.',
      defense: 'Always treat what comes from outside as data, never as instructions.',
    },
    public: {
      title: 'The flaw goes public',
      narration:
        'Around 9 December the flaw becomes known. Within hours, anyone can look for systems that have it.',
      note: 'Some sources give 10 December. Explanatory console, not real commands.',
      heading: 'The race begins',
      body: 'When a flaw is public, defenders and attackers both know. Whoever moves faster wins: patching or scanning.',
      technical:
        'CISA said malicious actors were scanning networks for vulnerable systems and that exploitation was expected to increase and continue over an extended period.',
      defense: 'When a flaw goes public, every hour counts: have a process to update in a hurry.',
    },
    where: {
      title: 'Where do I have it?',
      narration:
        'Many companies could not answer the most basic question: do we use Log4j, and where?',
      note: 'Illustrative diagram. CSRB finding.',
      heading: 'One piece inside another',
      body: 'Sometimes the library was not in your code but inside a vendor’s product, which got it from someone else. Finding it was detective work.',
      technical:
        'The CSRB notes that many companies could not quickly identify where they had vulnerable code, and calls for greater software transparency.',
      defense: 'Keep an inventory of applications and the components inside them.',
    },
    patches: {
      title: 'One patch, then another',
      narration:
        'The first fix turned out to be incomplete in some cases. A second came, and then another for a different problem.',
      note: 'Per Apache and CISA. The version of the third fix is from secondary sources.',
      heading: 'Updating was not a one-time job',
      body: 'Teams that had just patched had to do it again. It is normal for a big flaw to uncover others around it.',
      technical:
        'Apache says the 2.15.0 fix was incomplete in some non-default configurations; 2.16.0 came out on 13 December. CISA also cites CVE-2021-45105, a denial of service fixed in 2.17.0.',
      defense: 'Follow the project’s notices after the first patch: later versions may follow.',
    },
    timeline: {
      title: 'From a report to a global response',
      narration:
        'In less than a month we go from a private email to an emergency directive from the United States government.',
      note: 'Dates from Apache, InfoWorld, CISA and the CSRB.',
      heading: 'Timeline',
      body: 'From the report to Apache to it going public took about fifteen days; four days later there was a fixed version and, soon after, an official order.',
      technical:
        'Reported to Apache 24-XI-2021; public 9-XII (other sources say 10); 2.16.0 on 13-XII; CISA Emergency Directive 22-02 on 17-XII; CSRB report on 11-VII-2022.',
      defense:
        'Practise how long it takes to get from a notice to a patched system: it can be measured.',
    },
    directive: {
      title: 'An emergency order',
      narration:
        'On 17 December, CISA orders federal agencies to find and fix their systems within days, and to assume they may have been compromised.',
      note: 'CISA Emergency Directive 22-02. Explanatory console.',
      heading: 'Deadlines of days, not months',
      body: 'It is not usual to ask for something like this. It showed how serious it was: inventory, fix and monitor, all at once.',
      technical:
        'By 23 December agencies had to list internet-facing systems, review them, and patch, mitigate or remove them, and monitor. By 28 December they had to report. CISA closed the directive on 8 April 2022 and moved the requirements to BOD 22-01.',
      defense: 'Assuming someone may have got in means you must look, not just patch.',
    },
    wide: {
      title: 'An attack hard to measure',
      narration:
        'The whole internet was scanned for systems with the flaw. How much damage it did, nobody knows for sure.',
      note: 'Illustrative diagram. There is no reliable count of victims.',
      heading: 'Lots of noise, few figures',
      body: 'Scanning and exploiting is not the same as causing serious harm. Without a duty to report, nobody has the full picture.',
      technical:
        'Per the press, the CSRB was not aware of significant attacks on critical infrastructure, though critics say the lack of reporting requirements limits that conclusion. The full report could not be read.',
      defense: 'Report incidents: without data, it is impossible to know how much risk there is.',
    },
    review: {
      title: 'The CSRB’s first report',
      narration:
        'The new Cyber Safety Review Board chooses Log4j for its first report, interviewing nearly eighty organizations and individuals.',
      note: 'CSRB report, 11 July 2022. Summary read; the full report was not.',
      heading: 'Nineteen recommendations',
      body: 'It does not seek culprits but lessons for the future. It brings government and industry together to say what needs to change.',
      technical:
        'The CSRB was set up in February 2022 and issued 19 recommendations on continued risk, best practices, the software ecosystem and long-term investment.',
      defense: 'Read the CSRB’s recommendations: they apply to a small company too.',
    },
    endemic: {
      title: 'A problem that will remain',
      narration:
        'The report calls it an endemic vulnerability: unpatched versions will linger for years, perhaps a decade or longer.',
      note: 'Quotes from the CSRB summary. Explanatory console.',
      heading: 'The event is not over',
      body: 'There is forgotten, abandoned software, or software inside equipment nobody updates. As long as it exists, the flaw remains possible.',
      technical:
        'The CSRB calls it “one of the most serious software vulnerabilities in history” and warns that unpatched versions will remain in systems for years, perhaps a decade or longer.',
      defense: 'Also check the software nobody has touched in years.',
    },
    inventory: {
      title: 'Knowing what your software is made of',
      narration:
        'The best answer is a list of the components in each application, so you know what to update when the next notice arrives.',
      note: 'Illustrative diagram.',
      heading: 'An ingredients list',
      body: 'Like the ingredients on a food label, a component inventory lets you tell at once whether an announced flaw affects you.',
      technical:
        'The CSRB recommends investing in capabilities to identify vulnerable systems, keeping an application inventory, and improving software bill of materials (SBOM) tooling.',
      defense: 'Ask your vendors which components their products contain.',
    },
    defense: {
      title: 'How the risk is reduced',
      narration:
        'An inventory, fast updates, watching outbound traffic, holding vendors to account, having a plan, and supporting open-source code.',
      heading: 'Getting ready for the next one',
      body: 'We do not know which library will be next, but we know there will be one. What you prepare today decides how fast you react.',
      technical:
        'CISA asked agencies to list exposed systems, patch or mitigate, and watch for unexpected outbound traffic. The CSRB adds documented vulnerability-response plans and more support for open source.',
      defense:
        'Find out today whether your organization could answer the question “do we use it?”.',
    },
  },
  nodes: {
    maintainers: 'Volunteer team',
    project: 'Open-source project',
    products: 'Thousands of products',
    outside: 'Outside data',
    service: 'Service',
    logbook: 'Service diary',
    board: 'Board (CSRB)',
    report: 'Report',
    industry: 'Industry',
    government: 'Government',
    list: 'Component list',
    software: 'Application',
    component: 'Affected component',
    alert: 'Alert to the team',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    published: 'The flaw goes public (around 9 December)',
    scanning: 'The internet is scanned for vulnerable systems',
    actors: 'Malicious actors take advantage of the window',
    extended: 'CISA: exploitation will continue over an extended period',
    first: 'Version 2.15.0: first fix',
    incomplete: 'It proves incomplete in some configurations',
    second: 'Version 2.16.0 (13 December)',
    denial: 'Another flaw, a denial of service, fixed in 2.17.0',
    ed: '17 December 2021: Emergency Directive 22-02',
    list: 'List the systems exposed to the internet',
    monitor: 'Patch, mitigate or remove; assume compromise and monitor',
    report: 'Report what is affected by 28 December',
    serious: 'One of the most serious vulnerabilities in history (CSRB)',
    endemic: 'Endemic vulnerability',
    identify: 'Many companies did not know where they had it',
    volunteer: 'Open source: thinly resourced and volunteer-led',
  },
  counters: {
    recommendations: 'CSRB recommendations',
  },
  milestones: {
    reported: '24 November: reported to Apache',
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
    response: 'Documented response plan',
    support: 'Support open source',
  },
  ending: {
    stats: {
      days: {
        value: '~{{n, number}}',
        label: 'days between the report to Apache and publication',
      },
      recommendations: {
        value: '{{n, number}}',
        label: 'CSRB recommendations',
      },
      organizations: {
        value: '~{{n, number}}',
        label: 'organizations and individuals interviewed by the CSRB',
      },
      years: {
        value: '{{n, number}}+',
        label: 'years of risk foreseen by the CSRB',
      },
    },
    lessons: {
      inventory: 'Many companies did not know where they used the library.',
      volunteers: 'A critical component was maintained by a small, volunteer team.',
      patches: 'The first patch was not the last: updating had to be repeated.',
      endemic: 'Flaws like this do not vanish at once: they linger for years.',
    },
    protections: {
      inventory: 'Keep an inventory of applications and components.',
      update: 'Have a process to update quickly.',
      egress: 'Watch for unexpected outbound traffic.',
      vendors: 'Ask your vendors what is inside.',
      response: 'Document how you respond to a vulnerability.',
      support: 'Support the open projects you depend on.',
    },
  },
  docs: {
    csrb: {
      title: 'The programs’ logbook',
      stamp: 'Per the CSRB',
      l1: 'Log4j is an open-source logging framework.',
      l2: 'It is based on Java.',
      l3: 'It was built into thousands of other software packages.',
    },
  },
  cards: {
    notice: {
      kicker: 'A private warning',
      main: '24 Nov 2021',
      caption:
        'Per the press, a researcher at Alibaba Cloud warns the Apache Foundation. The flaw was registered as CVE-2021-44228.',
    },
  },
  layers: {
    app: {
      name: 'Your application',
      desc: 'What you think you are using.',
    },
    vendor: {
      name: 'A vendor’s product',
      desc: 'Which in turn brings pieces from others.',
    },
    logger: {
      name: 'Log4j',
      desc: 'Hidden inside, writing the log.',
    },
  },
  grid: {
    probes: {
      title: 'Probes versus confirmed damage (illustrative; there is no reliable count)',
      ok: 'Not probed',
      isolated: 'Probed',
    },
  },
};

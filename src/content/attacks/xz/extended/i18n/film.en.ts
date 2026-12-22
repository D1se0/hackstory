/** Texts for the extended version of XZ Utils 2024. */
export const filmEn = {
  title: 'XZ Utils 2024, in depth',
  subtitle: 'The full story of the backdoor found by chance',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, assumed and unknown are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: '29 March 2024',
      narration:
        'Twenty-ninth of March two thousand and twenty-four. An engineer wonders why logins on a server take a few tenths of a second longer than normal. What they found when investigating was one of the most sophisticated supply chain threats known. This is the story of XZ Utils.',
      heading: 'A chance that saved many',
      body: 'A small performance nuisance uncovered a years-long plan.',
    },
    opensrc: {
      title: 'How open source is maintained',
      narration:
        'Much of the software we use is built with open-source pieces: libraries written and maintained by people, often a few and frequently unpaid. Any modern system depends on hundreds of them. That distributed trust works because maintainers review others’ contributions. But if someone gains a maintainer’s trust, the risk changes. Snyk precisely underlines the fragility of depending on projects maintained by few people.',
      heading: 'Distributed trust, concentrated risk',
      body: 'A general explanation of the ecosystem.',
    },
    hidden: {
      title: 'A piece almost nobody sees',
      narration:
        'Under many Linux servers sits a compression library called XZ Utils, maintained by very few people, often volunteers. Almost nobody thinks about it, which is why it is a good place to hide. Widely used programs depend on others almost nobody reviews. In practice: know which components your software depends on and who maintains them.',
      note: 'CISA and Snyk. Simplified diagram.',
      heading: 'The invisible infrastructure',
      body: 'Widely used programs depend on others almost nobody reviews.',
      technical:
        'CISA: advisory on a supply chain compromise affecting the XZ Utils data compression library (CVE-2024-3094). Snyk: the story shows the fragility of depending on open-source projects maintained by few people.',
      defense: 'Know which components your software depends on and who maintains them.',
    },
    whatxz: {
      title: 'What XZ Utils is',
      narration:
        'XZ Utils is a set of compression tools: it is used to package files so they take up less space. It is a discreet component, present in many Linux distributions. CISA issued an alert about a supply chain compromise affecting its library, with the identifier CVE two thousand twenty-four dash three zero nine four. Its discretion is exactly what made it attractive: few look at it, and many use it.',
      heading: 'Discreet and everywhere',
      body: 'A general description of the component.',
    },
    account: {
      title: 'Two years of trust',
      narration:
        'An account, called Jia Tan, began contributing to the project almost two years earlier. It gained trust until obtaining release permissions. Other accounts pressured the original maintainer to hand over control. Trust takes years; breaking it, a single change. In practice: review changes from new contributors with broad permissions more carefully.',
      note: 'Akamai and Snyk. This is what the analyses report: the real identity is unknown.',
      heading: 'Patience as a method',
      body: 'Trust takes years; breaking it, a single change.',
      technical:
        'Akamai: “Jia Tan” joined almost two years before disclosure, sent pull requests, then got commit rights and release-manager rights; “it seems that” fake accounts pressured the original maintainer, which led to another maintainer being added. Snyk: the GitHub handle JiaT75; earlier suspicious activity in other projects is also mentioned.',
      defense: 'Review changes from new contributors with broad permissions more carefully.',
    },
    years: {
      title: 'Almost two years of patience',
      narration:
        'According to Akamai, the account known as Jia Tan joined almost two years before the disclosure. First it sent change requests, then it gained commit rights and, later, release rights. Akamai adds that it appears fake accounts pressured the original maintainer, which led to bringing in another. Snyk mentions the GitHub handle JiaT75 and suspicious earlier activity on other projects. The real identity is not known, nor is it recorded whether it was a single person.',
      heading: 'Patience as a technique',
      body: 'What Akamai says is marked as “appears”.',
    },
    release: {
      title: 'Five weeks',
      narration:
        'Version five point six point zero, with the hidden code, was released on the twenty-fourth of February two thousand and twenty-four. Five point six point one, on the ninth of March. On the twenty-ninth of March it was discovered. It reached development versions of several distributions, mostly not stable ones. In practice: delaying adoption of newly released versions gives others time to review them.',
      note: 'Snyk, CISA and Openwall.',
      heading: 'Between release and discovery',
      body: 'It reached development versions of several distributions, mostly not stable ones.',
      technical:
        'Snyk: 5.6.0 was released on 24 February 2024 and 5.6.1 on 9 March. CISA, Openwall and Qualys: the discovery was shared on 29 March; the CNCF says 28. Snyk: “most distributions adhering to a stable release update protocol were spared”.',
      defense: 'Delaying adoption of newly released versions gives others time to review them.',
    },
    versions: {
      title: 'Two versions',
      narration:
        'Snyk dates version five point six point zero on the twenty-fourth of February two thousand and twenty-four and five point six point one on the ninth of March. CISA, Openwall and Qualys put the discovery on the twenty-ninth of March; the CNCF says the twenty-eighth. Snyk says most distributions with stable-release policies were spared. That is, the problem was in very recent versions, which had not yet reached the more cautious systems. A narrow margin, but a real one.',
      heading: 'A few weeks of exposure',
      body: 'Sources differ by a day on the discovery date.',
    },
    tarball: {
      title: 'What was not in the repository',
      narration:
        'The hidden code appeared in the release packages, not in the open repository. Whoever reviewed the repository did not see what ended up installed. The difference between repository and release package went unnoticed. In practice: check that what you install matches what was reviewed.',
      note: 'Akamai, Qualys and Openwall. Illustrative diagram. How it works is not explained.',
      heading: 'What is reviewed is not what is installed',
      body: 'The difference between repository and release package went unnoticed.',
      technical:
        'Akamai: “the malicious maintainer only included it in source code tarball releases”. Qualys and Openwall agree: the payload was only in the release tarballs. None of the pages read explicitly recommends building from the repository.',
      defense: 'Check that what you install matches what was reviewed.',
    },
    packages: {
      title: 'In the packages, not the repository',
      narration:
        'A technical detail at a high level. According to Akamai, the malicious maintainer included it only in the release source packages. Qualys and Openwall agree that the payload was only in the release packages. That is, anyone looking at the repository would not see it. None of the pages read explicitly recommends building from the repository or reproducible builds as a solution, so that recommendation is attributed to nobody here.',
      heading: 'What is seen and what is distributed',
      body: 'Recommendations the sources do not make are not attributed.',
    },
    slow: {
      title: 'A slow login',
      narration:
        'Andres Freund, who was investigating unusual processor use, noticed that logging in over SSH took longer than normal. They followed the trail to the compression library. Half a second extra was the clue. In practice: investigate performance anomalies: they may be more than an annoyance.',
      note: 'Openwall and Akamai. Explanatory console. Any technical detail is omitted.',
      heading: 'A performance detail',
      body: 'Half a second extra was the clue.',
      technical:
        'Freund (Openwall): SSH logins taking a lot of CPU and valgrind errors; their test went from about 0.30 s to about 0.81 s per login. Akamai: a roughly 500 ms latency after an update led him to xz. The pages read do not state their employer.',
      defense: 'Investigate performance anomalies: they may be more than an annoyance.',
    },
    freund: {
      title: 'The curiosity that exposed it',
      narration:
        'According to Andres Freund’s original Openwall notice, they noticed SSH logins consuming a lot of CPU and valgrind errors. Their test went from about thirty hundredths of a second to about eighty-one per login. Akamai says a latency of around five hundred milliseconds after an update led them to xz. The pages read do not give their employer, so none is asserted. What matters is the lesson: a minimal anomaly, seen by someone attentive, averted a disaster.',
      heading: 'Half a second extra',
      body: 'The pages read do not give Freund’s employer.',
    },
    lucky: {
      title: 'We got lucky',
      narration:
        'Analysts agree it was luck. If a curious engineer had not noticed, nobody knows how long it would have stayed active. A single person stopped the advance.',
      note: 'Akamai. Quote paraphrased.',
      heading: 'Security should not depend on luck',
      body: 'A single person stopped the advance.',
      technical:
        'Akamai: “We got lucky”; “There was only one thing that stopped that from happening — Andres Freund”; “if this backdoor was not detected by a curious engineer, how long would it have remained active?”. Red Hat: Fedora 40’s builds “have not been shown to be compromised”.',
    },
    luck: {
      title: 'Luck, not a system',
      narration:
        'Akamai says they got lucky, and that only one thing prevented it from happening: Andres Freund. It asks how long it would have stayed active if a curious engineer had not detected it. Red Hat says Fedora forty versions have not been shown to be compromised. None of the sources read reports real exploitation. The detail reveals an uncomfortable truth: the defence depended on one person’s curiosity, not on a process designed to detect this.',
      heading: 'Luck is not a strategy',
      body: 'No real exploitation in the sources read.',
    },
    impact: {
      title: 'What it would have allowed',
      narration:
        'The sources say it would have allowed bypassing SSH authentication and, per a later analysis, running code before authenticating. None reports real exploitation. It was detected before reaching the most widespread stable versions. In practice: if you use an affected version, update or roll back to an earlier one.',
      note: 'Red Hat, Akamai and CISA. Severity: 10 out of 10, per Qualys and Snyk.',
      heading: 'Access through the back door',
      body: 'It was detected before reaching the most widespread stable versions.',
      technical:
        'Red Hat: the build “interferes with authentication in sshd via systemd”. Akamai: first reported as an authentication bypass; later analysis indicates pre-authentication remote code execution. CISA: may allow “unauthorized access”. None of the seven pages read reports confirmed exploitation.',
      defense: 'If you use an affected version, update or roll back to an earlier one.',
    },
    who: {
      title: 'Who?',
      narration:
        'Nobody has confirmed who was behind it. A state-backed actor has been speculated, but it is a conjecture. Nor is it known whether there was ill intent from the start or a compromised account. The sources read offer no proof or attribution. In practice: do not take as certain an attribution the sources do not confirm.',
      note: 'Akamai, Snyk and Openwall. Explanatory console.',
      heading: 'An unresolved identity',
      body: 'The sources read offer no proof or attribution.',
      technical:
        'Akamai: “specific attribution does not currently exist”; long-term operations “are usually the realm of state-sponsored threat actors”: a general remark, not an attribution. Snyk: the real identity “still needs to be determined”. Openwall: the committer “is either directly involved or there was some quite severe compromise of their system”.',
      defense: 'Do not take as certain an attribution the sources do not confirm.',
    },
    distros: {
      title: 'Which systems, and what conflicts',
      narration:
        'Qualys and Red Hat list development versions of Fedora, Debian testing and unstable, Kali, openSUSE Tumbleweed and Arch as affected, and Red Hat Enterprise Linux, Ubuntu and Amazon Linux as not affected. But the pages contradict each other on details: whether it was Fedora forty or forty-one, Debian’s status in Qualys’s table, the advice for Arch. They are flagged as they stand. And on who it was, the identity is unknown: speculation of a state is a general conjecture by Akamai, not an attribution.',
      heading: 'A picture with contradictions',
      body: 'Contradictions between sources are kept.',
    },
    response: {
      title: 'The response',
      narration:
        'CISA recommended rolling back to an earlier version and hunting for malicious activity. Affected distributions pulled the compromised versions. Stable editions were mostly safe. A fast public discovery limited the reach. In practice: have a process to know which packages you have installed and pull them quickly.',
      note: 'CISA, Red Hat and Qualys. Explanatory console.',
      heading: 'A reaction within hours',
      body: 'A fast public discovery limited the reach.',
      technical:
        'CISA: downgrade to the stable 5.4.6, hunt for malicious activity and report findings. Qualys and Red Hat: affected were development versions of Fedora, Debian (testing and unstable), Kali, openSUSE Tumbleweed and Arch; not affected Red Hat Enterprise Linux, Ubuntu and Amazon Linux. The pages contradict each other on some detail, such as whether it was Fedora 40 or 41.',
      defense: 'Have a process to know which packages you have installed and pull them quickly.',
    },
    intent: {
      title: 'What was asked of them',
      narration:
        'CISA asked to go back to the stable version five point four point six, look for malicious activity and report findings. On intent, Openwall says the author is either directly involved or there was a very serious compromise of their system. That is: it is not recorded whether there was bad faith or a compromised account. Nor is the original maintainer’s burnout recorded in the pages read, so it is not told. It is better to stay silent than to fill in.',
      heading: 'What was asked, what is unknown',
      body: 'Intent is not in the sources.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Support those who maintain open software, review contributions more rigorously, avoid adopting newly released versions, keep an inventory of components and watch for anomalous behaviour. Snyk insists on funding and scrutiny; Akamai, on behaviour detection. In practice: ask who maintains what you use most and how you can help.',
      heading: 'What the sources recommend',
      body: 'Snyk insists on funding and scrutiny; Akamai, on behaviour detection.',
      technical:
        'Snyk: SBOMs and dependency scanning, “more robust verification processes for maintainers”, “enhancing scrutiny of contributions” and “sustainable funding models” for open source. Akamai: detecting anomalous behaviour, such as sshd spawning commands. Building from the repository and reproducible builds are not explicitly recommended by any of the pages read.',
      defense: 'Ask who maintains what you use most and how you can help.',
    },
    support: {
      title: 'Measures and sustainability',
      narration:
        'Snyk recommends software bills of materials and dependency scanning, stronger vetting processes for maintainers, greater scrutiny of contributions and sustainable funding models for open source. Akamai adds detecting anomalous behaviour, such as the remote-access service launching unexpected commands. These are measures that help, but none replaces something basic: that those who maintain these essential pieces are not alone.',
      heading: 'Looking after maintainers',
      body: 'The measures are from Snyk and Akamai.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The case left four lessons. The software everyone uses depends on pieces almost nobody looks at. Trust earned over years can be used as a weapon. A curious engineer found it: that is luck, not a system. And the identity of those responsible remains unconfirmed.',
      heading: 'Defence in layers',
      body: 'Support maintainers, review contributions, inventory components and watch for anomalies.',
      defense: 'Start by knowing which libraries your software uses and who maintains them.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    slow1: 'SSH logins slower than normal',
    slow2: 'Heavy processor use with no clear reason',
    slow3: 'The trail leads to the compression library',
    slow4: '29 March 2024: the community is alerted',
    noid: 'No confirmed identity',
    state: 'Some speculate about a state: it is only a conjecture',
    intent: 'Unknown whether there was ill intent or a compromised account',
    open: 'The sources offer no proof of attribution',
    cisa: 'CISA: roll back to an earlier stable version',
    fedora: 'Fedora and Rawhide pull the affected versions',
    debian: 'Debian testing and unstable, Kali, openSUSE and Arch, affected',
    stable: 'RHEL, Ubuntu and Amazon Linux, not affected',
    x_whatxz_1: 'File compression tools',
    x_whatxz_2: 'Present in many Linux distributions',
    x_whatxz_3: 'CISA: supply chain compromise (CVE-2024-3094)',
    x_whatxz_4: 'Little watched and widely used',
    x_years_1: 'Almost 2 years before disclosure: the account joins (Akamai)',
    x_years_2: 'First change requests; then commit and release rights',
    x_years_3: 'It “appears” fake accounts pressured the maintainer',
    x_years_4: 'Real identity: yet to be determined (Snyk)',
    x_versions_1: '5.6.0: 24 February 2024 (Snyk)',
    x_versions_2: '5.6.1: 9 March',
    x_versions_3: 'Discovery: 29 March (CISA, Openwall, Qualys); 28 (CNCF)',
    x_versions_4: 'Most stable distributions were spared (Snyk)',
    x_packages_1: 'Akamai: only in the release source packages',
    x_packages_2: 'Qualys and Openwall agree',
    x_packages_3: 'The repository, at a glance, did not show it',
    x_packages_4: 'No page recommends building from the repository',
    x_freund_1: 'SSH logins consuming a lot of CPU',
    x_freund_2: 'valgrind errors (Openwall)',
    x_freund_3: 'From ~0.30 s to ~0.81 s per login',
    x_freund_4: 'A small anomaly, seen by someone attentive',
    x_luck_1: 'Akamai: “We got lucky”',
    x_luck_2: '“Only one thing prevented it: Andres Freund”',
    x_luck_3: 'Red Hat: Fedora 40 not shown to be compromised',
    x_luck_4: 'No source reports real exploitation',
    x_distros_1:
      'Affected: Fedora development, Debian testing/unstable, Kali, openSUSE Tumbleweed, Arch',
    x_distros_2: 'Not affected: RHEL, Ubuntu, Amazon Linux',
    x_distros_3: 'Contradictions: Fedora 40 or 41, Debian, Arch',
    x_distros_4: 'Identity unknown; “a state” is a general conjecture',
    x_intent_1: 'CISA: return to 5.4.6, look for malicious activity, report',
    x_intent_2: 'Openwall: directly involved or system seriously compromised',
    x_intent_3: 'Intent: not recorded (bad faith or compromised account?)',
    x_intent_4: 'Maintainer burnout: not in the pages, not told',
    x_support_1: 'Bill of materials (SBOM) and dependency scanning (Snyk)',
    x_support_2: 'Stronger vetting of maintainers; more scrutiny',
    x_support_3: 'Sustainable funding for open source',
    x_support_4: 'Detect anomalous behaviour (Akamai)',
  },
  layers: {
    server: {
      name: 'The server',
      desc: 'What someone administers remotely.',
    },
    ssh: {
      name: 'Remote access',
      desc: 'Who can get in and how.',
    },
    lib: {
      name: 'A compression library',
      desc: 'An almost invisible dependency.',
    },
    volunteer: {
      name: 'Its maintainer',
      desc: 'One person, often a volunteer.',
    },
    invisibleit: {
      name: 'Inventory',
      desc: 'Of components and maintainers.',
    },
    trustit: {
      name: 'Review',
      desc: 'More rigour for whoever holds permissions.',
    },
    luckit: {
      name: 'Detection',
      desc: 'Not relying on luck.',
    },
    unknownit: {
      name: 'Caution',
      desc: 'No attribution without proof.',
    },
  },
  flow: {
    repo: {
      name: 'Open repository',
      desc: 'What is reviewed.',
    },
    tarball: {
      name: 'Release package',
      desc: 'What is distributed.',
    },
    build: {
      name: 'Distribution build',
      desc: 'What is installed.',
    },
  },
  cards: {
    lucky: {
      kicker: 'Akamai',
      main: '“We got lucky”',
      caption: '“There was only one thing that stopped that from happening — Andres Freund”.',
    },
    opensrc: {
      kicker: 'A key idea',
      main: 'A small piece, maintained by few, supports many',
      caption: 'A general explanation; Snyk underlines the fragility of depending on few people.',
    },
    intro: {
      kicker: 'XZ Utils',
      main: '29 March 2024',
      caption: 'A slow login uncovered a backdoor.',
    },
  },
  docs: {
    joined: {
      title: 'The account',
      stamp: 'Akamai',
      l1: 'Almost two years before disclosure.',
      l2: 'Pull requests, then permissions.',
      l3: 'Finally, release permissions.',
    },
    pressure: {
      title: 'The pressure',
      stamp: 'Akamai · Snyk',
      l1: 'Fake accounts asked for more features.',
      l2: 'Another maintainer was added.',
      l3: '“It seems”: not confirmed.',
    },
    enabled: {
      title: 'What it enabled',
      stamp: 'Red Hat · Akamai',
      l1: 'Bypassing SSH authentication.',
      l2: 'Per later analysis, running code before authenticating.',
      l3: 'Severity 10 out of 10.',
    },
    notseen: {
      title: 'What was not seen',
      stamp: 'Seven sources',
      l1: 'None reports real exploitation.',
      l2: 'Detected before widespread stable versions.',
      l3: 'Attackers “almost” succeeded.',
    },
  },
  milestones: {
    v560: '24 February 2024: version 5.6.0',
    v561: '9 March: version 5.6.1',
    found: '29 March: it is discovered',
  },
  measures: {
    support: 'Support maintainers',
    review: 'Review contributions',
    delay: 'Do not adopt what is brand new',
    sbom: 'Inventory of components',
    hunt: 'Watch for anomalous behaviour',
    inventory: 'Know what you have installed',
  },
  ending: {
    stats: {
      score: {
        value: '{{n, number}}/10',
        label: 'severity (Qualys, Snyk)',
      },
      weeks: {
        value: '~{{n, number}}',
        label: 'weeks between release and discovery',
      },
      years: {
        value: '~{{n, number}}',
        label: 'years of the account’s contributions, per Akamai',
      },
      real: {
        value: '{{n, number}}',
        label: 'confirmed real exploitations in the sources read',
      },
    },
    lessons: {
      invisible: 'The software everyone uses depends on pieces almost nobody looks at.',
      trust: 'Trust earned over years can be used as a weapon.',
      luck: 'A curious engineer found it: that is luck, not a system.',
      unknown: 'The identity of those responsible remains unconfirmed.',
    },
    protections: {
      support: 'Support the maintainers of the open source you use.',
      review: 'Review new contributions rigorously.',
      delay: 'Do not adopt brand-new versions immediately.',
      sbom: 'Keep an inventory of components.',
      hunt: 'Watch for anomalous behaviour.',
      inventory: 'Know which packages you have and how to pull them fast.',
    },
  },
};

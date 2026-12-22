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
    hidden: {
      title: 'A piece almost nobody sees',
      narration:
        'Under many Linux servers sits a compression library called XZ Utils, maintained by very few people, often volunteers. Almost nobody thinks about it, which is why it is a good place to hide. Widely used programs depend on others almost nobody reviews.',
      note: 'CISA and Snyk. Simplified diagram.',
      heading: 'The invisible infrastructure',
      body: 'Widely used programs depend on others almost nobody reviews.',
      technical:
        'CISA: advisory on a supply chain compromise affecting the XZ Utils data compression library (CVE-2024-3094). Snyk: the story shows the fragility of depending on open-source projects maintained by few people.',
      defense: 'Know which components your software depends on and who maintains them.',
    },
    account: {
      title: 'Two years of trust',
      narration:
        'An account, called Jia Tan, began contributing to the project almost two years earlier. It gained trust until obtaining release permissions. Other accounts pressured the original maintainer to hand over control. Trust takes years; breaking it, a single change.',
      note: 'Akamai and Snyk. This is what the analyses report: the real identity is unknown.',
      heading: 'Patience as a method',
      body: 'Trust takes years; breaking it, a single change.',
      technical:
        'Akamai: “Jia Tan” joined almost two years before disclosure, sent pull requests, then got commit rights and release-manager rights; “it seems that” fake accounts pressured the original maintainer, which led to another maintainer being added. Snyk: the GitHub handle JiaT75; earlier suspicious activity in other projects is also mentioned.',
      defense: 'Review changes from new contributors with broad permissions more carefully.',
    },
    release: {
      title: 'Five weeks',
      narration:
        'Version five point six point zero, with the hidden code, was released on the twenty-fourth of February two thousand and twenty-four. Five point six point one, on the ninth of March. On the twenty-ninth of March it was discovered. It reached development versions of several distributions, mostly not stable ones.',
      note: 'Snyk, CISA and Openwall.',
      heading: 'Between release and discovery',
      body: 'It reached development versions of several distributions, mostly not stable ones.',
      technical:
        'Snyk: 5.6.0 was released on 24 February 2024 and 5.6.1 on 9 March. CISA, Openwall and Qualys: the discovery was shared on 29 March; the CNCF says 28. Snyk: “most distributions adhering to a stable release update protocol were spared”.',
      defense: 'Delaying adoption of newly released versions gives others time to review them.',
    },
    tarball: {
      title: 'What was not in the repository',
      narration:
        'The hidden code appeared in the release packages, not in the open repository. Whoever reviewed the repository did not see what ended up installed. The difference between repository and release package went unnoticed.',
      note: 'Akamai, Qualys and Openwall. Illustrative diagram. How it works is not explained.',
      heading: 'What is reviewed is not what is installed',
      body: 'The difference between repository and release package went unnoticed.',
      technical:
        'Akamai: “the malicious maintainer only included it in source code tarball releases”. Qualys and Openwall agree: the payload was only in the release tarballs. None of the pages read explicitly recommends building from the repository.',
      defense: 'Check that what you install matches what was reviewed.',
    },
    slow: {
      title: 'A slow login',
      narration:
        'Andres Freund, who was investigating unusual processor use, noticed that logging in over SSH took longer than normal. They followed the trail to the compression library. Half a second extra was the clue.',
      note: 'Openwall and Akamai. Explanatory console. Any technical detail is omitted.',
      heading: 'A performance detail',
      body: 'Half a second extra was the clue.',
      technical:
        'Freund (Openwall): SSH logins taking a lot of CPU and valgrind errors; their test went from about 0.30 s to about 0.81 s per login. Akamai: a roughly 500 ms latency after an update led him to xz. The pages read do not state their employer.',
      defense: 'Investigate performance anomalies: they may be more than an annoyance.',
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
    impact: {
      title: 'What it would have allowed',
      narration:
        'The sources say it would have allowed bypassing SSH authentication and, per a later analysis, running code before authenticating. None reports real exploitation. It was detected before reaching the most widespread stable versions.',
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
        'Nobody has confirmed who was behind it. A state-backed actor has been speculated, but it is a conjecture. Nor is it known whether there was ill intent from the start or a compromised account. The sources read offer no proof or attribution.',
      note: 'Akamai, Snyk and Openwall. Explanatory console.',
      heading: 'An unresolved identity',
      body: 'The sources read offer no proof or attribution.',
      technical:
        'Akamai: “specific attribution does not currently exist”; long-term operations “are usually the realm of state-sponsored threat actors”: a general remark, not an attribution. Snyk: the real identity “still needs to be determined”. Openwall: the committer “is either directly involved or there was some quite severe compromise of their system”.',
      defense: 'Do not take as certain an attribution the sources do not confirm.',
    },
    response: {
      title: 'The response',
      narration:
        'CISA recommended rolling back to an earlier version and hunting for malicious activity. Affected distributions pulled the compromised versions. Stable editions were mostly safe. A fast public discovery limited the reach.',
      note: 'CISA, Red Hat and Qualys. Explanatory console.',
      heading: 'A reaction within hours',
      body: 'A fast public discovery limited the reach.',
      technical:
        'CISA: downgrade to the stable 5.4.6, hunt for malicious activity and report findings. Qualys and Red Hat: affected were development versions of Fedora, Debian (testing and unstable), Kali, openSUSE Tumbleweed and Arch; not affected Red Hat Enterprise Linux, Ubuntu and Amazon Linux. The pages contradict each other on some detail, such as whether it was Fedora 40 or 41.',
      defense: 'Have a process to know which packages you have installed and pull them quickly.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Support those who maintain open software, review contributions more rigorously, avoid adopting newly released versions, keep an inventory of components and watch for anomalous behaviour. Snyk insists on funding and scrutiny; Akamai, on behaviour detection.',
      heading: 'What the sources recommend',
      body: 'Snyk insists on funding and scrutiny; Akamai, on behaviour detection.',
      technical:
        'Snyk: SBOMs and dependency scanning, “more robust verification processes for maintainers”, “enhancing scrutiny of contributions” and “sustainable funding models” for open source. Akamai: detecting anomalous behaviour, such as sshd spawning commands. Building from the repository and reproducible builds are not explicitly recommended by any of the pages read.',
      defense: 'Ask who maintains what you use most and how you can help.',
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

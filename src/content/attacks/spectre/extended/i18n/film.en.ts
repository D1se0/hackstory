/** Texts for the extended version of Spectre and Meltdown 2018. */
export const filmEn = {
  title: 'Spectre and Meltdown 2018, in depth',
  subtitle: 'The full story of the processor flaws',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is proven, unknown and disputed are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: '3 January 2018',
      narration:
        'Third of January two thousand and eighteen. It becomes public that a trick that had made processors faster for decades opens a way to read data programs should not see. This is the story of Meltdown and Spectre.',
      heading: 'A flaw in the foundation',
      body: 'It was not in a program, but in how processors work.',
    },
    cache: {
      title: 'What the cache is',
      narration:
        'A processor is very fast, but main memory is slow by comparison. To avoid waiting, it keeps close a copy of the data it uses often: the cache. Reaching it is much faster than going to memory. That time difference is observable, and researchers used it as a side channel, according to CERT: an indirect way of finding out something by how long an operation takes, rather than reading it directly.',
      heading: 'A side channel',
      body: 'General explanation; no reproducible details.',
    },
    guess: {
      title: 'Guessing to go faster',
      narration:
        'To go faster, modern processors guess which instructions are coming and run them ahead of time. If they guess right, they save time. If wrong, they discard the result. But something remains: traces in the cache. Discarding the result does not erase every trace of what was done.',
      note: 'CERT and Malwarebytes. Simplified diagram.',
      heading: 'A speed trick with a side effect',
      body: 'Discarding the result does not erase every trace of what was done.',
      technical:
        'CERT: both flaws take advantage of the ability to extract information from instructions executed on a CPU using the cache as a side channel. Malwarebytes: when the CPU guesses wrong, these are “saved in cache, even if they are from the invalid branch”.',
    },
    specul: {
      title: 'Guessing to go faster',
      narration:
        'Modern processors do not wait to know which instruction comes next: they guess it and start executing. If they guess right, they save time. If wrong, they discard the result and go back. The problem, according to Malwarebytes, is that when the CPU gets it wrong, that data is stored in the cache, even if it comes from the invalid branch. The result is discarded, but a trace remains. That is the underlying idea, with no more detail.',
      heading: 'What is discarded leaves a trace',
      body: 'A high-level explanation.',
    },
    names: {
      title: 'Two names, three variants',
      narration:
        'They were christened Meltdown and Spectre. There are three main variants: two of Spectre and one of Meltdown. The common cause is speculation. It is not in the software you run, but in how the processor works.',
      note: 'CERT (VU#584653).',
      heading: 'A design flaw, not a program one',
      body: 'It is not in the software you run, but in how the processor works.',
      technical:
        'CERT: variant 1 (Spectre, CVE-2017-5753), variant 2 (Spectre, CVE-2017-5715) and variant 3 (Meltdown, CVE-2017-5754). spectreattack.com: “The name is based on the root cause, speculative execution”.',
    },
    found: {
      title: 'Independent discoveries',
      narration:
        'Different teams independently found the flaws: researchers at Google Project Zero, Graz University of Technology, Cyberus Technology and Rambus, among others. That several teams reached the same place suggests the problem was in plain view.',
      note: 'spectreattack.com. Approximate location.',
      heading: 'Several people, the same idea',
      body: 'That several teams reached the same place suggests the problem was in plain view.',
      technical:
        'spectreattack.com: Meltdown, found independently by Jann Horn (Project Zero), Werner Haas and Thomas Prescher (Cyberus) and the Graz team (Gruss, Lipp, Mangard, Schwarz). Spectre, by Jann Horn and by Paul Kocher with Genkin, Hamburg (Rambus), Lipp and Yarom.',
    },
    teams: {
      title: 'Four teams, one idea',
      narration:
        'The flaws were found, independently, by several teams: researchers at Google Project Zero, Graz University of Technology, Cyberus Technology and Rambus with Kocher, among others. That different teams converged suggests the idea was, so to speak, in the air. It also raises an uncomfortable question: if they found it, could someone else have found it earlier? The sources read say it is not known whether it was abused in practice.',
      heading: 'Coincidences that worry',
      body: 'Whether it was abused in practice is unknown.',
    },
    disclosure: {
      title: 'Seven months of secrecy',
      narration:
        'Project Zero warned Intel, AMD and ARM on the first of June two thousand and seventeen. The flaws became public on the third of January two thousand and eighteen. Some vendors learned at the same time as the public. In practice: apply the patches released by your system’s maker.',
      note: 'Project Zero and CERT. The reason the planned date was different was not read.',
      heading: 'A half-coordinated disclosure',
      body: 'Some vendors learned at the same time as the public.',
      technical:
        'Project Zero: “We reported this issue to Intel, AMD and ARM on 2017-06-01”. CERT: public date 2018-01-03. Malwarebytes: Amazon and Microsoft had early access, but other providers learned “at the same time as the disclosure on January 3”.',
      defense: 'Apply the patches released by your system’s maker.',
    },
    embargo: {
      title: 'Seven months in secret',
      narration:
        'Intel, AMD and ARM were warned on the first of June two thousand and seventeen, and the flaws were made public on the third of January two thousand and eighteen. That was about seven months of coordination among processor, operating-system and cloud makers to prepare patches. It is an extreme case of coordinated disclosure, because many systems had to change at once. The reason the planned date was the ninth and was brought forward was not read, and is not asserted.',
      heading: 'An unusual disclosure',
      body: 'The reason for the earlier date was not read.',
    },
    affected: {
      title: 'Who was affected',
      narration:
        'Meltdown affected almost every Intel processor of recent decades. Spectre affected almost every kind of system: Intel, AMD, ARM and others. The sources give no figure of affected machines.',
      note: 'spectreattack.com and CERT.',
      heading: 'Billions of devices',
      body: 'The sources give no figure of affected machines.',
      technical:
        'spectreattack.com: Meltdown “potentially affects every Intel processor which implements out-of-order execution”; “according to ARM, some of their processors are also affected”; for AMD, “unclear”. Spectre: “almost every system”, verified on Intel, AMD and ARM. CERT: most vendors without a statement.',
    },
    vendors: {
      title: 'Each maker, a different picture',
      narration:
        'According to spectreattack.com, Meltdown potentially affects every Intel processor with out-of-order execution, and according to ARM, some of its own. With AMD, it is unclear. Spectre affects almost all systems, and was verified on Intel, AMD and ARM. CERT says most vendors had not yet made statements. That initial uncertainty was part of the problem: for days, nobody knew exactly which machines were affected.',
      heading: 'Initial uncertainty',
      body: 'AMD’s status is described as unclear.',
    },
    wild: {
      title: 'Was it really used?',
      narration:
        'Researchers acknowledged they did not know whether they had been used in real attacks, and that they would probably leave no trace in traditional logs. A lack of evidence of use is not proof it was not used. In practice: apply patches even without news of attacks.',
      note: 'spectreattack.com and Project Zero. Explanatory console.',
      heading: 'A risk hard to measure',
      body: 'A lack of evidence of use is not proof it was not used.',
      technical:
        'spectreattack.com: “Has Meltdown or Spectre been abused in the wild?” “We don’t know”. Detection of abuse: “probably not; exploitation does not leave any traces in traditional log files”. Project Zero: it had “not actually identified any existing, exploitable instances” of the variant 1 pattern in existing code.',
      defense: 'Apply patches even without news of attacks.',
    },
    patches: {
      title: 'Patches in layers',
      narration:
        'The response came in layers: operating system changes, processor microcode updates and browser adjustments. Each variant calls for a different mitigation. In practice: update operating system, firmware and browser.',
      note: 'CERT, spectreattack.com and Malwarebytes.',
      heading: 'No single fix',
      body: 'Each variant calls for a different mitigation.',
      technical:
        'spectreattack.com: against Meltdown, KPTI on Linux and patches for Windows and OS X. CERT: the software mitigation for variant 2 requires microcode updates; variant 1, compiler and browser changes. Malwarebytes: Firefox 57.0.4 reduced the timer’s precision.',
      defense: 'Update operating system, firmware and browser.',
    },
    fixes: {
      title: 'Patches in several layers',
      narration:
        'There was not one fix but several. Against Meltdown, per spectreattack.com, KPTI isolation was used in Linux and patches for Windows and OS X. CERT explains that mitigation of variant two requires a microcode update, and variant one, changes to compilers and browsers. Malwarebytes reports that Firefox fifty-seven point zero point four reduced timer precision. It is a patch spread across hardware, system and applications.',
      heading: 'A fix in each layer',
      body: 'Each software layer had its part.',
    },
    cost: {
      title: 'The price of patches',
      narration:
        'The patches cost performance, though how much depends on the machine and use. There were problems too: some AMD computers stopped booting after an update. The deep fix requires changing hardware design. In practice: test updates in a controlled environment when managing many machines.',
      note: 'CERT and Malwarebytes. Explanatory console. The figure comes from one company’s servers.',
      heading: 'Security at a cost',
      body: 'The deep fix requires changing hardware design.',
      technical:
        'CERT: in many cases, the software fixes will have “a negative effect on system performance”. Malwarebytes: “a 10 to 15 percent increase of CPU usage” on its own servers, “not a benchmark”. After a Microsoft patch, AMD users reported unbootable machines; Microsoft stopped delivering it.',
      defense: 'Test updates in a controlled environment when managing many machines.',
    },
    speed: {
      title: 'The price in performance',
      narration:
        'Fixing this has a price. CERT says that, in many cases, software fixes will have a negative performance impact. Malwarebytes reports that its own servers used ten to fifteen percent more CPU, but clarifies it is not a comparative test: it is a figure from a single company. In addition, after a Microsoft patch, users with AMD processors reported machines that would not boot, and Microsoft halted its delivery.',
      heading: 'A cost that depends on the case',
      body: 'The performance figure is from a single company.',
    },
    risk: {
      title: 'Where it matters most',
      narration:
        'The risk was higher on shared systems, such as the cloud, and on machines used to browse arbitrary sites. It was lower on single-user machines where no outsider can run code. The separation between programs is what the flaw called into question. In practice: in shared environments, isolate workloads of different trust.',
      note: 'CERT.',
      heading: 'Sharing a processor is sharing risk',
      body: 'The separation between programs is what the flaw called into question.',
      technical:
        'CERT: higher risk on “multi-user and multi-tenant systems” and “systems used to browse arbitrary web sites”; single-user systems with no way for an attacker to run code locally “face significantly lower risk”.',
      defense: 'In shared environments, isolate workloads of different trust.',
    },
    whorisk: {
      title: 'Who should worry most',
      narration:
        'CERT distinguishes between cases. The greatest risk is in multi-user and multi-tenant systems, where several customers share one machine, and in systems used to browse arbitrary websites. Single-user machines, where an attacker has no way to run local code, face a significantly lower risk. It is a good lesson in proportion: the level of concern depends on how the machine is used, not only on the processor model.',
      heading: 'Risk by use',
      body: 'More risk with several users or open browsing.',
    },
    after: {
      title: 'A family that keeps growing',
      narration:
        'Spectre opened a line of research that is still active. Current Linux documentation warns there is no guarantee all variant-one vectors are covered. Other related variants were discovered later. In practice: keep firmware and system current, not just in 2018.',
      note: 'Linux kernel documentation (current version). Explanatory console.',
      heading: 'A problem that does not close',
      body: 'Other related variants were discovered later.',
      technical:
        'kernel.org documentation (current): “there is no guarantee that all possible attack vectors for Spectre variant 1 are covered”. It lists a later CVE (CVE-2019-1125), added after 2018.',
      defense: 'Keep firmware and system current, not just in 2018.',
    },
    notover: {
      title: 'A problem that did not end',
      narration:
        'The current Linux kernel documentation warns that there is no guarantee that all possible variant one Spectre vectors are covered. It also lists a later identifier added after two thousand and eighteen. That is, the work did not end with the initial patches: there are still variants and adjustments. Malwarebytes anticipated hardware changes in future generations, but no quick and easy fix. The phrase that it cannot be fixed with software was not found, so it is not asserted.',
      heading: 'An open matter',
      body: 'What was not found in the sources is not asserted.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Update system, firmware and browser, isolate workloads in shared environments, test patches before deploying and wait for hardware redesigns. CERT and the discoverers insist on updating; hardware redesign will come in future generations. In practice: check that your machines’ firmware gets updated.',
      heading: 'What the sources recommend',
      body: 'CERT and the discoverers insist on updating; hardware redesign will come in future generations.',
      technical:
        'CERT and spectreattack.com: apply operating system, microcode and application updates. Malwarebytes: “we may expect some hardware change in future generations, but there’s no easy, quick fix for now”.',
      defense: 'Check that your machines’ firmware gets updated.',
    },
    truncated: {
      title: 'What remains unknown',
      narration:
        'It is honest to say what is missing. The Project Zero text was read truncated at two thirds, and the rest is a summary. It is not known whether these flaws were abused in practice. The performance figure is from a single company. The problems with AMD machines come from Malwarebytes. And what to do: apply operating system, microcode and application updates, according to CERT and spectreattack.com. There is not much more a user can do.',
      heading: 'Honesty about limits',
      body: 'Each gap is marked; nothing is filled in.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'The case left four lessons. The flaw was in the processor’s design, not in a program. Risk was higher where hardware is shared. Whether they were abused is unknown, because it leaves no traces. And patches came in layers and with a performance cost.',
      heading: 'Defence in layers',
      body: 'Update, isolate, test and wait for better designs.',
      defense: 'Update firmware and system today, even without news of attacks.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    wild1: 'Has it been abused in practice? “We don’t know”',
    wild2: 'Exploitation leaves no traces in traditional logs',
    wild3: 'Project Zero: no exploitable instances of pattern 1 identified',
    wild4: 'Apply the patches, even without news of attacks',
    perf1: 'Performance loss: depends on machine and use',
    perf2: 'Malwarebytes: 10-15% more CPU on its servers (not a benchmark)',
    amd: 'AMD machines that do not boot after a Microsoft patch',
    hw: 'The deep fix: hardware redesign',
    after1: 'Spectre research remains active',
    after2: '“No guarantee all vectors are covered” (Linux)',
    after3: 'More variants were discovered later',
    x_specul_1: 'The CPU guesses the next instruction',
    x_specul_2: 'If wrong, it discards the result',
    x_specul_3: 'But the data stays in the cache (Malwarebytes)',
    x_specul_4: 'A trace another program can measure',
    x_teams_1: 'Google Project Zero',
    x_teams_2: 'Graz University of Technology',
    x_teams_3: 'Cyberus Technology; Rambus with Kocher',
    x_teams_4: 'Real-world abuse? spectreattack.com: unknown',
    x_embargo_1: '1 June 2017: Intel, AMD and ARM warned',
    x_embargo_2: 'About seven months preparing patches',
    x_embargo_3: '3 January 2018: made public',
    x_embargo_4: 'Why it was brought forward from the 9th: not read',
    x_vendors_1: 'Meltdown: potentially all Intel with out-of-order execution',
    x_vendors_2: 'ARM: some of its processors too',
    x_vendors_3: 'AMD: “unclear”',
    x_vendors_4: 'Spectre: almost all systems; verified on Intel, AMD and ARM',
    x_fixes_1: 'Meltdown: KPTI on Linux; patches for Windows and OS X',
    x_fixes_2: 'Variant 2: update the microcode (CERT)',
    x_fixes_3: 'Variant 1: changes in compilers and browsers (CERT)',
    x_fixes_4: 'Firefox 57.0.4: reduced timer precision',
    x_speed_1: 'CERT: negative performance impact in many cases',
    x_speed_2: 'Malwarebytes: 10–15% more CPU on its servers, not a benchmark',
    x_speed_3: 'Microsoft patch: AMD machines that would not boot',
    x_speed_4: 'Microsoft halted its delivery',
    x_whorisk_1: 'Greatest risk: multi-user and multi-tenant systems (CERT)',
    x_whorisk_2: 'Also: systems used to browse arbitrary sites',
    x_whorisk_3: 'Single-user with no foreign local code: much lower risk',
    x_whorisk_4: 'Risk depends on use',
    x_notover_1: 'kernel.org: no guarantee all variant 1 vectors are covered',
    x_notover_2: 'A post-2018 identifier on the documentation list',
    x_notover_3: 'Malwarebytes: future hardware changes, no quick fix',
    x_notover_4: '“Cannot be fixed in software”: not found, not asserted',
    x_truncated_1: 'Project Zero text: read truncated at two thirds',
    x_truncated_2: 'Real-world abuse: unknown',
    x_truncated_3: 'Performance: a figure from a single company',
    x_truncated_4: 'What to do: update system, microcode and applications',
  },
  layers: {
    program: {
      name: 'The program',
      desc: 'What the processor must run.',
    },
    guess: {
      name: 'Speculation',
      desc: 'The processor works ahead by guessing.',
    },
    cache: {
      name: 'The cache',
      desc: 'Keeps traces even of what was discarded.',
    },
    undo: {
      name: 'The discard',
      desc: 'Undoes the result, not every trace.',
    },
    designit: {
      name: 'Updates',
      desc: 'System, firmware and browser.',
    },
    sharedit: {
      name: 'Isolation',
      desc: 'Of workloads of different trust.',
    },
    unknownit: {
      name: 'Testing',
      desc: 'Before deploying patches.',
    },
    layersit: {
      name: 'Future hardware',
      desc: 'Redesigns in coming generations.',
    },
  },
  flow: {
    os: {
      name: 'Operating system',
      desc: 'Changes against Meltdown and Spectre.',
    },
    microcode: {
      name: 'Microcode',
      desc: 'Processor update.',
    },
    browser: {
      name: 'Browser',
      desc: 'Less clock precision.',
    },
  },
  places: {
    graz: 'Graz',
    california: 'California',
  },
  cards: {
    names: {
      kicker: 'Meltdown and Spectre',
      main: '3 variants',
      caption: 'CVE-2017-5753, -5715 and -5754.',
    },
    cache: {
      kicker: 'A side channel',
      main: 'Finding something out by how long it takes, not by reading it',
      caption: 'General explanation, with no reproducible details.',
    },
    intro: {
      kicker: 'Meltdown and Spectre',
      main: '3 January 2018',
      caption: 'A speed trick that opens a way to leak data.',
    },
  },
  docs: {
    meltdown: {
      title: 'Meltdown',
      stamp: 'spectreattack.com',
      l1: 'Almost every recent Intel processor.',
      l2: 'Some ARM ones, per ARM.',
      l3: 'AMD: unclear.',
    },
    spectre: {
      title: 'Spectre',
      stamp: 'spectreattack.com',
      l1: 'Almost every system.',
      l2: 'Verified on Intel, AMD and ARM.',
      l3: 'Harder to mitigate.',
    },
    highrisk: {
      title: 'Higher risk',
      stamp: 'CERT',
      l1: 'Multi-user and multi-tenant systems.',
      l2: 'Machines browsing arbitrary sites.',
      l3: 'Shared cloud environments.',
    },
    lowrisk: {
      title: 'Lower risk',
      stamp: 'CERT',
      l1: 'Single-user machines.',
      l2: 'No way to run outside code.',
      l3: '“Significantly lower” risk.',
    },
  },
  milestones: {
    report: '1 June 2017: Intel, AMD and ARM warned',
    public: '3 January 2018: made public',
    patchfall: '11 January 2018: patching problems',
  },
  measures: {
    os: 'Update the system',
    microcode: 'Update firmware',
    browser: 'Update the browser',
    isolate: 'Isolate workloads',
    patchtest: 'Test before deploying',
    hardware: 'Hardware redesign',
  },
  ending: {
    stats: {
      variants: {
        value: '{{n, number}}',
        label: 'main variants (CERT)',
      },
      teams: {
        value: '≥{{n, number}}',
        label: 'teams that found it independently',
      },
      months: {
        value: '~{{n, number}}',
        label: 'months between warning and disclosure',
      },
      cpu: {
        value: '10–{{n, number}}%',
        label: 'more CPU on one company’s servers (not a benchmark)',
      },
    },
    lessons: {
      design: 'The flaw was in the processor’s design, not in a program.',
      shared: 'Risk was higher where hardware is shared.',
      unknown: 'Whether they were abused is unknown: it leaves no traces.',
      layers: 'Patches came in layers and with a performance cost.',
    },
    protections: {
      os: 'Update the operating system.',
      microcode: 'Update firmware.',
      browser: 'Update the browser.',
      isolate: 'Isolate workloads of different trust.',
      patchtest: 'Test patches before deploying.',
      hardware: 'Expect redesigns in future generations.',
    },
  },
};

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
    disclosure: {
      title: 'Seven months of secrecy',
      narration:
        'Project Zero warned Intel, AMD and ARM on the first of June two thousand and seventeen. The flaws became public on the third of January two thousand and eighteen. Some vendors learned at the same time as the public.',
      note: 'Project Zero and CERT. The reason the planned date was different was not read.',
      heading: 'A half-coordinated disclosure',
      body: 'Some vendors learned at the same time as the public.',
      technical:
        'Project Zero: “We reported this issue to Intel, AMD and ARM on 2017-06-01”. CERT: public date 2018-01-03. Malwarebytes: Amazon and Microsoft had early access, but other providers learned “at the same time as the disclosure on January 3”.',
      defense: 'Apply the patches released by your system’s maker.',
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
    wild: {
      title: 'Was it really used?',
      narration:
        'Researchers acknowledged they did not know whether they had been used in real attacks, and that they would probably leave no trace in traditional logs. A lack of evidence of use is not proof it was not used.',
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
        'The response came in layers: operating system changes, processor microcode updates and browser adjustments. Each variant calls for a different mitigation.',
      note: 'CERT, spectreattack.com and Malwarebytes.',
      heading: 'No single fix',
      body: 'Each variant calls for a different mitigation.',
      technical:
        'spectreattack.com: against Meltdown, KPTI on Linux and patches for Windows and OS X. CERT: the software mitigation for variant 2 requires microcode updates; variant 1, compiler and browser changes. Malwarebytes: Firefox 57.0.4 reduced the timer’s precision.',
      defense: 'Update operating system, firmware and browser.',
    },
    cost: {
      title: 'The price of patches',
      narration:
        'The patches cost performance, though how much depends on the machine and use. There were problems too: some AMD computers stopped booting after an update. The deep fix requires changing hardware design.',
      note: 'CERT and Malwarebytes. Explanatory console. The figure comes from one company’s servers.',
      heading: 'Security at a cost',
      body: 'The deep fix requires changing hardware design.',
      technical:
        'CERT: in many cases, the software fixes will have “a negative effect on system performance”. Malwarebytes: “a 10 to 15 percent increase of CPU usage” on its own servers, “not a benchmark”. After a Microsoft patch, AMD users reported unbootable machines; Microsoft stopped delivering it.',
      defense: 'Test updates in a controlled environment when managing many machines.',
    },
    risk: {
      title: 'Where it matters most',
      narration:
        'The risk was higher on shared systems, such as the cloud, and on machines used to browse arbitrary sites. It was lower on single-user machines where no outsider can run code. The separation between programs is what the flaw called into question.',
      note: 'CERT.',
      heading: 'Sharing a processor is sharing risk',
      body: 'The separation between programs is what the flaw called into question.',
      technical:
        'CERT: higher risk on “multi-user and multi-tenant systems” and “systems used to browse arbitrary web sites”; single-user systems with no way for an attacker to run code locally “face significantly lower risk”.',
      defense: 'In shared environments, isolate workloads of different trust.',
    },
    after: {
      title: 'A family that keeps growing',
      narration:
        'Spectre opened a line of research that is still active. Current Linux documentation warns there is no guarantee all variant-one vectors are covered. Other related variants were discovered later.',
      note: 'Linux kernel documentation (current version). Explanatory console.',
      heading: 'A problem that does not close',
      body: 'Other related variants were discovered later.',
      technical:
        'kernel.org documentation (current): “there is no guarantee that all possible attack vectors for Spectre variant 1 are covered”. It lists a later CVE (CVE-2019-1125), added after 2018.',
      defense: 'Keep firmware and system current, not just in 2018.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Update system, firmware and browser, isolate workloads in shared environments, test patches before deploying and wait for hardware redesigns. CERT and the discoverers insist on updating; hardware redesign will come in future generations.',
      heading: 'What the sources recommend',
      body: 'CERT and the discoverers insist on updating; hardware redesign will come in future generations.',
      technical:
        'CERT and spectreattack.com: apply operating system, microcode and application updates. Malwarebytes: “we may expect some hardware change in future generations, but there’s no easy, quick fix for now”.',
      defense: 'Check that your machines’ firmware gets updated.',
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
    graz: 'Graz (Austria)',
    california: 'California (USA)',
  },
  cards: {
    names: {
      kicker: 'Meltdown and Spectre',
      main: '3 variants',
      caption: 'CVE-2017-5753, -5715 and -5754.',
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

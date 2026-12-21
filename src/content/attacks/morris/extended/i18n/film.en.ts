/** Texts for the extended version of the Morris worm. */
export const filmEn = {
  title: 'Morris worm, in depth',
  subtitle: 'The full story of the first worm that spread by itself across the internet',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: the sentence and costs come from a secondary source and are flagged as such. The images are diagrams; there is no code or reproducible detail.',
  steps: {
    night: {
      title: '2 November 1988',
      narration:
        'The second of November nineteen eighty-eight. On a network of universities and laboratories, someone releases a program that copies itself. Within hours, thousands of computers stop responding. Nobody knows what is happening, nor is there anywhere to call. This is the story of the Morris worm, the first to spread by itself across the internet.',
      heading: 'A night without precedent',
      body: 'Before that night, the word “worm” was hardly used outside laboratories.',
    },
    size: {
      title: 'The internet in 1988',
      narration:
        'In nineteen eighty-eight the internet was a network of about sixty thousand computers at universities, laboratories and agencies, spread over more than five hundred networks. It worked mostly on mutual trust. Those who used it knew each other, and machines trusted one another.',
      heading: 'A small, trusting network',
      body: 'Nobody designed it thinking it could be attacked from inside.',
      technical:
        'According to the GAO, the internet connected more than 60,000 computers and more than 500 networks.',
      defense: 'A system built on trust needs clear limits for when that trust fails.',
    },
    trust: {
      title: 'Nobody in charge',
      narration:
        'No body was responsible for the global management of the network. Security depended on each site: on which services it left open, how it looked after its passwords and how quickly it installed fixes. While all went well, that freedom was a virtue. When the worm came, it became a problem.',
      heading: 'Freedom without owners',
      body: 'An uncoordinated network works until it needs to be coordinated.',
      technical:
        'The GAO stresses that no body was responsible for managing the internet as a whole.',
      defense: 'Define who answers for each system before it is needed.',
    },
    student: {
      title: 'An experiment',
      narration:
        'Robert Morris, a graduate student at Cornell, writes a program that copies itself from one computer to another. It was a program that, once released, would advance across the network with nobody’s help. Conceived as an experiment, it got out of control. It was the first to use networks to spread itself to vulnerable systems.',
      note: 'Described as an experimental, self-replicating and self-propagating program (Kehoe).',
      heading: 'An idea with an oversight',
      body: 'A program that copies itself needs no ill intent to cause enormous damage: one mistake is enough.',
      technical:
        'The GAO stresses it was the first to use networks to propagate itself, unlike the viruses of the day, which attacked personal computers.',
      defense: 'Always test anything that replicates in isolated environments.',
    },
    release: {
      title: 'Releasing it from elsewhere',
      narration:
        'On the second of November nineteen eighty-eight he launches it from a computer at MIT, so it is said, so it would not be known it came from Cornell. Launching it from another university made it harder to know where it came from. Even so, they ended up identifying him.',
      note: 'Per the text by Kehoe hosted by MIT; secondary source.',
      heading: 'Hiding the origin',
      body: 'Hiding the origin does not prevent consequences: logs and investigators end up finding it.',
      technical:
        'The source states it was released from MIT “to disguise that the worm came from Cornell”.',
      defense: 'Keep logs: they are the main tool for reconstructing who did what.',
    },
    doors: {
      title: 'Three doors',
      narration:
        'It entered through two flaws in widely used programs and through weak passwords, three doors that many machines left open. It did not need to invent anything: it took advantage of existing errors and careless habits with passwords. How they were exploited is not explained here: what matters is that they were already there.',
      note: 'High-level illustrative diagram, with no detail on how they were exploited.',
      heading: 'What was already wrong',
      body: 'The worm did not create the vulnerability: it found it ready-made.',
      technical:
        'The GAO mentions two flaws in system software and weaknesses in security policy, such as lax password management. A secondary source cites email and a user-lookup service.',
      defense: 'Close services you do not use and keep good passwords: they are the easiest doors.',
    },
    spread: {
      title: 'From machine to machine',
      narration:
        'Once inside a computer, it looked for others to copy itself to. Within hours, up to six thousand were infected, out of about sixty thousand: one in ten. Each infected machine became a starting point. It was the internet’s first epidemic.',
      note: 'Figure from the GAO: up to 6,000 of about 60,000 computers.',
      heading: 'The internet’s first epidemic',
      body: 'One in ten machines on the network: a proportion no program had reached before.',
      technical:
        'According to the GAO, within hours it had infected, as reported, up to 6,000 computers.',
      defense: 'In a highly connected network, a local flaw becomes global very quickly: segment.',
    },
    sites: {
      title: 'Who fell',
      narration:
        'By early morning on the third of November, thousands of machines were infected, among them those at Lawrence Livermore, Ames, MIT, Purdue and Cornell itself. The country’s major research centres were among those affected. It was an emergency, and almost nobody knew how to respond.',
      heading: 'Major centres among the victims',
      body: 'It was not an attack on one target, but on anything connected and vulnerable.',
      technical:
        'According to the GAO, by early morning on 3 November thousands of computers were infected, including those at Lawrence Livermore, Ames, MIT, Purdue and Cornell.',
      defense:
        'A written crisis plan avoids improvising when thousands of machines are already down.',
    },
    bug: {
      title: 'The author’s mistake',
      narration:
        'A flaw in the worm itself made it copy more than it should, even onto already infected machines. Many froze. Had it copied more carefully, it might have gone unnoticed. Repeating without brakes, it saturated the machines until they were useless.',
      note: 'Explanatory console: per Kehoe’s text; these are not real commands.',
      heading: 'It became too good',
      body: 'The mistake that made it visible was, paradoxically, the one that limited its stealth.',
      technical:
        'The source says the worm “replicated and reinfected machines faster than expected”; many crashed or became “catatonic”.',
      defense: 'Excess resource use is an alarm signal: monitor load and unusual processes.',
    },
    timeline: {
      title: 'Two days',
      narration:
        'Within a few hours it was already an emergency. Within two days it was eradicated at most sites, thanks above all to university experts. The outbreak was extremely fast: within an hour many sites were already reporting. But nobody was prepared: there was no common procedure nor a place to coordinate the response.',
      note: 'Dates: GAO (June 1989 report).',
      heading: 'From launch to eradication',
      body: 'It was fast compared with what it could have been. And slow for those who lived it.',
      technical:
        'After two days, the worm was eradicated at most places, mainly through the work of university experts.',
      defense: 'Rehearse the response before it happens: who warns, whom and how.',
    },
    clogged: {
      title: 'Warning was impossible',
      narration:
        'Experts tried to warn their colleagues, but connections were saturated. A message from Harvard did not arrive until it was too late. The very channel needed to warn was choked by the worm. With no alternative route, information was delayed.',
      note: 'Illustrative diagram; episode told by Kehoe (a warning from Harvard).',
      heading: 'The network, collapsed by the attack',
      body: 'A network in an emergency cannot be the only channel for handling the emergency.',
      technical:
        'The GAO cites problems communicating information about the virus, coordinating the response and distributing the fixes.',
      defense:
        'Have an alternative channel, outside the affected network, to coordinate an emergency.',
    },
    cure: {
      title: 'University experts',
      narration:
        'Groups at Berkeley and Purdue analyse the program and publish ways to stop it. The first arrives about twelve hours later. Students and researchers worked against the clock to understand the program and shared their findings so every site could defend itself. An improvised response, but an effective one.',
      note: 'Per Kehoe and the GAO; sources that attribute eradication to university experts.',
      heading: 'An improvised but effective response',
      body: 'Analyse, publish and apply: the basic cycle of any response, done here by hand and in a rush.',
      technical:
        'The source states that Berkeley’s measures arrived “after about twelve hours” and that Purdue published a second method.',
      defense: 'Sharing what you discover promptly lets others protect their systems.',
    },
    damage: {
      title: 'Real damage, without destruction',
      narration:
        'According to the GAO, there was no permanent damage: the cost was processing time and staff time. No data was destroyed. Even so, thousands of machines stopped for days and many people had to spend hours cleaning them. But a few changes could have made it worse.',
      note: 'Explanatory console; figures from the GAO and Kehoe.',
      heading: 'A warning, not a catastrophe',
      body: 'That nothing was destroyed this time does not mean it could not have been.',
      technical:
        'The GAO indicates the main effects were lost processing and staff time, and that a few changes could have caused widespread damage.',
      defense: 'Always consider what would have happened had the attacker wanted to destroy.',
    },
    cost: {
      title: 'How much it cost',
      narration:
        'Kehoe cites costs per installation of between two hundred and more than fifty-three thousand dollars. It is an enormous range, and reflects that each site lived it differently: it depends on how many machines it had, how long it took to recover and what it chose to report. There is no reliable total.',
      note: 'Secondary source: Kehoe’s text hosted by MIT.',
      heading: 'A range, not a figure',
      body: 'When the range is this wide, the honest thing is to show the range.',
      technical:
        'Kehoe cites costs per installation of between $200 and more than $53,000. Secondary source.',
    },
    trial: {
      title: 'A trial without precedent',
      narration:
        'Morris was convicted of violating the federal computer fraud and abuse law: three years of probation, four hundred hours of service and a fine. In nineteen eighty-nine the GAO warned that no federal law specifically addressed this kind of incident, and that others had to be applied.',
      note: 'Sentence per Kehoe’s text (secondary source); the court ruling could not be read.',
      heading: 'The law lagged behind',
      body: 'It was a new case and the law had to adapt as it went.',
      technical:
        'Kehoe states he was convicted, with three years of probation, 400 hours of community service, a fine of $10,050 and the costs of his supervision.',
      defense: 'A clear law helps pursue these cases, but prevention remains the most effective.',
    },
    sentence: {
      title: 'The sentence and the appeal',
      narration:
        'The sentence was three years of probation, four hundred hours of community service, a fine of ten thousand and fifty dollars and the costs of his supervision. The appeal was filed in December nineteen ninety and rejected the following March. All this comes from a secondary source: the court ruling could not be read.',
      note: 'Secondary source: Kehoe’s text hosted by MIT.',
      heading: 'What is recorded and what is not',
      body: 'Second-hand data deserves to be treated as such, even if plausible.',
      technical: 'The court ruling, Spafford’s analysis and the FBI files could not be read.',
    },
    response: {
      title: 'Incident response is born',
      narration:
        'After the incident, computer emergency response centres are created, such as Carnegie Mellon’s CERT, to coordinate future crises. One of the lessons was that someone had to coordinate. Those centres receive warnings, analyse and alert others. The GAO also recommended creating an internet security coordination point; that recommendation is today listed as closed without being implemented.',
      note: 'GAO and SEI: the CERT/CC has operated since 1988; the GAO proposed a coordination point.',
      heading: 'A place to call',
      body: 'Coordination went from being improvised to institutionalized.',
      technical:
        'The GAO recommended creating an internet security coordination point; the recommendation is today listed as closed without implementation. Response centres were created, among them the CERT/CC.',
      defense: 'Keep an incident-response contact at hand before you need it.',
    },
    patches: {
      title: 'Patches that are not installed',
      narration:
        'The GAO observed that vendors sometimes take a long time to fix flaws and that, even with the fix, many sites do not install it. In later intrusions, attackers got in through known flaws: in one case the vendor had not delivered the fix; in another, nobody had installed it. The same problem, decades before it seemed new.',
      note: 'Illustrative diagram of the GAO’s conclusion on later intrusions.',
      heading: 'The same problem, again and again',
      body: 'Fixing and applying the fix are two separate jobs, and the second often goes undone.',
      technical:
        'The GAO highlights problems developing, distributing and installing fixes. And that some sites paid little attention to security, for example with passwords.',
      defense: 'Update with discipline: an uninstalled fix protects nobody.',
    },
    lessons: {
      title: 'What 1988 taught',
      narration:
        'The Morris worm left four lessons. A program that copies itself can cause great damage unintentionally. An uninstalled fix protects nobody. In an emergency, someone has to coordinate. And the law came after the incident, not before. Much of what it taught is still true today.',
      heading: 'Defence in layers',
      body: 'Patching, looking after passwords, having a plan and an alternative channel: four simple layers.',
      defense: 'Start by reviewing which services you have open that nobody uses.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Updating, good passwords, closing services you do not use and having a plan and an alternative channel for emergencies limit the damage of a worm. Much of what the Morris worm taught is still true: what is not updated, what is left open and what is not watched is where the next one gets in.',
      heading: 'What 1988 taught',
      body: 'The technology has changed a great deal; the habits that protect, hardly at all.',
      technical:
        'Patches, strong passwords, minimal services, a response team, out-of-band communication and monitoring of load and processes.',
      defense: 'Check today which services you have open that nobody uses.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    plan: 'Meant to copy itself carefully from one computer to another',
    again: 'But it also copies onto machines already infected',
    copies: 'Each machine piles up copies until it saturates',
    frozen: 'Many freeze or become “catatonic”',
    nodata: 'No data was destroyed, per the GAO',
    time: 'Loss of processing time and staff time',
    cost: 'From $200 to over $53,000 per installation',
    worse: 'A few changes could have caused much more',
    nolaw: '1989: no federal law specifically covers this case',
    convicted: 'Morris, convicted under the computer fraud and abuse law',
    sentence: '3 years of probation, 400 hours of service and a fine',
    appeal: 'Appeal filed in December 1990; rejected in March',
  },
  milestones: {
    release: '2 November: the worm is released',
    thousands: 'Early morning: thousands of machines infected',
    eradicated: 'Eradicated at most sites',
  },
  measures: {
    patch: 'Install the fixes',
    passwords: 'Use strong passwords',
    services: 'Close unused services',
    response: 'Have a response team',
    channel: 'Have an alternative warning channel',
    monitor: 'Watch load and unusual processes',
  },
  grid: {
    infected: {
      title: 'Up to 6,000 of about 60,000 computers (10 %, per the GAO)',
      ok: 'Not infected',
      infected: 'Infected',
    },
  },
  inbox: {
    title: 'Mail of the era (illustrative)',
    harvard: {
      from: 'Harvard',
      subject: 'Warning about the worm',
      preview: 'Stuck on a saturated network: it did not arrive until too late (per Kehoe).',
    },
    berkeley: {
      from: 'Berkeley',
      subject: 'How to stop it',
      preview: 'The measures arrived after about twelve hours (per Kehoe).',
    },
    purdue: {
      from: 'Purdue',
      subject: 'A second method',
      preview: 'Another university group publishes an alternative way to halt it (per Kehoe).',
    },
  },
  layers: {
    mailsvc: {
      name: 'A mail service',
      desc: 'A secondary source cites it as one of the routes.',
    },
    userinfo: {
      name: 'User lookup',
      desc: 'Another widely used service.',
    },
    weakpw: {
      name: 'Weak passwords',
      desc: 'The GAO points to lax password management.',
    },
    patchit: {
      name: 'Patch',
      desc: 'Install fixes as they come out.',
    },
    passit: {
      name: 'Passwords',
      desc: 'Strong and not reused.',
    },
    planit: {
      name: 'A plan',
      desc: 'Who warns, whom and how.',
    },
    channelit: {
      name: 'An alternative channel',
      desc: 'Outside the affected network.',
    },
  },
  flow: {
    author: {
      name: 'A student',
      desc: 'Robert Morris, from Cornell.',
    },
    program: {
      name: 'A program',
      desc: 'Experimental, self-replicating and self-propagating.',
    },
    network: {
      name: 'The network',
      desc: 'About 60,000 computers, lots of trust.',
    },
    analyse: {
      name: 'Analyse',
      desc: 'Berkeley and Purdue study the program.',
    },
    publish: {
      name: 'Publish',
      desc: 'They share ways to stop it.',
    },
    apply: {
      name: 'Apply',
      desc: 'Each site defends itself.',
    },
    worm: {
      name: 'The 1988 incident',
      desc: 'A crisis nobody knew how to coordinate.',
    },
    cert: {
      name: 'Response centres',
      desc: 'They are created, like Carnegie Mellon’s CERT.',
    },
    future: {
      name: 'Future crises',
      desc: 'They now have someone to coordinate them.',
    },
  },
  docs: {
    nobody: {
      title: 'Nobody in charge',
      stamp: 'GAO',
      l1: 'No body managed the network as a whole.',
      l2: 'More than 60,000 computers in more than 500 networks.',
      l3: 'Security depended on each site.',
    },
    eachsite: {
      title: 'Each site on its own',
      stamp: 'Risk',
      l1: 'Which services it left open.',
      l2: 'How it looked after its passwords.',
      l3: 'How fast it installed fixes.',
    },
    names: {
      title: 'Affected sites',
      stamp: 'GAO',
      l1: 'Lawrence Livermore.',
      l2: 'Ames and MIT.',
      l3: 'Purdue and Cornell itself.',
      l4: 'Thousands of machines by early morning of 3 November.',
    },
    morning: {
      title: 'An emergency with no plan',
      stamp: '3 November',
      l1: 'The outbreak was extremely fast.',
      l2: 'Within an hour many sites were already reporting.',
      l3: 'There was no common response procedure.',
    },
    terms: {
      title: 'The conviction',
      stamp: 'Kehoe',
      l1: 'Three years of probation.',
      l2: '400 hours of community service.',
      l3: 'A $10,050 fine and supervision costs.',
    },
    appeal: {
      title: 'The appeal',
      stamp: 'Secondary source',
      l1: 'Filed in December 1990.',
      l2: 'Rejected the following March.',
      l3: 'The court ruling could not be read.',
    },
    vendors: {
      title: 'Vendors',
      stamp: 'GAO',
      l1: 'Sometimes slow to fix flaws.',
      l2: 'In a later case, the fix had not been delivered.',
      l3: 'Problems developing and distributing fixes.',
    },
    sitesnotpatch: {
      title: 'Sites',
      stamp: 'GAO',
      l1: 'Even with a fix, many do not install it.',
      l2: 'In another case, nobody had installed it.',
      l3: 'Some neglected security, for example passwords.',
    },
  },
  cards: {
    night: {
      kicker: 'Night of 2–3 November',
      main: '1988',
      caption: 'Thousands of computers stop responding. Nobody knows whom to call.',
    },
    size: {
      kicker: 'The internet in 1988, per the GAO',
      main: '60,000',
      caption:
        'Connected computers, in more than 500 networks. Nobody managed the whole: security depended on each site.',
    },
    mit: {
      kicker: '2 November 1988',
      main: 'From MIT',
      caption:
        'According to Kehoe’s text (secondary source), it was released from there “to disguise that the worm came from Cornell”.',
    },
    cost: {
      kicker: 'Costs per installation (Kehoe)',
      main: '$200–53,000',
      caption: 'An enormous range: each site lived it differently. There is no reliable total.',
    },
  },
  ending: {
    stats: {
      computers: {
        value: '~{{n, number}}',
        label: 'computers connected to the internet (GAO)',
      },
      infected: {
        value: 'up to {{n, number}}',
        label: 'computers infected within hours (GAO)',
      },
      days: {
        value: '{{n, number}}',
        label: 'days until eradicated at most sites',
      },
      hours: {
        value: '{{n, number}}',
        label: 'hours of community service in the sentence',
      },
    },
    lessons: {
      first: 'A program that copies itself can cause great damage unintentionally.',
      patches: 'An uninstalled fix protects nobody.',
      coordination: 'In an emergency, someone must coordinate.',
      law: 'The law came after the incident, not before.',
    },
    protections: {
      patch: 'Install security fixes as soon as they come out.',
      passwords: 'Use long passwords and do not reuse them.',
      services: 'Close services nobody needs.',
      response: 'Define an incident-response team and contact.',
      channel: 'Have an alternative channel to coordinate.',
      monitor: 'Watch load and processes you do not recognize.',
    },
  },
};

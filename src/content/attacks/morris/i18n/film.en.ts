/** Texts of the Morris worm cinematic. */
export const filmEn = {
  title: 'Morris worm',
  subtitle: 'The first worm that spread by itself across the internet',
  intro:
    'Educational re-enactment based on the sources listed at the end. Screens are simulated, timings are compressed and no reproducible technical detail is shown.',
  steps: {
    network: {
      title: 'The internet in 1988',
      narration:
        'In 1988 the internet was a network of about sixty thousand computers at universities, labs and agencies. It ran mostly on mutual trust.',
      heading: 'A small, trusting network',
      body: 'Its users knew each other, and machines trusted one another. Nobody designed it expecting an attack from the inside.',
      technical:
        'According to the GAO, the internet connected more than 60,000 computers and over 500 networks. No body was responsible for managing it as a whole: security rested with each site.',
      defense: 'A system built on trust needs clear limits for when that trust fails.',
    },
    student: {
      title: 'An experiment',
      narration:
        'Robert Morris, a graduate student at Cornell, writes a program that copies itself from one computer to another.',
      note: 'Described as an experimental, self-replicating, self-propagating program (Kehoe).',
      heading: 'An idea with an oversight',
      body: 'It was a program that, once loose, would move across the network without anyone’s help. Meant as an experiment, it got out of control.',
      technical:
        'The GAO stresses it was the first to use networks to spread by itself to vulnerable systems, unlike the viruses of the day, which attacked personal computers.',
      defense:
        'A self-copying program needs no ill intent to cause huge damage: a single bug is enough.',
    },
    release: {
      title: 'Releasing it from elsewhere',
      narration:
        'On 2 November 1988 he launches it from a computer at MIT, so it would not be known to come from Cornell.',
      note: 'According to Kehoe’s text hosted by MIT; a secondary source.',
      heading: 'Hiding the origin',
      body: 'Launching it from another university made it harder to tell where it came from. Even so, it was eventually traced.',
      technical:
        'The source says it was released from MIT “to disguise the fact that the worm came from Cornell”. From there it began copying itself across the network.',
      defense:
        'Hiding the origin does not avoid the consequences: logs and investigators find it in the end.',
    },
    doors: {
      title: 'Three doors',
      narration:
        'It got in through two flaws in widely used programs and through weak passwords, three doors that many machines left open.',
      note: 'High-level illustrative diagram, with no details of how they were used.',
      heading: 'What was already wrong',
      body: 'It did not need to invent anything: it used existing mistakes and careless habits with passwords.',
      technical:
        'The GAO speaks of two holes in system software and weaknesses in security policy, such as lax password management. A secondary source names mail and a user-lookup service.',
      defense:
        'Close the services you do not use and keep good passwords: they are the easiest doors.',
    },
    spread: {
      title: 'From machine to machine',
      narration:
        'Once inside a computer, it looked for others to copy itself to. Within hours, up to six thousand were infected.',
      note: 'GAO figure: up to 6,000 of about 60,000 computers.',
      heading: 'The internet’s first epidemic',
      body: 'Every infected machine became a new starting point. The country’s major research centres were among those hit.',
      technical:
        'According to the GAO, within hours it had reportedly infected up to 6,000 computers; by early morning on 3 November thousands were infected, including Lawrence Livermore, Ames, MIT, Purdue and Cornell.',
      defense: 'On a highly connected network, a local flaw becomes global very fast: segment.',
    },
    bug: {
      title: 'The author’s mistake',
      narration:
        'A bug in the worm itself made it copy more than intended, even onto machines already infected. Many crashed.',
      note: 'Explanatory console: per Kehoe’s text; these are not real commands.',
      heading: 'It became too good',
      body: 'Had it copied itself more carefully, it might have gone unnoticed. Repeating without restraint, it overloaded machines until they were useless.',
      technical:
        'The source says the worm “replicated and reinfected machines faster than expected”; many crashed or became “catatonic”.',
      defense: 'Excess resource use is an alarm signal: monitor load and odd processes.',
    },
    timeline: {
      title: 'Two days',
      narration:
        'Within hours it was an emergency. After two days it was eradicated at most sites, thanks to university experts.',
      note: 'Dates: GAO (June 1989 report).',
      heading: 'From launch to eradication',
      body: 'Nobody was ready for an emergency like this: there was no common procedure and no place to coordinate the response.',
      technical:
        'The GAO notes the onset was extremely swift: within an hour it was reported at many sites. After two days it was eradicated at most sites, largely through university experts’ work.',
      defense: 'Rehearse the response before it happens: who reports, to whom, and how.',
    },
    clogged: {
      title: 'Warning people was impossible',
      narration:
        'Experts tried to warn their colleagues, but the connections were clogged. One message did not get through until it was too late.',
      note: 'Illustrative diagram; episode told by Kehoe (a warning from Harvard).',
      heading: 'The network, choked by the attack',
      body: 'The very channel needed to warn people was choked by the worm. Without an alternative route, information was slow.',
      technical:
        'The GAO cites problems communicating information about the virus, coordinating the response and distributing fixes. A message from Harvard, per Kehoe, did not get through until too late.',
      defense:
        'Keep an alternative channel, outside the affected network, to coordinate an emergency.',
    },
    cure: {
      title: 'University experts',
      narration:
        'Groups at Berkeley and Purdue analyse the program and publish ways to stop it. The first arrives about twelve hours later.',
      note: 'According to Kehoe and the GAO; sources that credit university experts for the eradication.',
      heading: 'An improvised but effective response',
      body: 'Students and researchers worked against the clock to understand the program. They shared their findings so each site could defend itself.',
      technical:
        'The source says Berkeley’s measures came “after about twelve hours” and that Purdue published a second method. The GAO credits the eradication largely to university experts.',
      defense: 'Sharing what you discover early lets others protect their systems.',
    },
    damage: {
      title: 'Real harm, no destruction',
      narration:
        'According to the GAO, there was no permanent damage: the cost was processing time and staff time. But a few changes could have made it worse.',
      note: 'Explanatory console; figures from the GAO and Kehoe.',
      heading: 'A warning, not a catastrophe',
      body: 'No data was destroyed. Even so, thousands of machines were down for days and many people spent hours cleaning them up.',
      technical:
        'The GAO says the main effects were lost processing and staff time, and that a few changes could have caused widespread damage. Kehoe cites costs per installation of $200 to over $53,000.',
      defense: 'That nothing was destroyed this time does not mean it could not happen.',
    },
    trial: {
      title: 'A trial without precedent',
      narration:
        'Morris was convicted of violating the federal computer fraud and abuse law: three years of probation, 400 hours of community service and a fine.',
      note: 'Sentence per Kehoe’s text (secondary source); the court ruling could not be read.',
      heading: 'The law was behind',
      body: 'In 1989 the GAO warned that no federal law specifically covered this kind of incident, and that other laws had to be applied.',
      technical:
        'Kehoe states he was convicted and sentenced to three years of probation, 400 hours of community service, a $10,050 fine and the costs of his supervision. The appeal was filed in December 1990 and rejected the following March.',
      defense:
        'A clear law helps prosecute such cases, but prevention is still the most effective.',
    },
    response: {
      title: 'Incident response is born',
      narration:
        'After the incident, computer emergency response centres are created, such as Carnegie Mellon’s CERT, to coordinate future crises.',
      note: 'GAO and SEI: CERT/CC has operated since 1988; the GAO proposed a coordination point.',
      heading: 'A place to call',
      body: 'One lesson was that someone had to coordinate. Those centres receive reports, analyse and warn the others.',
      technical:
        'The GAO recommended creating an internet security focal point; the recommendation is now listed as closed, not implemented. Response centres were created, including CERT/CC.',
      defense: 'Have an incident-response contact on hand before you need one.',
    },
    patches: {
      title: 'Patches that never get installed',
      narration:
        'The GAO observed that vendors are sometimes slow to fix flaws and that, even with a fix, many sites do not install it.',
      note: 'Illustrative diagram of the GAO’s conclusion about later intrusions.',
      heading: 'The same problem, decades on',
      body: 'In later intrusions, attackers got in through known flaws: in one case the vendor had not supplied the fix; in another, nobody had installed it.',
      technical:
        'The GAO highlights problems developing, distributing and installing fixes. And that some sites paid little attention to security, for example with passwords.',
      defense: 'Update with discipline: a fix that is not installed protects nobody.',
    },
    defense: {
      title: 'How the risk is reduced',
      narration:
        'Updating, good passwords, closing services you do not use and having a plan and an alternative channel for emergencies limit the damage of a worm.',
      heading: 'What 1988 taught',
      body: 'Much of what the Morris worm taught is still true: what is not updated, what is left open and what is not watched is where the next one gets in.',
      technical:
        'Patches, strong passwords, minimal services, a response team, out-of-band communication and monitoring of load and processes.',
      defense: 'Check today which services you have open that nobody uses.',
    },
  },
  nodes: {
    student: 'Student',
    program: 'Experimental program',
    goal: 'The network',
    worm: 'Worm',
    mailservice: 'Mail service',
    userinfo: 'User lookup',
    passwords: 'Weak passwords',
    host: 'Infected machine',
    berkeley: 'Berkeley',
    purdue: 'Purdue',
    fix: 'Fix',
    sites: 'Affected sites',
    vendor: 'Vendor',
    site: 'Site not updated',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    plan: 'Meant to copy itself carefully from one computer to another',
    again: 'But it also copies onto machines already infected',
    copies: 'Each machine piles up copies until it chokes',
    frozen: 'Many crash or become “catatonic”',
    nodata: 'No data was destroyed, according to the GAO',
    time: 'Lost processing time and staff time',
    cost: '$200 to over $53,000 per installation',
    worse: 'A few changes could have caused far more',
    nolaw: '1989: no federal law specifically covers this case',
    convicted: 'Morris, convicted under the computer fraud and abuse law',
    sentence: '3 years of probation, 400 hours of service and a fine',
    appeal: 'Appeal filed December 1990; rejected in March',
  },
  milestones: {
    release: '2 November: the worm is released',
    thousands: 'Early morning: thousands of machines infected',
    eradicated: 'Eradicated at most sites',
  },
  measures: {
    patch: 'Install fixes',
    passwords: 'Use strong passwords',
    services: 'Close unused services',
    response: 'Have a response team',
    channel: 'Have an alternative alert channel',
    monitor: 'Watch load and odd processes',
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
        label: 'days to eradicate it at most sites',
      },
      hours: {
        value: '{{n, number}}',
        label: 'hours of community service in the sentence',
      },
    },
    lessons: {
      first: 'A self-copying program can do great harm without meaning to.',
      patches: 'A fix that is not installed protects nobody.',
      coordination: 'In an emergency, someone has to coordinate.',
      law: 'The law came after the incident, not before.',
    },
    protections: {
      patch: 'Install security fixes as soon as they are out.',
      passwords: 'Use long passwords and do not reuse them.',
      services: 'Close services nobody needs.',
      response: 'Define an incident-response team and contact.',
      channel: 'Keep an alternative channel to coordinate.',
      monitor: 'Watch load and processes you do not recognise.',
    },
  },
  cards: {
    size: {
      kicker: 'The internet in 1988, per the GAO',
      main: '60,000',
      caption:
        'Connected computers, on more than 500 networks. Nobody managed the whole: security depended on each site.',
    },
    mit: {
      kicker: '2 November 1988',
      main: 'From MIT',
      caption:
        'Per Kehoe’s text (a secondary source), it was released from there “to disguise that the worm came from Cornell”.',
    },
  },
  grid: {
    infected: {
      title: 'Up to 6,000 of about 60,000 computers (10%, per the GAO)',
      ok: 'Not infected',
      infected: 'Infected',
    },
  },
  inbox: {
    title: 'Mail of the era (illustrative)',
    harvard: {
      from: 'Harvard',
      subject: 'Warning about the worm',
      preview: 'Stuck in a saturated network: it did not arrive until it was too late (per Kehoe).',
    },
    berkeley: {
      from: 'Berkeley',
      subject: 'How to stop it',
      preview: 'The measures arrived after about twelve hours (per Kehoe).',
    },
  },
  flow: {
    worm: {
      name: 'The 1988 incident',
      desc: 'A crisis nobody knew how to coordinate.',
    },
    cert: {
      name: 'Response centres',
      desc: 'They are created, such as CERT at Carnegie Mellon.',
    },
    future: {
      name: 'Future crises',
      desc: 'They now have someone to coordinate them.',
    },
  },
};

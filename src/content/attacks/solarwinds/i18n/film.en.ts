/** Texts of the SolarWinds cinematic. */
export const filmEn = {
  title: 'SolarWinds',
  subtitle: 'The trusted update that carried an intruder',
  intro:
    'Educational re-enactment based on the sources listed at the end. Screens are simulated, timings are compressed and no reproducible technical detail is shown.',
  steps: {
    trust: {
      title: 'A trusted update',
      narration:
        'Companies install their suppliers’ updates without hesitation. It is what they are expected to do, and what this attack took advantage of.',
      heading: 'Trust is part of the job',
      body: 'A program from the official supplier gets installed with elevated permissions and almost nobody checks it. If the source is trusted, the rest looks trusted too.',
      technical:
        'It is called a supply-chain attack: instead of breaking into each victim, the attacker compromises something they all already agree to install.',
      defense:
        'Updating is still necessary; what changes is that you must also watch where it comes from.',
    },
    orion: {
      title: 'Orion, the network’s watchman',
      narration:
        'Orion, from the company SolarWinds, supervises entire networks. To do so it needs to see and reach almost everything inside.',
      note: 'Simplified diagram of what monitoring software does.',
      heading: 'The software with the most keys',
      body: 'A network management program talks to routers, servers and computers. Whoever controls it inherits that visibility and those permissions.',
      technical:
        'By their function, these tools hold credentials and are granted broad access. That makes them a very valuable target.',
      defense: 'Treat administration tools as critical systems: minimal, closely watched access.',
    },
    access: {
      title: 'Someone was already inside',
      narration:
        'An intruder gains access to the environment where SolarWinds builds its software. According to the company, they had been there for months unnoticed.',
      note: 'SolarWinds admits it does not know exactly when or how they got in.',
      heading: 'The factory, not the product',
      body: 'The goal was not to attack customers one by one, but to reach the point where the program everyone would later receive is compiled.',
      technical:
        'SolarWinds says the actor had persistent access for at least nine months before its October 2019 test run, and that it does not know precisely when or how they first got in.',
      defense:
        'Protect the development environment as if it were production: it is part of the product.',
    },
    test: {
      title: 'A test, then the packages',
      narration:
        'In October 2019 the attackers run a test. Between March and June 2020, Orion releases go out already modified.',
      note: 'Dates according to SolarWinds and FireEye.',
      heading: 'Months of patience',
      body: 'They first rehearsed their ability to modify the program without breaking it. Only then did the releases arrive that would end up in thousands of networks.',
      technical:
        'SolarWinds places the test in October 2019 and the injection in releases published between March and June 2020. On 8 December FireEye announced it had suffered an intrusion.',
      defense:
        'The later something is detected, the more sure the attacker is of having succeeded.',
    },
    build: {
      title: 'Changing the program as it is built',
      narration:
        'One piece of the attack watches for when Orion is compiled and swaps a file only during that process, to leave no trace and break nothing.',
      note: 'Explanatory console: per CrowdStrike’s analysis, no code details.',
      heading: 'Invisible to a reviewer',
      body: 'If the change lives only while the program is being built, anyone reviewing the source code afterwards sees nothing odd. The final product, however, comes out modified.',
      technical:
        'CrowdStrike called this piece SUNSPOT and describes it as an implant in the build process that inserts the SUNBURST backdoor, with safeguards so builds do not fail.',
      defense:
        'Reproducible builds and checking the output against reviewed code make this kind of change harder.',
    },
    update: {
      title: 'Up to 18,000 downloads',
      narration:
        'The modified version travels through the official update channel. Up to 18,000 customers could have downloaded it.',
      note: 'SolarWinds clarifies that 18,000 is the maximum number of downloads, not of those affected.',
      heading: 'Carrying the supplier’s seal',
      body: 'To whoever installed it, it was just another update: it came from the usual place and the usual company.',
      technical:
        'SolarWinds explains the figure was wrongly used as a victim count. The affected versions, per CISA, ran from 2019.4 to 2020.2.1 HF1, later narrowed to a few.',
      defense: 'Having a way to know which version runs where shortens your response a lot.',
    },
    sleep: {
      title: 'Waiting before acting',
      narration:
        'Once installed, the program waits twelve to fourteen days before doing anything. After that, it behaves like one more piece of Orion.',
      note: 'Explanatory console: the delay comes from CISA’s analysis.',
      heading: 'Patience to go unnoticed',
      body: 'Waiting stops odd behaviour from coinciding with the update, and makes it harder to link one thing to the other.',
      technical:
        'CISA states the code sets an execution delay of between 288 and 336 hours, 12 to 14 days, from when the file was written.',
      defense: 'Watch behaviour weeks after an update too, not just on the day it is installed.',
    },
    selective: {
      title: 'Choosing whom to enter',
      narration:
        'They did not use every open door. Out of thousands of installations, the attackers chose only a few to go further.',
      note: 'Illustrative diagram: SolarWinds estimates fewer than 100 customers were affected.',
      heading: 'Espionage, not an epidemic',
      body: 'Staying discreet mattered more than numbers. Those who were of no interest were left untouched, which delayed discovery.',
      technical:
        'SolarWinds estimates the number of customers compromised through SUNBURST was fewer than 100, against 18,000 downloads.',
      defense:
        'Not being chosen is not the same as not being exposed: the open door is already the risk.',
    },
    discovery: {
      title: 'A security firm finds it',
      narration:
        'On 8 December 2020, FireEye announces its testing tools were stolen. Five days later, the US government orders Orion disconnected.',
      note: 'Dates: FireEye (8 Dec), CISA and Microsoft (13 Dec), joint statement (16 Dec).',
      heading: 'The alarm comes from outside',
      body: 'Nobody inside the victims detected the attack: a specialist firm uncovered it while investigating its own intrusion.',
      technical:
        'CISA issued its emergency directive 21-01 on 13 December. That day Microsoft said it had found no evidence of a successful attack in its own environment. On 16 December the FBI, CISA and ODNI confirmed it had affected federal government networks.',
      defense:
        'Share what you detect early: one firm’s warning let many others protect themselves.',
    },
    scale: {
      title: 'Agencies and companies',
      narration:
        'In February 2021 the White House sizes it up: about a hundred private companies and nine federal agencies compromised.',
      note: 'Figures from the White House briefing (17 Feb 2021), as reported by the press; the official tally at that time.',
      heading: 'Who fell, and who is unknown',
      body: 'Victims included government bodies and private companies. Many did not make their situation public.',
      technical:
        'Adviser Anne Neuberger said about 18,000 entities had downloaded the update. And that the government had little visibility into private networks.',
      defense:
        'If the warning reaches you through the press, you may already be late: decide how you will learn of these incidents.',
    },
    cleanup: {
      title: 'Disconnect and review',
      narration:
        'CISA orders federal agencies to power down or disconnect machines running Orion. Later the affected versions are narrowed and a fixed one is published.',
      note: 'Explanatory console based on CISA’s emergency directive.',
      heading: 'Cut first, investigate after',
      body: 'With an attacker who has been inside for months, switching off one tool is not enough. You have to find out what it saw, what it reached and what it left behind.',
      technical:
        'Directive 21-01 asked for reports by noon on 14 December. The versions with the backdoor were later narrowed to a few, and 2020.2.1 HF2 was recommended as a minimum, verified by the NSA.',
      defense:
        'Prepare in advance what to do if a critical tool must be shut down: plan and contacts.',
    },
    attribution: {
      title: 'An official attribution',
      narration:
        'In April 2021 the US government attributes the attack to Russia’s foreign intelligence service, the SVR. Russia denies it.',
      note: 'US attribution (CISA, 15 Apr 2021); Russia denies involvement.',
      heading: 'Attributed, not tried',
      body: 'A government states it, and accompanied the accusation with sanctions. No court ruling confirms it, and Russia insists it had no part.',
      technical:
        'CISA updated its report on 15 April 2021 to say the US government attributes the activity to the SVR.',
      defense:
        'For defence, who did it matters less than how they got in: focus on what you can close.',
    },
    verify: {
      title: 'Trust, but verify',
      narration:
        'The lesson is not to stop updating. It is to check what is installed, with what permissions it runs and what it does afterwards.',
      heading: 'A checkpoint',
      body: 'A control between the supplier and your machines, such as segmenting, limiting permissions and watching traffic, turns blind trust into reasonable trust.',
      technical:
        'No single measure stops an attack like this. It is the sum of layers: the compromised tool reaches only as far as it is allowed to.',
      defense: 'Give each tool only the access it needs, and watch what it does with it.',
    },
    defense: {
      title: 'How the risk is reduced',
      narration:
        'Knowing what software you have, segmenting the network, giving minimal permissions and watching what your suppliers’ tools do limits the damage of an attack like this.',
      heading: 'Less blind trust',
      body: 'You cannot fully prevent a supplier from being attacked. You can limit what its software can do inside your network.',
      technical:
        'Software inventory, segmentation, least privilege, monitoring of outbound traffic and security requirements for suppliers.',
      defense: 'Check today which administration tools have more permissions than anyone.',
    },
  },
  nodes: {
    vendor: 'Supplier',
    orion: 'Orion',
    router: 'Router',
    database: 'Database',
    laptop: 'Computer',
    gate: 'Checkpoint',
    client: 'Your network',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    source: 'The reviewed source code looks correct',
    watch: 'A component watches for when Orion is compiled',
    swap: 'It swaps one file only during the build',
    restore: 'It keeps the build from failing and leaves no change behind',
    clean: 'The result: a program different from the reviewed one',
    installed: 'The update installs like any other',
    wait: 'It waits 12 to 14 days before acting',
    normal: 'It starts behaving like one more Orion component',
    quiet: 'Nothing stands out in the following weeks',
    order: '13 December 2020: CISA orders Orion disconnected',
    versions: 'Affected versions: 2019.4 through 2020.2.1 HF1',
    fixed: 'Recommended fixed version: 2020.2.1 HF2 or later',
    rebuild: 'Agencies must report incidents before 14 Dec',
  },
  milestones: {
    trial: 'Attackers’ test run',
    builds: 'Modified releases (March-June)',
    fireeye: 'FireEye announces an intrusion',
    directive: 'CISA orders Orion disconnected',
    statement: 'Joint statement by FBI, CISA and ODNI',
    sanctions: 'US attributes the attack to the SVR',
  },
  measures: {
    inventory: 'Inventory software and versions',
    segment: 'Segment the network',
    privileges: 'Give tools minimal permissions',
    monitor: 'Watch outbound traffic',
    vendors: 'Require security from suppliers',
    build: 'Protect and verify builds',
  },
  ending: {
    stats: {
      downloads: {
        value: '{{n, number}}',
        label: 'possible downloads of the update (maximum)',
      },
      hacked: {
        value: '<{{n, number}}',
        label: 'customers compromised according to SolarWinds',
      },
      agencies: {
        value: '{{n, number}}',
        label: 'federal agencies compromised (official figure)',
      },
      months: {
        value: '{{n, number}}+',
        label: 'months of access before the October 2019 test',
      },
    },
    lessons: {
      trust: 'Trust in a supplier is also an attack surface.',
      vendors: 'What you install is only as safe as the factory that made it.',
      visibility: 'It was found by a firm investigating its own intrusion, not by the victims.',
      selective: 'A discreet attack can be far more damaging than a noisy one.',
    },
    protections: {
      inventory: 'Know which software and versions you run, and where.',
      segment: 'Segment: a compromised tool should not reach everything.',
      privileges: 'Give each tool only the permissions it needs.',
      monitor: 'Watch outbound connections from management servers.',
      vendors: 'Ask suppliers for secure development practices.',
      build: 'Protect the build process and check its output.',
    },
  },
  flow: {
    vendor: {
      name: 'The vendor',
      desc: 'The same company as always.',
    },
    build: {
      name: 'Its build',
      desc: 'Where the program is made.',
    },
    channel: {
      name: 'The official channel',
      desc: 'The usual update site.',
    },
    customer: {
      name: 'The customer',
      desc: 'Installs with elevated permissions and hardly any review.',
    },
  },
  layers: {
    factory: {
      name: 'Where it is built',
      desc: 'The target: the environment where the program is made.',
    },
    product: {
      name: 'The product',
      desc: 'Orion, with the vendor’s seal.',
    },
    customers: {
      name: 'The customers',
      desc: 'They receive whatever leaves the factory.',
    },
  },
  cards: {
    downloads: {
      kicker: 'Downloads, not victims',
      main: '18,000',
      caption:
        'The ceiling on downloads of the modified version. SolarWinds estimates fewer than 100 customers were compromised.',
    },
    toll: {
      kicker: 'White House, 17 February 2021',
      main: '9 + ~100',
      caption:
        'Nine federal agencies and about a hundred private companies compromised, per the press. Many did not disclose their situation.',
    },
  },
  grid: {
    chosen: {
      title: 'Installations with the modified version (illustrative)',
      ok: 'Left alone',
      infected: 'Picked to go further',
    },
  },
};

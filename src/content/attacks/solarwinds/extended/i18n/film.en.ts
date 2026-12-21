/** Texts for the extended version of SolarWinds. */
export const filmEn = {
  title: 'SolarWinds, in depth',
  subtitle: 'The full story of the trusted update that carried an intruder',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is confirmed, reported and attributed is told apart on screen. The images are diagrams; there is no code or reproducible detail.',
  steps: {
    december: {
      title: '8 December 2020',
      narration:
        'The eighth of December two thousand and twenty. A cybersecurity company announces it has suffered an intrusion and that its testing tools were stolen. What looks like an isolated incident is the tip of a thread: pulling on it will reveal an espionage operation that had been inside thousands of networks for months, hidden in a trusted update. This is the story of SolarWinds.',
      heading: 'The tip of the thread',
      body: 'Nobody inside the victims had detected anything. It was uncovered by someone investigating their own problem.',
    },
    trust: {
      title: 'A trusted update',
      narration:
        'Companies install their vendors’ updates without hesitation. It is what they are expected to do, and what this attack took advantage of. A program from the official vendor is installed with elevated permissions and almost nobody reviews it. If the source is trustworthy, the rest looks it too.',
      heading: 'Trusting is part of the job',
      body: 'Every link in this chain looks reliable. If one fails, the next ones inherit it without knowing.',
      technical:
        'It is called a supply chain attack: instead of breaking into each victim, something they all already accept to install is compromised.',
      defense:
        'Updating remains necessary; what changes is that you must also watch where it comes from.',
    },
    orion: {
      title: 'Orion, the network’s watchman',
      narration:
        'Orion, from the company SolarWinds, supervises entire networks. To do so it needs to see and reach almost everything inside. It talks to routers, servers and machines. If someone controls it, they inherit that visibility and those permissions. That is why a network management program is such a valuable target.',
      note: 'Simplified diagram of what monitoring software does.',
      heading: 'The software with the most keys',
      body: 'A tool that sees everything is also the tool that, if it falls, exposes everything.',
      technical:
        'By their function, these tools hold credentials and are granted wide access. That makes them a very valuable target.',
      defense: 'Treat administration tools as critical systems: minimal access, closely watched.',
    },
    access: {
      title: 'Someone was already inside',
      narration:
        'An intruder gains access to the environment where SolarWinds builds its programs. According to the company, they had been there for months without anyone noticing. The aim was not to attack customers one by one, but to reach the point where the program everyone would later receive is compiled. And the company itself admits it does not know exactly when or how they got in.',
      note: 'SolarWinds admits it does not know exactly when or how they got in.',
      heading: 'The factory, not the product',
      body: 'Attacking the factory pays more than attacking each shop. That is why development environments are a priority target.',
      technical:
        'SolarWinds states the actor had persistent access at least nine months before its October 2019 test, and that it does not know precisely when or how it first got in.',
      defense:
        'Protect the development environment as if it were production: it is part of the product.',
    },
    timeline: {
      title: 'A test, then the packages',
      narration:
        'In October two thousand and nineteen the attackers run a test. Between March and June two thousand and twenty the Orion versions go out already modified. And on the eighth of December, FireEye announces it has suffered an intrusion. They first rehearsed their ability to modify the program without breaking it. Only afterwards came the versions that would end up in thousands of networks.',
      note: 'Dates per SolarWinds and FireEye.',
      heading: 'Months of patience',
      body: 'An operation like this is not improvised. Every step had its rehearsal.',
      technical:
        'SolarWinds places the test in October 2019 and the injection in versions released between March and June 2020.',
      defense: 'The later something is detected, the surer the attacker is of having succeeded.',
    },
    factory: {
      title: 'From factory to customers',
      narration:
        'Seen in layers, the route is clear. At the bottom, the environment where it is compiled. In the middle, the product, Orion, with the vendor’s seal. At the top, the customers, who receive what leaves the factory. If the bottom layer is compromised, everything that rises carries the intruder’s mark, even with the legitimate signature.',
      heading: 'A cascade of trust',
      body: 'The customer has no way to see the factory. They can only trust that the product is what it should be.',
      defense: 'Ask your vendors for assurances about how they protect their development process.',
    },
    build: {
      title: 'Changing the program as it is built',
      narration:
        'One piece of the attack watches for when Orion is compiled and replaces a file only during that process, so as to leave no trace and break nothing. If the change lives only while the program is being built, whoever reviews the source code afterwards sees nothing odd. The final product, however, comes out modified.',
      note: 'Explanatory console: per CrowdStrike’s analysis, with no code details.',
      heading: 'Invisible to reviewers',
      body: 'Code review looks at the blueprint; the attack changes the building while it is being constructed.',
      technical:
        'CrowdStrike called this piece SUNSPOT and describes it as an implant in the build process that inserts the SUNBURST backdoor, with safeguards so builds do not fail.',
      defense:
        'Reproducible builds and checking the result against reviewed code make this kind of change harder.',
    },
    downloads: {
      title: 'Up to 18,000 downloads',
      narration:
        'The modified version travels through the official update channel. Up to eighteen thousand customers could have downloaded it. But beware the figure: it is the maximum number of downloads, not of those affected. SolarWinds explains that it was used by mistake as the number of victims.',
      note: 'SolarWinds clarifies that 18,000 is the maximum of downloads, not of those affected.',
      heading: 'With the vendor’s seal',
      body: 'To whoever installed it, it was just another update: it came from the usual place and the usual company.',
      technical:
        'The affected versions, per CISA, ran from 2019.4 to 2020.2.1 HF1, later narrowed to a few.',
      defense: 'Having a way to know which version runs where shortens the response a lot.',
    },
    sleep: {
      title: 'Waiting before acting',
      narration:
        'Once installed, the program waits between twelve and fourteen days before doing anything. Afterwards, it behaves like one more part of Orion. Waiting stops the odd behaviour from coinciding with the update, and makes it harder to link one thing with the other.',
      note: 'Explanatory console: the delay comes from CISA’s analysis.',
      heading: 'Patience to go unnoticed',
      body: 'An attack that acts at install time draws attention. One that waits weeks, far less.',
      technical:
        'CISA states the code sets an execution delay of between 288 and 336 hours, 12 to 14 days, from when the file was written.',
      defense: 'Look also at behaviour weeks after an update, not only the day it is installed.',
    },
    selective: {
      title: 'Choosing whom to enter',
      narration:
        'They did not use every open door. Out of thousands of installations, the attackers chose only a few to continue with. Staying discreet mattered more than numbers. Those who were not of interest were left untouched, and that delayed discovery. SolarWinds estimates fewer than one hundred customers compromised, against eighteen thousand downloads.',
      note: 'Illustrative diagram: SolarWinds estimates fewer than 100 affected customers.',
      heading: 'Espionage, not an epidemic',
      body: 'A noisy attack is found early. A selective one can last for months.',
      technical:
        'SolarWinds estimates the number of customers compromised through SUNBURST was fewer than 100, against 18,000 downloads.',
      defense:
        'Not having been chosen is not the same as not being exposed: having the door open is already the risk.',
    },
    discovery: {
      title: 'A security company finds it',
      narration:
        'On the eighth of December two thousand and twenty, FireEye announces its testing tools were stolen. Five days later, the United States government orders Orion to be disconnected. And on the sixteenth, the FBI, CISA and national intelligence confirm that the attack affected federal government networks. Nobody inside the victims detected it.',
      note: 'Dates: FireEye (8 Dec), CISA and Microsoft (13 Dec), joint statement (16 Dec).',
      heading: 'The alarm comes from outside',
      body: 'A specialized company uncovered it while investigating its own intrusion.',
      technical:
        'CISA issued its emergency directive 21-01 on 13 December. That day Microsoft said it had found no evidence of a successful attack in its environment.',
      defense:
        'Share promptly what you detect: one company’s warning allowed many others to be protected.',
    },
    directive: {
      title: 'The emergency order',
      narration:
        'CISA’s emergency directive orders federal agencies to shut down or disconnect machines running Orion and to report before noon on the fourteenth of December. The affected versions are published, from twenty nineteen point four to twenty twenty point two point one with its first hotfix, and a corrected version is recommended.',
      note: 'Explanatory console based on CISA’s emergency directive.',
      heading: 'Cut first',
      body: 'When you do not know how far the intruder got, the first thing is to cut off access.',
      technical:
        'The backdoored versions were later narrowed to a few, and 2020.2.1 HF2 was recommended as a minimum, verified by the NSA.',
      defense:
        'Prepare in advance what to do if a critical tool must be shut down: plan and contacts.',
    },
    toll: {
      title: 'Agencies and companies',
      narration:
        'In February two thousand and twenty-one the White House puts a number on the reach: about one hundred private companies and nine federal agencies compromised. It is the official count at that moment, according to the press. Many victims did not make their situation public, so the full picture will probably never be known.',
      note: 'Figures from the White House briefing (17 Feb 2021), per the press; the official count at that time.',
      heading: 'Who fell, and who is unknown',
      body: 'Among the victims were government bodies and private companies.',
      technical: 'The figures come from the press; the briefing’s full text could not be read.',
    },
    visibility: {
      title: 'What the government could not see',
      narration:
        'Adviser Anne Neuberger said about eighteen thousand entities had downloaded the update, and that the government had hardly any visibility into private networks. It is an important admission: even those with the greatest defensive resources cannot see what happens in others’ networks. If the warning reaches you through the press, you may already be late.',
      note: 'Per the press; the briefing’s full text could not be read.',
      heading: 'A visibility problem',
      body: 'Nobody can defend what they cannot see. And in a supply chain there is a lot that cannot be seen.',
      defense: 'Define how you will learn of these incidents before they happen.',
    },
    cleanup: {
      title: 'Disconnect and review',
      narration:
        'With an attacker who has been inside for months, switching off one tool is not enough. First the access is cut, then you must find out what they saw, what they reached and what they left behind. Then what was compromised is rebuilt and only then is the service restored. It is a long process, and each step depends on the previous one.',
      note: 'Diagram based on CISA’s emergency directive.',
      heading: 'Cut first, then find out',
      body: 'A hasty cleanup can leave the attacker inside. That is why it is done in phases.',
      technical: 'Directive 21-01 asked for reports before noon on 14 December.',
      defense:
        'Have a response plan covering cutting, investigating, rebuilding and restoring, in that order.',
    },
    attribution: {
      title: 'An official attribution',
      narration:
        'In April two thousand and twenty-one the United States government attributes the attack to Russia’s foreign intelligence service, the SVR. Russia denies it. A government states it, and accompanied the accusation with sanctions. There is no verdict to confirm it.',
      note: 'US attribution (CISA, 15 Apr 2021); Russia denies involvement.',
      heading: 'Attributed, not tried',
      body: 'Attributing a cyberattack combines technical clues and intelligence. Government conclusions are a starting point, not a verdict.',
      technical:
        'CISA updated its report on 15 April 2021 to say the US government attributes the activity to the SVR.',
      defense:
        'For your defence, who did it matters less than how they got in: focus on what you can close.',
    },
    caution: {
      title: 'What is claimed and what is not',
      narration:
        'It helps to separate what is claimed from what is proven. The United States attributes the operation to the SVR. Russia denies it. There is no trial or verdict. And victim figures depend on what each organization chose to report. A good account of this case always distinguishes between fact, attribution and estimate.',
      heading: 'Three kinds of claims',
      body: 'Fact, attribution and estimate do not weigh the same. Mixing them is the easiest way to tell a story badly.',
      defense: 'In your own incident report, label each claim by its degree of certainty.',
    },
    lessons: {
      title: 'Trust, but verify',
      narration:
        'The lesson is not to stop updating. It is to check what is installed, with what permissions it runs and what it does afterwards. A control between the vendor and your machines, such as segmenting, limiting permissions and watching traffic, turns blind trust into reasonable trust. No single measure stops an attack like this: it is the sum of layers.',
      heading: 'A checking gate',
      body: 'The compromised tool reaches as far as it is allowed to.',
      defense: 'Give each tool only the access it needs, and watch what it does with it.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Knowing what software you have, segmenting the network, granting minimal permissions and watching what your vendors do limits the damage of an attack like this. You cannot entirely prevent a vendor from being attacked. You can limit what its software can do in your network, and detect when it does something it should not.',
      heading: 'Less blind trust',
      body: 'The goal is not immunity, but that someone else’s failure does not become your own crisis.',
      technical:
        'Software inventory, segmentation, least privilege, outbound traffic monitoring and security requirements for vendors.',
      defense: 'Check today which administration tools have more permissions than anyone.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    source: 'The reviewed source code looks correct',
    watch: 'One piece watches for when Orion is compiled',
    swap: 'It replaces a file only during the build',
    restore: 'It avoids breaking the build and leaves no change behind',
    clean: 'The result: a program different from the one reviewed',
    installed: 'The update installs like any other',
    wait: 'It waits between 12 and 14 days before acting',
    normal: 'It then behaves like one more Orion component',
    quiet: 'Nothing draws attention in the following weeks',
    order: '13 December 2020: CISA orders Orion disconnected',
    versions: 'Affected versions: 2019.4 to 2020.2.1 HF1',
    fixed: 'Recommended fixed version: 2020.2.1 HF2 or later',
    rebuild: 'Agencies must report incidents before 14 December',
  },
  milestones: {
    trial: 'The attackers’ test',
    builds: 'Modified versions (March–June)',
    fireeye: 'FireEye announces an intrusion',
    directive: 'CISA orders Orion disconnected',
    statement: 'Joint FBI, CISA and ODNI statement',
    sanctions: 'US attributes the attack to the SVR',
  },
  measures: {
    inventory: 'Inventory software and versions',
    segment: 'Segment the network',
    privileges: 'Give tools minimal permissions',
    monitor: 'Watch outbound traffic',
    vendors: 'Demand security from vendors',
    build: 'Protect and verify builds',
  },
  grid: {
    chosen: {
      title: 'Installations with the modified version (illustrative)',
      ok: 'Untouched',
      infected: 'Chosen to continue',
    },
  },
  layers: {
    sees: {
      name: 'It sees the whole network',
      desc: 'It talks to routers, servers and machines.',
    },
    holds: {
      name: 'It holds credentials',
      desc: 'It needs wide access to work.',
    },
    reaches: {
      name: 'It reaches almost everything',
      desc: 'Whoever controls it inherits that reach.',
    },
    factory: {
      name: 'Where it is compiled',
      desc: 'The target: the environment where the program is built.',
    },
    product: {
      name: 'The product',
      desc: 'Orion, with the vendor’s seal.',
    },
    customers: {
      name: 'The customers',
      desc: 'They receive what leaves the factory.',
    },
    trustit: {
      name: 'Trust',
      desc: 'Keep updating: it is necessary.',
    },
    checkit: {
      name: 'Check',
      desc: 'What is installed and where it comes from.',
    },
    limitit: {
      name: 'Limit',
      desc: 'Minimal permissions and a segmented network.',
    },
    watchit: {
      name: 'Watch',
      desc: 'What the tool does weeks later.',
    },
  },
  flow: {
    vendor: {
      name: 'The vendor',
      desc: 'The usual company.',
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
      desc: 'Installs with elevated permissions and barely reviews.',
    },
    cut: {
      name: '1. Cut',
      desc: 'Switch off or disconnect the tool.',
    },
    scope: {
      name: '2. Find out',
      desc: 'What it saw, what it reached and what it left.',
    },
    rebuild: {
      name: '3. Rebuild',
      desc: 'Redo what was compromised.',
    },
    restore: {
      name: '4. Restore',
      desc: 'Only then, bring the service back.',
    },
  },
  docs: {
    inside: {
      title: 'Inside the factory',
      stamp: 'SolarWinds',
      l1: 'Persistent access at least nine months before the October 2019 test.',
      l2: 'The target: the environment where Orion is compiled.',
      l3: 'Each customer was not attacked individually.',
    },
    unknown: {
      title: 'What is not known',
      stamp: 'Unanswered',
      l1: 'When they first got in.',
      l2: 'How they got in.',
      l3: 'SolarWinds admits it does not know precisely.',
    },
    neuberger: {
      title: 'Eighteen thousand downloads',
      stamp: 'White House',
      l1: 'About 18,000 entities downloaded the update.',
      l2: 'It is the maximum of downloads, not of victims.',
      l3: 'The government had little view of private networks.',
    },
    silence: {
      title: 'The silence',
      stamp: 'No figure',
      l1: 'Many victims did not make their situation public.',
      l2: 'The official count depends on what was declared.',
      l3: 'The full picture may never be known.',
    },
    claim: {
      title: 'What is claimed',
      stamp: 'Attribution',
      l1: 'The US attributes the operation to the SVR.',
      l2: 'CISA updated its report on 15 April 2021.',
      l3: 'It accompanied the accusation with sanctions.',
    },
    denial: {
      title: 'What is not proven',
      stamp: 'No trial',
      l1: 'Russia denies involvement.',
      l2: 'No verdict confirms the attribution.',
      l3: 'Victim figures are estimates.',
    },
  },
  cards: {
    december: {
      kicker: 'FireEye',
      main: '8 December 2020',
      caption: 'A security company announces an intrusion: that is where the thread comes from.',
    },
    downloads: {
      kicker: 'Downloads, not victims',
      main: '18,000',
      caption:
        'It is the maximum number of downloads of the modified version. SolarWinds estimates fewer than 100 compromised customers.',
    },
    toll: {
      kicker: 'White House, 17 February 2021',
      main: '9 + ~100',
      caption:
        'Nine federal agencies and about a hundred private companies compromised, per the press. Many did not make their situation public.',
    },
  },
  ending: {
    stats: {
      downloads: {
        value: '{{n, number}}',
        label: 'possible downloads of the update (maximum)',
      },
      hacked: {
        value: '<{{n, number}}',
        label: 'customers compromised per SolarWinds',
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
      trust: 'Trust in a vendor is also an attack surface.',
      vendors: 'What you install is only as safe as the factory it was made in.',
      visibility: 'It was found by someone investigating their own intrusion, not by the victims.',
      selective: 'A discreet attack can be far more harmful than a noisy one.',
    },
    protections: {
      inventory: 'Know which software and versions you have everywhere.',
      segment: 'Segment: a compromised tool should not reach everything.',
      privileges: 'Give each tool only the permissions it needs.',
      monitor: 'Watch outbound connections from management servers.',
      vendors: 'Ask vendors for secure development practices.',
      build: 'Protect the build process and check the result.',
    },
  },
};

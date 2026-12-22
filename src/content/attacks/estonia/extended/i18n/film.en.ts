/** Texts for the extended version of Estonia 2007. */
export const filmEn = {
  title: 'Estonia 2007, in depth',
  subtitle: 'The full story of the country that lost its internet',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is established and what is disputed are told apart on screen. The images are diagrams; no attack tool or address is shown.',
  steps: {
    intro: {
      title: 'Spring 2007',
      narration:
        'Spring two thousand and seven. Estonia, a small and highly computerised country, watches its official sites, its banks and its newspapers stop responding for weeks. It is one of the first times cyberattacks against an entire country are discussed. This is the story of Estonia.',
      heading: 'A country online',
      body: 'The more digital a country, the more painful the outage.',
    },
    ddoswhat: {
      title: 'What a denial-of-service attack is',
      narration:
        'A distributed denial-of-service attack means overwhelming a service with more requests than it can handle, so that legitimate users cannot get in. It does not steal or destroy data: it blocks the door. To generate so many requests, many remotely controlled computers are usually used. The effect depends on how much the target relies on the internet, and Estonia relied on it heavily: its citizens’ daily life ran through the network.',
      heading: 'Blocking the door, not entering',
      body: 'A general explanation of the type of attack.',
    },
    monument: {
      title: 'The trigger',
      narration:
        'In April two thousand and seven, Tallinn decides to move a monument to Soviet soldiers. There are riots in the streets and, on the twenty-seventh of April, the attacks reach the internet too. A political and historical-memory conflict moved to the country’s online services.',
      note: 'Start date per the CCDCOE.',
      heading: 'From the street to the network',
      body: 'A political and historical-memory conflict moved to the country’s online services.',
      technical:
        'The CCDCOE places the campaign from 27 Apr 2007 into May, three to four weeks. The US cable says that, per Estonia, it was prepared in advance and brought forward to 27 April after the move was announced.',
    },
    prepared: {
      title: 'A prepared campaign?',
      narration:
        'The US cable records that, according to Estonia, the campaign was prepared in advance and brought forward to the twenty-seventh of April after the announcement of the monument’s relocation. The CCDCOE places the campaign from that date into May, about three or four weeks. That it was prepared is a claim by Estonia, cited by the cable, not an independently verified fact in the sources read. And the duration of twenty-two days comes from Estonian broadcaster ERR.',
      heading: 'What Estonia said',
      body: 'Prior preparation is a claim by Estonia.',
    },
    ddos: {
      title: 'A crowd that blocks the door',
      narration:
        'A denial of service steals nothing: it floods a site with so many requests that real users can no longer get in. It is like filling a shop’s doorway with fake customers so real ones cannot pass. In practice: a critical service needs spare capacity and its provider’s help to absorb spikes.',
      note: 'Illustrative diagram.',
      heading: 'Collapse through too many visits',
      body: 'It is like filling a shop’s doorway with fake customers so real ones cannot pass.',
      defense: 'A critical service needs spare capacity and its provider’s help to absorb spikes.',
    },
    botnet: {
      title: 'Computers used without their owners knowing',
      narration:
        'The attacks relied on ordinary people’s computers, controlled remotely. Estonia’s defence minister spoke of nearly a million. Each computer sends little, but together they add up to a flood indistinguishable from real visits. In practice: keep your machine updated: it can be used against others without you noticing.',
      note: 'The figure is the minister’s (per the CCDCOE), not a measurement.',
      heading: 'Traffic that looks like users',
      body: 'Each computer sends little, but together they add up to a flood indistinguishable from real visits.',
      technical:
        'The CCDCOE records that Jaak Aaviksoo said the attackers commanded “nearly a million zombie computers”.',
      defense: 'Keep your machine updated: it can be used against others without you noticing.',
    },
    million: {
      title: 'Nearly a million computers',
      narration:
        'The CCDCOE records that Jaak Aaviksoo, the defence minister, said the attackers controlled nearly a million zombie computers. It is a claim from a political official, not a cross-checked technical count. A zombie computer is one infected and remotely controlled without its owner knowing. Many owners did not know their machine was taking part in the attack, and that is part of why these attacks are so hard to stop.',
      heading: 'A figure from the minister',
      body: 'It was not checked against a technical count.',
    },
    targets: {
      title: 'A whole country, online',
      narration:
        'The targets were the presidency, parliament, almost all ministries, banks, telecoms and media. Estonia was highly computerised: that made it efficient, and also dependent. In practice: the more a service depends on the internet, the more it must plan for its failure.',
      note: 'Per the CCDCOE.',
      heading: 'What had become digital',
      body: 'Estonia was highly computerised: that made it efficient, and also dependent.',
      technical:
        'The CCDCOE cites the prime minister’s and parliament’s sites, almost all ministries, banks, telecoms and three of the six big news outlets; also DNS, email and routers.',
      defense: 'The more a service depends on the internet, the more it must plan for its failure.',
    },
    plumbing: {
      title: 'The plumbing of the internet',
      narration:
        'Among the targets, the CCDCOE cites not only ministry or bank websites, but also domain name services, mail and routers. These are the internet’s plumbing: if they fail, it is not enough for the website to work, because nobody can reach it. Those targets, less visible than a website, show that the attack was not limited to the facade. Even so, the CCDCOE concludes that there was no physical damage.',
      heading: 'Attacking what is unseen',
      body: 'Name services, mail and routers, per the CCDCOE.',
    },
    scale: {
      title: 'Big for Estonia, not for the world',
      narration:
        'The biggest peaks reached ninety megabits per second and lasted up to ten hours. For a small, highly connected country, it was enough. Moderate traffic can paralyse a small infrastructure.',
      note: 'ASERT (Arbor) figure as recorded by the CCDCOE.',
      heading: 'A scale that matters depending on the target',
      body: 'Moderate traffic can paralyse a small infrastructure.',
      technical:
        'The CCDCOE, citing ASERT: the largest attacks generated 90 Mbit/s for up to 10 hours each. It concludes they did not reach the level of actual cyberwarfare and that there was no physical damage.',
    },
    notwar: {
      title: 'Big for Estonia, not for the world',
      narration:
        'According to the CCDCOE, citing ASERT, the largest attacks generated ninety megabits per second for up to ten hours each. For a small, highly connected country it was enormous; in absolute terms, it is a modest figure compared with later attacks. The CCDCOE concludes they did not reach the level of real cyber warfare. That distinction matters: calling every cyber attack a war makes it harder to understand what really happened.',
      heading: 'Putting things in their place',
      body: 'A conclusion of the CCDCOE, not an opinion.',
    },
    bank: {
      title: 'A bank switches off its service',
      narration:
        'On the tenth of May, Hansabank shut its online service for over an hour and blocked about three hundred suspect addresses. A bank that cannot provide digital service loses money and trust within hours. In practice: prepare an alternative route for your customers if the digital service falls.',
      note: 'Loss figures differ: one source says one million dollars; the cable, at least ten million euros. Explanatory console.',
      heading: 'When the bank does not open',
      body: 'A bank that cannot provide digital service loses money and trust within hours.',
      technical:
        'Per the CCDCOE, it lost about $1,000,000. Per the US cable cited by Computerworld, at least €10 million. This could not be verified.',
      defense: 'Prepare an alternative route for your customers if the digital service falls.',
    },
    hansabank: {
      title: 'Figures that do not match',
      narration:
        'Banks were a target, and their economic loss is told in different ways. The sources read give disparate figures for Hansabank: one million dollars according to one, at least ten million euros according to another. They are marked so, without choosing. It is not unusual for numbers not to match when estimates from different dates and criteria are mixed. It is a reminder that a figure without a source or method can be as misleading as none.',
      heading: 'When figures differ, all are stated',
      body: 'Hansabank: $1M versus ≥€10M.',
    },
    block: {
      title: 'Closing the door to the outside',
      narration:
        'As a defence, public and private bodies blocked access from outside the country, leaving their sites unreachable from abroad. It worked to contain the traffic, but cut Estonia off from those who wanted to consult its sites. In practice: cutting outside access is a last-resort measure: it costs legitimate users.',
      note: 'Per the CCDCOE. Explanatory console.',
      heading: 'A defence with a cost',
      body: 'It worked to contain the traffic, but cut Estonia off from those who wanted to consult its sites.',
      technical:
        'The CCDCOE notes that blocking external sources made those sites unreachable from outside the country.',
      defense: 'Cutting outside access is a last-resort measure: it costs legitimate users.',
    },
    attrib: {
      title: 'Who was behind it?',
      narration:
        'Estonia pointed to Russia, but Russia denies it and the inquiries found no link to the Kremlin. Attribution remains disputed. There are indications, but no public, conclusive proof tying any state. In practice: attributing an attack requires technical and political proof: distrust quick certainties.',
      note: 'Sources read: CCDCOE and Computerworld (US cable of 4 June 2007). Explanatory console.',
      heading: 'A disputed attribution',
      body: 'There are indications, but no public, conclusive proof tying any state.',
      technical:
        'The cable quotes President Ilves: Estonia believed it had circumstantial evidence and got no cooperation from Russian authorities. The CCDCOE says Estonia did not directly blame Russian authorities, the investigation found no link to the Kremlin and Russia has always denied it.',
      defense:
        'Attributing an attack requires technical and political proof: distrust quick certainties.',
    },
    ilves: {
      title: 'Indications, not proof',
      narration:
        'The US cable cites President Toomas Ilves: Estonia believed it had circumstantial indications, and did not have the cooperation of Russian authorities. The CCDCOE specifies that Estonia did not directly blame Russian authorities, that the investigation found no link to the Kremlin and that Russia has always denied it. Between suspicion and proof there is a long way, and the texts read stay at suspicion. That is why the attribution is presented as disputed.',
      heading: 'A disputed attribution',
      body: 'The investigation found no Kremlin link (CCDCOE).',
    },
    trials: {
      title: 'Justice, partly',
      narration:
        'Four people were tried for the street riots, not for the computer attacks. The sources read record no convictions for the latter. An attack that is hard to attribute is also hard to prosecute.',
      note: 'Computerworld (16 Jan 2008) reports a trial over the riots. No sentence could be read.',
      heading: 'Street and network, apart',
      body: 'An attack that is hard to attribute is also hard to prosecute.',
      technical:
        'Computerworld names Dmitri Linter, Maksim Reva, Dmitri Klenski and Mark Sirik, accused over the April 2007 riots. It reports no sentences.',
    },
    riots: {
      title: 'Riots and computers',
      narration:
        'Computerworld names four people, Dmitri Linter, Maksim Reva, Dmitri Klenski and Mark Sirik, charged over the April two thousand and seven riots, not over the computer attacks. It reports no sentences. That difference avoids a common mistake: confusing the street riots over the monument’s relocation with the campaign on the network. The sources read record no convictions for the computer attacks, so none is asserted.',
      heading: 'Two different events',
      body: 'No known convictions for the attacks.',
    },
    timeline: {
      title: 'From 27 April to the cables',
      narration:
        'The campaign lasted a few weeks. What became known of it, especially about attribution, emerged over years. The technical part was quick; the political and judicial parts, slow. In practice: document and share what you learn: the first crisis helps the next ones.',
      note: 'Dates from the CCDCOE and Computerworld.',
      heading: 'Timeline',
      body: 'The technical part was quick; the political and judicial parts, slow.',
      technical:
        'Start on 27 Apr 2007; Hansabank on 10 May; US embassy cable on 4 Jun 2007; trial over the riots (article of 16 Jan 2008); Computerworld publishes the cable on 9 Dec 2010.',
      defense: 'Document and share what you learn: the first crisis helps the next ones.',
    },
    unread: {
      title: 'What could not be read',
      narration:
        'It is honest to point out what is missing. The StratCom report and the Christian Science Monitor article could not be read, so what depended on them is not asserted. Nor is there a single official figure for losses. And on who was responsible, there is no name or conviction. With these limits, what remains is a story clear on the technical side and open on the political one.',
      heading: 'Honesty about limits',
      body: 'What was not read is not asserted.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Spare capacity, provider help, robust DNS, contacts between response teams, offline alternatives and a rehearsed plan. Estonia came through with coordination between teams and operators, and what was learned later served other countries. In practice: run a drill: what happens if your main service is unreachable for a day?',
      heading: 'Before the flood arrives',
      body: 'Estonia came through with coordination between teams and operators, and what was learned later served other countries.',
      technical:
        'The sources read record blocking foreign traffic and coordination between teams; the measures listed are general good practice.',
      defense: 'Run a drill: what happens if your main service is unreachable for a day?',
    },
    effects: {
      title: 'What it broke and what it did not',
      narration:
        'There were failures in email servers, DNS overload and damage to routers. There was no physical damage. The CCDCOE concludes it did not reach the level of actual cyberwarfare, although it showed how far a country can depend on its online services.',
      note: 'CCDCOE assessment.',
      heading: 'An outage, not a destruction',
      body: 'Measuring damage properly avoids both minimising and alarmism.',
      technical:
        'The CCDCOE cites email server failures, DNS overload and router damage; no physical damage; it did not amount to actual cyberwarfare.',
    },
    delfi: {
      title: 'Another attack, a year later',
      narration:
        'In January two thousand and eight, another denial-of-service attack, lasting two weeks, hit the Delfi portal. It was minimally disruptive, according to the head of Estonia’s response team. NATO said tensions should be resolved diplomatically between the two countries.',
      note: 'Computerworld (16 Jan 2008). Explanatory console.',
      heading: 'Less damage, same story',
      body: 'By then, the country had more practice and coordination.',
      technical:
        'Computerworld: a two-week DDoS on Delfi.ee, ending in January 2008, “minimally disruptive” per Hillar Aarelaid. It quotes NATO: tensions must be resolved diplomatically.',
      defense: 'What is learned in the first crisis allows calmer responses in later ones.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Estonia left four lessons. A highly digital country depends on its services staying up. Attribution is difficult and disputed. Isolating foreign traffic contained the damage, but at a cost. And coordination between teams was key.',
      heading: 'Defence in layers',
      body: 'Capacity, coordination, caution in attributing and rehearsed plans.',
      defense: 'Rehearse how your organization coordinates with other teams before you need it.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    hansa: '10 May: Hansabank shuts its online service for over an hour',
    blocked: 'It blocks about 300 suspect addresses',
    cost1: 'Loss: ~$1 million (CCDCOE)',
    cost2: 'Loss: at least €10 million (US cable)',
    foreign: 'Access from outside the country is blocked',
    abroad: 'Sites stop being visible from abroad',
    cert: 'Coordination between response teams',
    cyberriot: 'First seen as a “cyber riot”',
    circ: 'Estonia: circumstantial evidence (cable)',
    denied: 'Russia has always denied it',
    nolink: 'The investigation found no link to the Kremlin (CCDCOE)',
    x_prepared_1: '27 April 2007: the campaign begins (CCDCOE)',
    x_prepared_2: 'Estonia: it was prepared and brought forward after the announcement',
    x_prepared_3: 'Duration: three or four weeks (CCDCOE); 22 days (ERR)',
    x_prepared_4: 'Prior preparation was not independently verified',
    x_million_1: 'Aaviksoo (defence minister): nearly a million zombie computers',
    x_million_2: 'A claim by a political official',
    x_million_3: 'Zombie: infected and controlled without the owner knowing',
    x_million_4: 'No cross-checked technical count in the sources',
    x_plumbing_1: 'Websites of the prime minister and the parliament',
    x_plumbing_2: 'Almost all ministries, banks and telecoms',
    x_plumbing_3: 'Three of the six largest media outlets',
    x_plumbing_4: 'Also DNS, mail and routers; no physical damage',
    x_hansabank_1: 'One source: $1 million',
    x_hansabank_2: 'Another source: at least €10 million',
    x_hansabank_3: 'Not chosen: both are marked',
    x_hansabank_4: 'A figure without method misleads',
    x_ilves_1: 'Ilves (via US cable): circumstantial indications',
    x_ilves_2: 'No cooperation from Russian authorities',
    x_ilves_3: 'CCDCOE: the investigation found no Kremlin link',
    x_ilves_4: 'Russia has always denied it',
    x_riots_1: 'April 2007: street riots over the relocation',
    x_riots_2: 'Four charged over the riots (Computerworld)',
    x_riots_3: 'No sentences in the source read',
    x_riots_4: 'No known convictions for the computer attacks',
    x_unread_1: 'StratCom report: could not be read',
    x_unread_2: 'Christian Science Monitor: could not be read',
    x_unread_3: 'A single official loss figure: not recorded',
    x_unread_4: 'Perpetrator: no name or conviction',
    delfi1: 'January 2008: two-week DDoS on Delfi.ee',
    delfi2: 'Minimally disruptive (Estonian CERT)',
    nato: 'NATO: to be resolved diplomatically',
  },
  nodes: {
    b1: 'Controlled computer',
    b2: 'Controlled computer',
    b3: 'Controlled computer',
    edge: 'Country’s network',
    site: 'Online service',
  },
  flow: {
    crowd: {
      name: 'Massive requests',
      desc: 'Many more than it can handle.',
    },
    server: {
      name: 'The server',
      desc: 'Saturated.',
    },
    down: {
      name: 'Real users locked out',
      desc: 'They cannot get in.',
    },
  },
  cards: {
    monument: {
      kicker: 'The attacks begin',
      main: '27 April 2007',
      caption: 'After the announced move of a Soviet monument in Tallinn.',
    },
    scale: {
      kicker: 'Peak traffic',
      main: '90 Mbit/s',
      caption: 'Up to 10 hours per attack (ASERT, per the CCDCOE).',
    },
    ddoswhat: {
      kicker: 'A key idea',
      main: 'Overwhelm a service until nobody can use it',
      caption: 'A general explanation of a denial-of-service attack.',
    },
    notwar: {
      kicker: 'Traffic peak, up to 10 hours each',
      main: '90 Mbit/s',
      caption: 'The CCDCOE, citing ASERT, concludes it was not real cyber warfare.',
    },
    intro: {
      kicker: 'Estonia',
      main: 'Spring 2007',
      caption: 'A small, highly computerised country under attack for weeks.',
    },
  },
  docs: {
    state: {
      title: 'The State',
      stamp: 'CCDCOE',
      l1: 'Presidency, parliament and almost all ministries.',
      l2: 'The prime minister’s site, down.',
      l3: 'Also DNS, email and routers.',
    },
    private: {
      title: 'The private sector',
      stamp: 'CCDCOE',
      l1: 'Banks, telecoms and three of the six big news outlets.',
      l2: 'Two of the country’s biggest banks.',
      l3: 'No physical damage.',
    },
    riot: {
      title: 'The riots',
      stamp: 'Computerworld',
      l1: 'Four people tried over the April 2007 riots.',
      l2: 'Linter, Reva, Klenski and Sirik.',
      l3: 'No sentence in the text read.',
    },
    nocase: {
      title: 'The online attacks',
      stamp: 'No known conviction',
      l1: 'The sources read record no convictions.',
      l2: 'Attributing was hard; prosecuting, harder.',
      l3: 'Attribution remains disputed.',
    },
    infra: {
      title: 'What failed',
      stamp: 'CCDCOE',
      l1: 'Email servers.',
      l2: 'DNS overload.',
      l3: 'Router damage.',
    },
    nophys: {
      title: 'What did not',
      stamp: 'CCDCOE',
      l1: 'No physical damage.',
      l2: 'Not at the level of actual cyberwarfare.',
      l3: 'But a very visible dependence.',
    },
  },
  milestones: {
    start: '27 April 2007: the attacks begin',
    bank: '10 May: Hansabank shuts its service',
    cable: '4 June: US embassy cable',
    trial: '16 January 2008: trial over the riots',
    leak: '9 December 2010: the cable is published',
  },
  measures: {
    capacity: 'Spare capacity',
    provider: 'Provider help',
    dns: 'Robust DNS',
    contacts: 'Contacts between teams',
    offline: 'Offline alternatives',
    plan: 'A rehearsed plan',
  },
  layers: {
    capacityit: {
      name: 'Capacity',
      desc: 'Room to absorb spikes.',
    },
    coordit: {
      name: 'Coordination',
      desc: 'Teams and operators talking.',
    },
    attribit: {
      name: 'Caution',
      desc: 'Do not attribute without proof.',
    },
    planit: {
      name: 'Plans',
      desc: 'Rehearsed before the crisis.',
    },
  },
  ending: {
    stats: {
      days: {
        value: '{{n, number}}',
        label: 'days of attacks, with varying intensity (ERR)',
      },
      mbps: {
        value: '{{n, number}}',
        label: 'Mbit/s at the largest peaks (ASERT)',
      },
      hours: {
        value: '≤{{n, number}}',
        label: 'hours for each major attack',
      },
      machines: {
        value: '~{{n, number}}',
        label: 'computers controlled, per the defence minister',
      },
    },
    lessons: {
      dependence: 'A highly digital country depends on its services staying up.',
      attrib: 'Attribution is difficult and disputed: there is no public proof tying a state.',
      block: 'Isolating foreign traffic contained the damage, but at a cost.',
      plan: 'Coordination between teams was key.',
    },
    protections: {
      capacity: 'Leave spare capacity in critical services.',
      provider: 'Agree with your provider how to absorb spikes.',
      dns: 'Make DNS robust.',
      contacts: 'Keep contacts with other response teams.',
      offline: 'Have offline alternatives for customers.',
      plan: 'Rehearse the plan with drills.',
    },
  },
};

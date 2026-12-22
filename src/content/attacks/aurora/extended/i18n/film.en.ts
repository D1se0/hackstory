/** Texts for the extended version of Operation Aurora. */
export const filmEn = {
  title: 'Operation Aurora, in depth',
  subtitle: 'The full story of when Google said enough',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what was read and what the press reported are told apart on screen. The images are diagrams; no technique is explained and no code is shown.',
  steps: {
    intro: {
      title: '12 January 2010',
      narration:
        'The twelfth of January two thousand and ten. One of the largest internet companies publishes a blog post that is not routine: it says it suffered a sophisticated attack, that it was not the only one, and that it will rethink its business in a country. This is the story of Operation Aurora.',
      heading: 'A blog that changed a relationship',
      body: 'Rarely does a security incident reach the boardroom and the press at once.',
    },
    targeted: {
      title: 'What a targeted attack is',
      narration:
        'Not all attacks look for just anyone. A targeted attack picks a specific organisation or person and is prepared for them, often over weeks. It usually begins with a message tailored so that someone opens it. Unlike a worm that spreads on its own, here there is a target, an interest and plenty of patience. Operation Aurora is the name by which one of the most discussed campaigns of this kind became known.',
      heading: 'One target, one preparation',
      body: 'General explanation; no technical details.',
    },
    detect: {
      title: 'Mid-December',
      narration:
        'In mid-December two thousand and nine, Google detects a highly sophisticated, targeted attack on its infrastructure. It will later say it originated in China. There was no outage or message: a team that knew what to look for noticed.',
      note: 'Per Google, quoted by MIT Technology Review; Google’s original text could not be read.',
      heading: 'A silent intrusion',
      body: 'There was no outage or message: a team that knew what to look for noticed.',
      technical:
        'Technology Review records that Google detected “a highly sophisticated and targeted attack” on its corporate infrastructure “originating from China”, with theft of intellectual property.',
    },
    wording: {
      title: 'What Google said, with care',
      narration:
        'It is worth distinguishing what Google said from what was inferred. According to Technology Review, Google detected a highly sophisticated and targeted attack on its corporate infrastructure, originating in China, with theft of intellectual property. Google’s original text could not be read; what depends on it is cited through the press. And that the origin was in China does not equal, as we will see, that the Chinese government was behind it.',
      heading: 'Origin and authorship are not the same',
      body: 'Google’s original text could not be read.',
    },
    lure: {
      title: 'A person, not a system',
      narration:
        'Against the activists, targeted lures and spyware were used. It is the usual path: convince a specific person, not break down a door. People are chosen and a message is prepared that they will find credible. In practice: a targeted, credible message can fool anyone: confirm the unexpected through another route.',
      note: 'Illustrative diagram, per what Google told The New York Times. No technique is explained.',
      heading: 'Tailor-made attacks',
      body: 'People are chosen and a message is prepared that they will find credible.',
      technical:
        'The New York Times (14 Jan 2010) records that Google spoke of separate attacks with phishing and spyware against accounts of Chinese and Tibetan activists.',
      defense:
        'A targeted, credible message can fool anyone: confirm the unexpected through another route.',
    },
    gmail: {
      title: 'Activists’ accounts',
      narration:
        'The attackers tried to get into Gmail accounts of Chinese human-rights activists. Google believed they did not succeed; the Times spoke of accounts compromised in separate attacks. The aim was not money: it was knowing whom specific people talked to. In practice: turn on two-step verification on sensitive accounts.',
      note: 'Differing versions: Technology Review and The New York Times.',
      heading: 'What they wanted',
      body: 'The aim was not money: it was knowing whom specific people talked to.',
      technical:
        'Technology Review: Google believes the attempts to access Gmail were unsuccessful. The Times (via Citizen Lab): accounts of Chinese and Tibetan activists were compromised in separate attacks.',
      defense: 'Turn on two-step verification on sensitive accounts.',
    },
    activists: {
      title: 'The activists and Gmail',
      narration:
        'Technology Review records that Google believes the attempts to access Gmail were unsuccessful. But The New York Times, through Citizen Lab, reports that accounts of Chinese and Tibetan activists were indeed compromised, in separate attacks. They are two different claims and do not contradict each other: one speaks of attempts aimed at certain accounts within the attack on Google, and the other of other attacks against people who defended human rights.',
      heading: 'Two claims, not a contradiction',
      body: 'Each source must be read within its scope.',
    },
    count: {
      title: 'Not only Google',
      narration:
        'Google spoke of twenty other large companies attacked. Independent researchers raised the figure to at least thirty-four. Victims rarely announce themselves: the real figure was never clear.',
      note: 'The two figures differ: both are shown.',
      heading: 'One attack, many companies',
      body: 'Victims rarely announce themselves: the real figure was never clear.',
      technical:
        'Technology Review: about 20 large internet, finance, technology, media and chemical companies. The New York Times: at least 34 companies, per independent researchers.',
    },
    twentyvs34: {
      title: 'Twenty or thirty-four',
      narration:
        'Google spoke of about twenty large internet, finance, technology, media and chemical companies, according to Technology Review. The New York Times, with independent researchers, raised the figure to at least thirty-four. It is not known which is right, and the sources read do not allow deciding. A number depends on who counts and what counts as a victim. That is why both are presented, attributed, without keeping the most striking one.',
      heading: 'Two counts, one doubt',
      body: 'The figures differ: 20 versus ≥34.',
    },
    adobe: {
      title: 'Adobe, among those affected',
      narration:
        'Adobe reported a coordinated attack on its corporate networks and those of other companies. It said it learned of it on the second of January, but did not confirm it was the same one. It is common for two companies to describe similar incidents without being able to say it is the same one. In practice: share indicators with other companies in your sector: seeing the pattern helps everyone.',
      note: 'MIT Technology Review. Explanatory console.',
      heading: 'The link unconfirmed',
      body: 'It is common for two companies to describe similar incidents without being able to say it is the same one.',
      technical:
        'Adobe published a notice of “a sophisticated, coordinated attack” on its networks and those of other companies; it said it learned of it on 2 Jan 2010 and did not confirm it was Google’s.',
      defense:
        'Share indicators with other companies in your sector: seeing the pattern helps everyone.',
    },
    adobeknew: {
      title: 'Adobe knew on the second of January',
      narration:
        'According to the timeline gathered, Adobe learned of the intrusion on the second of January two thousand and ten, ten days before Google made its case public. That difference shows something common: affected companies do not always tell right away, and each decides when and how. The sources read do not explain what drove each company’s schedule, and there is no speculation here.',
      heading: 'Each company, its own schedule',
      body: 'The sources do not explain each company’s schedule.',
    },
    advisory: {
      title: 'A Microsoft advisory',
      narration:
        'On the fourteenth of January, Microsoft published an advisory on an Internet Explorer flaw and spoke of limited, targeted attacks. The advisory does not mention Google. Official advisories rarely name victims; the press connects the threads afterwards. In practice: apply out-of-band updates when attacks are under way.',
      note: 'Microsoft advisory 979352. Explanatory console. The flaw is not detailed.',
      heading: 'A patch on the way',
      body: 'Official advisories rarely name victims; the press connects the threads afterwards.',
      technical:
        'Advisory 979352 (14 Jan 2010; updated 21 Jan): vulnerability in Internet Explorer; fixed with MS10-002 (CVE-2010-0249). Version 1.1 mentions “limited, targeted attacks”. The advisory names neither Google nor China.',
      defense: 'Apply out-of-band updates when attacks are under way.',
    },
    ie: {
      title: 'Microsoft’s advisory',
      narration:
        'Microsoft’s security advisory nine seven nine three five two, of the fourteenth of January, describes a vulnerability in Internet Explorer. It was fixed with update MS10-002, identifier CVE two thousand ten zero two four nine. Version one point one mentions limited and targeted attacks. What is notable is what it does not say: the advisory names neither Google nor China. It is a lesson in reading: a technical document speaks of systems, not of culprits.',
      heading: 'A technical advisory, with no names',
      body: 'The advisory names neither Google nor China.',
    },
    decision: {
      title: 'Ending censorship',
      narration:
        'Google announced it was no longer willing to censor its search results in China, even if that meant closing Google.cn and its offices there. A security incident ended up becoming a political stand-off. In practice: security incidents also force decisions at the top.',
      note: 'Google quotes as reported by Citizen Lab and Technology Review. Explanatory console.',
      heading: 'A business and principle decision',
      body: 'A security incident ended up becoming a political stand-off.',
      technical:
        'Per Citizen Lab, Google said it “may well mean having to shut down Google.cn”, a move “driven by our executives in the United States”. The White House called the intrusion Google attributes to China “troubling”.',
      defense: 'Security incidents also force decisions at the top.',
    },
    googlecn: {
      title: 'A business decision',
      narration:
        'According to Citizen Lab, Google said it might have to shut down Google dot cn, and that the decision was driven by its executives in the United States. It was a business decision with political consequences. The White House called the intrusion Google attributed to China troubling. It is a sober reaction: it neither attributes nor accuses, it only expresses concern. The sources read say no more about what happened afterwards to Google’s presence in that country.',
      heading: 'A gesture with political weight',
      body: 'What happened next with Google.cn is not in the sources read.',
    },
    attrib: {
      title: 'Who did it?',
      narration:
        'Google placed the origin in China, but researchers stressed that the attackers’ relationship with the Chinese government is not known. That an attack comes from a country does not prove who ordered it. In practice: distrust quick attributions, whether for or against.',
      note: 'Citizen Lab and Technology Review. Attribution unconfirmed. Explanatory console.',
      heading: 'Origin is not authorship',
      body: 'That an attack comes from a country does not prove who ordered it.',
      technical:
        'Nart Villeneuve (Citizen Lab): “we often don’t know their relationship with the Chinese government”. The New York Times: attribution remained unclear.',
      defense: 'Distrust quick attributions, whether for or against.',
    },
    villeneuve: {
      title: 'The researchers’ caution',
      narration:
        'Nart Villeneuve, of Citizen Lab, wrote that often it is not known what the attackers’ relationship with the Chinese government is. The New York Times noted that attribution was still unclear. These sentences matter for their humility: someone who knows the terrain admits the limits. That an attack comes from addresses in a country does not prove who ordered it. That is why, here, attribution to a government is presented as unconfirmed.',
      heading: 'Admitting what is not known',
      body: 'Attribution to the Chinese government is unconfirmed.',
    },
    timeline: {
      title: 'From detection to announcement',
      narration:
        'Four weeks separated detection from Google’s public decision. Two days later, Microsoft published its advisory. The time between detecting and telling was used to warn other victims and prepare the announcement. In practice: decide in advance when and how an incident is communicated.',
      note: 'Approximate dates: “mid-December” is placed at 15 Dec; Adobe, Google and Microsoft dates from the sources.',
      heading: 'Timeline',
      body: 'The time between detecting and telling was used to warn other victims and prepare the announcement.',
      technical:
        'Mid-December 2009: detection; 2 Jan 2010: Adobe learned of it; 12 Jan: Google’s announcement; 14 Jan: Microsoft advisory 979352.',
      defense: 'Decide in advance when and how an incident is communicated.',
    },
    gaps: {
      title: 'The missing texts',
      narration:
        'There are gaps worth stating. Google’s original text of the twelfth of January could not be read, nor its March update, nor the McAfee report. What depends on them is cited through the press. And the sources read do not detail Google’s countermeasures. With those limits, the story is solid in its structure and prudent in details, which is how a case where much information is not public should be told.',
      heading: 'What was not read is not asserted',
      body: 'Google, its March update and McAfee could not be read.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Two-step verification, up-to-date patches, training against targeted lures, network segmentation, information sharing and a response plan. Against targeted attacks no single measure is enough: layers are added and watched. In practice: ask yourself which people in your organization would be an attractive target.',
      heading: 'Against patient adversaries',
      body: 'Against targeted attacks no single measure is enough: layers are added and watched.',
      technical:
        'The measures are general good practice; the sources read do not detail Google’s countermeasures.',
      defense: 'Ask yourself which people in your organization would be an attractive target.',
    },
    others: {
      title: 'Other companies respond',
      narration:
        'Microsoft said it had no indication its mail services had been compromised. Yahoo declared its support for Google. Adobe confirmed an attack without being able to say it was the same one. None of these statements, on their own, clarified the full scope.',
      note: 'MIT Technology Review and The New York Times. Explanatory console.',
      heading: 'Each company, its part',
      body: 'Each company saw a piece; nobody saw the whole.',
      technical:
        'Technology Review: Microsoft “has no indication that any of our mail properties have been compromised”; Yahoo “aligned with Google”. The New York Times: Yahoo reportedly did not suffer the same attack.',
      defense: 'Share what you see: the whole is only visible among several.',
    },
    ghostnet: {
      title: 'Context: GhostNet',
      narration:
        'Citizen Lab placed the case among other espionage campaigns it had uncovered. It cited GhostNet, with over one thousand two hundred and ninety-five infected computers in one hundred and three countries. For its researchers, censorship, surveillance and malware formed a connected system.',
      note: 'Citizen Lab, 13 Jan 2010. The analysis is that organization’s; it is not claimed that the campaigns are related.',
      heading: 'A bigger pattern',
      body: 'An isolated incident rarely is.',
      technical: 'Citizen Lab cites GhostNet: over 1,295 infected computers in 103 countries.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Aurora left four lessons. Targeted attacks go after specific people. Victims rarely announce themselves and the figures differ. Origin is not authorship. And a security incident can force decisions at the top.',
      heading: 'Defence in layers',
      body: 'Protect people, share, be cautious in attributing and prepare leadership.',
      defense:
        'Identify who in your organization would be an attractive target and protect them first.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    adobe1: 'Adobe: coordinated attack on its networks and others',
    adobe2: 'Says it learned of it on 2 January',
    adobe3: 'Does not confirm it is the same attack as Google’s',
    msadv: '14 January: Microsoft advisory 979352',
    msref: 'Fixed with MS10-002',
    mslimited: 'Mentions “limited, targeted attacks”',
    msname: 'It names neither Google nor China',
    censor: 'Google: no more censorship on Google.cn',
    shut: 'It might shut Google.cn and its offices there',
    execs: 'Decision “driven by executives in the US”',
    wh: 'White House: “troubling”',
    orig: 'Google places the origin in China',
    unclear: 'Relationship with the Chinese government: unknown',
    nogov: 'Attribution unconfirmed',
    x_wording_1: 'Technology Review: “highly sophisticated and targeted” attack',
    x_wording_2: 'Against Google’s corporate infrastructure',
    x_wording_3: '“Originating in China”; theft of intellectual property',
    x_wording_4: 'Google’s original text: could not be read',
    x_activists_1: 'Technology Review: Google believes the Gmail attempts failed',
    x_activists_2: 'The Times (via Citizen Lab): activists’ accounts, compromised',
    x_activists_3: 'They were separate attacks',
    x_activists_4: 'Two different scopes, not a contradiction',
    x_adobeknew_1: 'Mid-December 2009: Google detects',
    x_adobeknew_2: '2 January 2010: Adobe learns of it',
    x_adobeknew_3: '12 January: Google makes it public',
    x_adobeknew_4: 'The sources do not explain each schedule',
    x_ie_1: 'Advisory 979352 (14 January; updated 21 January)',
    x_ie_2: 'Internet Explorer vulnerability; fixed with MS10-002',
    x_ie_3: 'Version 1.1: “limited and targeted attacks”',
    x_ie_4: 'Names neither Google nor China',
    x_googlecn_1: 'Google: might “have to shut down Google.cn”',
    x_googlecn_2: 'Decision “driven by our executives in the US”',
    x_googlecn_3: 'The White House: the intrusion attributed to China, “troubling”',
    x_googlecn_4: 'What followed is not in the sources read',
    x_villeneuve_1:
      'Villeneuve (Citizen Lab): often we do not know their relationship with the government',
    x_villeneuve_2: 'The New York Times: attribution still unclear',
    x_villeneuve_3: 'Addresses in a country do not prove who ordered it',
    x_villeneuve_4: 'Attribution to the Chinese government: unconfirmed',
    x_gaps_1: 'Google’s original text (12 January): could not be read',
    x_gaps_2: 'Its March update: could not be read',
    x_gaps_3: 'McAfee report: could not be read',
    x_gaps_4: 'Google’s countermeasures: not detailed',
    msmail: 'Microsoft: no indication its mail was compromised',
    yahoo: 'Yahoo: aligned with Google',
    nolink: 'Nobody confirmed the full scope',
  },
  flow: {
    lure: {
      name: 'A tailored message',
      desc: 'Aimed at a specific person.',
    },
    install: {
      name: 'Spyware',
      desc: 'Installed without the victim noticing.',
    },
    access: {
      name: 'Access to the account',
      desc: 'It shows whom they talk to.',
    },
  },
  cards: {
    detect: {
      kicker: 'Google detects the intrusion',
      main: 'December 2009',
      caption: 'The detection is Google’s, quoted by MIT Technology Review.',
    },
    targeted: {
      kicker: 'A key idea',
      main: 'Here nobody is hit at random: someone is chosen',
      caption: 'A general explanation of a targeted attack.',
    },
    twentyvs34: {
      kicker: 'Companies attacked, per Google',
      main: '~20',
      caption: 'Independent researchers raise the figure to at least 34 (The New York Times).',
    },
    intro: {
      kicker: 'Google announces',
      main: '12 January 2010',
      caption: 'A sophisticated attack, and not only against it.',
    },
    ghostnet: {
      kicker: 'GhostNet, per Citizen Lab',
      main: '1,295',
      caption: 'Infected computers in 103 countries; context, not the same case.',
    },
  },
  docs: {
    goal: {
      title: 'The target',
      stamp: 'Google',
      l1: 'Gmail accounts of Chinese activists.',
      l2: 'The company’s intellectual property.',
      l3: '“Highly sophisticated and targeted”.',
    },
    result: {
      title: 'The result',
      stamp: 'Versions',
      l1: 'Technology Review: Google believes it failed.',
      l2: 'The New York Times: accounts compromised in separate attacks.',
      l3: 'Both versions are shown.',
    },
    google: {
      title: 'Google’s figure',
      stamp: 'Technology Review',
      l1: '20 other large companies.',
      l2: 'Internet, finance, technology, media and chemicals.',
      l3: 'Per Google’s evidence.',
    },
    experts: {
      title: 'The experts’ figure',
      stamp: 'The New York Times',
      l1: 'At least 34 companies.',
      l2: 'Per independent researchers.',
      l3: 'The figures differ.',
    },
  },
  milestones: {
    detect: 'Mid-December 2009: Google detects it',
    adobe: '2 January 2010: Adobe learned of it',
    google: '12 January: Google’s announcement',
    ms: '14 January: Microsoft advisory',
  },
  measures: {
    mfa: 'Two-step verification',
    patch: 'Up-to-date patches',
    training: 'Training against lures',
    segment: 'Segment the network',
    share: 'Share information',
    plan: 'Response plan',
  },
  layers: {
    personit: {
      name: 'People',
      desc: 'Protect first whoever is a target.',
    },
    shareit: {
      name: 'Share',
      desc: 'The whole is seen among several.',
    },
    cautionit: {
      name: 'Caution',
      desc: 'Do not attribute without proof.',
    },
    leadit: {
      name: 'Leadership',
      desc: 'Prepared to decide.',
    },
  },
  ending: {
    stats: {
      google: {
        value: '~{{n, number}}',
        label: 'other companies attacked, per Google',
      },
      experts: {
        value: '≥{{n, number}}',
        label: 'companies, per independent researchers',
      },
      weeks: {
        value: '~{{n, number}}',
        label: 'weeks between detection and the announcement',
      },
      days: {
        value: '{{n, number}}',
        label: 'days between the announcement and Microsoft’s advisory',
      },
    },
    lessons: {
      targeted: 'Targeted attacks go after specific people, not the system.',
      count: 'Victims rarely announce themselves: the figures differ.',
      attrib:
        'Origin is not authorship: attribution to the Chinese government remains unconfirmed.',
      decision: 'A security incident can force decisions at the top.',
    },
    protections: {
      mfa: 'Turn on two-step verification.',
      patch: 'Apply updates, urgent ones too.',
      training: 'Train likely targets against tailored lures.',
      segment: 'Segment the network.',
      share: 'Share information with other companies.',
      plan: 'Have a response and communication plan.',
    },
  },
};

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
    lure: {
      title: 'A person, not a system',
      narration:
        'Against the activists, targeted lures and spyware were used. It is the usual path: convince a specific person, not break down a door. People are chosen and a message is prepared that they will find credible.',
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
        'The attackers tried to get into Gmail accounts of Chinese human-rights activists. Google believed they did not succeed; the Times spoke of accounts compromised in separate attacks. The aim was not money: it was knowing whom specific people talked to.',
      note: 'Differing versions: Technology Review and The New York Times.',
      heading: 'What they wanted',
      body: 'The aim was not money: it was knowing whom specific people talked to.',
      technical:
        'Technology Review: Google believes the attempts to access Gmail were unsuccessful. The Times (via Citizen Lab): accounts of Chinese and Tibetan activists were compromised in separate attacks.',
      defense: 'Turn on two-step verification on sensitive accounts.',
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
    adobe: {
      title: 'Adobe, among those affected',
      narration:
        'Adobe reported a coordinated attack on its corporate networks and those of other companies. It said it learned of it on the second of January, but did not confirm it was the same one. It is common for two companies to describe similar incidents without being able to say it is the same one.',
      note: 'MIT Technology Review. Explanatory console.',
      heading: 'The link unconfirmed',
      body: 'It is common for two companies to describe similar incidents without being able to say it is the same one.',
      technical:
        'Adobe published a notice of “a sophisticated, coordinated attack” on its networks and those of other companies; it said it learned of it on 2 Jan 2010 and did not confirm it was Google’s.',
      defense:
        'Share indicators with other companies in your sector: seeing the pattern helps everyone.',
    },
    advisory: {
      title: 'A Microsoft advisory',
      narration:
        'On the fourteenth of January, Microsoft published an advisory on an Internet Explorer flaw and spoke of limited, targeted attacks. The advisory does not mention Google. Official advisories rarely name victims; the press connects the threads afterwards.',
      note: 'Microsoft advisory 979352. Explanatory console. The flaw is not detailed.',
      heading: 'A patch on the way',
      body: 'Official advisories rarely name victims; the press connects the threads afterwards.',
      technical:
        'Advisory 979352 (14 Jan 2010; updated 21 Jan): vulnerability in Internet Explorer; fixed with MS10-002 (CVE-2010-0249). Version 1.1 mentions “limited, targeted attacks”. The advisory names neither Google nor China.',
      defense: 'Apply out-of-band updates when attacks are under way.',
    },
    decision: {
      title: 'Ending censorship',
      narration:
        'Google announced it was no longer willing to censor its search results in China, even if that meant closing Google.cn and its offices there. A security incident ended up becoming a political stand-off.',
      note: 'Google quotes as reported by Citizen Lab and Technology Review. Explanatory console.',
      heading: 'A business and principle decision',
      body: 'A security incident ended up becoming a political stand-off.',
      technical:
        'Per Citizen Lab, Google said it “may well mean having to shut down Google.cn”, a move “driven by our executives in the United States”. The White House called the intrusion Google attributes to China “troubling”.',
      defense: 'Security incidents also force decisions at the top.',
    },
    attrib: {
      title: 'Who did it?',
      narration:
        'Google placed the origin in China, but researchers stressed that the attackers’ relationship with the Chinese government is not known. That an attack comes from a country does not prove who ordered it.',
      note: 'Citizen Lab and Technology Review. Attribution unconfirmed. Explanatory console.',
      heading: 'Origin is not authorship',
      body: 'That an attack comes from a country does not prove who ordered it.',
      technical:
        'Nart Villeneuve (Citizen Lab): “we often don’t know their relationship with the Chinese government”. The New York Times: attribution remained unclear.',
      defense: 'Distrust quick attributions, whether for or against.',
    },
    timeline: {
      title: 'From detection to announcement',
      narration:
        'Four weeks separated detection from Google’s public decision. Two days later, Microsoft published its advisory. The time between detecting and telling was used to warn other victims and prepare the announcement.',
      note: 'Approximate dates: “mid-December” is placed at 15 Dec; Adobe, Google and Microsoft dates from the sources.',
      heading: 'Timeline',
      body: 'The time between detecting and telling was used to warn other victims and prepare the announcement.',
      technical:
        'Mid-December 2009: detection; 2 Jan 2010: Adobe learned of it; 12 Jan: Google’s announcement; 14 Jan: Microsoft advisory 979352.',
      defense: 'Decide in advance when and how an incident is communicated.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Two-step verification, up-to-date patches, training against targeted lures, network segmentation, information sharing and a response plan. Against targeted attacks no single measure is enough: layers are added and watched.',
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
      main: 'Mid-December 2009',
      caption: 'The detection is Google’s, quoted by MIT Technology Review.',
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

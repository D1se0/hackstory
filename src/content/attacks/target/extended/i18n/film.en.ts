/** Texts for the extended version of Target 2013. */
export const filmEn = {
  title: 'Target 2013, in depth',
  subtitle: 'The full story of the HVAC contractor’s key',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what was read and what was reported through the press are told apart on screen. The images are diagrams; no code or technique is shown.',
  steps: {
    intro: {
      title: 'December 2013',
      narration:
        'December two thousand and thirteen. One of the largest store chains in the United States acknowledges that the payment data of tens of millions of customers has been stolen. The way in was not the front door, but a heating and cooling supplier’s. This is the story of Target.',
      heading: 'Through the service entrance',
      body: 'Big attacks tend to start at the least watched link.',
    },
    thirdparty: {
      title: 'What third-party risk is',
      narration:
        'No company works alone. It has heating, cleaning and logistics suppliers, sometimes with access to its networks for billing or maintenance. Every access granted to a third party is one more door, and its security depends on the supplier’s, which is usually a much smaller company. This is called third-party risk, and Target’s case is the most cited example: they did not come in through the main door, but through a supplier’s.',
      heading: 'One more door',
      body: 'General explanation of the concept.',
    },
    season: {
      title: 'The 2013 shopping season',
      narration:
        'In the middle of the two thousand and thirteen holiday season, millions of people pay by card in Target stores. Unknown to anyone, their data is being copied. Paying is an everyday act; someone watching is not.',
      note: 'Intrusion date per the attorneys general: on or about 12 November 2013.',
      heading: 'Everyday purchases, an invisible risk',
      body: 'Paying is an everyday act; someone watching is not.',
      technical:
        'State attorneys general place initial access “on or about 12 Nov 2013”; California speaks of payment data compromised during the holiday season.',
    },
    vendor: {
      title: 'An HVAC contractor',
      narration:
        'The way in was a heating and refrigeration contractor with remote access to Target’s network for billing. Its credentials were stolen. The attackers did not go after Target: they went after whoever held a key. In practice: require two-factor and least privilege from every supplier with access.',
      note: 'Senate staff report, as told by CBS; the report itself could not be read.',
      heading: 'The weakest link',
      body: 'The attackers did not go after Target: they went after whoever held a key.',
      technical:
        'CBS: Fazio Mechanical Services, a Pennsylvania company with remote access for billing and project management; its credentials were stolen, per the report, through phishing emails. A former vendor manager said Target rarely required two-factor authentication from low-level contractors.',
      defense: 'Require two-factor and least privilege from every supplier with access.',
    },
    stolencreds: {
      title: 'A supplier’s credentials',
      narration:
        'The attorneys general say the attackers accessed a Target access server with credentials stolen from an outside supplier. The supplier’s name comes from CBS, not from the prosecutors. How the credentials were stolen or what was done with them inside is not explained here. What matters for learning is the chain: a failure at a third party that opens a door in the large company, without anyone seeing it.',
      heading: 'A chain of trust',
      body: 'The supplier’s name comes from CBS.',
    },
    chain: {
      title: 'From key to server',
      narration:
        'With the contractor’s credentials, the attackers entered a Target access server. From there they moved toward the rest of the network. Access with valid credentials does not trigger intrusion alarms, which is why it is so dangerous. In practice: watch third-party credential use and limit it to what is needed.',
      note: 'Illustrative diagram. Per the state attorneys general and the Senate report.',
      heading: 'A legitimate key',
      body: 'Access with valid credentials does not trigger intrusion alarms, which is why it is so dangerous.',
      technical:
        'The attorneys general: the attackers accessed a Target access server using credentials stolen from a third-party vendor.',
      defense: 'Watch third-party credential use and limit it to what is needed.',
    },
    segment: {
      title: 'No compartments',
      narration:
        'The network did not properly separate the most sensitive from the rest. That allowed a billing access to end up near the payment terminals. If everything is connected, whoever enters through the small reaches the big. In practice: segment: payment systems should not be reachable from supplier accesses.',
      note: 'Illustrative diagram. Senate report finding, per CBS.',
      heading: 'A flat network',
      body: 'If everything is connected, whoever enters through the small reaches the big.',
      technical:
        'CBS, citing the report: Target “failed to isolate its most sensitive assets from the rest of its network”.',
      defense: 'Segment: payment systems should not be reachable from supplier accesses.',
    },
    flatnet: {
      title: 'A network without compartments',
      narration:
        'CBS, citing the Senate report, records that Target did not isolate its most sensitive assets from the rest of its network. That is, once inside, there were no walls between the least sensitive part and the one holding payment data. Segmenting a network is like putting fire doors in a building: a fire in one room does not pass to the others. The later settlement required segmenting the card-data environment.',
      heading: 'Fire doors for a network',
      body: 'Segmentation was required later in the settlement.',
    },
    alerts: {
      title: 'The alarms rang',
      narration:
        'Target’s detection system issued warnings when the malicious program was installed and when the data’s exit was prepared. According to the Senate report, nobody acted. An alert that nobody follows is noise. In practice: define who handles each alert and within what time, and measure it.',
      note: 'NBC (Reuters) and CBS. The Senate report could not be read. Explanatory console.',
      heading: 'Seeing the alarm is not answering it',
      body: 'An alert that nobody follows is noise.',
      technical:
        'NBC: Target “failed to respond to multiple automated warnings” from its anti-intrusion software about malware installation and the escape routes for stolen data. CBS: it could have followed the alerts or let the system delete the malware automatically.',
      defense: 'Define who handles each alert and within what time, and measure it.',
    },
    ignoredalerts: {
      title: 'Warnings that were not heeded',
      narration:
        'NBC reports that Target did not respond to multiple automatic warnings from its intrusion-prevention program about the installation of the malware and the exit routes for the data. CBS adds that it could follow the alerts or let the system remove the program automatically. The technology detected something; acting was missing. It is a classic lesson: having an alarm is of no use if nobody listens or if it has not been decided what to do when it sounds.',
      heading: 'An alarm that sounded',
      body: 'It was detected, but not acted on.',
    },
    exfil: {
      title: 'The data leaves',
      narration:
        'The stolen data was sent to outside servers, at least one in Russia. The report says an allow list would have dismissed those connections. A store has no reason to talk to certain servers. In practice: limit outbound traffic to the destinations your business needs.',
      note: 'CBS, citing the Senate report. Explanatory console.',
      heading: 'Traffic that should not exist',
      body: 'A store has no reason to talk to certain servers.',
      technical:
        'CBS quotes the report: “a white list could have dismissed connections between Target’s network and Russia-based internet servers”.',
      defense: 'Limit outbound traffic to the destinations your business needs.',
    },
    whitelist: {
      title: 'A connection to Russia',
      narration:
        'CBS cites the Senate report: an allow list could have ruled out connections between Target’s network and internet servers in Russia. An allow list is a list of permitted destinations: what is not on the list is blocked. It is a barrier simple to describe and hard to maintain, because a large company communicates with thousands of legitimate sites. Even so, here it would have made the difference, according to the report.',
      heading: 'Allowing only what is known',
      body: 'What the report says is cited through CBS.',
    },
    scale: {
      title: 'More than forty-one million',
      narration:
        'According to the attorneys general, more than forty-one million payment card accounts were affected, and the contact information of more than sixty million customers. Figures vary depending on what is counted: cards or people.',
      note: 'Attorneys general figures (CT and DC). California speaks of over 40 million customers.',
      heading: 'One of the biggest breaches of its time',
      body: 'Figures vary depending on what is counted: cards or people.',
      technical:
        'Attorneys general (CT, DC): more than 41 million payment card accounts and contact information for more than 60 million customers. California: over 40 million customers with payment card data compromised.',
    },
    fortyone: {
      title: 'Two counts',
      narration:
        'The attorneys general of Connecticut and Washington D.C. speak of more than forty-one million payment card accounts and contact data of more than sixty million customers. California says more than forty million customers had card data compromised. They are not contradictory figures: they measure different things, accounts versus customers and cards versus contacts. They are presented attributed, and not added.',
      heading: 'Not added up',
      body: 'Card accounts and contacts are different units.',
    },
    data: {
      title: 'Which data',
      narration:
        'Card numbers, expiry dates and verification codes, plus names, phone numbers and addresses. Also debit PINs, although encrypted. Payment data expires; personal data does not. In practice: minimise what you store: what you do not have cannot be stolen.',
      note: 'Attorneys general (CT and DC).',
      heading: 'Data to pay and data to identify',
      body: 'Payment data expires; personal data does not.',
      technical:
        'Attorneys general: names, phone numbers, emails and mailing addresses; card numbers, expiry dates and CVV1 codes; encrypted debit PINs.',
      defense: 'Minimise what you store: what you do not have cannot be stolen.',
    },
    senate: {
      title: 'The Senate report',
      narration:
        'In March two thousand and fourteen, the Senate Commerce Committee staff concluded that Target missed several opportunities to stop the attack. The chief financial officer testified before the Senate. The report had no access to Target’s internal records. In practice: learn from public reports: they describe failures that repeat.',
      note: 'NBC (Reuters, 25 Mar 2014) and CBS. The report could not be read; it relies on public information.',
      heading: 'Missed opportunities',
      body: 'The report had no access to Target’s internal records.',
      technical:
        'NBC: “Target missed a number of opportunities along the kill chain”. CBS: the report relies on media reports and published analyses, not Target’s forensic data, and acknowledges the full story may not be known until its forensic examination ends.',
      defense: 'Learn from public reports: they describe failures that repeat.',
    },
    limits: {
      title: 'A report with limits',
      narration:
        'NBC cites the report: Target missed several opportunities along the attack chain. But CBS notes a key caution: the report is based on published news and analysis, not on Target’s forensic data, and acknowledges that the full story may not be known until the forensic analysis is complete. The Senate report itself could not be read, and what it says is cited through CBS and NBC. It is a useful source, but not a definitive one.',
      heading: 'A useful source, not a definitive one',
      body: 'The Senate report could not be read directly.',
    },
    settlement: {
      title: 'An eighteen-and-a-half-million agreement',
      narration:
        'In May two thousand and seventeen, Target paid eighteen and a half million dollars in a settlement with forty-seven states and Washington. It committed to strengthening its security. More important than the money was what it was bound to change. In practice: penalties often come with concrete obligations: they are a list of what you were expected to do.',
      note: 'Attorneys general of Connecticut, California and the District of Columbia.',
      heading: 'The largest multistate data-breach settlement to date',
      body: 'More important than the money was what it was bound to change.',
      technical:
        'On 23 May 2017: $18.5 million. Target must maintain a security program with a responsible executive, an independent assessment, segment the cardholder data environment and require two-factor authentication on certain accounts.',
      defense:
        'Penalties often come with concrete obligations: they are a list of what you were expected to do.',
    },
    deal: {
      title: 'What Target signed',
      narration:
        'On the twenty-third of May two thousand and seventeen, Target agreed to pay eighteen and a half million dollars to the attorneys general. It must also maintain a security programme with a responsible officer, an independent assessment, segment the card-data environment and require two-factor authentication on certain accounts. The non-financial part is the most lasting: they are operating commitments. Target’s own cost and criminal proceedings were not found, so they are not cited.',
      heading: 'A settlement with duties',
      body: 'No own cost for Target or criminal proceedings in the sources.',
    },
    timeline: {
      title: 'From intrusion to settlement',
      narration:
        'Four months to the Senate report, and more than three years to the settlement with the states. A security incident can pursue a company for years. In practice: document every decision during the incident: you will be asked years later.',
      note: 'Dates from the attorneys general, NBC and CBS.',
      heading: 'Timeline',
      body: 'A security incident can pursue a company for years.',
      technical:
        'Initial intrusion, on or about 12 Nov 2013; Senate staff report, 25 Mar 2014; settlement with the attorneys general, 23 May 2017.',
      defense: 'Document every decision during the incident: you will be asked years later.',
    },
    unreadtg: {
      title: 'What could not be read',
      narration:
        'There are limits to state. The Senate report, Target’s statement and Krebs’s article returned an access error and could not be read. The exact date of the public announcement, the nineteenth of December two thousand and thirteen, appears only in a partial summary, so it is not asserted. There is no figure for Target’s own cost or criminal proceedings in the sources read. All of this is kept visible so each claim has its source.',
      heading: 'Each claim, with its source',
      body: 'The exact announcement is not asserted.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Control suppliers, two-factor, segment the network, act on alerts, watch data leaving and store the minimum. None of these measures is new; the hard part is doing them all at once. In practice: review what outside access each supplier has and whether you could reach payments from it.',
      heading: 'Every link counts',
      body: 'None of these measures is new; the hard part is doing them all at once.',
      technical:
        'The measures match what Target was obliged to do and what the Senate report points to.',
      defense:
        'Review what outside access each supplier has and whether you could reach payments from it.',
    },
    hearing: {
      title: 'Facing the public',
      narration:
        'Target’s chief financial officer, John Mulligan, testified before the Senate. According to CBS, the month before he had already apologised to another committee. The company’s spokeswoman declined to comment on the report before his testimony.',
      note: 'CBS and NBC (Reuters). Explanatory console.',
      heading: 'A crisis that is also public',
      body: 'When millions of records leak, the response is no longer just technical.',
      technical:
        'NBC: the witnesses included CFO John Mulligan and the FTC chair; CBS: Mulligan had apologised the previous month to the Senate Judiciary Committee.',
      defense: 'Prepare in advance who speaks and what can be said when it happens.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Target left four lessons. The entry was a supplier, not the system itself. The alarms rang, but per the report nobody acted. A network without compartments lets the small reach the big. And the penalty came with a list of security obligations.',
      heading: 'Defence in layers',
      body: 'Controlled suppliers, handled alerts, a segmented network and clear obligations.',
      defense: 'Review today which suppliers have remote access and with which credentials.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    alert1: 'Warning when the malicious program was installed',
    alert2: 'Warning about the data’s exit routes',
    noreply: 'Per the report, there was no response',
    auto: 'The system could have been left to delete it by itself',
    out1: 'Data sent to outside servers',
    out2: 'At least one, in Russia',
    white: 'An allow list of destinations would have cut it',
    rep1: 'March 2014: Senate staff report',
    rep2: '“Missed opportunities” along the attack',
    rep3: 'Based on public information, not internal data',
    rep4: 'The chief financial officer testifies to the Senate',
    x_stolencreds_1: 'Credentials stolen from an outside supplier (attorneys general)',
    x_stolencreds_2: 'Access to a Target access server',
    x_stolencreds_3: 'The supplier’s name: CBS, not the prosecutors',
    x_stolencreds_4: 'No technical details',
    x_flatnet_1: 'CBS (Senate report): most sensitive assets not isolated',
    x_flatnet_2: 'No walls between the low-sensitivity part and payment data',
    x_flatnet_3: 'Segmenting is like fitting fire doors',
    x_flatnet_4: 'The settlement required segmenting the card environment',
    x_ignoredalerts_1: 'NBC: did not respond to multiple automatic warnings',
    x_ignoredalerts_2: 'Warnings on the program and data exit routes',
    x_ignoredalerts_3: 'CBS: could follow the alerts or let it be removed automatically',
    x_ignoredalerts_4: 'An alarm without a response does not protect',
    x_whitelist_1: 'Senate report (via CBS): an allow list could have ruled out connections',
    x_whitelist_2: 'Connections between Target’s network and servers in Russia',
    x_whitelist_3: 'Allow list: only permitted destinations',
    x_whitelist_4: 'Simple to describe; hard to maintain',
    x_limits_1: 'NBC: “missed several opportunities” along the chain',
    x_limits_2: 'CBS: based on published news and analysis, not forensic data',
    x_limits_3: 'Acknowledges the full story may not be known',
    x_limits_4: 'The Senate report: could not be read directly',
    x_deal_1: '23 May 2017: $18.5 million to the attorneys general',
    x_deal_2: 'A responsible officer for the security programme',
    x_deal_3: 'Independent assessment; segment the card environment',
    x_deal_4: 'Two-factor on certain accounts',
    x_unreadtg_1: 'Senate report, Target statement, Krebs: access error',
    x_unreadtg_2: 'Exact public announcement: only a partial summary, not asserted',
    x_unreadtg_3: 'Target’s own cost: not recorded',
    x_unreadtg_4: 'Criminal proceedings: none found',
    cfo1: 'March 2014: the chief financial officer testifies',
    cfo2: 'A month earlier: apologies to another committee (CBS)',
    cfo3: 'The spokeswoman declines to comment on the report',
  },
  nodes: {
    vendorpc: 'HVAC contractor',
    gate: 'Access server',
    inner: 'Internal network',
    pos1: 'Payment terminal',
    pos2: 'Payment terminal',
  },
  flow: {
    vendorcreds: {
      name: 'A supplier’s credentials',
      desc: 'Stolen from a contractor.',
    },
    gateway: {
      name: 'Access server',
      desc: 'Entry with a valid key.',
    },
    network: {
      name: 'Target’s network',
      desc: 'Without enough compartments.',
    },
  },
  cards: {
    season: {
      kicker: 'On or about 12 November',
      main: '2013 season',
      caption: 'Initial access with credentials stolen from a supplier.',
    },
    scale: {
      kicker: 'Payment card accounts affected',
      main: '>41 million',
      caption:
        'And contact information of over 60 million customers (CT and DC attorneys general).',
    },
    thirdparty: {
      kicker: 'A key idea',
      main: 'Every supplier’s access is one more door',
      caption: 'A general explanation of third-party risk.',
    },
    fortyone: {
      kicker: 'Card accounts affected (attorneys general)',
      main: '>41M',
      caption:
        'And contact data of more than 60 million customers; California says over 40 million.',
    },
    intro: {
      kicker: 'Target',
      main: 'December 2013',
      caption: 'Payment data of tens of millions of customers, stolen.',
    },
  },
  docs: {
    fazio: {
      title: 'The supplier',
      stamp: 'CBS',
      l1: 'A Pennsylvania HVAC company.',
      l2: 'Remote access for billing and projects.',
      l3: 'Credentials stolen, per the report, by phishing.',
    },
    weak: {
      title: 'The weakness',
      stamp: 'Senate report',
      l1: 'Two-factor rarely required of contractors.',
      l2: 'No real-time monitoring.',
      l3: 'Access to a network without compartments.',
    },
    cards: {
      title: 'Payment data',
      stamp: 'Attorneys general',
      l1: 'Card numbers and expiry dates.',
      l2: 'Verification codes.',
      l3: 'Debit PINs, encrypted.',
    },
    people: {
      title: 'Personal data',
      stamp: 'Attorneys general',
      l1: 'Names.',
      l2: 'Phone numbers and emails.',
      l3: 'Mailing addresses.',
    },
    money: {
      title: 'The settlement',
      stamp: '23 May 2017',
      l1: '$18.5 million.',
      l2: '47 states and Washington.',
      l3: 'The largest multistate settlement until then.',
    },
    duty: {
      title: 'What it must do',
      stamp: 'Attorneys general',
      l1: 'A security program with a responsible executive.',
      l2: 'An independent assessment.',
      l3: 'Segment and require two-factor.',
    },
  },
  milestones: {
    access: '12 November 2013: initial access',
    report: '25 March 2014: Senate report',
    deal: '23 May 2017: settlement with the states',
  },
  measures: {
    vendors: 'Control suppliers',
    twofactor: 'Two-factor',
    segment: 'Segment the network',
    alerts: 'Act on alerts',
    egress: 'Watch data leaving',
    minimize: 'Store the minimum',
  },
  layers: {
    vendorit: {
      name: 'Suppliers',
      desc: 'Two-factor and least privilege.',
    },
    alertit: {
      name: 'Alerts',
      desc: 'With an owner and a deadline.',
    },
    splitit: {
      name: 'Segment',
      desc: 'Payments out of reach of the rest.',
    },
    dutyit: {
      name: 'Obligations',
      desc: 'Program, assessment and owner.',
    },
  },
  ending: {
    stats: {
      cards: {
        value: '>{{n, number}}',
        label: 'payment card accounts affected (attorneys general)',
      },
      people: {
        value: '>{{n, number}}',
        label: 'customers with contact data affected (attorneys general)',
      },
      states: {
        value: '{{n, number}}',
        label: 'states, plus Washington, in the 2017 settlement',
      },
      settlement: {
        value: '{{n, number}} M$',
        label: 'from the 2017 multistate settlement',
      },
    },
    lessons: {
      vendor: 'The entry was a supplier, not the system itself.',
      alerts: 'The alarms rang, but per the report nobody acted.',
      segment: 'A network without compartments lets the small reach the big.',
      duty: 'The penalty came with a list of security obligations.',
    },
    protections: {
      vendors: 'Limit and watch suppliers’ access.',
      twofactor: 'Require two-factor from everyone with remote access.',
      segment: 'Isolate payment systems.',
      alerts: 'Define who handles each alert and when.',
      egress: 'Watch outbound traffic.',
      minimize: 'Store only the data needed.',
    },
  },
};

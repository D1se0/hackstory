/** Texts for the Target 2013 cinematic. */
export const filmEn = {
  title: 'Target 2013',
  subtitle: 'The HVAC contractor’s key',
  intro:
    'Educational recreation based on the sources cited at the end. The screens are simulated, times are compressed and no code or technique is shown.',
  steps: {
    season: {
      title: 'The 2013 shopping season',
      narration:
        'In the middle of the two thousand and thirteen holiday season, millions of people pay by card in Target stores. Unknown to anyone, their data is being copied.',
      note: 'Intrusion date per the attorneys general: on or about 12 November 2013.',
      heading: 'Everyday purchases, an invisible risk',
      body: 'Paying is an everyday act; someone watching is not.',
      technical:
        'State attorneys general place initial access “on or about 12 Nov 2013”; California speaks of payment data compromised during the holiday season.',
    },
    vendor: {
      title: 'An HVAC contractor',
      narration:
        'The way in was a heating and refrigeration contractor with remote access to Target’s network for billing. Its credentials were stolen.',
      note: 'Senate staff report, as told by CBS; the report itself could not be read.',
      heading: 'The weakest link',
      body: 'The attackers did not go after Target: they went after whoever held a key.',
      technical:
        'CBS: Fazio Mechanical Services, a Pennsylvania company with remote access for billing and project management; its credentials were stolen, per the report, through phishing emails. A former vendor manager said Target rarely required two-factor authentication from low-level contractors.',
      defense: 'Require two-factor and least privilege from every supplier with access.',
    },
    chain: {
      title: 'From key to server',
      narration:
        'With the contractor’s credentials, the attackers entered a Target access server. From there they moved toward the rest of the network.',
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
        'The network did not properly separate the most sensitive from the rest. That allowed a billing access to end up near the payment terminals.',
      note: 'Illustrative diagram. Senate report finding, per CBS.',
      heading: 'A flat network',
      body: 'If everything is connected, whoever enters through the small reaches the big.',
      technical:
        'CBS, citing the report: Target “failed to isolate its most sensitive assets from the rest of its network”.',
      defense: 'Segment: payment systems should not be reachable from supplier accesses.',
    },
    alerts: {
      title: 'The alarms rang',
      narration:
        'Target’s detection system issued warnings when the malicious program was installed and when the data’s exit was prepared. According to the Senate report, nobody acted.',
      note: 'NBC (Reuters) and CBS. The Senate report could not be read. Explanatory console.',
      heading: 'Seeing the alarm is not answering it',
      body: 'An alert that nobody follows is noise.',
      technical:
        'NBC: Target “failed to respond to multiple automated warnings” from its anti-intrusion software about malware installation and the escape routes for stolen data. CBS: it could have followed the alerts or let the system delete the malware automatically.',
      defense: 'Define who handles each alert and within what time, and measure it.',
    },
    exfil: {
      title: 'The data leaves',
      narration:
        'The stolen data was sent to outside servers, at least one in Russia. The report says an allow list would have dismissed those connections.',
      note: 'CBS, citing the Senate report. Explanatory console.',
      heading: 'Traffic that should not exist',
      body: 'A store has no reason to talk to certain servers.',
      technical:
        'CBS quotes the report: “a white list could have dismissed connections between Target’s network and Russia-based internet servers”.',
      defense: 'Limit outbound traffic to the destinations your business needs.',
    },
    scale: {
      title: 'More than forty-one million',
      narration:
        'According to the attorneys general, more than forty-one million payment card accounts were affected, and the contact information of more than sixty million customers.',
      note: 'Attorneys general figures (CT and DC). California speaks of over 40 million customers.',
      heading: 'One of the biggest breaches of its time',
      body: 'Figures vary depending on what is counted: cards or people.',
      technical:
        'Attorneys general (CT, DC): more than 41 million payment card accounts and contact information for more than 60 million customers. California: over 40 million customers with payment card data compromised.',
    },
    data: {
      title: 'Which data',
      narration:
        'Card numbers, expiry dates and verification codes, plus names, phone numbers and addresses. Also debit PINs, although encrypted.',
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
        'In March two thousand and fourteen, the Senate Commerce Committee staff concluded that Target missed several opportunities to stop the attack. The chief financial officer testified before the Senate.',
      note: 'NBC (Reuters, 25 Mar 2014) and CBS. The report could not be read; it relies on public information.',
      heading: 'Missed opportunities',
      body: 'The report had no access to Target’s internal records.',
      technical:
        'NBC: “Target missed a number of opportunities along the kill chain”. CBS: the report relies on media reports and published analyses, not Target’s forensic data, and acknowledges the full story may not be known until its forensic examination ends.',
      defense: 'Learn from public reports: they describe failures that repeat.',
    },
    settlement: {
      title: 'An eighteen-and-a-half-million agreement',
      narration:
        'In May two thousand and seventeen, Target paid eighteen and a half million dollars in a settlement with forty-seven states and Washington. It committed to strengthening its security.',
      note: 'Attorneys general of Connecticut, California and the District of Columbia.',
      heading: 'The largest multistate data-breach settlement to date',
      body: 'More important than the money was what it was bound to change.',
      technical:
        'On 23 May 2017: $18.5 million. Target must maintain a security program with a responsible executive, an independent assessment, segment the cardholder data environment and require two-factor authentication on certain accounts.',
      defense:
        'Penalties often come with concrete obligations: they are a list of what you were expected to do.',
    },
    timeline: {
      title: 'From intrusion to settlement',
      narration:
        'Four months to the Senate report, and more than three years to the settlement with the states.',
      note: 'Dates from the attorneys general, NBC and CBS.',
      heading: 'Timeline',
      body: 'A security incident can pursue a company for years.',
      technical:
        'Initial intrusion, on or about 12 Nov 2013; Senate staff report, 25 Mar 2014; settlement with the attorneys general, 23 May 2017.',
      defense: 'Document every decision during the incident: you will be asked years later.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Control suppliers, two-factor, segment the network, act on alerts, watch data leaving and store the minimum.',
      heading: 'Every link counts',
      body: 'None of these measures is new; the hard part is doing them all at once.',
      technical:
        'The measures match what Target was obliged to do and what the Senate report points to.',
      defense:
        'Review what outside access each supplier has and whether you could reach payments from it.',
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

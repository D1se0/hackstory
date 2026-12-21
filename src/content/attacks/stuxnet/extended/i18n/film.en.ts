/** Texts for the extended version of Stuxnet. */
export const filmEn = {
  title: 'Stuxnet, in depth',
  subtitle: 'The full story of the weapon that broke machines',
  intro:
    'Extended, documentary-style version, about sixteen minutes long. Educational recreation based on the sources cited at the end: what is confirmed, what the press has reported and what is disputed are told apart on screen. The images are diagrams; there is no code and no real commands.',
  steps: {
    revealed: {
      title: 'August 2002',
      narration:
        'August 2002. An Iranian opposition group reveals that, in the middle of the desert near the town of Natanz, Iran is building a large facility to enrich uranium. Until then, almost nobody outside the country knew. It is the start of a story that will end in the first known cyberattack against industrial machines.',
      note: 'Date and origin per Wikipedia; the pages consulted disagree on the group’s name.',
      heading: 'A secret in the desert',
      body: 'Enriching uranium makes fuel for power plants and, taken much further, weapons. Iran said its programme was civilian; many countries did not believe it.',
      technical:
        'In February 2003, the IAEA director visited the plant: 160 centrifuges were complete and about 1,000 more under construction (Wikipedia, citing the IAEA).',
    },
    world: {
      title: 'A conflict with many stages',
      narration:
        'Natanz sits in the desert south of Tehran. From Vienna, the International Atomic Energy Agency inspects. From New York, the Security Council imposes sanctions: by 2010 there are four rounds. Iran says its programme is peaceful. Stopping Natanz with bombs would mean war.',
      note: 'Four rounds of UN sanctions, per CBS/AP (November 2010).',
      heading: 'Diplomatic pressure and oversight',
      body: 'Inspections, sanctions and negotiations had been going on for years. A military option was extremely risky. Someone looked for a third way: sabotage without firing a shot.',
      technical:
        'Iran suspended enrichment in 2004 during talks with the EU. On 10 January 2006 it removed the IAEA seals and resumed.',
      defense:
        'When a political conflict moves onto infrastructure, defence stops being only technical.',
    },
    cascade: {
      title: 'A cascade of fragile machines',
      narration:
        'A centrifuge is a cylinder that spins at dizzying speed to separate uranium. They are grouped into cascades: at Natanz, of one hundred and sixty-four machines. Look at the grey dots: they are machines isolated because something failed. Iran had lived with that trickle of failures since day one.',
      note: 'Illustrative diagram: the real arrangement of the machines is different.',
      heading: 'A forest of rotors',
      body: 'Each dot is a machine. When one breaks it is isolated and the cascade keeps running. That tolerance of faults is how Iran sustained its programme.',
      technical:
        'The model is the IR-1, from a European design of the Sixties and Seventies that reached Iran through the A. Q. Khan network. According to Langner it performs, at best, half of what is theoretically possible, and until 2012 cascades of 164 machines were used.',
      defense:
        'A system that expects constant failures needs its own protections, and those protections are attack surface too.',
    },
    rpm: {
      title: 'Sixty-three thousand turns',
      narration:
        'Sixty-three thousand turns per minute. At that speed a metal rotor is an extremely delicate part: a little too much pressure, or a spin faster than it should be, and it breaks. That physical fragility will be the real target of the attack. Not the computer: the machine.',
      note: 'Figure from Khan, cited by Langner.',
      heading: 'The weakness is in the physics',
      body: 'An attack that wants to break something must know how it breaks. Here the weakness was not badly written software but a rotor that does not forgive excess.',
      technical:
        'Stress on the rotor wall depends on speed and on gas pressure. At room temperature, uranium hexafluoride solidifies at about 100 millibar (Langner).',
      defense:
        'Knowing the physical weaknesses of what you control matters as much as knowing the software ones.',
    },
    layers: {
      title: 'Three layers',
      narration:
        'To understand the attack you have to see three layers. At the top, the Windows computers. In the middle, the industrial controllers, which give orders in real time. At the bottom, the physics: valves, motors and rotors. A cyber-physical attack needs all three: one to get in, one to manipulate and the last to damage.',
      note: 'Langner’s scheme.',
      heading: 'From the bit to the rotor',
      body: 'An ordinary computer flaw ends on a screen. Here, each layer opens the next, until you reach something that really breaks.',
      technical:
        'Langner distinguishes the IT layer (propagation), the control-system layer (manipulating the process) and the physical layer (damage by exploiting a physical fragility).',
      defense: 'Defending only the IT layer leaves the other two open.',
    },
    protection: {
      title: 'The protection that became a door',
      narration:
        'Iran designed its own protection system to cope with failures. Three fast valves per centrifuge isolate the one that vibrates. In addition, an exhaust valve per stage releases excess pressure into a dump system. One fix on top of another fix: it works, but with a weak spot that someone knew how to see.',
      note: 'Per Langner’s analysis.',
      heading: 'A workaround on a workaround',
      body: 'When several machines are isolated in the same stage, the gas pressure rises. The solution was an exhaust valve. Everything depends on the pressure sensors telling the truth.',
      technical:
        'Each Siemens S7-417 controller in this system governs up to six cascades (984 centrifuges), according to Langner.',
      defense: 'A protection that is too clever concentrates risk in a few components.',
    },
    olympic: {
      title: 'Olympic Games',
      narration:
        'According to the press, the United States and Israel chose another path: a secret operation called Olympic Games, begun under Bush and expanded by Obama. No government has officially confirmed it. What follows tells what is known about the weapon; about its authors, only what has been reported.',
      note: 'Attribution per the press (via Wikipedia): no government has confirmed it.',
      heading: 'Sabotage without firing a shot',
      body: 'The idea was to delay the nuclear programme without a war. Sabotaging equipment with tampered parts had been done before; Stuxnet took that idea into the digital world.',
      technical:
        'The New York Times (June 2012) attributed the operation to the United States with Israel’s collaboration. Wikipedia places the start in 2006. Neither the US nor Israel has openly acknowledged it.',
      defense:
        'Attributing an attack calls for caution: technical clues rarely prove who ordered it.',
    },
    versions: {
      title: 'A family of weapons',
      narration:
        'The weapon had several versions. The oldest known is a sample submitted in 2007 to a collaborative analysis service, which nobody understood. There is another compiled in June 2009, another in March 2010 and a last one in April. That one would end up catching half the world’s attention.',
      note: 'Compilation dates per Symantec; the 2007 sample per Langner.',
      heading: 'Three versions and an old clue',
      body: 'Each version changes how it gets in and how it acts. The first was discreet; the last, much noisier, and that is why it was found.',
      technical:
        'Symantec analysed 3,280 samples and found three variants. The March 2010 one caused 69% of infections. The April one is almost identical.',
      defense: 'Keep the samples your tools left unclassified: they can hold clues years later.',
    },
    twoattacks: {
      title: 'Two attacks in one',
      narration:
        'Inside the program there are two different attacks. The first, far more complex, sought to overload the machines’ pressure. The second, simpler and noisier, changed the spin speed. For years, almost everyone talked only about the second.',
      note: 'Per Langner (2013).',
      heading: 'Pressure and speed',
      body: 'Both seek the same thing, a damaged rotor, by different paths. And they attack different components of the plant.',
      technical:
        'There is no coordination between them in the code: they are independent. In the 2009 version the pressure attack is still in the program, but no longer runs.',
      defense:
        'A weapon with two tactics forces you to check every controller, not only those that already raised suspicion.',
    },
    sealed: {
      title: 'Closing the outlets',
      narration:
        'This is, in essence, how the pressure attack works. The program closes the cascade’s gas outlets, so gas comes in but cannot get out. Pressure rises in the machines still connected and the rotor suffers. The attackers watched closely to stop in time: they wanted wear, not an explosion.',
      note: 'Illustrative diagram of Langner’s analysis.',
      heading: 'Stress instead of blast',
      body: 'Causing a spectacular failure would have given the sabotage away. Slow wear looks like an ordinary fault in machines that were already unreliable.',
      technical:
        'So that the protection system would not correct it, the program altered what the pressure sensors reported; according to Langner, with some uncertainty.',
      defense:
        'A sensor’s readings are not reality: cross-check them with independent measurements.',
    },
    loop: {
      title: 'The twenty-one-second loop',
      narration:
        'Meanwhile, the control room saw something else. The program recorded twenty-one seconds of normal readings and replayed them in a loop on the screens, so neither the operators nor the alarms noticed anything. It is the movie burglar’s trick: the guard watches a video of the empty room.',
      note: 'Only the pressure attack replayed recorded readings; the speed attack did not (Langner).',
      heading: 'The screen that lies',
      body: 'When the screen and reality part ways, nobody reacts in time. On the left, what really happens; on the right, what the operator sees.',
      technical:
        'According to Langner, 21 seconds of input signals were recorded and replayed while the attack lasted. The legitimate code kept running on fake values.',
      defense: 'The operator’s screen must be checkable against an independent measurement.',
    },
    speed: {
      title: 'A motor out of control',
      narration:
        'In the later version, the trick changes: the motors are manipulated. The spin speed is raised to about eighty-four thousand six hundred turns for fifteen minutes and, in another run, it is slowed almost to a stop and then sped up again. The attack repeated roughly once a month.',
      note: 'Values from Langner; the chart uses motor frequency, not rpm.',
      heading: 'Speed up, slow down, wait',
      body: 'A rotor that passes through certain critical speeds suffers a lot. The attack did it on purpose, calmly, so as not to raise suspicion.',
      technical:
        'The program raised the spin from 63,000 to about 84,600 rpm for fifteen minutes, and in another run took it almost to zero. The effect is not deterministic: it gives a good chance of damage, not certainty (Langner).',
      defense:
        'Physical safety limits must live in the equipment itself, out of reach of the software that controls it.',
    },
    lowyield: {
      title: 'A low-yield weapon',
      narration:
        'For Langner, this was not a blow to destroy Natanz at once. Iran had thousands of spare centrifuges, so mass destruction would not have slowed its programme much more. What the weapon did was wear machines down bit by bit and drive the engineers to despair: a low-yield weapon, by design.',
      note: 'Langner’s interpretation: neither the attackers nor Iran have confirmed it.',
      heading: 'To choke, not to kill',
      body: 'In 2010 Iran had about four thousand centrifuges running and about five thousand in reserve. A single blow would have been made up. Continuous wear, besides, made its engineers look incompetent.',
      technical:
        'Langner estimates the setback caused at about two years; that is his own estimate. ISIS (Albright) is more cautious about the overall effect.',
      defense:
        'An attack that looks like an ordinary failure is far harder to detect than a spectacular one.',
    },
    airgap: {
      title: 'Cut off from the internet',
      narration:
        'Natanz’s network is cut off from the internet: that isolation is called an air gap. The engineering computers, running Siemens software, program the controllers, which in turn drive the machines. From outside there is no direct path: someone on the inside will have to cross it, without knowing.',
      note: 'Illustrative diagram.',
      heading: 'The “air gap”',
      body: 'Physically separating a network from the internet is good protection, but not absolute: programs and data have to get in somehow.',
      technical:
        'Engineering computers are ordinary Windows machines running the vendor’s software. Many controllers can only be configured locally, which is why laptops are so common (Langner).',
      defense: 'Isolation without control of what comes in is a door nobody watches.',
    },
    crossing: {
      title: 'How it crossed the gap',
      narration:
        'Nobody knows for certain how it crossed the gap. Three hypotheses are considered: a contractor’s laptop, a USB stick, or an infiltrated agent. The last was reported by the Dutch press in 2024, from an anonymous source. It is unconfirmed, and other experts doubt it.',
      note: 'None of the three hypotheses is confirmed.',
      heading: 'Three hypotheses, none proven',
      body: 'Researchers believe it arrived through third parties with access to the plant. It is the most widely accepted explanation, not a proven fact.',
      technical:
        'Symantec traced infections to five organizations (an inference from domain names). The first version had to be installed physically and did not spread without the engineering software.',
      defense:
        'Suppliers and contractors are part of your network even when they are not inside it. Check their equipment before connecting it.',
    },
    signed: {
      title: 'Signed with a trusted name',
      narration:
        'For Windows to accept it, part of the program was signed with digital certificates from two real companies: Realtek and JMicron. A valid signature is like a uniform: it opens doors. The certificates were revoked in July 2010, but how their keys were obtained has still not been explained in public.',
      note: 'Revocation dates: Symantec. That the certificates were “stolen” is an inference.',
      heading: 'The stolen uniform',
      body: 'A signature says “this company made this and nobody changed it”. With the company’s keys, the malware looked like a legitimate driver.',
      technical:
        'The Realtek certificate was revoked on 16 July 2010 and the JMicron one on the 22nd. Symantec treats how both were obtained as speculation.',
      defense:
        'A valid signature does not guarantee something is good. Signing keys must be kept on protected devices.',
    },
    fiveorgs: {
      title: 'Five organizations',
      narration:
        'Symantec reconstructed the start of the epidemic. Almost twelve thousand infections traced back to only ten initial infections in five organizations. That suggests a targeted attack, not a random explosion. But it is a deduction from computer names, and Symantec itself urges caution with conclusions.',
      note: 'Symantec’s inference from domain names; not confirmed.',
      heading: 'The trail of the first victims',
      body: 'Following the trail backwards, nearly everything came from a few organizations. That points to a specific target, though it does not say who was behind it.',
      technical:
        'Symantec recorded about 1,800 domain names. It warns that timings may be off because of time zones or badly set clocks, and cautions against drawing attribution conclusions.',
      defense: 'The fewer organizations share access, the fewer channels there are for contagion.',
    },
    trusted: {
      title: 'It did not escape: it travelled',
      narration:
        'A legend says it escaped through a mistake and slipped onto the internet. According to Langner, that cannot be so: an infected controller does not contain the program that infects computers. Most likely it travelled on the laptop of a contractor who worked for other clients and, through trusted networks and remote connections, went round the world.',
      note: 'Langner’s analysis. The “mistake” version is told by the press (via Wikipedia).',
      heading: 'Trusted networks travel too',
      body: 'Contractors work for several clients. Every infected laptop is a bridge. And many remote connections stretch a “local network” across continents.',
      technical:
        'The program reported the addresses and names of infected machines to its command servers: the attackers seemed to expect and accept the infection of other people’s machines (Langner).',
      defense: 'Trusted connections, such as VPNs or shared folders, spread bad things too.',
    },
    hosts: {
      title: 'A hundred thousand machines',
      narration:
        'By the end of September 2010, Symantec counted about a hundred thousand infected machines. Close to sixty percent were in Iran. Elsewhere, the program did next to nothing: it just copied itself. It acted only if it found the exact software and configuration of its target.',
      note: 'Illustrative grid: each cell is not a real machine. Data from Symantec.',
      heading: 'A lot of infection, little damage',
      body: 'Infection does not measure impact. Almost all infected machines were left untouched, because they were not the target.',
      technical:
        'The counts come from connections to the command servers, so they only include machines that could connect. Symantec attributes the 22 August drop in Iran to Iran blocking connections.',
      defense:
        'A very specific program can infect a lot and damage little: infecting is not the same as attacking.',
    },
    spreadmap: {
      title: 'A global contagion',
      narration:
        'The contagion reached many countries. According to Cert-IST’s analysis of September 2010, the most affected, proportionally, were Iran, Indonesia and India. Symantec saw connections from more than a hundred and fifty-five countries. For most victims, Stuxnet was a strange program that never got to do anything.',
      note: 'The exact breakdown by country could not be read.',
      heading: 'Collateral damage of a precise weapon',
      body: 'A weapon aimed at one plant ended up on thousands of other people’s computers. That is the risk of using a program that copies itself.',
      technical:
        'Symantec: more than 40,000 external addresses from more than 155 countries. Cert-IST: Iran, Indonesia and India were the most affected in percentage terms.',
      defense: 'An attack tool that copies itself does not tell targets from bystanders.',
    },
    expiry: {
      title: 'A weapon with a clock',
      narration:
        'The weapon carried a clock. According to Symantec, after the twenty-fourth of June two thousand and twelve it stopped infecting, and its spread by USB sticks had other limits: it did not infect from a stick whose infection was more than twenty-one days old. A weapon with an expiry date, which its authors still could not call back.',
      note: 'Data from Symantec and Langner.',
      heading: 'Precise, but out of control',
      body: 'The date and time limits made the spread more controlled. But once released, there was no stop button.',
      technical:
        'Langner: the attackers had no technical way to stop the campaign; remote control was lost in August 2010, when Iran blocked communications with the command servers.',
      defense: 'A program expiring does not protect you while it is active.',
    },
    minsk: {
      title: 'Minsk, June 2010',
      narration:
        'On 17 June 2010, a Belarusian antivirus company hardly anyone knew, VirusBlokAda, reports a strange program. It names it Rootkit.Tmphider. Nobody yet suspects it is anything special, but the report reaches the industry and, within weeks, the world will know it was facing something new.',
      note: 'Date and initial name per Cert-IST and Symantec’s table.',
      heading: 'The alert nobody expected',
      body: 'It was not a big lab that sounded the alarm but a small company, which stumbled on something designed to go unnoticed.',
      technical:
        'VirusBlokAda reported it on 17 June 2010 as RootkitTmphider. Symantec detected it as W32.Temphid on 13 July and renamed it W32.Stuxnet on the 19th.',
      defense:
        'Sharing suspicious samples with the industry, even minor-looking ones, can expose an entire campaign.',
    },
    name: {
      title: 'An accidental name',
      narration:
        'Analysts named it Stuxnet with letters taken from two files found inside the code. It is not its authors’ name, who, according to the press, called it Olympic Games. An accidental name for a very deliberate weapon.',
      note: 'Origin of the name per Wikipedia; it could not be checked in a primary source.',
      heading: 'What it was called',
      body: 'The name comes from fragments of the code itself: “.stub” and “mrxnet.sys”. Names given by analysts say nothing about who wrote the weapon.',
      technical: 'Symantec first called it W32.Temphid and, from 19 July 2010, W32.Stuxnet.',
      defense: 'A name, a string or a date inside a program does not prove who wrote it.',
    },
    summer: {
      title: 'A summer of alarm',
      narration:
        'Within weeks, the industry mobilised. On 16 July, Microsoft warns of the shortcut flaw and the first certificate is revoked. On the 19th, Siemens investigates and Symantec renames it Stuxnet. On 2 August the patch arrives. And on 30 September, Symantec publishes the full analysis.',
      note: 'Dates from Symantec’s table and Cert-IST.',
      heading: 'From suspicion to patch',
      body: 'A Windows flaw, a stolen certificate and an industrial target: three pieces that forced Microsoft, Siemens and the antivirus companies to work at once.',
      technical:
        'MS10-046 (shortcut flaw) was patched on 2 August 2010. Symantec reported controller injection on 6 August and published its full analysis on 30 September.',
      defense: 'Apply patches quickly and check your vendors’ certificate revocations.',
    },
    puzzle: {
      title: 'What did not fit',
      narration:
        'The analysts could not believe what they saw. A worm with several unpatched Windows flaws, drivers with valid signatures and one very particular interest: it only looked for computers with Siemens’ controller software. Symantec even thought the target might be a gas plant or a power station.',
      note: 'Explanatory console based on Symantec’s report; not real commands.',
      heading: 'Too sophisticated to be a coincidence',
      body: 'Each piece alone was already valuable. Together, in one program, with such a specific target, they did not look like amateur work.',
      technical:
        'The report includes flaws that were already public (MS08-067, the print service), so “four zero-days” is the document’s count, and disputed.',
      defense: 'A very specific threat usually carries prior intelligence on its victim.',
    },
    lab: {
      title: 'Langner’s lab',
      narration:
        'It was an industrial security team that put the pieces together. Ralph Langner and his colleagues analysed how the program manipulated the controllers and understood that it was not going after just any plant, but a very specific configuration. In their lab they saw traffic that, he says, could not be missed.',
      note: 'Sources: Langner’s 2013 paper and the description of his TED talk.',
      heading: 'From code to physics',
      body: 'Understanding the program was not enough: they also had to understand the plant, its controllers and the process they governed. That is the key to the discovery.',
      technical:
        'The description of his 2011 TED talk says he helped crack the code and reveal its final target.',
      defense: 'Industrial control experts and IT security experts need to work together.',
    },
    a26: {
      title: 'Eleven cascades disconnected',
      narration:
        'So, did it do damage? IAEA inspections give a clue. In February 2010 they found that eleven of the eighteen cascades in one module, A26, were disconnected. The Institute ISIS estimates Iran removed about a thousand centrifuges between late 2009 and early 2010. But ISIS calls it a hypothesis: there are other possible explanations.',
      note: 'Presented by ISIS as a hypothesis; other causes: manufacturing or assembly defects.',
      heading: 'A clue, not proof',
      body: 'The number fits what you would expect from Stuxnet, but it does not prove it was the cause. Iran never confirmed an attack on Natanz.',
      technical:
        'The 11 disconnected cascades held 1,804 centrifuges. ISIS says “Stuxnet is a reasonable explanation, but questions remain”, and its figures come from uncited sources close to the IAEA.',
      defense: 'A coincidence in time is not proof: always look for alternative explanations.',
    },
    admission: {
      title: 'Iran admits it',
      narration:
        'Iran denied it at first. On 29 November 2010, its president acknowledged that a malicious program had created problems for a limited number of centrifuges, and that they were already resolved. A few weeks earlier, Iran had halted enrichment for a while without explanation.',
      note: 'Source: CBS/AP, 29 November 2010 (quoted words translated).',
      heading: 'A partial admission',
      body: 'It was the first public acknowledgement of damage: brief, limited and presented as already resolved.',
      technical:
        'Vice-president Salehi said on 23 November that the program had been in Iran for “one year and several months”. Iran never confirmed that the attack reached Natanz.',
      defense: 'Organizations that admit an incident in time help others defend themselves.',
    },
    attribution: {
      title: 'Who did it?',
      narration:
        'According to the press, the United States and Israel, as part of Operation Olympic Games. No government has officially acknowledged it. Kaspersky said it could only have been done with a state’s backing. And Symantec warns against drawing conclusions from details in the code: a name or a date can be chance, or a decoy.',
      note: 'Everything on this page is attribution by press or analysis: there is no official confirmation.',
      heading: 'What is reported, what is confirmed, what is prudent',
      body: 'As for the authors, everything is reported or deduced. The weapon is certain; the rest is reports and analysis.',
      technical:
        'Symantec explicitly warns readers against drawing attribution conclusions. Kaspersky, as cited by Wikipedia: only with a state’s backing.',
      defense:
        'Technical clues almost never prove who ordered an attack: attribution is political as well as technical.',
    },
    depth: {
      title: 'Defence in layers',
      narration:
        'So what did Stuxnet teach defenders? That defences must be thought of in layers. A perimeter that gets jumped, a network that gets slipped into, controllers that get manipulated, and a physical process that must be able to watch itself. Langner insists: relying only on isolation, antivirus and patches is not having understood how the attack worked.',
      note: 'Per Langner (2013) and NIST SP 800-82.',
      heading: 'If one fails, another remains',
      body: 'Each defensive layer must assume the previous one has already fallen. The order is from the outside in, down to the last safeguard: the physical process.',
      technical:
        'Langner points out that strengthening isolation, antivirus and patches is not enough against attacks that act at the controller. NIST SP 800-82 proposes defence in depth for industrial systems.',
      defense:
        'Ask yourself which layer would protect you if the first one fails, and whether that layer has ever been tested.',
    },
    opening: {
      title: 'The opening act',
      narration:
        'For Langner, Stuxnet’s biggest effect was seen not at Natanz but in military strategy: the United States invested heavily in offensive capabilities and its Cyber Command. And a weapon born against nuclear proliferation opened the door to another proliferation, much harder to control: that of digital weapons.',
      note: 'Langner’s assessment (2013): not independently verified.',
      heading: 'A before and an after',
      body: 'What it achieved at Natanz matters less than what it showed: that a program can break a machine. Since then, others have tried.',
      technical:
        'Langner reckons about 30 nations have offensive cyber programmes, and argues that any serious attacker will copy its techniques.',
      defense:
        'Defenders must understand Stuxnet’s techniques as well as, or better than, attackers.',
    },
    defense: {
      title: 'How the risk is reduced',
      narration:
        'Segment the industrial network, check the controllers’ logic, measure the process by a second path, control sticks and laptops, watch contractors and prepare the response. It is not magic: it is not depending on any single layer holding.',
      heading: 'The basics, done well',
      body: 'No measure is magic. It is the sum of segmentation, integrity checks, independent measurements, control of media and contractors, and response practice.',
      technical:
        'NIST SP 800-82 recommends segmenting, restricting access, checking integrity and monitoring industrial control systems.',
      defense: 'Check today what enters your industrial network, how, and who can verify it.',
    },
  },
  places: {
    natanz: 'Natanz',
    tehran: 'Tehran',
    vienna: 'Vienna (IAEA)',
    newyork: 'New York (UN)',
    washington: 'Washington',
    jerusalem: 'Jerusalem',
    iran: 'Iran',
    indonesia: 'Indonesia',
    india: 'India',
    minsk: 'Minsk',
  },
  nodes: {
    internet: 'Internet',
    office: 'Office network',
    engineering: 'Engineering laptop',
    plc: 'Controller (PLC)',
    rotors: 'Centrifuges',
    realtek: 'Realtek certificate',
    jmicron: 'JMicron certificate',
    driver: 'Signed driver',
    windows: 'Windows',
    plant: 'Target plant',
    contractor: 'A contractor’s laptop',
    otherclient: 'Another client (example)',
    vpn: 'Remote access',
    world: 'Rest of the world',
  },
  terminal: { title: 'explanatory console' },
  lines: {
    flaws: 'Four unpatched Windows flaws (per Symantec; disputed)',
    signed: 'Drivers with valid signatures from two real companies',
    step7: 'It only cares about machines with Siemens Step 7 software',
    guess: 'Symantec’s first hypothesis: a gas plant or a power station',
    hosts: 'About 100,000 infected machines by the end of September',
  },
  counters: {
    centrifuges: 'centrifuges per cascade',
    hosts: 'infected machines (Symantec)',
    cascades: 'cascades disconnected (IAEA)',
  },
  control: {
    real: 'What happens in the machine hall',
    screen: 'What the operator sees',
    live: 'Live readings',
    looping: 'Recording replayed in a loop',
    pressure: { label: 'Pressure (100 = normal)', unit: '%' },
    speed: { label: 'Motor frequency', unit: 'Hz' },
  },
  milestones: {
    sample07: '2007: first known sample; nobody understands it',
    jun09: 'Oldest variant analysed',
    mar10: 'The most widespread variant',
    apr10: 'Almost identical to the previous one',
    found: 'VirusBlokAda detects it',
    jun17: 'VirusBlokAda detects it',
    jul16: 'Microsoft advisory; a certificate is revoked',
    jul19: 'Siemens investigates; the name Stuxnet is born',
    aug02: 'MS10-046 patch',
    sep30: 'Symantec’s full analysis',
  },
  layers: {
    it: {
      name: 'IT layer',
      desc: 'Networks, Windows and management software. The program spreads through here.',
    },
    control: {
      name: 'Control layer',
      desc: 'Industrial controllers and frequency converters. The process is manipulated here.',
    },
    physical: {
      name: 'Physical layer',
      desc: 'Valves, motors and rotors. The damage happens here.',
    },
    perimeter: {
      name: 'Perimeter and isolation',
      desc: 'Control over what enters and leaves the network.',
    },
    network: {
      name: 'Industrial network',
      desc: 'Segmentation and monitoring of traffic between zones.',
    },
    controllers: { name: 'Controllers', desc: 'Checking that their logic has not been altered.' },
    process: {
      name: 'Physical process',
      desc: 'Independent measurements and safety limits in the equipment itself.',
    },
  },
  grid: {
    cascade: {
      title: 'A cascade of 164 centrifuges',
      ok: 'Running',
      isolated: 'Isolated after a fault',
    },
    sealed: {
      title: 'A cascade under pressure',
      ok: 'Running',
      isolated: 'Isolated: no gas outlet',
    },
    hosts: {
      title: 'Infected machines (Symantec, 29 September 2010)',
      ok: 'Not infected',
      damaged: 'In Iran (~60%)',
      infected: 'Rest of the world',
    },
    a26: {
      title: 'Module A26 (February 2010, IAEA)',
      ok: 'Cascade connected',
      isolated: 'Cascade disconnected',
    },
  },
  docs: {
    cps: {
      title: 'Cascade protection system',
      stamp: 'Per Langner',
      l1: 'Three fast shut-off valves for each centrifuge.',
      l2: 'If one vibrates, it is isolated and the cascade keeps running.',
      l3: 'Technicians replace it without stopping the process.',
      l4: 'Hence the grey dots on the screens at Natanz.',
    },
    workaround: {
      title: 'The workaround on the workaround',
      stamp: 'Weak spot',
      l1: 'Several isolated machines in one stage raise the gas pressure.',
      l2: 'One exhaust valve per stage releases it to the dump system.',
      l3: 'Everything depends on reliable pressure sensors.',
    },
    pressure: {
      title: 'Overpressure attack',
      stamp: '2007 variant',
      l1: 'It goes after the cascade protection system.',
      l2: 'It installs on the S7-417 controllers.',
      l3: 'It is about ten times more complex than the other.',
      l4: 'With the 2009 version it goes dormant.',
    },
    rotor: {
      title: 'Speed attack',
      stamp: '2009–2010 variant',
      l1: 'It goes after the frequency converters that drive the rotors.',
      l2: 'It installs on S7-315 controllers, one per cascade.',
      l3: 'It is simpler, but brings a much more aggressive way of spreading.',
      l4: 'Its noise made it visible and led to its discovery.',
    },
    contractor: {
      title: 'Hypothesis 1: a contractor',
      stamp: 'Hypothesis',
      l1: 'Outside firms work at the plant and for other clients.',
      l2: 'Their engineering laptop is the ideal vehicle.',
      l3: 'It is the most accepted explanation, not a proven fact.',
    },
    usbtheory: {
      title: 'Hypothesis 2: a USB stick',
      stamp: 'Hypothesis',
      l1: 'The first known version had to be installed physically.',
      l2: 'It could travel in an infected configuration file.',
      l3: 'Without the engineering software to open it, it did not spread.',
    },
    dutch: {
      title: 'Hypothesis 3: an infiltrated agent',
      stamp: 'Unconfirmed',
      l1: 'De Volkskrant (2024): an engineer recruited by Dutch intelligence.',
      l2: 'He would have introduced the program, per an anonymous source.',
      l3: 'Other experts doubt it.',
      l4: 'There is no official confirmation.',
    },
    lab: {
      title: 'What Langner saw',
      stamp: 'Source: Langner',
      l1: 'An infected machine queried the controllers every five seconds.',
      l2: 'It asked for data outside the legitimate blocks.',
      l3: 'In a well-equipped lab, that traffic was impossible to miss.',
      l4: 'It pointed to an attack at the controller layer.',
    },
    anecdote: {
      title: 'An anecdote',
      stamp: 'Single source',
      l1: 'Per Langner, a then member of Iran’s CERT told him they ran no tests of their own in 2010.',
      l2: 'They were following his revelations with curiosity.',
      l3: 'No other source confirms it.',
    },
    reported: {
      title: 'What the press says',
      stamp: 'Reported',
      l1: 'The New York Times (2012): “Olympic Games”, a US operation with Israel.',
      l2: 'Begun under Bush and continued under Obama, per those sources.',
      l3: 'Anonymous US government sources.',
    },
    unconfirmed: {
      title: 'What is not on record',
      stamp: 'Unconfirmed',
      l1: 'No government has officially acknowledged authorship.',
      l2: 'Iran attributes it to the US and Israel (statement by its government).',
      l3: 'The split of roles between the two comes only from the press.',
    },
    caution: {
      title: 'The analysts’ caution',
      stamp: 'Prudence',
      l1: 'Kaspersky: it could only have been done with a state’s backing.',
      l2: 'Symantec: do not draw conclusions from details in the code.',
      l3: 'Technical clues almost never prove who ordered it.',
    },
  },
  cards: {
    revealed: {
      kicker: 'August 2002',
      main: 'Natanz',
      caption:
        'An Iranian opposition group reveals a secret uranium-enrichment facility in the desert.',
    },
    rpm: {
      kicker: 'Revolutions per minute',
      main: '63,000',
      caption: 'The working speed of an IR-1 rotor, per Khan (cited by Langner).',
    },
    lowyield: {
      kicker: 'Ralph Langner, 2013',
      main: 'They could have broken the victim’s neck, but they chose continuous periodical choking instead.',
      caption: 'Quoted from his paper. For Langner, Stuxnet was a low-yield weapon by design.',
    },
    fiveorgs: {
      kicker: 'Five organizations',
      main: '12,000',
      caption:
        'Infections Symantec traced to about ten initial infections in five organizations. An inference from domain names.',
    },
    expiry: {
      kicker: 'The expiry date',
      main: '24 Jun 2012',
      caption: 'After that date, the program stopped infecting (Symantec).',
    },
    name: {
      kicker: 'Why is it called that?',
      main: 'Stuxnet',
      caption:
        'The name comes from fragments of the code (“.stub” and “mrxnet.sys”), per Wikipedia. Analysts chose it.',
    },
    admission: {
      kicker: '29 November 2010',
      main: 'It managed to create problems for a limited number of our centrifuges.',
      caption: 'Iran’s president on the malicious program (CBS/AP).',
    },
    opening: {
      kicker: 'Ralph Langner, 2013',
      main: 'It will be remembered as the opening act of cyber warfare.',
      caption: 'Quoted from his paper “To Kill a Centrifuge”.',
    },
  },
  measures: {
    segment: 'Segment the industrial network',
    logic: 'Check controller logic',
    process: 'Measure the process by a second path',
    media: 'Control sticks and laptops',
    contractors: 'Watch contractors and remote access',
    response: 'Response plan for industrial systems',
  },
  ending: {
    stats: {
      centrifuges: { value: '{{n, number}}', label: 'centrifuges per cascade at Natanz' },
      hosts: { value: '~{{n, number}}', label: 'infected machines (Symantec, September 2010)' },
      iran: { value: '~{{n, number}}%', label: 'of them in Iran' },
      cascades: {
        value: '{{n, number}}',
        label: 'cascades disconnected in module A26 (IAEA, February 2010)',
      },
    },
    lessons: {
      layers: 'A cyber-physical attack crosses three layers: IT, control and physical.',
      airgap: 'Isolation is not enough: anything that comes in can be the vehicle.',
      screens: 'A screen can lie: independent measurements are needed.',
      attribution: 'Almost everything we know about its authors is attribution by press.',
      proliferation: 'A weapon against nuclear proliferation opened another: digital weapons.',
    },
    protections: {
      segment: 'Segment the industrial network from the corporate one.',
      logic: 'Check controller logic periodically.',
      process: 'Measure what is critical with a second, independent system.',
      media: 'Control sticks and laptops before connecting them.',
      contractors: 'Watch contractors and remote access.',
      response: 'Prepare and practise the response to industrial incidents.',
    },
  },
};

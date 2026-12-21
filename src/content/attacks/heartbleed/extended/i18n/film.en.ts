/** Texts for the extended version of Heartbleed. */
export const filmEn = {
  title: 'Heartbleed, in depth',
  subtitle: 'The full story of the flaw that let anyone read half the internet’s memory',
  intro:
    'Extended, documentary-style version. Educational recreation based on the sources cited at the end: what is confirmed and what is disputed is told apart on screen. The images are diagrams; how the flaw is exploited is not shown and there is no code.',
  steps: {
    april: {
      title: '7 April 2014',
      narration:
        'The seventh of April two thousand and fourteen. A software project that almost nobody knows publishes an urgent advisory: a function in its encryption library returns more than it should. That library protects the connections of half the internet. This is the story of Heartbleed, the flaw that let anyone read the memory of servers.',
      heading: 'A discreet notice',
      body: 'There was no explosion and no red screens. This flaw’s damage was silent, and therefore hard to measure.',
    },
    padlock: {
      title: 'The browser padlock',
      narration:
        'When you see the padlock on a website, your connection is encrypted. Behind that padlock is a library almost nobody knows: OpenSSL. Passwords, messages and payments travel protected thanks to software that millions of servers share. If it fails, it fails everywhere at once.',
      heading: 'Encrypting without thinking about it',
      body: 'The security we take for granted rests on pieces almost nobody has seen.',
      technical:
        'OpenSSL implements TLS, the protocol that encrypts web connections, email and many other services.',
      defense:
        'Knowing which libraries your software uses is the first step to being able to react when one fails.',
    },
    heartbeat: {
      title: '“Are you still there?”',
      narration:
        'A function called heartbeat lets you check that the other side is still connected. A message is sent and the server returns it unchanged. It is like saying “can you hear me?” and receiving the same phrase back. A small, useful function, meant to keep connections alive.',
      note: 'Simplified diagram of normal operation.',
      heading: 'A heartbeat to keep the connection',
      body: 'Nothing in its design seems dangerous. The problem lay in a detail of its implementation.',
      technical:
        'It is a TLS and DTLS extension described in RFC 6520. The heartbeat message states how much content it carries.',
      defense: 'Every extra function is more code to review: do not enable what you do not need.',
    },
    flaw: {
      title: 'Returning more than it should',
      narration:
        'The flaw was that the server did not properly check the size of that message and returned too much: fragments of its own memory. Imagine saying “repeat this word” and the server reading aloud what sits right behind it. It could return up to sixty-four kilobytes with each request.',
      note: 'Simplified diagram: it does not show how the flaw is exploited.',
      heading: 'An ear on the memory',
      body: 'The server trusted what the message said about itself, without checking.',
      technical:
        'OpenSSL calls this “TLS heartbeat read overrun” (CVE-2014-0160). It reveals up to 64 KB of memory to anyone who connects, with no password needed.',
      defense:
        'Always check the limits of what comes from outside: simple validation prevents serious flaws.',
    },
    kb: {
      title: 'Sixty-four kilobytes',
      narration:
        'Sixty-four kilobytes seem little: about what a thirty-page text takes. But it could be requested again and again, and each time a different fragment of memory came out. With enough requests, the attacker could gather far more than fits in a single one.',
      heading: 'Little, repeated many times',
      body: 'A flaw’s scale is given not by what it leaks each time, but by how many times it can be repeated.',
      technical:
        'The flaw’s website notes that repeated requests return different fragments of memory.',
    },
    notrace: {
      title: 'Leaving no trace',
      narration:
        'In that memory there could be passwords, content and private keys. And querying it left no mark in the server’s logs. Since what came out depended on what happened to be in memory at that moment, it could be anything. And since no records remained, it could not be known who was affected.',
      note: 'Explanatory console: it describes what happens; these are not real commands.',
      heading: 'Not knowing what they took',
      body: 'A theft without a trace forces you to assume the worst: nothing can be ruled out.',
      technical:
        'The flaw’s website notes that exploiting it leaves no trace. Among what was exposed were the server’s private keys.',
      defense: 'If you cannot know what leaked, assume the worst: change the keys and credentials.',
    },
    timeline: {
      title: 'Two years in plain sight',
      narration:
        'The flawed code was added to OpenSSL at the end of two thousand and eleven and reached production in March two thousand and twelve. Until April two thousand and fourteen nobody had flagged it. One programmer wrote the function and another reviewed it; the flaw passed both filters. Its consequences took more than two years to be noticed.',
      note: 'Dates: Heartbleed.com, The Register and the OpenSSL advisory.',
      heading: 'An ordinary mistake, very visible',
      body: 'A common mistake in languages like C, hidden in plain sight inside an open project.',
      technical:
        'According to The Register, it was incorporated on 31 December 2011, and OpenSSL 1.0.1 brought it to production on 14 March 2012. The OpenSSL advisory is from 7 April 2014.',
      defense: 'Code review helps but is not infallible: add automated tests and analysis.',
    },
    discovery: {
      title: 'Two discoveries at once',
      narration:
        'In early April two thousand and fourteen, a Google researcher and another team at the Finnish company Codenomicon discover it independently. Google informed OpenSSL privately. Codenomicon found it while improving a testing tool and published the flaw’s name and logo, which helped everyone find out.',
      note: 'Neel Mehta (Google) told OpenSSL on 1 April; Codenomicon found it on 3 April.',
      heading: 'Who saw it first',
      body: 'Two different groups found the same flaw almost at once: that suggests others could also have done so.',
      technical:
        'The OpenSSL advisory credits Neel Mehta of Google Security with the discovery, and Adam Langley and Bodo Moeller with the fix.',
      defense: 'A good channel for reporting flaws stops them being known first by attackers.',
    },
    shared: {
      title: 'A piece shared by everyone',
      narration:
        'Web servers, email, routers, connected devices: many used the same library. A single error was multiplied across all of them. When something is reused so much, a flaw in that piece affects every site using it. And many people did not even know they depended on it.',
      note: 'Illustrative diagram of a shared dependency.',
      heading: 'One error, thousands of sites',
      body: 'Reuse is a virtue of software and, at the same time, a risk multiplier.',
      technical:
        'It affected OpenSSL from 1.0.1 to 1.0.1f, and 1.0.2-beta. Versions 1.0.0 and 0.9.8 were not affected.',
      defense:
        'Keep an inventory of third-party components: without it, you will not know whom to warn.',
    },
    scale: {
      title: 'Half a million sites',
      narration:
        'Netcraft estimated that around seventeen percent of secure web servers were vulnerable: half a million certificates. It is not a number of victims, but of sites that could leak memory. How many were actually attacked is impossible to know.',
      note: 'Netcraft estimate of 7–8 April 2014.',
      heading: 'A huge part of the web',
      body: 'One in six doors of the secure web had a faulty lock.',
      technical:
        'Netcraft indicated that around 17 % of servers with trusted certificates had the vulnerable extension active, about 500,000. And that most used Apache.',
      defense: 'Scanning your own exposure is how you find out whether you are in that figure.',
    },
    patch: {
      title: '7 April 2014',
      narration:
        'OpenSSL publishes the advisory and a fixed version, one point zero point one g. The heartbeat function can also be disabled if not needed. For each site, the solution was to update one library. But the hard part remained: finding out whether anything had already escaped.',
      note: 'Explanatory console based on the OpenSSL advisory.',
      heading: 'Fixing was simple',
      body: 'Closing the hole was easy. Knowing what had come out through it was impossible.',
      technical:
        'The advisory states that only versions 1.0.1 and 1.0.2-beta were affected and that 1.0.1g fixes it. As an alternative, it can be built without the heartbeat function.',
      defense:
        'Simply updating is not enough if the flaw may already have exposed secrets: take one more step.',
    },
    keys: {
      title: 'Changing the keys',
      narration:
        'Patching does not return what has already leaked. Private keys that may have left memory had to be considered lost and replaced. If someone could copy your key, changing the lock does nothing: you must make a new key. And warn anyone who depended on the old one.',
      note: 'Illustrative diagram of the CISA recommendation.',
      heading: 'Fixing the lock is not enough',
      body: 'It is the step that costs the most and is most forgotten: renewing what may already have been compromised.',
      technical:
        'CISA recommended considering keys generated with vulnerable versions compromised and regenerating them. It also advised considering perfect forward secrecy.',
      defense:
        'After a flaw like this, renew certificates, keys and passwords, not just the software.',
    },
    forward: {
      title: 'Perfect forward secrecy',
      narration:
        'There is an idea that helps limit the damage of a leaked key: perfect forward secrecy. With it, each connection uses its own temporary key, so stealing the server’s private key does not allow decrypting saved conversations from the past. CISA advised considering enabling it.',
      note: 'Illustrative diagram of the idea; not a complete technical description.',
      heading: 'Limiting the damage of a stolen key',
      body: 'It does not prevent theft, but it makes what is stolen worth less.',
      defense: 'Enable perfect forward secrecy on your servers if it is not already.',
    },
    tax: {
      title: 'The Canadian tax agency',
      narration:
        'The Canada Revenue Agency shuts down its online services and confirms that about nine hundred social insurance numbers were stolen. It was among the first damages acknowledged, within days. A young man was arrested and charged with unauthorized use of a computer. It is an accusation: the outcome is not in the sources consulted.',
      note: 'Agency figures, per the press. A young man was arrested and charged; the outcome is not in the sources.',
      heading: 'A case confirmed within days',
      body: 'The agency notified those affected by registered letter.',
      technical:
        'The mounted police arrested a young man from Ontario on 15 April and charged him with unauthorized use of a computer. It is an accusation, not a conviction.',
      defense:
        'A public service holding sensitive data should be able to disconnect quickly on a warning like this.',
    },
    hospitals: {
      title: 'A hospital chain',
      narration:
        'In August, Community Health Systems reports the theft of data on four and a half million patients. A researcher links it to Heartbleed. The company said the attackers got in between April and June two thousand and fourteen. According to that researcher, it started from credentials taken from a vulnerable remote-access device. The company did not confirm that part.',
      note: 'The vector is told by a researcher (TrustedSec), with anonymous sources; the company did not confirm it.',
      heading: 'A serious case, with a disputed part',
      body: 'What was stolen and its scale are company data. The link to Heartbleed is a researcher’s version.',
      technical:
        'Community Health Systems operates 206 hospitals in 29 US states. Names, birth dates, social security numbers and addresses were stolen; not medical records or cards.',
      defense: 'Exposed remote access with an unfixed flaw can be the door to a whole network.',
    },
    funding: {
      title: 'Who maintains what everyone uses',
      narration:
        'OpenSSL was maintained by a small team, mostly volunteers. Half the internet depended on a project with very few resources. After the flaw, large companies announced an initiative to fund projects like it, with enough money, per the press, to hire two full-time developers.',
      note: 'Per The Register and Dark Reading; figures vary by outlet.',
      heading: 'Infrastructure without a budget',
      body: 'The flaw exposed that fragility, and changed how essential open-source software is funded.',
      technical: 'The Register described a team of four volunteers living on donations.',
      defense: 'If your business depends on an open project, support it: money, time or reviews.',
    },
    lessons: {
      title: 'What it taught',
      narration:
        'Heartbleed left four lessons. A shared piece multiplies the reach of a flaw. Without a trace in the logs, you must assume the worst. After a flaw like this, you must renew keys and passwords too. And what everyone uses needs someone to maintain it.',
      heading: 'Defence in layers',
      body: 'Each lesson is a layer: know, renew, limit the damage and sustain.',
      defense: 'Start by knowing which libraries you use and who maintains them.',
    },
    defense: {
      title: 'How to reduce the risk',
      narration:
        'Updating, renewing keys and passwords, enabling perfect forward secrecy and knowing your dependencies limits the damage of a flaw like this. A memory-read flaw forces you to assume that what was in memory could have left. The real work begins once the patch is in.',
      heading: 'After the patch, the hard part',
      body: 'The response to a flaw like this has two halves: fixing and recovering trust.',
      technical:
        'Patch, renewal of certificates and keys, password changes, perfect forward secrecy, an inventory of dependencies and support for the projects you depend on.',
      defense: 'Check today which third-party libraries you use and who maintains them.',
    },
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    request: 'A small message asks for a big reply',
    logs: 'The server logs nothing out of the ordinary',
    repeat: 'It can be repeated again and again: different memory each time',
    unknown: 'Who took what: impossible to know',
    advisory: '7 April 2014: OpenSSL advisory',
    versions: 'Affected: 1.0.1 to 1.0.1f and 1.0.2-beta',
    fixed: 'Fix: OpenSSL 1.0.1g',
    enough: 'But patching does not recover what already left',
    volunteers: 'A small team, mostly volunteers',
    everywhere: 'And half the internet depended on it',
    initiative: 'April 2014: large companies announce funding',
    hire: 'Enough for two full-time developers',
  },
  counters: {
    sins: 'social insurance numbers stolen',
  },
  milestones: {
    introduced: 'The flawed code is added to OpenSSL',
    release: 'OpenSSL 1.0.1 brings it to production',
    advisory: 'Advisory and version 1.0.1g',
  },
  measures: {
    patch: 'Update OpenSSL',
    rotate: 'Renew certificates and keys',
    passwords: 'Change passwords',
    forward: 'Enable perfect forward secrecy',
    inventory: 'Inventory third-party libraries',
    support: 'Support the projects you depend on',
  },
  grid: {
    sites: {
      title: 'Servers with a trusted certificate (illustrative, ~17 % per Netcraft)',
      ok: 'Without the vulnerable extension',
      infected: 'With the vulnerable extension active',
    },
  },
  layers: {
    browser: {
      name: 'Your browser',
      desc: 'Shows the padlock: the connection is encrypted.',
    },
    tls: {
      name: 'TLS',
      desc: 'The protocol that encrypts the web, email and many other services.',
    },
    openssl: {
      name: 'OpenSSL',
      desc: 'The library that implements it on millions of servers.',
    },
    pastrecords: {
      name: 'Saved conversations',
      desc: 'Encrypted traffic someone may have stored.',
    },
    sessionkey: {
      name: 'Temporary key per connection',
      desc: 'With perfect forward secrecy, different each time.',
    },
    privatekey: {
      name: 'The server’s private key',
      desc: 'Stealing it no longer decrypts the past.',
    },
    inventoryit: {
      name: 'Know',
      desc: 'Which libraries you use and who maintains them.',
    },
    rekeyit: {
      name: 'Renew',
      desc: 'Certificates, keys and passwords.',
    },
    forwardit: {
      name: 'Limit the damage',
      desc: 'Perfect forward secrecy.',
    },
    supportit: {
      name: 'Sustain',
      desc: 'Fund and review what everyone uses.',
    },
  },
  flow: {
    hello: {
      name: '“Can you hear me?”',
      desc: 'A small message with one word.',
    },
    echo: {
      name: 'The server',
      desc: 'Checks and repeats what it received.',
    },
    same: {
      name: 'The same phrase',
      desc: 'The connection stays alive.',
    },
    small: {
      name: 'Small message',
      desc: 'It claims to carry much more than it does.',
    },
    trusted: {
      name: 'The server trusts',
      desc: 'It does not check the declared size.',
    },
    memoryout: {
      name: 'Returns memory',
      desc: 'Up to 64 KB of what sat beside it.',
    },
    library: {
      name: 'A library',
      desc: 'OpenSSL, 1.0.1 to 1.0.1f and 1.0.2-beta.',
    },
    servers: {
      name: 'Web servers',
      desc: 'Many used the same piece.',
    },
    mailrouters: {
      name: 'Email, routers and devices',
      desc: 'A single error was multiplied across all of them.',
    },
  },
  docs: {
    rekey: {
      title: 'Fixing the lock is not enough',
      stamp: 'CISA',
      l1: 'Patching does not return what already leaked.',
      l2: 'Consider keys generated with vulnerable versions compromised.',
      l3: 'Regenerate them and renew certificates and passwords.',
      l4: 'Consider perfect forward secrecy.',
    },
    google: {
      title: 'Google Security',
      stamp: '1 April',
      l1: 'Neel Mehta privately warns OpenSSL.',
      l2: 'The advisory credits him with the finding.',
      l3: 'The fix, to Adam Langley and Bodo Moeller.',
    },
    codenomicon: {
      title: 'Codenomicon',
      stamp: '3 April',
      l1: 'Finds it while improving a testing tool.',
      l2: 'A discovery independent from Google’s.',
      l3: 'Publishes the flaw’s name and logo.',
    },
    chs: {
      title: 'Community Health Systems',
      stamp: 'August 2014',
      l1: 'Data theft affecting about 4.5 million patients.',
      l2: 'Names, birth dates, social security numbers and addresses.',
      l3: 'The company said they got in between April and June 2014.',
    },
    disputed: {
      title: 'The disputed part',
      stamp: 'Unconfirmed',
      l1: 'A researcher links the theft to Heartbleed.',
      l2: 'Says it began from credentials of a vulnerable remote access.',
      l3: 'Anonymous sources; the company did not confirm it.',
    },
  },
  cards: {
    april: {
      kicker: 'OpenSSL advisory',
      main: '7 April 2014',
      caption: 'The fixed version 1.0.1g is released.',
    },
    kb: {
      kicker: 'Per request, at most',
      main: '64 KB',
      caption: 'And it could be repeated again and again: different memory each time.',
    },
    tax: {
      kicker: 'Canada Revenue Agency',
      main: '~900',
      caption:
        'Social insurance numbers stolen, per the agency. A young man was arrested and charged; the outcome is not known.',
    },
  },
  ending: {
    stats: {
      sites: {
        value: '~{{n, number}}',
        label: 'certificates on vulnerable sites (Netcraft)',
      },
      kb: {
        value: '{{n, number}} KB',
        label: 'of memory per request, at most',
      },
      sins: {
        value: '~{{n, number}}',
        label: 'social insurance numbers stolen in Canada',
      },
      patients: {
        value: '{{n, number}}',
        label: 'patients with stolen data (disputed vector)',
      },
    },
    lessons: {
      shared: 'A shared piece multiplies the reach of a flaw.',
      trace: 'With no trace in the logs, assume the worst.',
      rotate: 'After a flaw like this, renew keys and passwords too.',
      funding: 'What everyone uses needs someone to maintain it.',
    },
    protections: {
      patch: 'Update OpenSSL and the products that include it.',
      rotate: 'Renew certificates and private keys after a flaw like this.',
      passwords: 'Change passwords and close active sessions.',
      forward: 'Enable perfect forward secrecy.',
      inventory: 'Keep an inventory of libraries and who maintains them.',
      support: 'Support the open projects you depend on.',
    },
  },
};

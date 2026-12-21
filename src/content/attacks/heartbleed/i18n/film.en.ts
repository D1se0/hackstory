/** Texts of the Heartbleed cinematic. */
export const filmEn = {
  title: 'Heartbleed',
  subtitle: 'The flaw that let anyone read the memory of half the internet',
  intro:
    'Educational re-enactment based on the sources listed at the end. Screens are simulated, timings are compressed and it is not shown how the flaw is exploited.',
  steps: {
    padlock: {
      title: 'The browser padlock',
      narration:
        'When you see the padlock on a website, your connection is encrypted. Behind that padlock sits a library almost nobody knows: OpenSSL.',
      heading: 'Encrypting without thinking about it',
      body: 'Passwords, messages and payments travel protected thanks to software that millions of servers share. If it fails, it fails everywhere at once.',
      technical:
        'OpenSSL implements TLS, the protocol that encrypts web connections, email and many other services.',
      defense:
        'Knowing which libraries your software uses is the first step to being able to react when one fails.',
    },
    heartbeat: {
      title: '“Are you still there?”',
      narration:
        'A feature called heartbeat lets one side check that the other is still connected. A message is sent and the server returns it unchanged.',
      note: 'Simplified diagram of normal operation.',
      heading: 'A pulse to keep the connection alive',
      body: 'It is like saying “can you hear me?” and getting the same sentence back. A small, useful feature meant to keep connections alive.',
      technical:
        'It is a TLS and DTLS extension described in RFC 6520. The heartbeat message states how much content it carries.',
      defense: 'Every extra feature is more code to review: do not enable what you do not need.',
    },
    flaw: {
      title: 'Returning more than it should',
      narration:
        'The flaw was that the server did not properly check the size of that message and returned too much: pieces of its own memory.',
      note: 'Simplified diagram: it does not show how the flaw is exploited.',
      heading: 'An ear into memory',
      body: 'Imagine saying “repeat this word” and the server reading aloud whatever sits right behind it. It could return up to 64 KB of memory on each request.',
      technical:
        'OpenSSL calls it a “TLS heartbeat read overrun” (CVE-2014-0160). It reveals up to 64 KB of memory to whoever connects, with no password needed.',
      defense:
        'Always check the limits of what arrives from outside: simple validation prevents serious flaws.',
    },
    notrace: {
      title: 'Leaving no trace',
      narration:
        'That memory could hold passwords, content and private keys. And reading it left no mark in the server’s logs.',
      note: 'Explanatory console: it describes what happens, these are not real commands.',
      heading: 'Not knowing what was taken',
      body: 'Because what came out depended on what happened to be in memory at that moment, it could be anything. And with no records, there was no way to tell who was affected.',
      technical:
        'The flaw’s website notes that exploiting it leaves no trace, and that repeated requests return different fragments. What was exposed included the server’s private keys.',
      defense: 'If you cannot know what leaked, assume the worst: change keys and credentials.',
    },
    timeline: {
      title: 'Two years in plain sight',
      narration:
        'The flawed code was added to OpenSSL in late 2011 and shipped in March 2012. Until April 2014 nobody had spotted it.',
      note: 'Dates: Heartbleed.com, The Register and the OpenSSL advisory.',
      heading: 'An ordinary mistake, very visible',
      body: 'One programmer wrote the feature and another reviewed it; the flaw passed both filters. Its consequences took over two years to be noticed.',
      technical:
        'According to The Register it went in on 31 December 2011, and OpenSSL 1.0.1 put it into production on 14 March 2012. OpenSSL’s advisory is dated 7 April 2014.',
      defense: 'Code review helps but is not infallible: add automated tests and analysis.',
    },
    discovery: {
      title: 'Two discoveries at once',
      narration:
        'In early April 2014, a Google researcher and a team at the Finnish company Codenomicon independently discover it.',
      note: 'Neel Mehta (Google) notified OpenSSL on 1 April; Codenomicon found it on 3 April.',
      heading: 'Who saw it first',
      body: 'Google reported it to OpenSSL in private. Codenomicon found it while improving a testing tool and published the flaw’s name and logo.',
      technical:
        'OpenSSL’s advisory credits Neel Mehta of Google Security for the discovery, and Adam Langley and Bodo Moeller for the fix. Codenomicon and Google found it independently.',
      defense: 'A good way to report flaws keeps attackers from learning about them first.',
    },
    shared: {
      title: 'A piece everyone shares',
      narration:
        'Web servers, mail, routers, connected devices: many used the same library. A single mistake multiplied across all of them.',
      note: 'Illustrative diagram of a shared dependency.',
      heading: 'One mistake, thousands of sites',
      body: 'When something is reused this much, a flaw in that piece affects every site that uses it. And many people did not even know they depended on it.',
      technical:
        'It affected OpenSSL 1.0.1 through 1.0.1f, and 1.0.2-beta. Versions 1.0.0 and 0.9.8 were not affected.',
      defense:
        'Keep an inventory of third-party components: without one, you will not know whom to warn.',
    },
    scale: {
      title: 'Half a million sites',
      narration:
        'Netcraft estimated that about seventeen percent of secure web servers were vulnerable: half a million certificates.',
      note: 'Netcraft estimate, 7-8 April 2014.',
      heading: 'A huge part of the web',
      body: 'This is not a victim count, but a count of sites that could leak memory. How many were actually attacked is impossible to know.',
      technical:
        'Netcraft found that about 17% of servers with trusted certificates had the vulnerable extension enabled, around 500,000. And that most used Apache.',
      defense: 'Scanning your own exposure is how you learn whether you are in that number.',
    },
    patch: {
      title: '7 April 2014',
      narration:
        'OpenSSL publishes the advisory and a fixed version, 1.0.1g. The heartbeat feature can also be disabled if it is not needed.',
      note: 'Explanatory console based on the OpenSSL advisory.',
      heading: 'The fix was simple',
      body: 'For each site, the fix was to update a library. But the hard part remained: finding out whether anything had already escaped.',
      technical:
        'The advisory says only versions 1.0.1 and 1.0.2-beta were affected and that 1.0.1g fixes it. As a workaround, it can be built without the heartbeat feature.',
      defense:
        'Updating alone is not enough if the flaw may already have exposed secrets: take one more step.',
    },
    keys: {
      title: 'Changing the keys',
      narration:
        'Patching does not bring back what already leaked. Private keys that might have left memory had to be written off and replaced.',
      note: 'Illustrative diagram of CISA’s recommendation.',
      heading: 'Fixing the lock is not enough',
      body: 'If someone could copy your key, changing the lock is useless: you need a new key. And to tell whoever relied on the old one.',
      technical:
        'CISA recommended treating keys generated with vulnerable versions as compromised and regenerating them. It also advised considering perfect forward secrecy.',
      defense:
        'After a flaw like this, renew certificates, keys and passwords, not just the software.',
    },
    tax: {
      title: 'The Canada Revenue Agency',
      narration:
        'The Canada Revenue Agency shuts down its online services and confirms that about 900 social insurance numbers were stolen.',
      note: 'Figures from the agency, as reported by the press. A young man was arrested and charged; the outcome is not in the sources.',
      heading: 'A confirmed case within days',
      body: 'It was one of the first harms acknowledged. The agency notified those affected by registered letter.',
      technical:
        'The agency reported about 900 numbers stolen. Police arrested a young man from Ontario on 15 April and charged him with unauthorized use of a computer. That is an allegation, not a conviction.',
      defense:
        'A public service holding sensitive data should be able to go offline fast after a warning like this.',
    },
    hospitals: {
      title: 'A hospital chain',
      narration:
        'In August, Community Health Systems reports the theft of data on 4.5 million patients. A researcher links it to Heartbleed.',
      note: 'The vector comes from a researcher (TrustedSec) citing anonymous sources; the company did not confirm it.',
      heading: 'A serious case, with a disputed part',
      body: 'The company said the attackers got in between April and June 2014. According to that researcher, it started with credentials pulled from a vulnerable remote-access device.',
      technical:
        'Community Health Systems operates 206 hospitals in 29 US states. Names, birth dates, social security numbers and addresses were stolen; not medical records or cards.',
      defense:
        'An exposed remote access with an unpatched flaw can be the door into a whole network.',
    },
    funding: {
      title: 'Who maintains what everyone uses',
      narration:
        'OpenSSL was maintained by a small team, mostly volunteers. After the flaw, big companies announced an initiative to fund projects like it.',
      note: 'According to The Register and Dark Reading; figures vary by outlet.',
      heading: 'Infrastructure without a budget',
      body: 'Half the internet depended on a project with very few resources. The flaw exposed that fragility, and changed how essential open source is funded.',
      technical:
        'The Register described a team of four volunteers living on donations. The initiative provided enough funding, per the press, to hire two full-time developers.',
      defense: 'If your business depends on an open project, support it: money, time or reviews.',
    },
    defense: {
      title: 'How the risk is reduced',
      narration:
        'Updating, renewing keys and passwords, turning on perfect forward secrecy and knowing your dependencies limits the damage of a flaw like this.',
      heading: 'After the patch, the hard part',
      body: 'A memory-read flaw forces you to assume what was in memory may have left. The real work starts once the patch is in.',
      technical:
        'Patch, renewal of certificates and keys, password changes, perfect forward secrecy, a dependency inventory and support for the projects you rely on.',
      defense: 'Check today which third-party libraries you use and who maintains them.',
    },
  },
  nodes: {
    client: 'Client',
    server: 'Server',
    stranger: 'Stranger',
    secrets: 'Keys and passwords',
    google: 'Google Security',
    codenomicon: 'Codenomicon',
    openssl: 'OpenSSL',
    fix: 'Version 1.0.1g',
    attacker: 'Attacker',
    portal: 'Agency portal',
    taxpayers: 'Taxpayer data',
    intruder: 'Intruder',
    vpn: 'Remote access',
    hospitals: 'Hospital network',
    records: 'Patient data',
  },
  terminal: {
    title: 'explanatory console',
  },
  lines: {
    request: 'A small message asks for a large reply',
    logs: 'The server logs nothing out of the ordinary',
    repeat: 'It can be repeated again and again: different memory each time',
    unknown: 'Who took what: impossible to know',
    advisory: '7 April 2014: OpenSSL advisory',
    versions: 'Affected: 1.0.1 to 1.0.1f and 1.0.2-beta',
    fixed: 'Fix: OpenSSL 1.0.1g',
    enough: 'But patching does not recover what already left',
    volunteers: 'A small team, mostly volunteers',
    everywhere: 'And half the internet depended on it',
    initiative: 'April 2014: big companies announce funding',
    hire: 'Enough for two full-time developers',
  },
  counters: {
    kb: 'KB of memory per request (maximum)',
    sins: 'social insurance numbers stolen',
    patients: 'patients with stolen data',
  },
  milestones: {
    introduced: 'The flawed code is added to OpenSSL',
    release: 'OpenSSL 1.0.1 ships it to production',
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
        label: 'patients with stolen data (vector disputed)',
      },
    },
    lessons: {
      shared: 'A shared component multiplies the reach of a flaw.',
      trace: 'With no trace in the logs, you must assume the worst.',
      rotate: 'After a flaw like this, renew keys and passwords too.',
      funding: 'What everyone uses needs someone to maintain it.',
    },
    protections: {
      patch: 'Update OpenSSL and the products that include it.',
      rotate: 'Renew certificates and private keys after a flaw like this.',
      passwords: 'Change passwords and end active sessions.',
      forward: 'Enable perfect forward secrecy.',
      inventory: 'Keep an inventory of libraries and who maintains them.',
      support: 'Support the open projects you depend on.',
    },
  },
  layers: {
    browser: {
      name: 'Your browser',
      desc: 'Shows the padlock: the connection is encrypted.',
    },
    tls: {
      name: 'TLS',
      desc: 'The protocol that encrypts the web, mail and many other services.',
    },
    openssl: {
      name: 'OpenSSL',
      desc: 'The library that implements it on millions of servers.',
    },
  },
  flow: {
    library: {
      name: 'A library',
      desc: 'OpenSSL, from 1.0.1 to 1.0.1f and 1.0.2-beta.',
    },
    servers: {
      name: 'Web servers',
      desc: 'Many used the same piece.',
    },
    mailrouters: {
      name: 'Mail, routers and devices',
      desc: 'A single bug was multiplied across all of them.',
    },
  },
  grid: {
    sites: {
      title: 'Servers with a trusted certificate (illustrative, ~17% per Netcraft)',
      ok: 'Without the vulnerable extension',
      infected: 'Vulnerable extension active',
    },
  },
  docs: {
    rekey: {
      title: 'Fixing the lock is not enough',
      stamp: 'CISA',
      l1: 'Patching does not bring back what already leaked.',
      l2: 'Treat keys generated with vulnerable versions as compromised.',
      l3: 'Generate them again and renew certificates and passwords.',
      l4: 'Consider perfect forward secrecy.',
    },
  },
};

import type { es } from './es';

export const en: typeof es = {
  title: 'The “Echo” worm',
  subtitle: 'Engine demo featuring a made-up attack',
  intro: 'No organisation, date or figure in this story is real.',
  steps: {
    outbreak: {
      title: 'The outbreak',
      narration: 'A made-up piece of malware, “Echo”, jumps from a fictional lab to four sites.',
      heading: 'What a worm is',
      body: 'A worm is malicious software that copies itself from one computer to another. Nobody has to open a file: it rides the connections between machines.',
      technical:
        'Self-propagation tends to grow very fast at first, because every infected machine hunts for new targets in parallel.',
    },
    scan: {
      title: 'Looking for open doors',
      narration: 'Echo sweeps the network for computers that have not been updated.',
      heading: 'Automated reconnaissance',
      body: 'Before jumping, the worm asks nearby machines which services they offer and picks the ones that look neglected.',
      technical:
        'What you see in the terminal is a simulation: these are not real commands and they do nothing outside this story.',
      defense: 'Keeping an inventory and switching off unused services leaves fewer doors to try.',
    },
    spread: {
      title: 'Spreading across the network',
      narration:
        'One vulnerable computer is enough for the infection to reach the rest. The isolated backup holds.',
      heading: 'Lateral movement',
      body: 'Once inside, the worm hops between machines on the local network. If everything talks to everything, nothing stops it.',
      technical:
        'A “flat” network, with no separation between departments, lets a single entry point compromise critical systems.',
      defense:
        'Segmenting the network and limiting which machines can talk to each other contains the damage.',
    },
    encrypt: {
      title: 'Inside one computer',
      narration: 'On each machine, files are encrypted one by one until they become unreadable.',
      heading: 'File encryption',
      body: 'Ransomware transforms documents with a key the victim does not have. The files are still there, but they cannot be opened.',
      technical:
        'Attackers usually combine fast symmetric encryption for the files with asymmetric encryption to protect those keys.',
      defense: 'Disconnected backups let you recover the data without depending on the attacker.',
    },
    ransom: {
      title: 'The demand',
      narration: 'The ransom note appears, with a countdown designed to rush you.',
      heading: 'Extortion',
      body: 'The countdown is meant to make victims decide out of fear. Paying guarantees nothing and funds further attacks.',
      defense: 'A rehearsed response plan means you never have to decide in desperation.',
    },
    response: {
      title: 'The response',
      narration: 'The patch had been available for weeks. The response unfolds step by step.',
      heading: 'Fictional chronology',
      body: 'The window between a fix being published and being installed is what many attacks exploit.',
    },
    defense: {
      title: 'How it is stopped',
      narration: 'Four simple measures would have left Echo with nowhere to go.',
      heading: 'Layered defence',
      body: 'No single measure is foolproof. Combined, they keep one failure from turning into a disaster.',
      technical:
        'Early detection on endpoints lets you isolate the first machine before there is a second one.',
      defense: 'Patch, separate, back up and watch: in that order of urgency.',
    },
  },
  places: {
    lab: 'Fictional lab',
    north: 'North site',
    south: 'South site',
    east: 'East site',
    west: 'West site',
  },
  nodes: {
    internet: 'Internet',
    router: 'Router',
    reception: 'Reception',
    office: 'Office',
    lab: 'Testing',
    files: 'File server',
    clinic: 'Clinic',
    backup: 'Isolated backup',
  },
  terminal: { title: 'echo — simulated console' },
  lines: {
    start: 'wake echo-module --made-up-story',
    loaded: 'Module loaded (none of this is real)',
    look: 'look around the digital neighbourhood',
    found: '12 machines answer the greeting',
    weak: '4 have not been updated in months',
    spread: 'send a copy to the neglected ones',
    done: 'Infection under way',
  },
  progress: { sweep: 'Sweeping the simulated network', encrypting: 'Encrypting files' },
  counters: { sites: 'sites hit', devices: 'machines infected', files: 'files encrypted' },
  processes: { system: 'system', browser: 'browser', eco: 'echo.process' },
  files: {
    report: 'report',
    budget: 'budget',
    photo: 'team_photo',
    agenda: 'schedule',
    patients: 'patients',
    notes: 'notes',
    plans: 'plans',
    video: 'training',
  },
  ransom: {
    title: 'Your files are encrypted',
    body: 'Echo has locked your documents. This screen is a re-enactment: nobody is asking for money and your computer is fine.',
    timer: 'Time left',
    pay: 'Pay (pretend button)',
  },
  milestones: {
    patch: 'The patch is released',
    outbreak: 'The outbreak starts',
    sinkhole: 'The worm’s channel is cut',
    recovery: 'Systems restored from backups',
  },
  measures: {
    patching: 'Apply patches',
    segmentation: 'Segment the network',
    backups: 'Offline backups',
    monitoring: 'Monitor and isolate',
  },
  ending: {
    stats: {
      sites: { value: '{{n, number}}', label: 'fictional sites hit' },
      devices: { value: '{{n, number}}', label: 'machines infected' },
      files: { value: '{{n, number}}', label: 'files encrypted on screen' },
    },
    lessons: {
      patch: 'A patch that is not installed protects nobody.',
      flat: 'A network with no partitions turns one failure into many.',
      backup: 'The backup the attacker cannot reach is the one that saves you.',
    },
    protections: {
      update: 'Turn on automatic updates.',
      segment: 'Keep critical machines apart from the rest.',
      offline: 'Keep disconnected backups and practise restoring them.',
      watch: 'Watch for odd behaviour and have a response plan.',
    },
  },
  sources: { cisa: 'CISA — #StopRansomware Guide (real advice)' },
};

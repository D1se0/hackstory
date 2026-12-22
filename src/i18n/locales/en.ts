import type { Translation } from '../types';

export const en: Translation = {
  meta: {
    title: 'Cyber Attack Chronicles — The great cyberattacks, step by step',
    description:
      'An interactive educational website that tells the story of history’s most famous cyberattacks as cinematics on a world map.',
    ogLocale: 'en_US',
  },
  common: {
    loading: 'Loading…',
    brand: 'Cyber Attack Chronicles',
    close: 'Close',
    comingSoon: 'Coming soon',
    skipToContent: 'Skip to content',
  },
  language: {
    label: 'Language',
    es: 'View in Spanish',
    en: 'View in English',
  },
  nav: {
    label: 'Main navigation',
    map: 'Atlas',
    about: 'About',
  },
  categories: {
    worm: 'Worm',
    ransomware: 'Ransomware',
    sabotage: 'Sabotage',
    botnet: 'Botnet',
    espionage: 'Espionage',
    vulnerability: 'Vulnerability',
    breach: 'Data breach',
    fraud: 'Fraud',
  },
  intro: {
    label: 'Introduction',
    skip: 'Skip intro',
    enter: 'Enter the map',
    tagline: 'The stories that changed the internet',
    lead: 'An interactive atlas of the most famous cyberattacks, told like a documentary.',
  },
  hub: {
    title: 'The attacks that changed the world',
    lead: 'Spin the globe, pick a case and watch how it happened, scene by scene, and how it was stopped.',
    mapLabel: 'Globe of attacks. Drag to rotate and use the wheel to zoom.',
    spinOn: 'Resume rotation',
    spinOff: 'Stop rotation',
    count: '{{n}} of {{total}} cases',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    resetView: 'Global view',
    openList: 'Attack list',
    replayIntro: 'Replay intro',
    loading: 'Loading map…',
    error: 'The map could not be loaded. The attack list is still available.',
    retry: 'Retry',
    markerAvailable: '{{name}}, {{year}}, {{category}}. Open file',
    markerLocked: '{{name}}, {{year}}, {{category}}. Coming soon',
  },
  filters: {
    label: 'Filter by category',
    all: 'All',
    empty: 'No case matches these filters.',
    reset: 'Clear filters',
  },
  timeline: {
    label: 'Timeline',
    from: 'From year',
    to: 'To year',
    range: '{{from}} to {{to}}',
  },
  panel: {
    history: 'The story',
    stats: 'Impact in numbers',
    affected: 'Impact map',
    affectedNote: 'Notable victims, shown on the globe. Not an exhaustive list.',
    sources: 'Sources',
    newTab: 'opens in a new tab',
    watch: 'Watch cinematic',
    watchExtended: 'Extended version',
    close: 'Close file',
    locked: 'This case is still in the archive. Its cinematic will arrive in a future release.',
    loading: 'Decrypting case file…',
    error: 'The case file could not be loaded.',
  },
  cinematic: {
    status: 'In production',
    body: 'The cinematic for this case is in production. Soon you will be able to play it step by step.',
    back: 'Back to the map',
    demo: 'Watch the engine demo',
    loading: 'Loading cinematic…',
    failed: 'The cinematic could not be loaded.',
  },
  player: {
    region: 'Cinematic player',
    start: 'Play',
    keys: 'Keyboard: space pauses · arrows change step · I for details · V voice',
    play: 'Play',
    pause: 'Pause',
    continue: 'Continue',
    prev: 'Previous step',
    next: 'Next step',
    progress: 'Cinematic position',
    position: '{{current}} of {{total}}',
    step: 'Step {{n}} of {{total}}',
    stepMarker: 'Go to step {{n}}: {{title}}',
    speed: 'Speed',
    mode: 'Mode',
    continuous: 'Continuous',
    extended: 'Extended version: the story in depth',
    short: 'Watch the short version',
    narrated: 'Narrated, step by step',
    continuousShort: 'Non-stop',
    narratedShort: 'Narrated',
    soundOn: 'Turn sound on',
    soundOff: 'Mute',
    voiceOn: 'Turn the narrator voice on',
    voiceOff: 'Mute the narrator voice',
    voiceNone: 'This cinematic has no voice narration yet',
    fullscreen: 'Full screen',
    exitFullscreen: 'Exit full screen',
    exit: 'Back to the map',
    info: 'About this point',
    infoShort: 'Info',
    fictional: 'Fictional simulation',
  },
  info: {
    close: 'Close details',
    running: 'The cinematic is still running.',
    pause: 'Pause now',
    autoPause: 'Pause automatically when opening',
    technical: 'Technical note',
    defense: 'How to mitigate it',
  },
  ending: {
    title: 'End of the cinematic',
    impact: 'Impact summary',
    lessons: 'Lessons learned',
    protect: 'How to protect yourself',
    sources: 'Show sources',
    replay: 'Watch again',
    back: 'Back to the map',
  },
  scene: {
    state: {
      healthy: 'Healthy',
      scanned: 'Scanned',
      vulnerable: 'Vulnerable',
      compromised: 'Compromised',
      encrypted: 'Encrypted',
      protected: 'Protected',
    },
    processes: 'Processes',
    files: 'Files',
    network: 'Simulated local network',
    botnet: 'Botnet: infected devices attacking a target',
    map: 'Spread map',
  },
  attacks: {
    morris: {
      name: 'Morris Worm',
      place: 'Cambridge, USA',
      summary:
        'One of the first internet worms: it copied itself out of control and overwhelmed thousands of Unix systems.',
    },
    stuxnet: {
      name: 'Stuxnet',
      place: 'Natanz, Iran',
      summary: 'Malware built to quietly sabotage uranium enrichment centrifuges.',
    },
    heartbleed: {
      name: 'Heartbleed',
      place: 'Oulu, Finland',
      summary:
        'A bug in OpenSSL let anyone read fragments of memory from supposedly secure servers.',
    },
    mirai: {
      name: 'Mirai',
      place: 'Manchester, New Hampshire, USA',
      summary:
        'A botnet of poorly secured cameras and routers that launched massive denial-of-service attacks.',
    },
    wannacry: {
      name: 'WannaCry',
      place: 'London, United Kingdom',
      summary:
        'Worm-like ransomware that crippled hospitals and companies around the world within hours.',
    },
    notpetya: {
      name: 'NotPetya',
      place: 'Kyiv, Ukraine',
      summary:
        'Disguised as ransomware, it destroyed data; it began in Ukraine and spread to multinationals.',
    },
    bluekeep: {
      name: 'BlueKeep',
      place: 'Redmond, USA',
      summary: 'A critical flaw in Windows Remote Desktop that raised fears of another WannaCry.',
    },
    solarwinds: {
      name: 'SolarWinds',
      place: 'Austin, USA',
      summary:
        'A tampered legitimate update opened the door into government and corporate networks.',
    },
    colonial: {
      name: 'Colonial Pipeline',
      place: 'Alpharetta, USA',
      summary: 'Ransomware forced a major fuel pipeline on the US East Coast to shut down.',
    },
    log4shell: {
      name: 'Log4Shell',
      place: 'Hangzhou, China',
      summary: 'A flaw in a logging library embedded in countless Java applications.',
    },
    iloveyou: {
      name: 'ILOVEYOU',
      place: 'Manila, Philippines',
      summary:
        'An email titled “ILOVEYOU” infected millions of computers within hours and forced mail systems around the world offline.',
    },
    slammer: {
      name: 'SQL Slammer',
      place: 'Seoul, South Korea',
      summary:
        'A tiny worm spread across the internet in minutes and saturated networks and disrupted ATMs and flights.',
    },
    estonia: {
      name: 'Estonia cyberattacks',
      place: 'Tallinn, Estonia',
      summary:
        'After a political dispute, Estonian government, bank and media sites were overwhelmed for weeks by denial-of-service attacks.',
    },
    aurora: {
      name: 'Operation Aurora',
      place: 'Mountain View, USA',
      summary:
        'Google and other companies suffered targeted intrusions aimed at intellectual property and activists’ accounts.',
    },
    shamoon: {
      name: 'Shamoon',
      place: 'Dhahran, Saudi Arabia',
      summary:
        'A program wiped the data on tens of thousands of computers at Saudi oil company Aramco.',
    },
    target: {
      name: 'Target',
      place: 'Minneapolis, USA',
      summary:
        'Attackers got into a major retail chain with a supplier’s credentials and took data on millions of cards.',
    },
    sony: {
      name: 'Sony Pictures',
      place: 'Culver City, USA',
      summary:
        'A destructive attack and massive leaks crippled Sony Pictures; the US attributed it to North Korea.',
    },
    mtgox: {
      name: 'Mt. Gox',
      place: 'Tokyo, Japan',
      summary:
        'The world’s largest bitcoin exchange collapsed after losing hundreds of thousands of bitcoin.',
    },
    ukrainegrid: {
      name: 'Ukraine power grid',
      place: 'Ivano-Frankivsk, Ukraine',
      summary:
        'One of the first blackouts caused by a cyberattack left hundreds of thousands of customers in Ukraine without power.',
    },
    bangladeshbank: {
      name: 'Bangladesh Bank',
      place: 'Dhaka, Bangladesh',
      summary:
        'Attackers used the SWIFT network to order fraudulent transfers from the central bank and got away with about 81 million dollars.',
    },
    pegasus: {
      name: 'Pegasus',
      place: 'Herzliya, Israel',
      summary:
        'A commercial spyware program was installed on journalists’ and activists’ phones, sometimes without the victim clicking anything.',
    },
    triton: {
      name: 'Triton',
      place: 'Saudi Arabia',
      summary:
        'Attackers reached the safety systems of a petrochemical plant, which are designed to prevent explosions.',
    },
    capitalone: {
      name: 'Capital One',
      place: 'McLean, USA',
      summary:
        'A cloud misconfiguration let a former employee of a cloud provider take data on over a hundred million people.',
    },
    spectre: {
      name: 'Spectre and Meltdown',
      place: 'Graz, Austria',
      summary: 'Two flaws in processor design affected most modern computers and phones.',
    },
    kaseya: {
      name: 'Kaseya',
      place: 'Miami, USA',
      summary:
        'A vulnerability in remote-management software pushed ransomware to companies in many countries through their IT providers.',
    },
    xz: {
      name: 'XZ Utils',
      place: 'San Francisco, USA',
      summary:
        'A backdoor hidden in a Linux compression library was discovered by chance just in time.',
    },
    ashleymadison: {
      name: 'Ashley Madison',
      place: 'Toronto, Canada',
      summary: 'The public leak of a dating site for married people exposed millions of users.',
    },
    ronin: {
      name: 'Ronin Network',
      place: 'Ho Chi Minh City, Vietnam',
      summary: 'The theft of about $600 million in cryptocurrency from a video game’s network.',
    },
    optus: {
      name: 'Optus',
      place: 'Sydney, Australia',
      summary:
        'An Australian telecom suffered a breach that exposed personal data of millions of customers.',
    },
    conticostarica: {
      name: 'Conti y Costa Rica',
      place: 'San José, Costa Rica',
      summary:
        'A ransomware attack crippled government bodies and led to a national emergency declaration.',
    },
    changehealthcare: {
      name: 'Change Healthcare',
      place: 'Nashville, USA',
      summary:
        'A ransomware attack on a major health-payments processor disrupted pharmacies and clinics across the country.',
    },
    bybit: {
      name: 'Bybit',
      place: 'Dubai, United Arab Emirates',
      summary: 'The largest known crypto theft: an exchange lost about $1.5 billion in ether.',
    },
  },
  notice: {
    title: 'Educational notice',
    conceptual:
      'This project explains attacks at a conceptual level: what happened, why it worked and how it was mitigated.',
    noExploits:
      'It contains no exploit code and no instructions to reproduce any attack. The consoles and screens shown are simulations.',
  },
  about: {
    title: 'About',
    intro:
      'Cyber Attack Chronicles tells the stories of the cyberattacks that changed history, so anyone can understand what happened and how to stay safe.',
    legal:
      'Use what you learn to defend. Accessing systems without permission is a crime in most countries.',
    methodTitle: 'How it is made',
    method:
      'Every case links its sources. Anything disputed or unconfirmed is flagged as such, and re-created screens are labelled.',
    report: 'If you spot a mistake, report it in the repository.',
    issues: 'Open an issue on GitHub',
    privacyTitle: 'Privacy',
    privacy:
      'No accounts, no cookies and no analytics. Your language and preferences are stored only in your browser.',
    hosting: 'The site is hosted on GitHub Pages, which may log visits under its own policy.',
    accessTitle: 'Accessibility',
    access:
      'It works with a keyboard, honours the reduce-motion setting and offers a list of attacks as an alternative to the map. Sound starts off.',
    creditsTitle: 'Credits',
    map: 'Map: Natural Earth data via world-atlas.',
    fonts: 'Instrument Serif, Geist and Geist Mono typefaces (SIL Open Font License).',
    demo: 'Watch the engine demo (made-up story)',
  },
  design: {
    title: 'Design system',
    intro: 'The colours, typefaces and components shared by every screen.',
    colors: 'Colours',
    typography: 'Typefaces',
    components: 'Components',
    colorNames: {
      bg: 'Background',
      surface: 'Surface',
      text: 'Text',
      muted: 'Secondary text',
      accent: 'Primary accent',
      alt: 'Secondary accent',
      amber: 'Warning',
      red: 'Infection',
      green: 'Defence',
    },
    fonts: {
      display: 'Headlines',
      body: 'Body copy',
      mono: 'Data and terminal',
      sample: 'Incident analysis 0123456789',
    },
    buttonPrimary: 'Primary action',
    buttonGhost: 'Secondary action',
    buttonDisabled: 'Unavailable',
    states: {
      healthy: 'Healthy',
      scanned: 'Scanned',
      vulnerable: 'Vulnerable',
      compromised: 'Compromised',
      encrypted: 'Encrypted',
    },
    tooltipTrigger: 'Hover or focus me',
    tooltipText: 'Short, contextual information.',
    openModal: 'Open dialog',
  },
};

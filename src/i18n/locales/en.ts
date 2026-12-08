import type { Translation } from '../types';

export const en: Translation = {
  meta: {
    title: 'Cyber Attack Chronicles — The great cyberattacks, step by step',
    description:
      'An interactive educational website that tells the story of history’s most famous cyberattacks as cinematics on a world map.',
    ogLocale: 'en_US',
  },
  common: {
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
    map: 'Map',
    design: 'Design system',
  },
  categories: {
    worm: 'Worm',
    ransomware: 'Ransomware',
    sabotage: 'Sabotage',
    botnet: 'Botnet',
    espionage: 'Espionage',
    vulnerability: 'Vulnerability',
  },
  intro: {
    label: 'Introduction',
    skip: 'Skip intro',
    enter: 'Enter the map',
    tagline: 'The attacks that changed the net',
    boot: {
      archive: 'Mounting historical archive (simulation)',
      map: 'Plotting operations map',
      cases: 'Indexing cases since 1988',
      ready: 'System ready. Welcome, analyst.',
    },
  },
  hub: {
    title: 'Operations map',
    mapLabel: 'World map of attacks. Drag to pan and use the wheel to zoom.',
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
    affectedNote: 'Notable victims, marked in red on the map. Not an exhaustive list.',
    sources: 'Sources',
    newTab: 'opens in a new tab',
    watch: 'Watch cinematic',
    close: 'Close file',
    locked: 'This case is still in the archive. Its cinematic will arrive in a future release.',
    loading: 'Decrypting case file…',
    error: 'The case file could not be loaded.',
  },
  cinematic: {
    status: 'In production',
    body: 'The cinematic for this case is in production. Soon you will be able to play it step by step.',
    back: 'Back to the map',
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
  },
  notice: {
    title: 'Educational notice',
    conceptual:
      'This project explains attacks at a conceptual level: what happened, why it worked and how it was mitigated.',
    noExploits:
      'It contains no exploit code and no instructions for reproducing any attack. Any terminal shown on screen is a fictional simulation.',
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
      cyan: 'Primary accent',
      magenta: 'Secondary accent',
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

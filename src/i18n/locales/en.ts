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
    home: 'Home',
    design: 'Design system',
  },
  home: {
    eyebrow: 'Archive under construction',
    titleLead: 'The attacks that',
    titleAccent: 'changed the net',
    subtitle:
      'An interactive operations centre for understanding history’s most famous cyberattacks, step by step and told like a film.',
    ctaNotice: 'Educational notice',
    ctaDesign: 'Explore the design',
    radarCaption: 'Historical record · 1988 → today',
    featuresHeading: 'What we are building',
    features: {
      map: {
        title: 'Operations map',
        body: 'An interactive world map that places every attack: where it started, whom it reached and when it happened.',
      },
      cinematic: {
        title: 'Step-by-step cinematics',
        body: 'Pause, rewind and move through each stage of an attack, with explanations for every level.',
      },
      defense: {
        title: 'How to defend',
        body: 'Every story ends with the lessons: how it was stopped and which measures would have limited the damage.',
      },
    },
    footer: 'Purely educational content.',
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

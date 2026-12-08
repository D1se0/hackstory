import type { es } from './es';

export const en: typeof es = {
  history: { intro: 'What happened, in plain language.' },
  affected: { place: 'Place · organisation' },
  stats: { example: { value: '{{n}}', label: 'what it measures' } },
  sources: { report: 'Author — Report title' },
  // Textos de la cinemática (ver `cinematic.ts`).
  title: 'Attack name',
  subtitle: 'Cinematic subtitle',
  intro: 'Opening line',
  steps: {
    context: {
      title: 'Step title',
      narration: 'Sentence narrated during the step.',
      heading: 'Panel heading',
      body: 'Explanation for a general audience.',
      technical: 'Optional technical note.',
      defense: 'How to mitigate it.',
    },
  },
  terminal: { title: 'Attack name' },
  lines: { example: 'Sentence narrated during the step.' },
  ending: {
    stats: { example: { value: '{{n, number}}', label: 'what it measures' } },
    lessons: { first: 'First lesson.' },
    protections: { first: 'First protective measure.' },
  },
};

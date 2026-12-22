import type { Action, Cinematic } from '../../../../engine/types';

const packet = (
  at: number,
  duration: number,
  from: string,
  to: string,
  tone: 'danger' | 'warn' | 'ok' = 'danger',
): Action => ({ type: 'packet', at, duration, from, to, tone });
const state = (at: number, target: string, value: Extract<Action, { type: 'state' }>['state']) =>
  ({ type: 'state', at, target, state: value }) as const;
void packet;
void state;

export const steps: Cinematic['steps'] = [
  {
    id: 'intro',
    duration: 26,
    scene: { type: 'card', id: 'intro', style: 'date' },
    actions: [],
  },
  {
    id: 'opensrc',
    duration: 40,
    scene: { type: 'card', id: 'opensrc', style: 'quote' },
    actions: [],
  },
  {
    id: 'hidden',
    duration: 32,
    scene: { type: 'layers', layers: ['server', 'ssh', 'lib', 'volunteer'] },
    actions: [
      { type: 'state', at: 1.7, target: 'server', state: 'healthy' },
      { type: 'state', at: 5.1, target: 'ssh', state: 'healthy' },
      { type: 'state', at: 8.5, target: 'lib', state: 'scanned' },
      { type: 'state', at: 11.9, target: 'volunteer', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'whatxz',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_whatxz_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_whatxz_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_whatxz_3', tone: 'danger' },
      { type: 'line', at: 24.8, key: 'x_whatxz_4', tone: 'warn' },
    ],
  },
  {
    id: 'account',
    duration: 31,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'joined', lines: 3 },
        { id: 'pressure', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'joined', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'pressure', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'years',
    duration: 40,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_years_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_years_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_years_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_years_4', tone: 'ok' },
    ],
  },
  {
    id: 'release',
    duration: 37,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'v560', date: '2024-02-24' },
        { id: 'v561', date: '2024-03-09' },
        { id: 'found', date: '2024-03-29' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'v560', state: 'vulnerable' },
      { type: 'state', at: 6.0, target: 'v561', state: 'vulnerable' },
      { type: 'state', at: 11.0, target: 'found', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'versions',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_versions_1', tone: 'warn' },
      { type: 'line', at: 10.3, key: 'x_versions_2', tone: 'warn' },
      { type: 'line', at: 19.4, key: 'x_versions_3', tone: 'warn' },
      { type: 'line', at: 28.5, key: 'x_versions_4', tone: 'ok' },
    ],
  },
  {
    id: 'tarball',
    duration: 28,
    scene: { type: 'flow', stages: ['repo', 'tarball', 'build'] },
    actions: [
      { type: 'state', at: 1.7, target: 'repo', state: 'healthy' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'repo', to: 'tarball', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'tarball', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'tarball', to: 'build', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'build', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'packages',
    duration: 39,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_packages_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_packages_2', tone: 'ok' },
      { type: 'line', at: 17.3, key: 'x_packages_3', tone: 'danger' },
      { type: 'line', at: 25.4, key: 'x_packages_4', tone: 'ok' },
    ],
  },
  {
    id: 'slow',
    duration: 28,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'slow1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'slow2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'slow3', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'slow4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'freund',
    duration: 43,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_freund_1', tone: 'warn' },
      { type: 'line', at: 10.1, key: 'x_freund_2', tone: 'warn' },
      { type: 'line', at: 19.0, key: 'x_freund_3', tone: 'danger' },
      { type: 'line', at: 27.9, key: 'x_freund_4', tone: 'ok' },
    ],
  },
  {
    id: 'lucky',
    duration: 18,
    scene: { type: 'card', id: 'lucky', style: 'quote' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'luck',
    duration: 39,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_luck_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_luck_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_luck_3', tone: 'ok' },
      { type: 'line', at: 25.4, key: 'x_luck_4', tone: 'ok' },
    ],
  },
  {
    id: 'impact',
    duration: 28,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'enabled', lines: 3 },
        { id: 'notseen', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'enabled', state: 'vulnerable' },
      { type: 'state', at: 10.2, target: 'notseen', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'who',
    duration: 30,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'noid', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'state', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'intent', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'open', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'distros',
    duration: 44,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_distros_1', tone: 'warn' },
      { type: 'line', at: 10.3, key: 'x_distros_2', tone: 'ok' },
      { type: 'line', at: 19.4, key: 'x_distros_3', tone: 'warn' },
      { type: 'line', at: 28.5, key: 'x_distros_4', tone: 'warn' },
    ],
  },
  {
    id: 'response',
    duration: 27,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'cisa', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'fedora', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'debian', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'stable', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'intent',
    duration: 40,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_intent_1', tone: 'ok' },
      { type: 'line', at: 9.5, key: 'x_intent_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_intent_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_intent_4', tone: 'ok' },
    ],
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['support', 'review', 'delay', 'sbom', 'hunt', 'inventory'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'support', state: 'protected' },
      { type: 'state', at: 5.4, target: 'review', state: 'protected' },
      { type: 'state', at: 9.2, target: 'delay', state: 'protected' },
      { type: 'state', at: 12.9, target: 'sbom', state: 'protected' },
      { type: 'state', at: 16.7, target: 'hunt', state: 'protected' },
      { type: 'state', at: 20.4, target: 'inventory', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'support',
    duration: 35,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_support_1', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'x_support_2', tone: 'ok' },
      { type: 'line', at: 15.7, key: 'x_support_3', tone: 'ok' },
      { type: 'line', at: 22.9, key: 'x_support_4', tone: 'ok' },
    ],
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['invisibleit', 'trustit', 'luckit', 'unknownit'] },
    actions: [
      { type: 'state', at: 1, target: 'invisibleit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'trustit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'luckit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'unknownit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'score', values: { n: 10 } },
    { id: 'weeks', values: { n: 5 } },
    { id: 'years', values: { n: 2 } },
    { id: 'real', values: { n: 0 } },
  ],
  lessons: ['invisible', 'trust', 'luck', 'unknown'],
  protections: ['support', 'review', 'delay', 'sbom', 'hunt', 'inventory'],
};

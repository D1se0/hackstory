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
    id: 'hidden',
    duration: 25,
    scene: { type: 'layers', layers: ['server', 'ssh', 'lib', 'volunteer'] },
    actions: [
      { type: 'state', at: 1.5, target: 'server', state: 'healthy' },
      { type: 'state', at: 4.4, target: 'ssh', state: 'healthy' },
      { type: 'state', at: 7.4, target: 'lib', state: 'scanned' },
      { type: 'state', at: 10.3, target: 'volunteer', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'account',
    duration: 24,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'joined', lines: 3 },
        { id: 'pressure', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.3, target: 'joined', state: 'scanned' },
      { type: 'state', at: 8.0, target: 'pressure', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'release',
    duration: 29,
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
    id: 'tarball',
    duration: 21,
    scene: { type: 'flow', stages: ['repo', 'tarball', 'build'] },
    actions: [
      { type: 'state', at: 1.4, target: 'repo', state: 'healthy' },
      { type: 'packet', at: 2.5, duration: 2.2, from: 'repo', to: 'tarball', tone: 'warn' },
      { type: 'state', at: 4.8, target: 'tarball', state: 'vulnerable' },
      { type: 'packet', at: 6.2, duration: 2.2, from: 'tarball', to: 'build', tone: 'danger' },
      { type: 'state', at: 8.4, target: 'build', state: 'compromised' },
      { type: 'impact', at: 8.4 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'slow',
    duration: 21,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.7, key: 'slow1', tone: 'warn' },
      { type: 'line', at: 4.2, key: 'slow2', tone: 'warn' },
      { type: 'line', at: 8.1, key: 'slow3', tone: 'ok' },
      { type: 'line', at: 11.8, key: 'slow4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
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
    id: 'impact',
    duration: 21,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'enabled', lines: 3 },
        { id: 'notseen', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'enabled', state: 'vulnerable' },
      { type: 'state', at: 8.4, target: 'notseen', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'who',
    duration: 24,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.7, key: 'noid', tone: 'ok' },
      { type: 'line', at: 4.2, key: 'state', tone: 'warn' },
      { type: 'line', at: 8.2, key: 'intent', tone: 'warn' },
      { type: 'line', at: 11.9, key: 'open', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'response',
    duration: 20,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.7, key: 'cisa', tone: 'ok' },
      { type: 'line', at: 4.3, key: 'fedora', tone: 'ok' },
      { type: 'line', at: 8.3, key: 'debian', tone: 'ok' },
      { type: 'line', at: 12.0, key: 'stable', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 24,
    scene: {
      type: 'defense',
      measures: ['support', 'review', 'delay', 'sbom', 'hunt', 'inventory'],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'support', state: 'protected' },
      { type: 'state', at: 5.1, target: 'review', state: 'protected' },
      { type: 'state', at: 8.6, target: 'delay', state: 'protected' },
      { type: 'state', at: 12.2, target: 'sbom', state: 'protected' },
      { type: 'state', at: 15.7, target: 'hunt', state: 'protected' },
      { type: 'state', at: 19.2, target: 'inventory', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

import type { Action, Cinematic } from '../../../engine/types';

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
    id: 'hidden',
    duration: 17,
    scene: { type: 'layers', layers: ['server', 'ssh', 'lib', 'volunteer'] },
    actions: [
      { type: 'state', at: 1, target: 'server', state: 'healthy' },
      { type: 'state', at: 3, target: 'ssh', state: 'healthy' },
      { type: 'state', at: 5, target: 'lib', state: 'scanned' },
      { type: 'state', at: 7, target: 'volunteer', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'account',
    duration: 18,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'joined', lines: 3 },
        { id: 'pressure', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'joined', state: 'scanned' },
      { type: 'state', at: 6, target: 'pressure', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'release',
    duration: 17,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'v560', date: '2024-02-24' },
        { id: 'v561', date: '2024-03-09' },
        { id: 'found', date: '2024-03-29' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'v560', state: 'vulnerable' },
      { type: 'state', at: 3.5, target: 'v561', state: 'vulnerable' },
      { type: 'state', at: 6.5, target: 'found', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'tarball',
    duration: 15,
    scene: { type: 'flow', stages: ['repo', 'tarball', 'build'] },
    actions: [
      { type: 'state', at: 1, target: 'repo', state: 'healthy' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'repo', to: 'tarball', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'tarball', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'tarball', to: 'build', tone: 'danger' },
      { type: 'state', at: 6, target: 'build', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'slow',
    duration: 15,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'slow1', tone: 'warn' },
      { type: 'line', at: 3, key: 'slow2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'slow3', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'slow4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lucky',
    duration: 14,
    scene: { type: 'card', id: 'lucky', style: 'quote' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'impact',
    duration: 15,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'enabled', lines: 3 },
        { id: 'notseen', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'enabled', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'notseen', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'who',
    duration: 17,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'noid', tone: 'ok' },
      { type: 'line', at: 3, key: 'state', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'intent', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'open', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'response',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'cisa', tone: 'ok' },
      { type: 'line', at: 3, key: 'fedora', tone: 'ok' },
      { type: 'line', at: 5.8, key: 'debian', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'stable', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 15,
    scene: {
      type: 'defense',
      measures: ['support', 'review', 'delay', 'sbom', 'hunt', 'inventory'],
    },
    actions: [
      { type: 'state', at: 1, target: 'support', state: 'protected' },
      { type: 'state', at: 3.2, target: 'review', state: 'protected' },
      { type: 'state', at: 5.4, target: 'delay', state: 'protected' },
      { type: 'state', at: 7.6, target: 'sbom', state: 'protected' },
      { type: 'state', at: 9.8, target: 'hunt', state: 'protected' },
      { type: 'state', at: 12, target: 'inventory', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

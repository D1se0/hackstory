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
    id: 'guess',
    duration: 19,
    scene: { type: 'layers', layers: ['program', 'guess', 'cache', 'undo'] },
    actions: [
      { type: 'state', at: 1, target: 'program', state: 'healthy' },
      { type: 'state', at: 3, target: 'guess', state: 'scanned' },
      { type: 'state', at: 5, target: 'cache', state: 'vulnerable' },
      { type: 'state', at: 7, target: 'undo', state: 'protected' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'names',
    duration: 14,
    scene: { type: 'card', id: 'names', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'found',
    duration: 14,
    scene: {
      type: 'map',
      places: [
        { id: 'graz', location: [15.44, 47.07], side: 'right' },
        { id: 'california', location: [-122, 37.4], side: 'left' },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'graz', state: 'scanned' },
      { type: 'state', at: 2.5, target: 'california', state: 'scanned' },
      { type: 'impact', at: 1 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'disclosure',
    duration: 15,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'report', date: '2017-06-01' },
        { id: 'public', date: '2018-01-03' },
        { id: 'patchfall', date: '2018-01-11' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'report', state: 'scanned' },
      { type: 'state', at: 4, target: 'public', state: 'vulnerable' },
      { type: 'state', at: 7.5, target: 'patchfall', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'affected',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'meltdown', lines: 3 },
        { id: 'spectre', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'meltdown', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'spectre', state: 'compromised' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'wild',
    duration: 14,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'wild1', tone: 'ok' },
      { type: 'line', at: 3, key: 'wild2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'wild3', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'wild4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'patches',
    duration: 15,
    scene: { type: 'flow', stages: ['os', 'microcode', 'browser'] },
    actions: [
      { type: 'state', at: 1, target: 'os', state: 'protected' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'os', to: 'microcode', tone: 'ok' },
      { type: 'state', at: 3.4, target: 'microcode', state: 'protected' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'microcode', to: 'browser', tone: 'ok' },
      { type: 'state', at: 6, target: 'browser', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'cost',
    duration: 15,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'perf1', tone: 'warn' },
      { type: 'line', at: 3, key: 'perf2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'amd', tone: 'danger' },
      { type: 'line', at: 8.4, key: 'hw', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'risk',
    duration: 15,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'highrisk', lines: 3 },
        { id: 'lowrisk', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'highrisk', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'lowrisk', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'after',
    duration: 13,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'after1', tone: 'ok' },
      { type: 'line', at: 3, key: 'after2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'after3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['os', 'microcode', 'browser', 'isolate', 'patchtest', 'hardware'],
    },
    actions: [
      { type: 'state', at: 1, target: 'os', state: 'protected' },
      { type: 'state', at: 3.2, target: 'microcode', state: 'protected' },
      { type: 'state', at: 5.4, target: 'browser', state: 'protected' },
      { type: 'state', at: 7.6, target: 'isolate', state: 'protected' },
      { type: 'state', at: 9.8, target: 'patchtest', state: 'protected' },
      { type: 'state', at: 12, target: 'hardware', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'variants', values: { n: 3 } },
    { id: 'teams', values: { n: 4 } },
    { id: 'months', values: { n: 7 } },
    { id: 'cpu', values: { n: 15 } },
  ],
  lessons: ['design', 'shared', 'unknown', 'layers'],
  protections: ['os', 'microcode', 'browser', 'isolate', 'patchtest', 'hardware'],
};

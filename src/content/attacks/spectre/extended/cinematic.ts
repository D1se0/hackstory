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
    id: 'guess',
    duration: 25,
    scene: { type: 'layers', layers: ['program', 'guess', 'cache', 'undo'] },
    actions: [
      { type: 'state', at: 1.3, target: 'program', state: 'healthy' },
      { type: 'state', at: 3.9, target: 'guess', state: 'scanned' },
      { type: 'state', at: 6.6, target: 'cache', state: 'vulnerable' },
      { type: 'state', at: 9.2, target: 'undo', state: 'protected' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'names',
    duration: 21,
    scene: { type: 'card', id: 'names', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'found',
    duration: 24,
    scene: {
      type: 'map',
      places: [
        { id: 'graz', location: [15.44, 47.07], side: 'right' },
        { id: 'california', location: [-122, 37.4], side: 'left' },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'graz', state: 'scanned' },
      { type: 'state', at: 4.2, target: 'california', state: 'scanned' },
      { type: 'impact', at: 1.7 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'disclosure',
    duration: 23,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'report', date: '2017-06-01' },
        { id: 'public', date: '2018-01-03' },
        { id: 'patchfall', date: '2018-01-11' },
      ],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'report', state: 'scanned' },
      { type: 'state', at: 6.1, target: 'public', state: 'vulnerable' },
      { type: 'state', at: 11.5, target: 'patchfall', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'affected',
    duration: 20,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'meltdown', lines: 3 },
        { id: 'spectre', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'meltdown', state: 'vulnerable' },
      { type: 'state', at: 8.6, target: 'spectre', state: 'compromised' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'wild',
    duration: 22,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'wild1', tone: 'ok' },
      { type: 'line', at: 4.7, key: 'wild2', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'wild3', tone: 'ok' },
      { type: 'line', at: 13.2, key: 'wild4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'patches',
    duration: 17,
    scene: { type: 'flow', stages: ['os', 'microcode', 'browser'] },
    actions: [
      { type: 'state', at: 1.1, target: 'os', state: 'protected' },
      { type: 'packet', at: 2.0, duration: 1.8, from: 'os', to: 'microcode', tone: 'ok' },
      { type: 'state', at: 3.9, target: 'microcode', state: 'protected' },
      { type: 'packet', at: 5.0, duration: 1.8, from: 'microcode', to: 'browser', tone: 'ok' },
      { type: 'state', at: 6.8, target: 'browser', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'cost',
    duration: 21,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.7, key: 'perf1', tone: 'warn' },
      { type: 'line', at: 4.2, key: 'perf2', tone: 'warn' },
      { type: 'line', at: 8.1, key: 'amd', tone: 'danger' },
      { type: 'line', at: 11.8, key: 'hw', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'risk',
    duration: 26,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'highrisk', lines: 3 },
        { id: 'lowrisk', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'highrisk', state: 'vulnerable' },
      { type: 'state', at: 10.2, target: 'lowrisk', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'after',
    duration: 22,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'after1', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'after2', tone: 'warn' },
      { type: 'line', at: 9.8, key: 'after3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 22,
    scene: {
      type: 'defense',
      measures: ['os', 'microcode', 'browser', 'isolate', 'patchtest', 'hardware'],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'os', state: 'protected' },
      { type: 'state', at: 5.0, target: 'microcode', state: 'protected' },
      { type: 'state', at: 8.5, target: 'browser', state: 'protected' },
      { type: 'state', at: 11.9, target: 'isolate', state: 'protected' },
      { type: 'state', at: 15.4, target: 'patchtest', state: 'protected' },
      { type: 'state', at: 18.9, target: 'hardware', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['designit', 'sharedit', 'unknownit', 'layersit'] },
    actions: [
      { type: 'state', at: 1, target: 'designit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'sharedit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'unknownit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'layersit', state: 'protected' },
    ],
    info: { defense: true },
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

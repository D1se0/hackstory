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
    id: 'cache',
    duration: 41,
    scene: { type: 'card', id: 'cache', style: 'quote' },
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
    id: 'specul',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_specul_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_specul_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_specul_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_specul_4', tone: 'danger' },
    ],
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
        { id: 'graz', location: [15.44, 47.07], side: 'top' },
        { id: 'california', location: [-122, 37.4], side: 'top' },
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
    id: 'teams',
    duration: 38,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_teams_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_teams_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_teams_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_teams_4', tone: 'warn' },
    ],
  },
  {
    id: 'disclosure',
    duration: 29,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'report', date: '2017-06-01' },
        { id: 'public', date: '2018-01-03' },
        { id: 'patchfall', date: '2018-01-11' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'report', state: 'scanned' },
      { type: 'state', at: 6.8, target: 'public', state: 'vulnerable' },
      { type: 'state', at: 12.8, target: 'patchfall', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'embargo',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_embargo_1', tone: 'ok' },
      { type: 'line', at: 10.3, key: 'x_embargo_2', tone: 'ok' },
      { type: 'line', at: 19.4, key: 'x_embargo_3', tone: 'danger' },
      { type: 'line', at: 28.5, key: 'x_embargo_4', tone: 'warn' },
    ],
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
    id: 'vendors',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_vendors_1', tone: 'danger' },
      { type: 'line', at: 9.1, key: 'x_vendors_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_vendors_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_vendors_4', tone: 'danger' },
    ],
  },
  {
    id: 'wild',
    duration: 28,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'wild1', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'wild2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'wild3', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'wild4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'patches',
    duration: 21,
    scene: { type: 'flow', stages: ['os', 'microcode', 'browser'] },
    actions: [
      { type: 'state', at: 1.4, target: 'os', state: 'protected' },
      { type: 'packet', at: 2.5, duration: 2.2, from: 'os', to: 'microcode', tone: 'ok' },
      { type: 'state', at: 4.8, target: 'microcode', state: 'protected' },
      { type: 'packet', at: 6.2, duration: 2.2, from: 'microcode', to: 'browser', tone: 'ok' },
      { type: 'state', at: 8.4, target: 'browser', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'fixes',
    duration: 38,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_fixes_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_fixes_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_fixes_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_fixes_4', tone: 'ok' },
    ],
  },
  {
    id: 'cost',
    duration: 27,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'perf1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'perf2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'amd', tone: 'danger' },
      { type: 'line', at: 14.3, key: 'hw', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'speed',
    duration: 40,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_speed_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_speed_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_speed_3', tone: 'danger' },
      { type: 'line', at: 26.0, key: 'x_speed_4', tone: 'ok' },
    ],
  },
  {
    id: 'risk',
    duration: 32,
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
    id: 'whorisk',
    duration: 39,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_whorisk_1', tone: 'danger' },
      { type: 'line', at: 9.3, key: 'x_whorisk_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_whorisk_3', tone: 'ok' },
      { type: 'line', at: 25.4, key: 'x_whorisk_4', tone: 'ok' },
    ],
  },
  {
    id: 'after',
    duration: 29,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'after1', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'after2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'after3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'notover',
    duration: 44,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_notover_1', tone: 'warn' },
      { type: 'line', at: 10.3, key: 'x_notover_2', tone: 'warn' },
      { type: 'line', at: 19.4, key: 'x_notover_3', tone: 'ok' },
      { type: 'line', at: 28.5, key: 'x_notover_4', tone: 'ok' },
    ],
  },
  {
    id: 'defense',
    duration: 28,
    scene: {
      type: 'defense',
      measures: ['os', 'microcode', 'browser', 'isolate', 'patchtest', 'hardware'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'os', state: 'protected' },
      { type: 'state', at: 5.4, target: 'microcode', state: 'protected' },
      { type: 'state', at: 9.2, target: 'browser', state: 'protected' },
      { type: 'state', at: 12.9, target: 'isolate', state: 'protected' },
      { type: 'state', at: 16.7, target: 'patchtest', state: 'protected' },
      { type: 'state', at: 20.4, target: 'hardware', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'truncated',
    duration: 40,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_truncated_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_truncated_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_truncated_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_truncated_4', tone: 'ok' },
    ],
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

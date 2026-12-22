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
    id: 'swift',
    duration: 41,
    scene: { type: 'card', id: 'swift', style: 'quote' },
    actions: [],
  },
  {
    id: 'night',
    duration: 32,
    scene: { type: 'card', id: 'night', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'timing',
    duration: 39,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_timing_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_timing_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_timing_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_timing_4', tone: 'ok' },
    ],
  },
  {
    id: 'orders',
    duration: 21,
    scene: { type: 'card', id: 'orders', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'srilanka',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_srilanka_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_srilanka_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_srilanka_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_srilanka_4', tone: 'ok' },
    ],
  },
  {
    id: 'network',
    duration: 31,
    scene: { type: 'flow', stages: ['bank', 'swift', 'fed'] },
    actions: [
      { type: 'state', at: 1.7, target: 'bank', state: 'compromised' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'bank', to: 'swift', tone: 'danger' },
      { type: 'state', at: 5.8, target: 'swift', state: 'healthy' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'swift', to: 'fed', tone: 'warn' },
      { type: 'state', at: 10.2, target: 'fed', state: 'scanned' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'swiftrole',
    duration: 44,
    scene: { type: 'terminal', skin: 'chat' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_swiftrole_1', tone: 'ok' },
      { type: 'line', at: 10.3, key: 'x_swiftrole_2', tone: 'ok' },
      { type: 'line', at: 19.4, key: 'x_swiftrole_3', tone: 'warn' },
      { type: 'line', at: 28.5, key: 'x_swiftrole_4', tone: 'warn' },
    ],
  },
  {
    id: 'printer',
    duration: 31,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'print1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'print2', tone: 'danger' },
      { type: 'line', at: 9.9, key: 'print3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'map',
    duration: 30,
    scene: {
      type: 'map',
      places: [
        { id: 'dhaka', location: [90.4, 23.8], side: 'left' },
        { id: 'newyork', location: [-74, 40.7], side: 'right' },
        { id: 'manila', location: [120.98, 14.6], side: 'right' },
        { id: 'colombo', location: [79.86, 6.93], side: 'left' },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'dhaka', state: 'compromised' },
      { type: 'packet', at: 3.1, duration: 3.4, from: 'dhaka', to: 'newyork', tone: 'danger' },
      { type: 'state', at: 6.0, target: 'newyork', state: 'scanned' },
      { type: 'packet', at: 7.6, duration: 3.4, from: 'newyork', to: 'manila', tone: 'danger' },
      { type: 'state', at: 11.0, target: 'manila', state: 'compromised' },
      { type: 'packet', at: 11.9, duration: 3.4, from: 'newyork', to: 'colombo', tone: 'warn' },
      { type: 'state', at: 15.3, target: 'colombo', state: 'protected' },
      { type: 'impact', at: 11.0 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'accounts',
    duration: 39,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_accounts_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_accounts_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_accounts_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_accounts_4', tone: 'danger' },
    ],
  },
  {
    id: 'casinos',
    duration: 28,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'withdraw', lines: 3 },
        { id: 'casinos', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'withdraw', state: 'vulnerable' },
      { type: 'state', at: 10.2, target: 'casinos', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'recovery',
    duration: 14,
    scene: { type: 'card', id: 'recovery', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'junket',
    duration: 39,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_junket_1', tone: 'ok' },
      { type: 'line', at: 9.3, key: 'x_junket_2', tone: 'ok' },
      { type: 'line', at: 17.3, key: 'x_junket_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_junket_4', tone: 'warn' },
    ],
  },
  {
    id: 'who',
    duration: 34,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'deguito', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'others', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'nk', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'nkproof', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'charges',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_charges_1', tone: 'danger' },
      { type: 'line', at: 10.3, key: 'x_charges_2', tone: 'warn' },
      { type: 'line', at: 19.4, key: 'x_charges_3', tone: 'ok' },
      { type: 'line', at: 28.5, key: 'x_charges_4', tone: 'warn' },
    ],
  },
  {
    id: 'blame',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'rcbc', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'bb', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'nyfed', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'suit', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lawsuit',
    duration: 41,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_lawsuit_1', tone: 'ok' },
      { type: 'line', at: 9.7, key: 'x_lawsuit_2', tone: 'warn' },
      { type: 'line', at: 18.1, key: 'x_lawsuit_3', tone: 'warn' },
      { type: 'line', at: 26.6, key: 'x_lawsuit_4', tone: 'ok' },
    ],
  },
  {
    id: 'swiftfix',
    duration: 23,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'heist', date: '2016-02-04' },
        { id: 'news', date: '2016-02-29' },
        { id: 'swift', date: '2016-04-25' },
        { id: 'verdict', date: '2019-01-10' },
        { id: 'dismiss', date: '2020-03-23' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'heist', state: 'compromised' },
      { type: 'state', at: 4.4, target: 'news', state: 'scanned' },
      { type: 'state', at: 7.5, target: 'swift', state: 'protected' },
      { type: 'state', at: 10.5, target: 'verdict', state: 'scanned' },
      { type: 'state', at: 13.6, target: 'dismiss', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'gaps',
    duration: 40,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_gaps_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_gaps_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_gaps_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_gaps_4', tone: 'warn' },
    ],
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['local', 'reconcile', 'accounts', 'freeze', 'cooperate', 'segregate'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'local', state: 'protected' },
      { type: 'state', at: 5.4, target: 'reconcile', state: 'protected' },
      { type: 'state', at: 9.2, target: 'accounts', state: 'protected' },
      { type: 'state', at: 12.9, target: 'freeze', state: 'protected' },
      { type: 'state', at: 16.7, target: 'cooperate', state: 'protected' },
      { type: 'state', at: 20.4, target: 'segregate', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'checklist',
    duration: 39,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_checklist_1', tone: 'ok' },
      { type: 'line', at: 9.3, key: 'x_checklist_2', tone: 'ok' },
      { type: 'line', at: 17.3, key: 'x_checklist_3', tone: 'ok' },
      { type: 'line', at: 25.4, key: 'x_checklist_4', tone: 'ok' },
    ],
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['localit', 'flagsit', 'speedit', 'blameit'] },
    actions: [
      { type: 'state', at: 1, target: 'localit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'flagsit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'speedit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'blameit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'orders', values: { n: 35 } },
    { id: 'attempted', values: { n: 951 } },
    { id: 'stolen', values: { n: 81 } },
    { id: 'recovered', values: { n: 15 } },
  ],
  lessons: ['local', 'flags', 'speed', 'blame'],
  protections: ['local', 'reconcile', 'accounts', 'freeze', 'cooperate', 'segregate'],
};

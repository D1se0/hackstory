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
    id: 'night',
    duration: 32,
    scene: { type: 'card', id: 'night', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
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
    id: 'network',
    duration: 23,
    scene: { type: 'flow', stages: ['bank', 'swift', 'fed'] },
    actions: [
      { type: 'state', at: 1.6, target: 'bank', state: 'compromised' },
      { type: 'packet', at: 3.0, duration: 2.6, from: 'bank', to: 'swift', tone: 'danger' },
      { type: 'state', at: 5.6, target: 'swift', state: 'healthy' },
      { type: 'packet', at: 7.2, duration: 2.6, from: 'swift', to: 'fed', tone: 'warn' },
      { type: 'state', at: 9.9, target: 'fed', state: 'scanned' },
      { type: 'impact', at: 9.9 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'printer',
    duration: 24,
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
    duration: 24,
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
      { type: 'state', at: 1.6, target: 'dhaka', state: 'compromised' },
      { type: 'packet', at: 2.9, duration: 3.2, from: 'dhaka', to: 'newyork', tone: 'danger' },
      { type: 'state', at: 5.6, target: 'newyork', state: 'scanned' },
      { type: 'packet', at: 7.2, duration: 3.2, from: 'newyork', to: 'manila', tone: 'danger' },
      { type: 'state', at: 10.4, target: 'manila', state: 'compromised' },
      { type: 'packet', at: 11.2, duration: 3.2, from: 'newyork', to: 'colombo', tone: 'warn' },
      { type: 'state', at: 14.4, target: 'colombo', state: 'protected' },
      { type: 'impact', at: 10.4 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'casinos',
    duration: 21,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'withdraw', lines: 3 },
        { id: 'casinos', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.5, target: 'withdraw', state: 'vulnerable' },
      { type: 'state', at: 9.0, target: 'casinos', state: 'compromised' },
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
    id: 'who',
    duration: 27,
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
    id: 'blame',
    duration: 23,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'rcbc', tone: 'warn' },
      { type: 'line', at: 4.9, key: 'bb', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'nyfed', tone: 'ok' },
      { type: 'line', at: 13.8, key: 'suit', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'swiftfix',
    duration: 16,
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
      { type: 'state', at: 1.0, target: 'heist', state: 'compromised' },
      { type: 'state', at: 3.2, target: 'news', state: 'scanned' },
      { type: 'state', at: 5.4, target: 'swift', state: 'protected' },
      { type: 'state', at: 7.6, target: 'verdict', state: 'scanned' },
      { type: 'state', at: 9.8, target: 'dismiss', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 21,
    scene: {
      type: 'defense',
      measures: ['local', 'reconcile', 'accounts', 'freeze', 'cooperate', 'segregate'],
    },
    actions: [
      { type: 'state', at: 1.5, target: 'local', state: 'protected' },
      { type: 'state', at: 4.8, target: 'reconcile', state: 'protected' },
      { type: 'state', at: 8.1, target: 'accounts', state: 'protected' },
      { type: 'state', at: 11.4, target: 'freeze', state: 'protected' },
      { type: 'state', at: 14.7, target: 'cooperate', state: 'protected' },
      { type: 'state', at: 18.0, target: 'segregate', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

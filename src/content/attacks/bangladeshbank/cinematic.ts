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
    id: 'night',
    duration: 17,
    scene: { type: 'card', id: 'night', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'orders',
    duration: 14,
    scene: { type: 'card', id: 'orders', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'network',
    duration: 14,
    scene: { type: 'flow', stages: ['bank', 'swift', 'fed'] },
    actions: [
      { type: 'state', at: 1, target: 'bank', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'bank', to: 'swift', tone: 'danger' },
      { type: 'state', at: 3.4, target: 'swift', state: 'healthy' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'swift', to: 'fed', tone: 'warn' },
      { type: 'state', at: 6, target: 'fed', state: 'scanned' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'printer',
    duration: 13,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'print1', tone: 'warn' },
      { type: 'line', at: 3, key: 'print2', tone: 'danger' },
      { type: 'line', at: 5.8, key: 'print3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'map',
    duration: 15,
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
      { type: 'state', at: 1, target: 'dhaka', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 2, from: 'dhaka', to: 'newyork', tone: 'danger' },
      { type: 'state', at: 3.5, target: 'newyork', state: 'scanned' },
      { type: 'packet', at: 4.5, duration: 2, from: 'newyork', to: 'manila', tone: 'danger' },
      { type: 'state', at: 6.5, target: 'manila', state: 'compromised' },
      { type: 'packet', at: 7, duration: 2, from: 'newyork', to: 'colombo', tone: 'warn' },
      { type: 'state', at: 9, target: 'colombo', state: 'protected' },
      { type: 'impact', at: 6.5 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'casinos',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'withdraw', lines: 3 },
        { id: 'casinos', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'withdraw', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'casinos', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'recovery',
    duration: 13,
    scene: { type: 'card', id: 'recovery', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'who',
    duration: 15,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'deguito', tone: 'warn' },
      { type: 'line', at: 3, key: 'others', tone: 'ok' },
      { type: 'line', at: 5.8, key: 'nk', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'nkproof', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'blame',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'rcbc', tone: 'warn' },
      { type: 'line', at: 3, key: 'bb', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'nyfed', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'suit', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'swiftfix',
    duration: 13,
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
      { type: 'state', at: 0.8, target: 'heist', state: 'compromised' },
      { type: 'state', at: 2.6, target: 'news', state: 'scanned' },
      { type: 'state', at: 4.4, target: 'swift', state: 'protected' },
      { type: 'state', at: 6.2, target: 'verdict', state: 'scanned' },
      { type: 'state', at: 8, target: 'dismiss', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['local', 'reconcile', 'accounts', 'freeze', 'cooperate', 'segregate'],
    },
    actions: [
      { type: 'state', at: 1, target: 'local', state: 'protected' },
      { type: 'state', at: 3.2, target: 'reconcile', state: 'protected' },
      { type: 'state', at: 5.4, target: 'accounts', state: 'protected' },
      { type: 'state', at: 7.6, target: 'freeze', state: 'protected' },
      { type: 'state', at: 9.8, target: 'cooperate', state: 'protected' },
      { type: 'state', at: 12, target: 'segregate', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

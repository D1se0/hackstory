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
    id: 'trust',
    duration: 17,
    scene: { type: 'layers', layers: ['customers', 'msp', 'vsa', 'vendor'] },
    actions: [
      { type: 'state', at: 1, target: 'customers', state: 'healthy' },
      { type: 'state', at: 3, target: 'msp', state: 'healthy' },
      { type: 'state', at: 5, target: 'vsa', state: 'scanned' },
      { type: 'state', at: 7, target: 'vendor', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'friday',
    duration: 14,
    scene: { type: 'card', id: 'friday', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'spread',
    duration: 15,
    scene: {
      type: 'network',
      nodes: [
        { id: 'vendor', kind: 'server', x: 6, y: 32 },
        { id: 'msp1', kind: 'router', x: 40, y: 12 },
        { id: 'msp2', kind: 'router', x: 40, y: 52 },
        { id: 'c1', kind: 'pc', x: 68, y: 4 },
        { id: 'c2', kind: 'pc', x: 92, y: 22 },
        { id: 'c3', kind: 'pc', x: 68, y: 40 },
        { id: 'c4', kind: 'pc', x: 92, y: 54 },
      ],
      links: [
        ['vendor', 'msp1'],
        ['vendor', 'msp2'],
        ['msp1', 'c1'],
        ['msp1', 'c2'],
        ['msp2', 'c3'],
        ['msp2', 'c4'],
      ],
    },
    actions: [
      { type: 'state', at: 0.5, target: 'vendor', state: 'compromised' },
      { type: 'packet', at: 1.2, duration: 1.4, from: 'vendor', to: 'msp1', tone: 'danger' },
      { type: 'packet', at: 1.5, duration: 1.4, from: 'vendor', to: 'msp2', tone: 'danger' },
      { type: 'state', at: 2.8, target: 'msp1', state: 'compromised' },
      { type: 'state', at: 3.1, target: 'msp2', state: 'compromised' },
      { type: 'packet', at: 4, duration: 1.4, from: 'msp1', to: 'c1', tone: 'danger' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'msp1', to: 'c2', tone: 'danger' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'msp2', to: 'c3', tone: 'danger' },
      { type: 'packet', at: 4.6, duration: 1.4, from: 'msp2', to: 'c4', tone: 'danger' },
      { type: 'state', at: 6, target: 'c1', state: 'encrypted' },
      { type: 'state', at: 6.2, target: 'c2', state: 'encrypted' },
      { type: 'state', at: 6.4, target: 'c3', state: 'encrypted' },
      { type: 'state', at: 6.6, target: 'c4', state: 'encrypted' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shutdown',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'shut1', tone: 'warn' },
      { type: 'line', at: 3, key: 'shut2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'shut3', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'shut4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'numbers',
    duration: 15,
    scene: { type: 'card', id: 'numbers', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'ransom',
    duration: 14,
    scene: { type: 'ransom' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'key',
    duration: 15,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'third', lines: 3 },
        { id: 'unknown', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'third', state: 'protected' },
      { type: 'state', at: 6, target: 'unknown', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'revil',
    duration: 17,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'dark', tone: 'warn' },
      { type: 'line', at: 3, key: 'deny', tone: 'ok' },
      { type: 'line', at: 5.8, key: 'charges', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'trial', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'attack', date: '2021-07-02' },
        { id: 'patch', date: '2021-07-11' },
        { id: 'key', date: '2021-07-22' },
        { id: 'charges', date: '2021-11-08' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'attack', state: 'compromised' },
      { type: 'state', at: 3, target: 'patch', state: 'protected' },
      { type: 'state', at: 5.2, target: 'key', state: 'protected' },
      { type: 'state', at: 7.4, target: 'charges', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 15,
    scene: { type: 'defense', measures: ['detect', 'backups', 'mfa', 'least', 'msp', 'logs'] },
    actions: [
      { type: 'state', at: 1, target: 'detect', state: 'protected' },
      { type: 'state', at: 3.2, target: 'backups', state: 'protected' },
      { type: 'state', at: 5.4, target: 'mfa', state: 'protected' },
      { type: 'state', at: 7.6, target: 'least', state: 'protected' },
      { type: 'state', at: 9.8, target: 'msp', state: 'protected' },
      { type: 'state', at: 12, target: 'logs', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'direct', values: { n: 60 } },
    { id: 'downstream', values: { n: 1500 } },
    { id: 'ransom', values: { n: 70 } },
    { id: 'days', values: { n: 9 } },
  ],
  lessons: ['chain', 'weekend', 'key', 'charge'],
  protections: ['detect', 'backups', 'mfa', 'least', 'msp', 'logs'],
};

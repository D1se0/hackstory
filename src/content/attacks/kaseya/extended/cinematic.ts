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
    id: 'msp',
    duration: 41,
    scene: { type: 'card', id: 'msp', style: 'quote' },
    actions: [],
  },
  {
    id: 'trust',
    duration: 32,
    scene: { type: 'layers', layers: ['customers', 'msp', 'vsa', 'vendor'] },
    actions: [
      { type: 'state', at: 1.7, target: 'customers', state: 'healthy' },
      { type: 'state', at: 5.1, target: 'msp', state: 'healthy' },
      { type: 'state', at: 8.5, target: 'vsa', state: 'scanned' },
      { type: 'state', at: 11.9, target: 'vendor', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'vsa',
    duration: 39,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_vsa_1', tone: 'ok' },
      { type: 'line', at: 9.3, key: 'x_vsa_2', tone: 'ok' },
      { type: 'line', at: 17.3, key: 'x_vsa_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_vsa_4', tone: 'danger' },
    ],
  },
  {
    id: 'friday',
    duration: 24,
    scene: { type: 'card', id: 'friday', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'holiday',
    duration: 40,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_holiday_1', tone: 'danger' },
      { type: 'line', at: 9.5, key: 'x_holiday_2', tone: 'ok' },
      { type: 'line', at: 17.7, key: 'x_holiday_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_holiday_4', tone: 'ok' },
    ],
  },
  {
    id: 'spread',
    duration: 29,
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
      { type: 'state', at: 0.8, target: 'vendor', state: 'compromised' },
      { type: 'packet', at: 2.0, duration: 2.4, from: 'vendor', to: 'msp1', tone: 'danger' },
      { type: 'packet', at: 2.5, duration: 2.4, from: 'vendor', to: 'msp2', tone: 'danger' },
      { type: 'state', at: 4.8, target: 'msp1', state: 'compromised' },
      { type: 'state', at: 5.3, target: 'msp2', state: 'compromised' },
      { type: 'packet', at: 6.8, duration: 2.4, from: 'msp1', to: 'c1', tone: 'danger' },
      { type: 'packet', at: 7.1, duration: 2.4, from: 'msp1', to: 'c2', tone: 'danger' },
      { type: 'packet', at: 7.5, duration: 2.4, from: 'msp2', to: 'c3', tone: 'danger' },
      { type: 'packet', at: 7.8, duration: 2.4, from: 'msp2', to: 'c4', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'c1', state: 'encrypted' },
      { type: 'state', at: 10.5, target: 'c2', state: 'encrypted' },
      { type: 'state', at: 10.9, target: 'c3', state: 'encrypted' },
      { type: 'state', at: 11.2, target: 'c4', state: 'encrypted' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shutdown',
    duration: 32,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'shut1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'shut2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'shut3', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'shut4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shutdown2',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_shutdown2_1', tone: 'warn' },
      { type: 'line', at: 10.3, key: 'x_shutdown2_2', tone: 'warn' },
      { type: 'line', at: 19.4, key: 'x_shutdown2_3', tone: 'ok' },
      { type: 'line', at: 28.5, key: 'x_shutdown2_4', tone: 'ok' },
    ],
  },
  {
    id: 'numbers',
    duration: 22,
    scene: { type: 'card', id: 'numbers', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'count',
    duration: 43,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_count_1', tone: 'warn' },
      { type: 'line', at: 10.1, key: 'x_count_2', tone: 'warn' },
      { type: 'line', at: 19.0, key: 'x_count_3', tone: 'warn' },
      { type: 'line', at: 27.9, key: 'x_count_4', tone: 'warn' },
    ],
  },
  {
    id: 'ransom',
    duration: 28,
    scene: { type: 'ransom' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'seventy',
    duration: 37,
    scene: { type: 'card', id: 'seventy', style: 'number' },
    actions: [],
  },
  {
    id: 'key',
    duration: 28,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'third', lines: 3 },
        { id: 'unknown', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'third', state: 'protected' },
      { type: 'state', at: 10.2, target: 'unknown', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'keyq',
    duration: 36,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_keyq_1', tone: 'ok' },
      { type: 'line', at: 8.6, key: 'x_keyq_2', tone: 'warn' },
      { type: 'line', at: 16.1, key: 'x_keyq_3', tone: 'ok' },
      { type: 'line', at: 23.5, key: 'x_keyq_4', tone: 'ok' },
    ],
  },
  {
    id: 'revil',
    duration: 28,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'dark', tone: 'warn' },
      { type: 'line', at: 4.9, key: 'deny', tone: 'ok' },
      { type: 'line', at: 9.6, key: 'charges', tone: 'warn' },
      { type: 'line', at: 13.8, key: 'trial', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'vanish',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_vanish_1', tone: 'warn' },
      { type: 'line', at: 10.3, key: 'x_vanish_2', tone: 'warn' },
      { type: 'line', at: 19.4, key: 'x_vanish_3', tone: 'ok' },
      { type: 'line', at: 28.5, key: 'x_vanish_4', tone: 'warn' },
    ],
  },
  {
    id: 'timeline',
    duration: 19,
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
      { type: 'state', at: 1.2, target: 'attack', state: 'compromised' },
      { type: 'state', at: 4.4, target: 'patch', state: 'protected' },
      { type: 'state', at: 7.6, target: 'key', state: 'protected' },
      { type: 'state', at: 10.8, target: 'charges', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: { type: 'defense', measures: ['detect', 'backups', 'mfa', 'least', 'msp', 'logs'] },
    actions: [
      { type: 'state', at: 1.7, target: 'detect', state: 'protected' },
      { type: 'state', at: 5.4, target: 'backups', state: 'protected' },
      { type: 'state', at: 9.2, target: 'mfa', state: 'protected' },
      { type: 'state', at: 12.9, target: 'least', state: 'protected' },
      { type: 'state', at: 16.7, target: 'msp', state: 'protected' },
      { type: 'state', at: 20.4, target: 'logs', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'providers',
    duration: 37,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_providers_1', tone: 'ok' },
      { type: 'line', at: 8.8, key: 'x_providers_2', tone: 'ok' },
      { type: 'line', at: 16.5, key: 'x_providers_3', tone: 'ok' },
      { type: 'line', at: 24.1, key: 'x_providers_4', tone: 'ok' },
    ],
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['chainit', 'weekendit', 'keyit', 'chargeit'] },
    actions: [
      { type: 'state', at: 1, target: 'chainit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'weekendit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'keyit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'chargeit', state: 'protected' },
    ],
    info: { defense: true },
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

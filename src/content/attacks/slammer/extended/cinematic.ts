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
    id: 'jan25',
    duration: 26,
    scene: { type: 'card', id: 'jan25', style: 'date' },
    actions: [],
  },
  {
    id: 'whatsql',
    duration: 41,
    scene: { type: 'card', id: 'whatsql', style: 'quote' },
    actions: [],
  },
  {
    id: 'patch',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'bulletin', tone: 'ok' },
      { type: 'line', at: 6, key: 'months', tone: 'warn' },
      { type: 'line', at: 11, key: 'unpatched', tone: 'danger' },
      { type: 'line', at: 16, key: 'patchworked', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'size',
    duration: 26,
    scene: { type: 'card', id: 'size', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'launch',
    duration: 32,
    scene: { type: 'flow', stages: ['packet', 'random', 'newhost'] },
    actions: [
      { type: 'state', at: 1, target: 'packet', state: 'compromised' },
      { type: 'packet', at: 2, duration: 1.6, from: 'packet', to: 'random', tone: 'warn' },
      { type: 'state', at: 3.6, target: 'random', state: 'scanned' },
      { type: 'packet', at: 4.8, duration: 1.6, from: 'random', to: 'newhost', tone: 'danger' },
      { type: 'state', at: 6.4, target: 'newhost', state: 'compromised' },
      { type: 'impact', at: 6.4 },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'grid',
    duration: 32,
    scene: { type: 'grid', id: 'hosts', cols: 30, rows: 6, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 14, key: 'infected', to: 0.92 }],
    note: true,
    info: { technical: true },
  },
  {
    id: 'speed',
    duration: 32,
    scene: {
      type: 'chart',
      id: 'growth',
      kind: 'line',
      points: [0.01, 0.03, 0.08, 0.2, 0.45, 0.75, 0.93, 1],
      marks: [
        { id: 'doubling', at: 0.3 },
        { id: 'ten', at: 1 },
      ],
      draw: 12,
    },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'limit',
    duration: 30,
    scene: {
      type: 'network',
      nodes: [
        { id: 's1', kind: 'server', x: 6, y: 8 },
        { id: 's2', kind: 'server', x: 6, y: 32 },
        { id: 's3', kind: 'server', x: 6, y: 56 },
        { id: 'edge', kind: 'router', x: 50, y: 32 },
        { id: 'net', kind: 'internet', x: 92, y: 32 },
      ],
      links: [
        ['s1', 'edge'],
        ['s2', 'edge'],
        ['s3', 'edge'],
        ['edge', 'net'],
      ],
    },
    actions: [
      { type: 'state', at: 0.5, target: 's1', state: 'compromised' },
      { type: 'state', at: 0.9, target: 's2', state: 'compromised' },
      { type: 'state', at: 1.3, target: 's3', state: 'compromised' },
      { type: 'packet', at: 2, duration: 1.4, from: 's1', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 2.3, duration: 1.4, from: 's2', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 2.6, duration: 1.4, from: 's3', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'edge', to: 'net', tone: 'danger' },
      { type: 'state', at: 6, target: 'edge', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'nopayload',
    duration: 28,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'nopay', tone: 'ok' },
      { type: 'line', at: 6, key: 'onlyscan', tone: 'warn' },
      { type: 'line', at: 11, key: 'damage', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'count',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'lower', lines: 3 },
        { id: 'caveat', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'lower', state: 'scanned' },
      { type: 'state', at: 7, target: 'caveat', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'peak',
    duration: 26,
    scene: { type: 'card', id: 'peak', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'outages',
    duration: 32,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'atm', tone: 'danger' },
      { type: 'line', at: 6, key: 'flights', tone: 'danger' },
      { type: 'line', at: 11, key: 'activation', tone: 'warn' },
      { type: 'line', at: 16, key: 'elections', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'monday',
    duration: 28,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'siebel', lines: 3 },
        { id: 'lesson', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'siebel', state: 'scanned' },
      { type: 'state', at: 7, target: 'lesson', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'bulletin',
    duration: 42,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_bulletin_1', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'x_bulletin_2', tone: 'danger' },
      { type: 'line', at: 18.6, key: 'x_bulletin_3', tone: 'ok' },
      { type: 'line', at: 27.2, key: 'x_bulletin_4', tone: 'ok' },
    ],
  },
  {
    id: 'korea',
    duration: 26,
    scene: { type: 'card', id: 'korea', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'noauthor',
    duration: 40,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_noauthor_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_noauthor_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_noauthor_3', tone: 'ok' },
      { type: 'line', at: 26.0, key: 'x_noauthor_4', tone: 'ok' },
    ],
  },
  {
    id: 'ghost',
    duration: 30,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1, key: 'sans', tone: 'warn' },
      { type: 'line', at: 6, key: 'seven', tone: 'warn' },
      { type: 'line', at: 11, key: 'top10', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'unreadsl',
    duration: 40,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_unreadsl_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_unreadsl_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_unreadsl_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_unreadsl_4', tone: 'ok' },
    ],
  },
  {
    id: 'timeline',
    duration: 30,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'patch', date: '2002-07-24' },
        { id: 'outbreak', date: '2003-01-25' },
        { id: 'update', date: '2003-01-31' },
        { id: 'ghost', date: '2010-10-21' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'patch', state: 'protected' },
      { type: 'state', at: 3, target: 'outbreak', state: 'compromised' },
      { type: 'state', at: 5.2, target: 'update', state: 'scanned' },
      { type: 'state', at: 7.4, target: 'ghost', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['patchit', 'exposeit', 'segmentit', 'forgotit'] },
    actions: [
      { type: 'state', at: 1, target: 'patchit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'exposeit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'segmentit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'forgotit', state: 'protected' },
    ],
    info: { defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['patch', 'exposure', 'segment', 'inventory', 'watch', 'plan'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'patch', state: 'protected' },
      { type: 'state', at: 3.6, target: 'exposure', state: 'protected' },
      { type: 'state', at: 6, target: 'segment', state: 'protected' },
      { type: 'state', at: 8.4, target: 'inventory', state: 'protected' },
      { type: 'state', at: 10.8, target: 'watch', state: 'protected' },
      { type: 'state', at: 13.2, target: 'plan', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'seconds', values: { n: 8.5 } },
    { id: 'minutes', values: { n: 10 } },
    { id: 'hosts', values: { n: 75000 } },
    { id: 'bytes', values: { n: 376 } },
  ],
  lessons: ['patch', 'speed', 'payload', 'ghost'],
  protections: ['patch', 'exposure', 'segment', 'inventory', 'watch', 'plan'],
};

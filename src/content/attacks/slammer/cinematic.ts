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
    id: 'patch',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'bulletin', tone: 'ok' },
      { type: 'line', at: 3, key: 'months', tone: 'warn' },
      { type: 'line', at: 5.6, key: 'unpatched', tone: 'danger' },
      { type: 'line', at: 8, key: 'patchworked', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'tiny',
    duration: 13,
    scene: { type: 'card', id: 'size', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'launch',
    duration: 14,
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
    id: 'speed',
    duration: 14,
    scene: {
      type: 'chart',
      id: 'growth',
      kind: 'line',
      points: [0.01, 0.03, 0.08, 0.2, 0.45, 0.75, 0.93, 1],
      marks: [
        { id: 'doubling', at: 0.3 },
        { id: 'ten', at: 1 },
      ],
      draw: 10,
    },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'limit',
    duration: 13,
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
    duration: 12,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'nopay', tone: 'ok' },
      { type: 'line', at: 3, key: 'onlyscan', tone: 'warn' },
      { type: 'line', at: 5.6, key: 'damage', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'outages',
    duration: 14,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'atm', tone: 'danger' },
      { type: 'line', at: 3.2, key: 'flights', tone: 'danger' },
      { type: 'line', at: 5.9, key: 'activation', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'elections', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'korea',
    duration: 13,
    scene: { type: 'card', id: 'korea', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'count',
    duration: 13,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'lower', lines: 3 },
        { id: 'peak', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'lower', state: 'scanned' },
      { type: 'state', at: 6, target: 'peak', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'ghost',
    duration: 13,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 0.5, key: 'sans', tone: 'warn' },
      { type: 'line', at: 3.2, key: 'seven', tone: 'warn' },
      { type: 'line', at: 6, key: 'top10', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 12,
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
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['patch', 'exposure', 'segment', 'inventory', 'watch', 'plan'],
    },
    actions: [
      { type: 'state', at: 1, target: 'patch', state: 'protected' },
      { type: 'state', at: 3.2, target: 'exposure', state: 'protected' },
      { type: 'state', at: 5.4, target: 'segment', state: 'protected' },
      { type: 'state', at: 7.6, target: 'inventory', state: 'protected' },
      { type: 'state', at: 9.8, target: 'watch', state: 'protected' },
      { type: 'state', at: 12, target: 'plan', state: 'protected' },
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

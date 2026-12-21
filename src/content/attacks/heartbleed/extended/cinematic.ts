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
    id: 'april',
    duration: 26,
    scene: { type: 'card', id: 'april', style: 'date' },
    actions: [],
  },
  {
    id: 'padlock',
    duration: 30,
    scene: { type: 'layers', layers: ['browser', 'tls', 'openssl'] },
    actions: [
      { type: 'state', at: 0.8, target: 'browser', state: 'protected' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'browser', to: 'tls', tone: 'ok' },
      { type: 'state', at: 3.2, target: 'tls', state: 'protected' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'tls', to: 'openssl', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'openssl', state: 'scanned' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'heartbeat',
    duration: 30,
    scene: { type: 'flow', stages: ['hello', 'echo', 'same'] },
    actions: [
      { type: 'state', at: 1, target: 'hello', state: 'protected' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'hello', to: 'echo', tone: 'ok' },
      { type: 'state', at: 3.2, target: 'echo', state: 'protected' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'echo', to: 'same', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'same', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'flaw',
    duration: 32,
    scene: { type: 'flow', stages: ['small', 'trusted', 'memoryout'] },
    actions: [
      { type: 'state', at: 1, target: 'small', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'small', to: 'trusted', tone: 'warn' },
      { type: 'state', at: 3.2, target: 'trusted', state: 'vulnerable' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'trusted', to: 'memoryout', tone: 'danger' },
      { type: 'state', at: 5.6, target: 'memoryout', state: 'compromised' },
      { type: 'impact', at: 5.6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'kb',
    duration: 24,
    scene: { type: 'card', id: 'kb', style: 'number' },
    actions: [],
    info: { technical: true },
  },
  {
    id: 'notrace',
    duration: 32,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'request', tone: 'warn' },
      { type: 'line', at: 6, key: 'logs', tone: 'ok' },
      { type: 'line', at: 11, key: 'repeat', tone: 'danger' },
      { type: 'line', at: 16, key: 'unknown', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 32,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'introduced', date: '2011-12-31' },
        { id: 'release', date: '2012-03-14' },
        { id: 'advisory', date: '2014-04-07' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'introduced', state: 'vulnerable' },
      { type: 'state', at: 4, target: 'release', state: 'compromised' },
      { type: 'state', at: 8, target: 'advisory', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'discovery',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'google', lines: 3 },
        { id: 'codenomicon', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'google', state: 'scanned' },
      { type: 'state', at: 7, target: 'codenomicon', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shared',
    duration: 32,
    scene: { type: 'flow', stages: ['library', 'servers', 'mailrouters'] },
    actions: [
      { type: 'state', at: 0.8, target: 'library', state: 'vulnerable' },
      { type: 'packet', at: 1.8, duration: 1.5, from: 'library', to: 'servers', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'servers', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.5, from: 'servers', to: 'mailrouters', tone: 'warn' },
      { type: 'state', at: 6, target: 'mailrouters', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'scale',
    duration: 32,
    scene: { type: 'grid', id: 'sites', cols: 30, rows: 6, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 10, key: 'infected', to: 0.17 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'patch',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'advisory', tone: 'ok' },
      { type: 'line', at: 6, key: 'versions', tone: 'warn' },
      { type: 'line', at: 11, key: 'fixed', tone: 'ok' },
      { type: 'line', at: 16, key: 'enough', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'keys',
    duration: 34,
    scene: { type: 'dossier', pages: [{ id: 'rekey', lines: 4 }] },
    actions: [{ type: 'state', at: 2, target: 'rekey', state: 'protected' }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'forward',
    duration: 30,
    scene: { type: 'layers', layers: ['pastrecords', 'sessionkey', 'privatekey'] },
    actions: [
      { type: 'state', at: 1, target: 'pastrecords', state: 'vulnerable' },
      { type: 'packet', at: 2, duration: 1.4, from: 'pastrecords', to: 'sessionkey', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'sessionkey', state: 'scanned' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'sessionkey', to: 'privatekey', tone: 'ok' },
      { type: 'state', at: 5.8, target: 'privatekey', state: 'protected' },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'tax',
    duration: 32,
    scene: { type: 'card', id: 'tax', style: 'number' },
    actions: [{ type: 'counter', at: 1, duration: 6, key: 'sins', from: 0, to: 900 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'hospitals',
    duration: 34,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'chs', lines: 3 },
        { id: 'disputed', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'chs', state: 'compromised' },
      { type: 'state', at: 8, target: 'disputed', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'funding',
    duration: 34,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'volunteers', tone: 'warn' },
      { type: 'line', at: 7, key: 'everywhere', tone: 'danger' },
      { type: 'line', at: 13, key: 'initiative', tone: 'ok' },
      { type: 'line', at: 19, key: 'hire', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['inventoryit', 'rekeyit', 'forwardit', 'supportit'] },
    actions: [
      { type: 'state', at: 1, target: 'inventoryit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'rekeyit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'forwardit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'supportit', state: 'protected' },
    ],
    info: { defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['patch', 'rotate', 'passwords', 'forward', 'inventory', 'support'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'patch', state: 'protected' },
      { type: 'state', at: 3.6, target: 'rotate', state: 'protected' },
      { type: 'state', at: 6, target: 'passwords', state: 'protected' },
      { type: 'state', at: 8.4, target: 'forward', state: 'protected' },
      { type: 'state', at: 10.8, target: 'inventory', state: 'protected' },
      { type: 'state', at: 13.2, target: 'support', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'sites', values: { n: 500000 } },
    { id: 'kb', values: { n: 64 } },
    { id: 'sins', values: { n: 900 } },
    { id: 'patients', values: { n: 4500000 } },
  ],
  lessons: ['shared', 'trace', 'rotate', 'funding'],
  protections: ['patch', 'rotate', 'passwords', 'forward', 'inventory', 'support'],
};

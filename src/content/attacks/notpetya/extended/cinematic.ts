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
    id: 'morning',
    duration: 26,
    scene: { type: 'card', id: 'morning', style: 'date' },
    actions: [],
  },
  {
    id: 'ukraine',
    duration: 30,
    scene: {
      type: 'map',
      places: [
        { id: 'kyiv', location: [30.52, 50.45], side: 'top' },
        { id: 'odesa', location: [30.73, 46.48], side: 'right' },
        { id: 'chernobyl', location: [30.1, 51.39], side: 'left' },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'kyiv', state: 'scanned' },
      { type: 'state', at: 2.5, target: 'odesa', state: 'scanned' },
      { type: 'state', at: 4, target: 'chernobyl', state: 'scanned' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'medoc',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'program', lines: 3 },
        { id: 'reach', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'program', state: 'scanned' },
      { type: 'state', at: 6, target: 'reach', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'supply',
    duration: 30,
    scene: { type: 'flow', stages: ['dev', 'update', 'clients', 'trusted'] },
    actions: [
      { type: 'state', at: 1, target: 'dev', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'dev', to: 'update', tone: 'danger' },
      { type: 'state', at: 3.2, target: 'update', state: 'compromised' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'update', to: 'clients', tone: 'danger' },
      { type: 'state', at: 5.6, target: 'clients', state: 'compromised' },
      { type: 'packet', at: 6.6, duration: 1.4, from: 'clients', to: 'trusted', tone: 'warn' },
      { type: 'state', at: 8, target: 'trusted', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'dates',
    duration: 30,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'patch', date: '2017-03-14' },
        { id: 'devaccess', date: '2017-04-14' },
        { id: 'attack', date: '2017-06-27' },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'patch', state: 'protected' },
      { type: 'state', at: 5, target: 'devaccess', state: 'compromised' },
      { type: 'state', at: 9, target: 'attack', state: 'compromised' },
    ],
    note: true,
  },
  {
    id: 'update',
    duration: 30,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'date', tone: 'info' },
      { type: 'line', at: 5, key: 'available', tone: 'info' },
      { type: 'line', at: 9, key: 'signed', tone: 'ok' },
      { type: 'line', at: 13, key: 'hidden', tone: 'warn' },
      { type: 'line', at: 18, key: 'inside', tone: 'danger' },
      { type: 'progress', at: 3, duration: 16, key: 'install' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'weeks',
    duration: 26,
    scene: { type: 'card', id: 'weeks', style: 'number' },
    actions: [],
    info: { technical: true, defense: true },
  },
  {
    id: 'paths',
    duration: 32,
    scene: { type: 'layers', layers: ['smbflaw', 'stolen', 'admintools'] },
    actions: [
      { type: 'state', at: 1, target: 'smbflaw', state: 'vulnerable' },
      { type: 'packet', at: 2, duration: 1.4, from: 'smbflaw', to: 'stolen', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'stolen', state: 'compromised' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'stolen', to: 'admintools', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'admintools', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'keys',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'keys', lines: 3 },
        { id: 'admin', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'keys', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'admin', state: 'compromised' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'spread',
    duration: 30,
    scene: { type: 'grid', id: 'spread', cols: 28, rows: 8, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1, duration: 18, key: 'infected', to: 0.92 }],
    note: true,
    info: { defense: true },
  },
  {
    id: 'boot',
    duration: 28,
    scene: { type: 'disk', files: 8 },
    actions: [
      { type: 'impact', at: 6 },
      { type: 'state', at: 6, target: 'boot', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'fakecheck',
    duration: 30,
    scene: { type: 'disk', files: 8 },
    actions: [
      { type: 'state', at: 0, target: 'boot', state: 'compromised' },
      { type: 'progress', at: 1.5, duration: 10, key: 'check' },
      { type: 'state', at: 1.5, target: 'index', state: 'encrypted' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'ransom',
    duration: 26,
    scene: { type: 'ransom' },
    actions: [{ type: 'impact', at: 0.2 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'nopay',
    duration: 30,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'pay', duration: 1.4 },
      { type: 'line', at: 2.6, key: 'proof', duration: 1.6 },
      { type: 'line', at: 5, key: 'mailbox', tone: 'warn' },
      { type: 'line', at: 7, key: 'random', tone: 'danger' },
      { type: 'line', at: 9, key: 'nokey', tone: 'danger' },
      { type: 'line', at: 11, key: 'wiper', tone: 'danger' },
      { type: 'impact', at: 11 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'evidence',
    duration: 34,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cisa', lines: 3 },
        { id: 'talos', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'cisa', state: 'scanned' },
      { type: 'state', at: 7, target: 'talos', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'world',
    duration: 34,
    scene: {
      type: 'map',
      places: [
        { id: 'ukraine', location: [30.52, 50.45], side: 'right' },
        { id: 'denmark', location: [12.57, 55.68], side: 'top' },
        { id: 'russia', location: [37.62, 55.76], side: 'top' },
        { id: 'usa', location: [-74.4, 40.5] },
        { id: 'netherlands', location: [4.9, 52.37], side: 'left' },
      ],
    },
    actions: [
      { type: 'state', at: 0.5, target: 'ukraine', state: 'compromised' },
      { type: 'packet', at: 1, duration: 2, from: 'ukraine', to: 'denmark', tone: 'danger' },
      { type: 'packet', at: 1.3, duration: 2, from: 'ukraine', to: 'russia', tone: 'danger' },
      {
        type: 'packet',
        at: 1.6,
        duration: 2.4,
        from: 'ukraine',
        to: 'netherlands',
        tone: 'danger',
      },
      { type: 'state', at: 3, target: 'denmark', state: 'compromised' },
      { type: 'state', at: 3.3, target: 'russia', state: 'compromised' },
      { type: 'state', at: 3.6, target: 'netherlands', state: 'compromised' },
      { type: 'impact', at: 3.6 },
      { type: 'packet', at: 4, duration: 3, from: 'denmark', to: 'usa', tone: 'danger' },
      { type: 'state', at: 7, target: 'usa', state: 'compromised' },
      { type: 'counter', at: 1.5, duration: 12, key: 'countries', from: 1, to: 65 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'maerskflow',
    duration: 32,
    scene: { type: 'flow', stages: ['odesa', 'group', 'ghana', 'rebuild'] },
    actions: [
      { type: 'state', at: 1, target: 'odesa', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'odesa', to: 'group', tone: 'danger' },
      { type: 'state', at: 3.2, target: 'group', state: 'encrypted' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'group', to: 'ghana', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'ghana', state: 'protected' },
      { type: 'packet', at: 6.6, duration: 1.4, from: 'ghana', to: 'rebuild', tone: 'ok' },
      { type: 'state', at: 8, target: 'rebuild', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'servers',
    duration: 28,
    scene: { type: 'grid', id: 'servers', cols: 14, rows: 7, legend: ['ok', 'damaged'] },
    actions: [{ type: 'progress', at: 1.5, duration: 5, key: 'damaged', to: 0.99 }],
    note: true,
    info: { defense: true },
  },
  {
    id: 'rebuild',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'scale', lines: 3 },
        { id: 'time', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'scale', state: 'scanned' },
      { type: 'state', at: 7, target: 'time', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'bill',
    duration: 30,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'merck' },
        { id: 'fedex' },
        { id: 'maersk' },
        { id: 'mondelez' },
        { id: 'chernobyl' },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'merck', state: 'compromised' },
      { type: 'state', at: 2.6, target: 'fedex', state: 'compromised' },
      { type: 'state', at: 4.2, target: 'maersk', state: 'compromised' },
      { type: 'state', at: 5.8, target: 'mondelez', state: 'compromised' },
      { type: 'state', at: 7.4, target: 'chernobyl', state: 'vulnerable' },
      { type: 'counter', at: 1, duration: 9, key: 'billion', from: 0, to: 10 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'court',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'merckcase', lines: 3 },
        { id: 'war', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'merckcase', state: 'scanned' },
      { type: 'state', at: 7, target: 'war', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attribution',
    duration: 32,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'attack', date: '2017-06-27' },
        { id: 'governments', date: '2018-02-15' },
        { id: 'denial', date: '2018-02-15' },
        { id: 'charges', date: '2020-10-19' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'attack', state: 'compromised' },
      { type: 'state', at: 3, target: 'governments', state: 'vulnerable' },
      { type: 'state', at: 5.5, target: 'denial', state: 'scanned' },
      { type: 'state', at: 8, target: 'charges', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['vendor', 'privileges', 'segments', 'backups'] },
    actions: [
      { type: 'state', at: 1, target: 'vendor', state: 'protected' },
      { type: 'state', at: 3.4, target: 'privileges', state: 'protected' },
      { type: 'state', at: 5.8, target: 'segments', state: 'protected' },
      { type: 'state', at: 8.2, target: 'backups', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['segmentation', 'privileges', 'updates', 'offline', 'suppliers', 'rebuild'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'segmentation', state: 'protected' },
      { type: 'state', at: 3.6, target: 'privileges', state: 'protected' },
      { type: 'state', at: 6, target: 'updates', state: 'protected' },
      { type: 'state', at: 8.4, target: 'offline', state: 'protected' },
      { type: 'state', at: 10.8, target: 'suppliers', state: 'protected' },
      { type: 'state', at: 13.2, target: 'rebuild', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'countries', values: { n: 64 } },
    { id: 'machines', values: { n: 12500 } },
    { id: 'damage', values: { n: 10000 } },
    { id: 'maersk', values: { n: 45000 } },
  ],
  lessons: ['supply', 'credentials', 'wiper', 'collateral'],
  protections: ['segment', 'admin', 'update', 'backup', 'vendors', 'plan'],
};

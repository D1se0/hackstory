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
    id: 'night',
    duration: 26,
    scene: { type: 'card', id: 'night', style: 'date' },
    actions: [],
  },
  {
    id: 'size',
    duration: 26,
    scene: { type: 'card', id: 'size', style: 'number' },
    actions: [],
    info: { technical: true, defense: true },
  },
  {
    id: 'trust',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'nobody', lines: 3 },
        { id: 'eachsite', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'nobody', state: 'scanned' },
      { type: 'state', at: 6, target: 'eachsite', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'student',
    duration: 30,
    scene: { type: 'flow', stages: ['author', 'program', 'network'] },
    actions: [
      { type: 'state', at: 1, target: 'author', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'author', to: 'program', tone: 'warn' },
      { type: 'state', at: 3.2, target: 'program', state: 'vulnerable' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'program', to: 'network', tone: 'warn' },
      { type: 'state', at: 5.6, target: 'network', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'release',
    duration: 26,
    scene: { type: 'card', id: 'mit', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'doors',
    duration: 32,
    scene: { type: 'layers', layers: ['mailsvc', 'userinfo', 'weakpw'] },
    actions: [
      { type: 'state', at: 1, target: 'mailsvc', state: 'vulnerable' },
      { type: 'packet', at: 2, duration: 1.4, from: 'mailsvc', to: 'userinfo', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'userinfo', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'userinfo', to: 'weakpw', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'weakpw', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'spread',
    duration: 32,
    scene: { type: 'grid', id: 'infected', cols: 30, rows: 6, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 10, key: 'infected', to: 0.1 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sites',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'names', lines: 4 },
        { id: 'morning', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'names', state: 'compromised' },
      { type: 'state', at: 8, target: 'morning', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'bug',
    duration: 32,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'plan', tone: 'ok' },
      { type: 'line', at: 6, key: 'again', tone: 'warn' },
      { type: 'line', at: 11, key: 'copies', tone: 'danger' },
      { type: 'line', at: 16, key: 'frozen', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 30,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'release', date: '1988-11-02' },
        { id: 'thousands', date: '1988-11-03' },
        { id: 'eradicated', date: '1988-11-04' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'release', state: 'vulnerable' },
      { type: 'state', at: 4, target: 'thousands', state: 'compromised' },
      { type: 'state', at: 8, target: 'eradicated', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'clogged',
    duration: 32,
    scene: { type: 'inbox', messages: ['harvard', 'berkeley', 'purdue'] },
    actions: [
      { type: 'state', at: 2.2, target: 'harvard', state: 'vulnerable' },
      { type: 'state', at: 5.2, target: 'berkeley', state: 'scanned' },
      { type: 'state', at: 8.2, target: 'purdue', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'cure',
    duration: 32,
    scene: { type: 'flow', stages: ['analyse', 'publish', 'apply'] },
    actions: [
      { type: 'state', at: 1, target: 'analyse', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'analyse', to: 'publish', tone: 'ok' },
      { type: 'state', at: 3.2, target: 'publish', state: 'scanned' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'publish', to: 'apply', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'apply', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'damage',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'nodata', tone: 'ok' },
      { type: 'line', at: 6, key: 'time', tone: 'warn' },
      { type: 'line', at: 11, key: 'cost', tone: 'warn' },
      { type: 'line', at: 16, key: 'worse', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'cost',
    duration: 26,
    scene: { type: 'card', id: 'cost', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'trial',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'nolaw', tone: 'warn' },
      { type: 'line', at: 6, key: 'convicted', tone: 'danger' },
      { type: 'line', at: 11, key: 'sentence', tone: 'warn' },
      { type: 'line', at: 16, key: 'appeal', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sentence',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'terms', lines: 3 },
        { id: 'appeal', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'terms', state: 'scanned' },
      { type: 'state', at: 7, target: 'appeal', state: 'scanned' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'response',
    duration: 32,
    scene: { type: 'flow', stages: ['worm', 'cert', 'future'] },
    actions: [
      { type: 'state', at: 0.8, target: 'worm', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.5, from: 'worm', to: 'cert', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'cert', state: 'protected' },
      { type: 'packet', at: 4.4, duration: 1.5, from: 'cert', to: 'future', tone: 'ok' },
      { type: 'state', at: 6, target: 'future', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'patches',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'vendors', lines: 3 },
        { id: 'sitesnotpatch', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'vendors', state: 'vulnerable' },
      { type: 'state', at: 7, target: 'sitesnotpatch', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['patchit', 'passit', 'planit', 'channelit'] },
    actions: [
      { type: 'state', at: 1, target: 'patchit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'passit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'planit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'channelit', state: 'protected' },
    ],
    info: { defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['patch', 'passwords', 'services', 'response', 'channel', 'monitor'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'patch', state: 'protected' },
      { type: 'state', at: 3.6, target: 'passwords', state: 'protected' },
      { type: 'state', at: 6, target: 'services', state: 'protected' },
      { type: 'state', at: 8.4, target: 'response', state: 'protected' },
      { type: 'state', at: 10.8, target: 'channel', state: 'protected' },
      { type: 'state', at: 13.2, target: 'monitor', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'computers', values: { n: 60000 } },
    { id: 'infected', values: { n: 6000 } },
    { id: 'days', values: { n: 2 } },
    { id: 'hours', values: { n: 400 } },
  ],
  lessons: ['first', 'patches', 'coordination', 'law'],
  protections: ['patch', 'passwords', 'services', 'response', 'channel', 'monitor'],
};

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
    id: 'spring',
    duration: 26,
    scene: { type: 'card', id: 'spring', style: 'date' },
    actions: [],
  },
  {
    id: 'rdp',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'remote', lines: 3 },
        { id: 'usage', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'remote', state: 'scanned' },
      { type: 'state', at: 6, target: 'usage', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'port',
    duration: 24,
    scene: { type: 'card', id: 'port', style: 'number' },
    actions: [],
    info: { technical: true, defense: true },
  },
  {
    id: 'exposure',
    duration: 30,
    scene: { type: 'layers', layers: ['office', 'rdpservice', 'wild'] },
    actions: [
      { type: 'state', at: 1, target: 'office', state: 'scanned' },
      { type: 'packet', at: 2, duration: 1.4, from: 'office', to: 'rdpservice', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'rdpservice', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'rdpservice', to: 'wild', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'wild', state: 'vulnerable' },
    ],
    info: { defense: true },
  },
  {
    id: 'flaw',
    duration: 32,
    scene: { type: 'flow', stages: ['stranger', 'prelogin', 'server'] },
    actions: [
      { type: 'state', at: 1, target: 'stranger', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'stranger', to: 'prelogin', tone: 'danger' },
      { type: 'state', at: 3.4, target: 'prelogin', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'prelogin', to: 'server', tone: 'danger' },
      { type: 'state', at: 6, target: 'server', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'affected',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'versions', lines: 3 },
        { id: 'notaffected', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'versions', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'notaffected', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'wormgrid',
    duration: 32,
    scene: { type: 'grid', id: 'hypo', cols: 26, rows: 8, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 16, key: 'infected', to: 0.9 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'patch',
    duration: 30,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'date', tone: 'info' },
      { type: 'line', at: 5, key: 'legacy', tone: 'ok' },
      { type: 'line', at: 10, key: 'unaffected', tone: 'ok' },
      { type: 'line', at: 15, key: 'auto', tone: 'ok' },
      { type: 'line', at: 20, key: 'rest', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'scan',
    duration: 26,
    scene: { type: 'card', id: 'exposed', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'caveats',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'decoys', lines: 3 },
        { id: 'nlacount', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'decoys', state: 'vulnerable' },
      { type: 'state', at: 7, target: 'nlacount', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'warnings',
    duration: 30,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'patch', date: '2019-05-14' },
        { id: 'scan', date: '2019-05-28' },
        { id: 'nsa', date: '2019-06-04' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'patch', state: 'protected' },
      { type: 'state', at: 3.8, target: 'scan', state: 'vulnerable' },
      { type: 'state', at: 6.8, target: 'nsa', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'module',
    duration: 30,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'tool', tone: 'warn' },
      { type: 'line', at: 6, key: 'crashes', tone: 'danger' },
      { type: 'line', at: 11, key: 'unstable', tone: 'warn' },
      { type: 'line', at: 16, key: 'waiting', tone: 'info' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'crashes',
    duration: 28,
    scene: {
      type: 'chart',
      id: 'crashes',
      kind: 'bars',
      points: [0.1, 0.1, 0.1, 1, 1, 1],
      marks: [
        { id: 'before', at: 0.1 },
        { id: 'after', at: 1 },
      ],
      draw: 10,
    },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'first',
    duration: 26,
    scene: { type: 'card', id: 'first', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'operator',
    duration: 32,
    scene: { type: 'flow', stages: ['oplist', 'oprun', 'opminer'] },
    actions: [
      { type: 'state', at: 1, target: 'oplist', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'oplist', to: 'oprun', tone: 'danger' },
      { type: 'state', at: 3.4, target: 'oprun', state: 'compromised' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'oprun', to: 'opminer', tone: 'warn' },
      { type: 'state', at: 6, target: 'opminer', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'noworm',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'analysis', lines: 3 },
        { id: 'unknown', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 2, target: 'analysis', state: 'scanned' },
      { type: 'state', at: 8, target: 'unknown', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'forgotten',
    duration: 32,
    scene: { type: 'grid', id: 'inventory', cols: 24, rows: 7, legend: ['ok', 'isolated'] },
    actions: [{ type: 'progress', at: 1.5, duration: 12, key: 'isolated', to: 0.12 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'nla',
    duration: 30,
    scene: { type: 'flow', stages: ['intruder', 'gate', 'service'] },
    actions: [
      { type: 'state', at: 0.8, target: 'intruder', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'intruder', to: 'gate', tone: 'warn' },
      { type: 'state', at: 3.6, target: 'gate', state: 'protected' },
      { type: 'state', at: 5, target: 'service', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'window',
    duration: 32,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'patch', date: '2019-05-14' },
        { id: 'module', date: '2019-09-06' },
        { id: 'attacks', date: '2019-11-02' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'patch', state: 'protected' },
      { type: 'state', at: 4.4, target: 'module', state: 'vulnerable' },
      { type: 'state', at: 7.4, target: 'attacks', state: 'compromised' },
      { type: 'counter', at: 1, duration: 12, key: 'days', from: 0, to: 172 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'warning',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'miners', tone: 'warn' },
      { type: 'line', at: 6, key: 'noransom', tone: 'ok' },
      { type: 'line', at: 11, key: 'worse', tone: 'danger' },
      { type: 'line', at: 16, key: 'traces', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['patchit', 'nlaon', 'hide', 'know'] },
    actions: [
      { type: 'state', at: 1, target: 'patchit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'nlaon', state: 'protected' },
      { type: 'state', at: 5.8, target: 'hide', state: 'protected' },
      { type: 'state', at: 8.2, target: 'know', state: 'protected' },
    ],
    info: { defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['patch', 'nla', 'exposure', 'inventory', 'legacy', 'monitor'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'patch', state: 'protected' },
      { type: 'state', at: 3.6, target: 'nla', state: 'protected' },
      { type: 'state', at: 6, target: 'exposure', state: 'protected' },
      { type: 'state', at: 8.4, target: 'inventory', state: 'protected' },
      { type: 'state', at: 10.8, target: 'legacy', state: 'protected' },
      { type: 'state', at: 13.2, target: 'monitor', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'exposed', values: { n: 950000 } },
    { id: 'days', values: { n: 172 } },
    { id: 'crashes', values: { n: 100 } },
    { id: 'nla', values: { n: 1235448 } },
  ],
  lessons: ['window', 'exposure', 'legacy', 'luck'],
  protections: ['patch', 'nla', 'close', 'inventory', 'replace', 'watch'],
};

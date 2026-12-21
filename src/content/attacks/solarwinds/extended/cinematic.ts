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
    id: 'december',
    duration: 26,
    scene: { type: 'card', id: 'december', style: 'date' },
    actions: [],
  },
  {
    id: 'trust',
    duration: 32,
    scene: { type: 'flow', stages: ['vendor', 'build', 'channel', 'customer'] },
    actions: [
      { type: 'state', at: 1, target: 'vendor', state: 'protected' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'vendor', to: 'build', tone: 'ok' },
      { type: 'state', at: 3.2, target: 'build', state: 'protected' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'build', to: 'channel', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'channel', state: 'protected' },
      { type: 'packet', at: 6.6, duration: 1.4, from: 'channel', to: 'customer', tone: 'ok' },
      { type: 'state', at: 8, target: 'customer', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'orion',
    duration: 30,
    scene: { type: 'layers', layers: ['sees', 'holds', 'reaches'] },
    actions: [
      { type: 'state', at: 1, target: 'sees', state: 'scanned' },
      { type: 'packet', at: 2, duration: 1.4, from: 'sees', to: 'holds', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'holds', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'holds', to: 'reaches', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'reaches', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'access',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'inside', lines: 3 },
        { id: 'unknown', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'inside', state: 'compromised' },
      { type: 'state', at: 7, target: 'unknown', state: 'vulnerable' },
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
        { id: 'trial', date: '2019-10-01' },
        { id: 'builds', date: '2020-03-01' },
        { id: 'fireeye', date: '2020-12-08' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'trial', state: 'vulnerable' },
      { type: 'state', at: 4, target: 'builds', state: 'compromised' },
      { type: 'state', at: 8, target: 'fireeye', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'factory',
    duration: 30,
    scene: { type: 'layers', layers: ['factory', 'product', 'customers'] },
    actions: [
      { type: 'state', at: 1, target: 'factory', state: 'compromised' },
      { type: 'packet', at: 2, duration: 1.4, from: 'factory', to: 'product', tone: 'danger' },
      { type: 'state', at: 3.4, target: 'product', state: 'compromised' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'product', to: 'customers', tone: 'danger' },
      { type: 'state', at: 5.8, target: 'customers', state: 'vulnerable' },
    ],
    info: { defense: true },
  },
  {
    id: 'build',
    duration: 32,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 1, key: 'source' },
      { type: 'line', at: 6, key: 'watch', tone: 'warn' },
      { type: 'line', at: 11, key: 'swap', tone: 'danger' },
      { type: 'line', at: 16, key: 'restore', tone: 'danger' },
      { type: 'line', at: 21, key: 'clean', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'downloads',
    duration: 26,
    scene: { type: 'card', id: 'downloads', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sleep',
    duration: 30,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'installed' },
      { type: 'line', at: 6, key: 'wait', tone: 'warn' },
      { type: 'line', at: 11, key: 'normal', tone: 'danger' },
      { type: 'line', at: 16, key: 'quiet', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'selective',
    duration: 32,
    scene: { type: 'grid', id: 'chosen', cols: 24, rows: 8, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 10, key: 'infected', to: 0.04 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'discovery',
    duration: 32,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'fireeye', date: '2020-12-08' },
        { id: 'directive', date: '2020-12-13' },
        { id: 'statement', date: '2020-12-16' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'fireeye', state: 'scanned' },
      { type: 'state', at: 4, target: 'directive', state: 'compromised' },
      { type: 'state', at: 7.5, target: 'statement', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'directive',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'order', tone: 'danger' },
      { type: 'line', at: 6, key: 'versions', tone: 'warn' },
      { type: 'line', at: 11, key: 'fixed', tone: 'ok' },
      { type: 'line', at: 16, key: 'rebuild', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'toll',
    duration: 26,
    scene: { type: 'card', id: 'toll', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'visibility',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'neuberger', lines: 3 },
        { id: 'silence', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'neuberger', state: 'scanned' },
      { type: 'state', at: 7, target: 'silence', state: 'vulnerable' },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'cleanup',
    duration: 32,
    scene: { type: 'flow', stages: ['cut', 'scope', 'rebuild', 'restore'] },
    actions: [
      { type: 'state', at: 1, target: 'cut', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'cut', to: 'scope', tone: 'warn' },
      { type: 'state', at: 3.2, target: 'scope', state: 'vulnerable' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'scope', to: 'rebuild', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'rebuild', state: 'scanned' },
      { type: 'packet', at: 6.6, duration: 1.4, from: 'rebuild', to: 'restore', tone: 'ok' },
      { type: 'state', at: 8, target: 'restore', state: 'protected' },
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
        { id: 'statement', date: '2020-12-16' },
        { id: 'sanctions', date: '2021-04-15' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'statement', state: 'scanned' },
      { type: 'state', at: 5, target: 'sanctions', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'caution',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'claim', lines: 3 },
        { id: 'denial', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'claim', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'denial', state: 'scanned' },
    ],
    info: { defense: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['trustit', 'checkit', 'limitit', 'watchit'] },
    actions: [
      { type: 'state', at: 1, target: 'trustit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'checkit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'limitit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'watchit', state: 'protected' },
    ],
    info: { defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['inventory', 'segment', 'privileges', 'monitor', 'vendors', 'build'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'inventory', state: 'protected' },
      { type: 'state', at: 3.6, target: 'segment', state: 'protected' },
      { type: 'state', at: 6, target: 'privileges', state: 'protected' },
      { type: 'state', at: 8.4, target: 'monitor', state: 'protected' },
      { type: 'state', at: 10.8, target: 'vendors', state: 'protected' },
      { type: 'state', at: 13.2, target: 'build', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'downloads', values: { n: 18000 } },
    { id: 'hacked', values: { n: 100 } },
    { id: 'agencies', values: { n: 9 } },
    { id: 'months', values: { n: 9 } },
  ],
  lessons: ['trust', 'vendors', 'visibility', 'selective'],
  protections: ['inventory', 'segment', 'privileges', 'monitor', 'vendors', 'build'],
};

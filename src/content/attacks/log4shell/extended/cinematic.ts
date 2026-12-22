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
    id: 'library',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'csrb', lines: 3 },
        { id: 'purpose', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'csrb', state: 'scanned' },
      { type: 'state', at: 6, target: 'purpose', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'where',
    duration: 32,
    scene: { type: 'layers', layers: ['app', 'vendor', 'logger'] },
    actions: [
      { type: 'state', at: 1, target: 'app', state: 'scanned' },
      { type: 'packet', at: 2, duration: 1.4, from: 'app', to: 'vendor', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'vendor', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'vendor', to: 'logger', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'logger', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'volunteers',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'team', lines: 3 },
        { id: 'dependence', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'team', state: 'scanned' },
      { type: 'state', at: 6, target: 'dependence', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'notice',
    duration: 26,
    scene: { type: 'card', id: 'notice', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'flaw',
    duration: 32,
    scene: { type: 'flow', stages: ['text', 'noted', 'obeyed'] },
    actions: [
      { type: 'state', at: 1, target: 'text', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'text', to: 'noted', tone: 'warn' },
      { type: 'state', at: 3.2, target: 'noted', state: 'vulnerable' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'noted', to: 'obeyed', tone: 'danger' },
      { type: 'state', at: 5.6, target: 'obeyed', state: 'compromised' },
      { type: 'impact', at: 5.6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'public',
    duration: 30,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'published', tone: 'warn' },
      { type: 'line', at: 6, key: 'scanning', tone: 'danger' },
      { type: 'line', at: 11, key: 'actors', tone: 'danger' },
      { type: 'line', at: 16, key: 'extended', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'probes',
    duration: 32,
    scene: { type: 'grid', id: 'probes', cols: 30, rows: 6, legend: ['ok', 'isolated'] },
    actions: [{ type: 'progress', at: 1.5, duration: 12, key: 'isolated', to: 0.92 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'question',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'ask', lines: 3 },
        { id: 'answers', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'ask', state: 'scanned' },
      { type: 'state', at: 7, target: 'answers', state: 'vulnerable' },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'patches',
    duration: 32,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'first', tone: 'warn' },
      { type: 'line', at: 6, key: 'incomplete', tone: 'danger' },
      { type: 'line', at: 11, key: 'second', tone: 'ok' },
      { type: 'line', at: 16, key: 'denial', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 32,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'reported', date: '2021-11-24' },
        { id: 'disclosed', date: '2021-12-09' },
        { id: 'fixed', date: '2021-12-13' },
        { id: 'directive', date: '2021-12-17' },
        { id: 'review', date: '2022-07-11' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'reported', state: 'scanned' },
      { type: 'state', at: 3, target: 'disclosed', state: 'compromised' },
      { type: 'state', at: 5.2, target: 'fixed', state: 'protected' },
      { type: 'state', at: 7.4, target: 'directive', state: 'scanned' },
      { type: 'state', at: 9.6, target: 'review', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'directive',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'ed', tone: 'ok' },
      { type: 'line', at: 6, key: 'list', tone: 'ok' },
      { type: 'line', at: 11, key: 'monitor', tone: 'ok' },
      { type: 'line', at: 16, key: 'report', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'review',
    duration: 26,
    scene: { type: 'card', id: 'review', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'endemic',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'serious', tone: 'warn' },
      { type: 'line', at: 6, key: 'endemic', tone: 'danger' },
      { type: 'line', at: 11, key: 'identify', tone: 'warn' },
      { type: 'line', at: 16, key: 'volunteer', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'inventory',
    duration: 32,
    scene: { type: 'flow', stages: ['components', 'alert', 'update'] },
    actions: [
      { type: 'state', at: 1, target: 'components', state: 'protected' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'components', to: 'alert', tone: 'ok' },
      { type: 'state', at: 3.2, target: 'alert', state: 'scanned' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'alert', to: 'update', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'update', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['listit', 'fastit', 'watchit', 'supportit'] },
    actions: [
      { type: 'state', at: 1, target: 'listit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'fastit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'watchit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'supportit', state: 'protected' },
    ],
    info: { defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['inventory', 'update', 'egress', 'vendors', 'response', 'support'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'inventory', state: 'protected' },
      { type: 'state', at: 3.6, target: 'update', state: 'protected' },
      { type: 'state', at: 6, target: 'egress', state: 'protected' },
      { type: 'state', at: 8.4, target: 'vendors', state: 'protected' },
      { type: 'state', at: 10.8, target: 'response', state: 'protected' },
      { type: 'state', at: 13.2, target: 'support', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'days', values: { n: 15 } },
    { id: 'recommendations', values: { n: 19 } },
    { id: 'organizations', values: { n: 80 } },
    { id: 'years', values: { n: 10 } },
  ],
  lessons: ['inventory', 'volunteers', 'patches', 'endemic'],
  protections: ['inventory', 'update', 'egress', 'vendors', 'response', 'support'],
};

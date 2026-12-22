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
    id: 'collapse',
    duration: 27,
    scene: { type: 'card', id: 'collapse', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'custody',
    duration: 25,
    scene: { type: 'flow', stages: ['deposit', 'hotwallet', 'gone'] },
    actions: [
      { type: 'state', at: 1.7, target: 'deposit', state: 'healthy' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'deposit', to: 'hotwallet', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'hotwallet', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'hotwallet', to: 'gone', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'gone', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'late',
    duration: 23,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'mid2013', lines: 3 },
        { id: 'told', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'mid2013', state: 'scanned' },
      { type: 'state', at: 9.9, target: 'told', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'found',
    duration: 19,
    scene: { type: 'card', id: 'found', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'thieves',
    duration: 21,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'who1', tone: 'warn' },
      { type: 'line', at: 4.5, key: 'vinnik', tone: 'warn' },
      { type: 'line', at: 8.7, key: 'denied', tone: 'ok' },
      { type: 'line', at: 12.6, key: 'unknown', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'willy',
    duration: 21,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'bot1', tone: 'warn' },
      { type: 'line', at: 4.5, key: 'bot2', tone: 'warn' },
      { type: 'line', at: 8.7, key: 'bot3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'creditors',
    duration: 25,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'many', lines: 3 },
        { id: 'court', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'many', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'court', state: 'protected' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'arrest',
    duration: 22,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.7, key: 'arrest1', tone: 'warn' },
      { type: 'line', at: 4.4, key: 'arrest2', tone: 'warn' },
      { type: 'line', at: 8.5, key: 'victim', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'verdict',
    duration: 26,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'guilty', lines: 3 },
        { id: 'acquitted', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'guilty', state: 'vulnerable' },
      { type: 'state', at: 9.8, target: 'acquitted', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 18,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'found', date: '2014-03-07' },
        { id: 'rehab', date: '2018-06-22' },
        { id: 'verdict', date: '2019-03-15' },
      ],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'found', state: 'scanned' },
      { type: 'state', at: 6.0, target: 'rehab', state: 'protected' },
      { type: 'state', at: 10.8, target: 'verdict', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 19,
    scene: {
      type: 'defense',
      measures: ['keys', 'reserves', 'segregate', 'audit', 'limit', 'regulation'],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'keys', state: 'protected' },
      { type: 'state', at: 4.3, target: 'reserves', state: 'protected' },
      { type: 'state', at: 7.3, target: 'segregate', state: 'protected' },
      { type: 'state', at: 10.3, target: 'audit', state: 'protected' },
      { type: 'state', at: 13.3, target: 'limit', state: 'protected' },
      { type: 'state', at: 16.3, target: 'regulation', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['holdit', 'proofit', 'booksit', 'limitit'] },
    actions: [
      { type: 'state', at: 1, target: 'holdit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'proofit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'booksit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'limitit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'lost', values: { n: 850000 } },
    { id: 'found', values: { n: 200000 } },
    { id: 'creditors', values: { n: 24000 } },
    { id: 'years', values: { n: 5 } },
  ],
  lessons: ['custody', 'late', 'unknown', 'books'],
  protections: ['keys', 'reserves', 'segregate', 'audit', 'limit', 'regulation'],
};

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
    id: 'keys',
    duration: 44,
    scene: { type: 'card', id: 'keys', style: 'quote' },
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
    id: 'worth',
    duration: 46,
    scene: { type: 'card', id: 'worth', style: 'number' },
    actions: [],
    note: true,
  },
  {
    id: 'custody',
    duration: 32,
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
    duration: 31,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'mid2013', lines: 3 },
        { id: 'told', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'mid2013', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'told', state: 'vulnerable' },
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
    id: 'finder',
    duration: 40,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_finder_1', tone: 'ok' },
      { type: 'line', at: 9.5, key: 'x_finder_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_finder_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_finder_4', tone: 'danger' },
    ],
  },
  {
    id: 'thieves',
    duration: 29,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'who1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'vinnik', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'denied', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'unknown', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'vinnik',
    duration: 39,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_vinnik_1', tone: 'ok' },
      { type: 'line', at: 9.3, key: 'x_vinnik_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_vinnik_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_vinnik_4', tone: 'ok' },
    ],
  },
  {
    id: 'willy',
    duration: 26,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'bot1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'bot2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'bot3', tone: 'ok' },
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
    id: 'trustee',
    duration: 42,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_trustee_1', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'x_trustee_2', tone: 'ok' },
      { type: 'line', at: 18.6, key: 'x_trustee_3', tone: 'ok' },
      { type: 'line', at: 27.2, key: 'x_trustee_4', tone: 'warn' },
    ],
  },
  {
    id: 'arrest',
    duration: 29,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'arrest1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'arrest2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'victim', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'verdict',
    duration: 33,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'guilty', lines: 3 },
        { id: 'acquitted', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'guilty', state: 'vulnerable' },
      { type: 'state', at: 10.2, target: 'acquitted', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'court',
    duration: 40,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_court_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_court_2', tone: 'danger' },
      { type: 'line', at: 17.7, key: 'x_court_3', tone: 'ok' },
      { type: 'line', at: 26.0, key: 'x_court_4', tone: 'ok' },
    ],
  },
  {
    id: 'timeline',
    duration: 25,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'found', date: '2014-03-07' },
        { id: 'rehab', date: '2018-06-22' },
        { id: 'verdict', date: '2019-03-15' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'found', state: 'scanned' },
      { type: 'state', at: 6.8, target: 'rehab', state: 'protected' },
      { type: 'state', at: 12.2, target: 'verdict', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'unknowns',
    duration: 36,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_unknowns_1', tone: 'warn' },
      { type: 'line', at: 8.6, key: 'x_unknowns_2', tone: 'warn' },
      { type: 'line', at: 16.1, key: 'x_unknowns_3', tone: 'ok' },
      { type: 'line', at: 23.5, key: 'x_unknowns_4', tone: 'ok' },
    ],
  },
  {
    id: 'defense',
    duration: 26,
    scene: {
      type: 'defense',
      measures: ['keys', 'reserves', 'segregate', 'audit', 'limit', 'regulation'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'keys', state: 'protected' },
      { type: 'state', at: 5.4, target: 'reserves', state: 'protected' },
      { type: 'state', at: 9.2, target: 'segregate', state: 'protected' },
      { type: 'state', at: 12.9, target: 'audit', state: 'protected' },
      { type: 'state', at: 16.7, target: 'limit', state: 'protected' },
      { type: 'state', at: 20.4, target: 'regulation', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'whatnow',
    duration: 38,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_whatnow_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_whatnow_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_whatnow_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_whatnow_4', tone: 'warn' },
    ],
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

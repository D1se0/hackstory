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
    id: 'collapse',
    duration: 16,
    scene: { type: 'card', id: 'collapse', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'custody',
    duration: 14,
    scene: { type: 'flow', stages: ['deposit', 'hotwallet', 'gone'] },
    actions: [
      { type: 'state', at: 1, target: 'deposit', state: 'healthy' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'deposit', to: 'hotwallet', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'hotwallet', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'hotwallet', to: 'gone', tone: 'danger' },
      { type: 'state', at: 6, target: 'gone', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'late',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'mid2013', lines: 3 },
        { id: 'told', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'mid2013', state: 'scanned' },
      { type: 'state', at: 6, target: 'told', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'found',
    duration: 13,
    scene: { type: 'card', id: 'found', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'thieves',
    duration: 14,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'who1', tone: 'warn' },
      { type: 'line', at: 3, key: 'vinnik', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'denied', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'unknown', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'willy',
    duration: 14,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'bot1', tone: 'warn' },
      { type: 'line', at: 3, key: 'bot2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'bot3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'creditors',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'many', lines: 3 },
        { id: 'court', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'many', state: 'scanned' },
      { type: 'state', at: 6, target: 'court', state: 'protected' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'arrest',
    duration: 15,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'arrest1', tone: 'warn' },
      { type: 'line', at: 3, key: 'arrest2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'victim', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'verdict',
    duration: 16,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'guilty', lines: 3 },
        { id: 'acquitted', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'guilty', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'acquitted', state: 'protected' },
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
        { id: 'found', date: '2014-03-07' },
        { id: 'rehab', date: '2018-06-22' },
        { id: 'verdict', date: '2019-03-15' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'found', state: 'scanned' },
      { type: 'state', at: 4, target: 'rehab', state: 'protected' },
      { type: 'state', at: 7.2, target: 'verdict', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['keys', 'reserves', 'segregate', 'audit', 'limit', 'regulation'],
    },
    actions: [
      { type: 'state', at: 1, target: 'keys', state: 'protected' },
      { type: 'state', at: 3.2, target: 'reserves', state: 'protected' },
      { type: 'state', at: 5.4, target: 'segregate', state: 'protected' },
      { type: 'state', at: 7.6, target: 'audit', state: 'protected' },
      { type: 'state', at: 9.8, target: 'limit', state: 'protected' },
      { type: 'state', at: 12, target: 'regulation', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

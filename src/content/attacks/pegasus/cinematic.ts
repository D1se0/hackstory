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
    id: 'sms',
    duration: 17,
    scene: { type: 'inbox', messages: ['bait'] },
    actions: [{ type: 'state', at: 1, target: 'bait', state: 'vulnerable' }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'trident',
    duration: 14,
    scene: { type: 'flow', stages: ['link', 'chain', 'spy'] },
    actions: [
      { type: 'state', at: 1, target: 'link', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'link', to: 'chain', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'chain', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'chain', to: 'spy', tone: 'danger' },
      { type: 'state', at: 6, target: 'spy', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'patch',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'sms', date: '2016-08-10' },
        { id: 'apple', date: '2016-08-15' },
        { id: 'report', date: '2016-08-24' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'sms', state: 'vulnerable' },
      { type: 'state', at: 3.4, target: 'apple', state: 'scanned' },
      { type: 'state', at: 6, target: 'report', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'vendor',
    duration: 15,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'nso', lines: 3 },
        { id: 'claims', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'nso', state: 'scanned' },
      { type: 'state', at: 6, target: 'claims', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'uae',
    duration: 14,
    scene: {
      type: 'map',
      places: [
        { id: 'abudhabi', location: [54.4, 24.45], side: 'right' },
        { id: 'toronto', location: [-79.4, 43.7], side: 'right' },
        { id: 'cupertino', location: [-122, 37.3], side: 'left' },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'abudhabi', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 2, from: 'abudhabi', to: 'toronto', tone: 'warn' },
      { type: 'state', at: 3.5, target: 'toronto', state: 'scanned' },
      { type: 'packet', at: 4.5, duration: 2, from: 'toronto', to: 'cupertino', tone: 'warn' },
      { type: 'state', at: 6.5, target: 'cupertino', state: 'protected' },
      { type: 'impact', at: 1 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'zeroclick',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'zc1', tone: 'warn' },
      { type: 'line', at: 3, key: 'zc2', tone: 'danger' },
      { type: 'line', at: 5.8, key: 'zc3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'court',
    duration: 18,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'ruling', lines: 3 },
        { id: 'verdict', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'ruling', state: 'scanned' },
      { type: 'state', at: 6, target: 'verdict', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'dispute',
    duration: 16,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'nsosays', tone: 'ok' },
      { type: 'line', at: 3, key: 'amnesty', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'meta', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'unknown', tone: 'ok' },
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
        { id: 'mansoor', date: '2016-08-24' },
        { id: 'suit', date: '2019-10-29' },
        { id: 'ruling', date: '2024-12-20' },
        { id: 'jury', date: '2025-05-06' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'mansoor', state: 'vulnerable' },
      { type: 'state', at: 3, target: 'suit', state: 'scanned' },
      { type: 'state', at: 5.2, target: 'ruling', state: 'protected' },
      { type: 'state', at: 7.4, target: 'jury', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['update', 'links', 'restart', 'minimize', 'report', 'law'],
    },
    actions: [
      { type: 'state', at: 1, target: 'update', state: 'protected' },
      { type: 'state', at: 3.2, target: 'links', state: 'protected' },
      { type: 'state', at: 5.4, target: 'restart', state: 'protected' },
      { type: 'state', at: 7.6, target: 'minimize', state: 'protected' },
      { type: 'state', at: 9.8, target: 'report', state: 'protected' },
      { type: 'state', at: 12, target: 'law', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'flaws', values: { n: 3 } },
    { id: 'days', values: { n: 10 } },
    { id: 'users', values: { n: 1400 } },
    { id: 'years', values: { n: 9 } },
  ],
  lessons: ['curiosity', 'update', 'clickless', 'limits'],
  protections: ['update', 'links', 'restart', 'minimize', 'report', 'law'],
};

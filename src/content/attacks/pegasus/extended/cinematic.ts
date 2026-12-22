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
    id: 'whatis',
    duration: 41,
    scene: { type: 'card', id: 'whatis', style: 'quote' },
    actions: [],
  },
  {
    id: 'sms',
    duration: 37,
    scene: { type: 'inbox', messages: ['bait'] },
    actions: [{ type: 'state', at: 1.7, target: 'bait', state: 'vulnerable' }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'mansoor',
    duration: 37,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_mansoor_1', tone: 'warn' },
      { type: 'line', at: 8.8, key: 'x_mansoor_2', tone: 'warn' },
      { type: 'line', at: 16.5, key: 'x_mansoor_3', tone: 'danger' },
      { type: 'line', at: 24.1, key: 'x_mansoor_4', tone: 'ok' },
    ],
  },
  {
    id: 'trident',
    duration: 27,
    scene: { type: 'flow', stages: ['link', 'chain', 'spy'] },
    actions: [
      { type: 'state', at: 1.7, target: 'link', state: 'scanned' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'link', to: 'chain', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'chain', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'chain', to: 'spy', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'spy', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lab',
    duration: 42,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_lab_1', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'x_lab_2', tone: 'ok' },
      { type: 'line', at: 18.6, key: 'x_lab_3', tone: 'danger' },
      { type: 'line', at: 27.2, key: 'x_lab_4', tone: 'ok' },
    ],
  },
  {
    id: 'patch',
    duration: 29,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'sms', date: '2016-08-10' },
        { id: 'apple', date: '2016-08-15' },
        { id: 'report', date: '2016-08-24' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'sms', state: 'vulnerable' },
      { type: 'state', at: 5.8, target: 'apple', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'report', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'zeroday',
    duration: 24,
    scene: { type: 'card', id: 'zeroday', style: 'quote' },
    actions: [],
  },
  {
    id: 'vendor',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'nso', lines: 3 },
        { id: 'claims', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'nso', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'claims', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'disclosure',
    duration: 38,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_disclosure_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_disclosure_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_disclosure_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_disclosure_4', tone: 'warn' },
    ],
  },
  {
    id: 'uae',
    duration: 30,
    scene: {
      type: 'map',
      places: [
        { id: 'abudhabi', location: [54.4, 24.45], side: 'right' },
        { id: 'toronto', location: [-79.4, 43.7], side: 'right' },
        { id: 'cupertino', location: [-122, 37.3], side: 'left' },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'abudhabi', state: 'compromised' },
      { type: 'packet', at: 3.1, duration: 3.4, from: 'abudhabi', to: 'toronto', tone: 'warn' },
      { type: 'state', at: 6.0, target: 'toronto', state: 'scanned' },
      { type: 'packet', at: 7.6, duration: 3.4, from: 'toronto', to: 'cupertino', tone: 'warn' },
      { type: 'state', at: 11.0, target: 'cupertino', state: 'protected' },
      { type: 'impact', at: 1.7 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'zeroclick',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'zc1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'zc2', tone: 'danger' },
      { type: 'line', at: 9.9, key: 'zc3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'whatsapp',
    duration: 38,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_whatsapp_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_whatsapp_2', tone: 'danger' },
      { type: 'line', at: 16.9, key: 'x_whatsapp_3', tone: 'danger' },
      { type: 'line', at: 24.8, key: 'x_whatsapp_4', tone: 'ok' },
    ],
  },
  {
    id: 'court',
    duration: 35,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'ruling', lines: 3 },
        { id: 'verdict', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'ruling', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'verdict', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'dispute',
    duration: 35,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'nsosays', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'amnesty', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'meta', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'unknown', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'gaps',
    duration: 45,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_gaps_1', tone: 'warn' },
      { type: 'line', at: 10.5, key: 'x_gaps_2', tone: 'warn' },
      { type: 'line', at: 19.8, key: 'x_gaps_3', tone: 'warn' },
      { type: 'line', at: 29.1, key: 'x_gaps_4', tone: 'warn' },
    ],
  },
  {
    id: 'timeline',
    duration: 21,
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
      { type: 'state', at: 1.4, target: 'mansoor', state: 'vulnerable' },
      { type: 'state', at: 5.1, target: 'suit', state: 'scanned' },
      { type: 'state', at: 8.8, target: 'ruling', state: 'protected' },
      { type: 'state', at: 12.6, target: 'jury', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 29,
    scene: {
      type: 'defense',
      measures: ['update', 'links', 'restart', 'minimize', 'report', 'law'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'update', state: 'protected' },
      { type: 'state', at: 5.4, target: 'links', state: 'protected' },
      { type: 'state', at: 9.2, target: 'restart', state: 'protected' },
      { type: 'state', at: 12.9, target: 'minimize', state: 'protected' },
      { type: 'state', at: 16.7, target: 'report', state: 'protected' },
      { type: 'state', at: 20.4, target: 'law', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'journalist',
    duration: 38,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_journalist_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_journalist_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_journalist_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_journalist_4', tone: 'ok' },
    ],
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['curiosit', 'updateit', 'clicklessit', 'limitsit'] },
    actions: [
      { type: 'state', at: 1, target: 'curiosit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'updateit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'clicklessit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'limitsit', state: 'protected' },
    ],
    info: { defense: true },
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

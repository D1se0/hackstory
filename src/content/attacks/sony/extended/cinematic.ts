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
    id: 'nov24',
    duration: 24,
    scene: { type: 'card', id: 'nov24', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'wipe',
    duration: 17,
    scene: { type: 'disk', files: 8 },
    actions: [
      { type: 'state', at: 0.0, target: 'boot', state: 'healthy' },
      { type: 'state', at: 3.6, target: 'boot', state: 'compromised' },
      { type: 'state', at: 6.1, target: 'files', state: 'compromised' },
      { type: 'impact', at: 6.1 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'leaks',
    duration: 22,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'pay', lines: 3 },
        { id: 'mail', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'pay', state: 'scanned' },
      { type: 'state', at: 9.4, target: 'mail', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'interview',
    duration: 25,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.7, key: 'demand', tone: 'warn' },
      { type: 'line', at: 4.4, key: 'threat', tone: 'danger' },
      { type: 'line', at: 8.5, key: 'cinemas', tone: 'warn' },
      { type: 'line', at: 12.4, key: 'cancel', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'debate',
    duration: 21,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'obama1', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'obama2', tone: 'ok' },
      { type: 'line', at: 9.4, key: 'online', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'fbi',
    duration: 22,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'basis', lines: 3 },
        { id: 'caveat', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'basis', state: 'scanned' },
      { type: 'state', at: 9.4, target: 'caveat', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'skeptics',
    duration: 22,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'deny', tone: 'warn' },
      { type: 'line', at: 4.7, key: 'righteous', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'doubt', tone: 'warn' },
      { type: 'line', at: 13.2, key: 'insider', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sanctions',
    duration: 25,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'tres', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'basis', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'rgb', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'charges',
    duration: 26,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'complaint', lines: 3 },
        { id: 'status', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'complaint', state: 'scanned' },
      { type: 'state', at: 9.8, target: 'status', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 20,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'hack', date: '2014-11-24' },
        { id: 'cancel', date: '2014-12-17' },
        { id: 'fbi', date: '2014-12-19' },
        { id: 'sanc', date: '2015-01-02' },
        { id: 'charge', date: '2018-09-06' },
      ],
    },
    actions: [
      { type: 'state', at: 1.3, target: 'hack', state: 'compromised' },
      { type: 'state', at: 5.0, target: 'cancel', state: 'vulnerable' },
      { type: 'state', at: 8.7, target: 'fbi', state: 'scanned' },
      { type: 'state', at: 12.3, target: 'sanc', state: 'scanned' },
      { type: 'state', at: 16.0, target: 'charge', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 22,
    scene: {
      type: 'defense',
      measures: ['backup', 'minimize', 'segment', 'plan', 'comms', 'attrib'],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'backup', state: 'protected' },
      { type: 'state', at: 5.0, target: 'minimize', state: 'protected' },
      { type: 'state', at: 8.5, target: 'segment', state: 'protected' },
      { type: 'state', at: 11.9, target: 'plan', state: 'protected' },
      { type: 'state', at: 15.4, target: 'comms', state: 'protected' },
      { type: 'state', at: 18.9, target: 'attrib', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['mini', 'plan', 'commsit', 'proofit'] },
    actions: [
      { type: 'state', at: 1, target: 'mini', state: 'protected' },
      { type: 'state', at: 3.4, target: 'plan', state: 'protected' },
      { type: 'state', at: 5.8, target: 'commsit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'proofit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'days', values: { n: 25 } },
    { id: 'employees', values: { n: 6000 } },
    { id: 'executives', values: { n: 17 } },
    { id: 'years', values: { n: 4 } },
  ],
  lessons: ['personal', 'threat', 'attrib', 'justice'],
  protections: ['backup', 'minimize', 'segment', 'plan', 'comms', 'attrib'],
};

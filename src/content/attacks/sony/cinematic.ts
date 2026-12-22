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
    id: 'nov24',
    duration: 13,
    scene: { type: 'card', id: 'nov24', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'wipe',
    duration: 14,
    scene: { type: 'disk', files: 8 },
    actions: [
      { type: 'state', at: 0, target: 'boot', state: 'healthy' },
      { type: 'state', at: 3, target: 'boot', state: 'compromised' },
      { type: 'state', at: 5, target: 'files', state: 'compromised' },
      { type: 'impact', at: 5 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'leaks',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'pay', lines: 3 },
        { id: 'mail', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'pay', state: 'scanned' },
      { type: 'state', at: 6, target: 'mail', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'interview',
    duration: 17,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'demand', tone: 'warn' },
      { type: 'line', at: 3, key: 'threat', tone: 'danger' },
      { type: 'line', at: 5.8, key: 'cinemas', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'cancel', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'debate',
    duration: 13,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'obama1', tone: 'warn' },
      { type: 'line', at: 3, key: 'obama2', tone: 'ok' },
      { type: 'line', at: 5.8, key: 'online', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'fbi',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'basis', lines: 3 },
        { id: 'caveat', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'basis', state: 'scanned' },
      { type: 'state', at: 6, target: 'caveat', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'skeptics',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'deny', tone: 'warn' },
      { type: 'line', at: 3, key: 'righteous', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'doubt', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'insider', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sanctions',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'tres', tone: 'ok' },
      { type: 'line', at: 3, key: 'basis', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'rgb', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'charges',
    duration: 16,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'complaint', lines: 3 },
        { id: 'status', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'complaint', state: 'scanned' },
      { type: 'state', at: 6, target: 'status', state: 'vulnerable' },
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
        { id: 'hack', date: '2014-11-24' },
        { id: 'cancel', date: '2014-12-17' },
        { id: 'fbi', date: '2014-12-19' },
        { id: 'sanc', date: '2015-01-02' },
        { id: 'charge', date: '2018-09-06' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'hack', state: 'compromised' },
      { type: 'state', at: 3, target: 'cancel', state: 'vulnerable' },
      { type: 'state', at: 5.2, target: 'fbi', state: 'scanned' },
      { type: 'state', at: 7.4, target: 'sanc', state: 'scanned' },
      { type: 'state', at: 9.6, target: 'charge', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['backup', 'minimize', 'segment', 'plan', 'comms', 'attrib'],
    },
    actions: [
      { type: 'state', at: 1, target: 'backup', state: 'protected' },
      { type: 'state', at: 3.2, target: 'minimize', state: 'protected' },
      { type: 'state', at: 5.4, target: 'segment', state: 'protected' },
      { type: 'state', at: 7.6, target: 'plan', state: 'protected' },
      { type: 'state', at: 9.8, target: 'comms', state: 'protected' },
      { type: 'state', at: 12, target: 'attrib', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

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
    id: 'gop',
    duration: 38,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_gop_1', tone: 'danger' },
      { type: 'line', at: 9.1, key: 'x_gop_2', tone: 'danger' },
      { type: 'line', at: 16.9, key: 'x_gop_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_gop_4', tone: 'ok' },
    ],
  },
  {
    id: 'wipe',
    duration: 22,
    scene: { type: 'disk', files: 8 },
    actions: [
      { type: 'state', at: 0.0, target: 'boot', state: 'healthy' },
      { type: 'state', at: 4.7, target: 'boot', state: 'compromised' },
      { type: 'state', at: 7.9, target: 'files', state: 'compromised' },
      { type: 'impact', at: 7.9 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'drip',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_drip_1', tone: 'danger' },
      { type: 'line', at: 9.1, key: 'x_drip_2', tone: 'danger' },
      { type: 'line', at: 16.9, key: 'x_drip_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_drip_4', tone: 'warn' },
    ],
  },
  {
    id: 'leaks',
    duration: 31,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'pay', lines: 3 },
        { id: 'mail', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'pay', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'mail', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'interview',
    duration: 32,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'demand', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'threat', tone: 'danger' },
      { type: 'line', at: 9.9, key: 'cinemas', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'cancel', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'threats',
    duration: 41,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_threats_1', tone: 'warn' },
      { type: 'line', at: 9.7, key: 'x_threats_2', tone: 'danger' },
      { type: 'line', at: 18.1, key: 'x_threats_3', tone: 'warn' },
      { type: 'line', at: 26.6, key: 'x_threats_4', tone: 'danger' },
    ],
  },
  {
    id: 'debate',
    duration: 27,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'obama1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'obama2', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'online', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'obama',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_obama_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_obama_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_obama_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_obama_4', tone: 'ok' },
    ],
  },
  {
    id: 'fbi',
    duration: 29,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'basis', lines: 3 },
        { id: 'caveat', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'basis', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'caveat', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'threelinks',
    duration: 40,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_threelinks_1', tone: 'ok' },
      { type: 'line', at: 9.5, key: 'x_threelinks_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_threelinks_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_threelinks_4', tone: 'warn' },
    ],
  },
  {
    id: 'skeptics',
    duration: 28,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'deny', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'righteous', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'doubt', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'insider', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'doubters',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_doubters_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_doubters_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_doubters_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_doubters_4', tone: 'warn' },
    ],
  },
  {
    id: 'sanctions',
    duration: 31,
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
    id: 'treasury',
    duration: 38,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_treasury_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_treasury_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_treasury_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_treasury_4', tone: 'ok' },
    ],
  },
  {
    id: 'charges',
    duration: 34,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'complaint', lines: 3 },
        { id: 'status', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'complaint', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'status', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'indictment',
    duration: 42,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_indictment_1', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'x_indictment_2', tone: 'warn' },
      { type: 'line', at: 18.6, key: 'x_indictment_3', tone: 'warn' },
      { type: 'line', at: 27.2, key: 'x_indictment_4', tone: 'ok' },
    ],
  },
  {
    id: 'timeline',
    duration: 26,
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
      { type: 'state', at: 1.4, target: 'hack', state: 'compromised' },
      { type: 'state', at: 5.1, target: 'cancel', state: 'vulnerable' },
      { type: 'state', at: 8.8, target: 'fbi', state: 'scanned' },
      { type: 'state', at: 12.6, target: 'sanc', state: 'scanned' },
      { type: 'state', at: 16.3, target: 'charge', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'unreadsony',
    duration: 40,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_unreadsony_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_unreadsony_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_unreadsony_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_unreadsony_4', tone: 'ok' },
    ],
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['backup', 'minimize', 'segment', 'plan', 'comms', 'attrib'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'backup', state: 'protected' },
      { type: 'state', at: 5.4, target: 'minimize', state: 'protected' },
      { type: 'state', at: 9.2, target: 'segment', state: 'protected' },
      { type: 'state', at: 12.9, target: 'plan', state: 'protected' },
      { type: 'state', at: 16.7, target: 'comms', state: 'protected' },
      { type: 'state', at: 20.4, target: 'attrib', state: 'protected' },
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

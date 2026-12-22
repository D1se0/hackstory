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
    id: 'detect',
    duration: 23,
    scene: { type: 'card', id: 'detect', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'lure',
    duration: 21,
    scene: { type: 'flow', stages: ['lure', 'install', 'access'] },
    actions: [
      { type: 'state', at: 1.5, target: 'lure', state: 'scanned' },
      { type: 'packet', at: 2.7, duration: 2.4, from: 'lure', to: 'install', tone: 'warn' },
      { type: 'state', at: 5.1, target: 'install', state: 'vulnerable' },
      { type: 'packet', at: 6.6, duration: 2.4, from: 'install', to: 'access', tone: 'danger' },
      { type: 'state', at: 9.0, target: 'access', state: 'compromised' },
      { type: 'impact', at: 9.0 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'gmail',
    duration: 24,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'goal', lines: 3 },
        { id: 'result', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'goal', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'result', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'count',
    duration: 18,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'google', lines: 3 },
        { id: 'experts', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'google', state: 'scanned' },
      { type: 'state', at: 8.3, target: 'experts', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'adobe',
    duration: 28,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'adobe1', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'adobe2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'adobe3', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'advisory',
    duration: 24,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'msadv', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'msref', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'mslimited', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'msname', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'decision',
    duration: 21,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'censor', tone: 'warn' },
      { type: 'line', at: 4.5, key: 'shut', tone: 'danger' },
      { type: 'line', at: 8.7, key: 'execs', tone: 'ok' },
      { type: 'line', at: 12.6, key: 'wh', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 21,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'orig', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'unclear', tone: 'warn' },
      { type: 'line', at: 9.4, key: 'nogov', tone: 'ok' },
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
        { id: 'detect', date: '2009-12-15' },
        { id: 'adobe', date: '2010-01-02' },
        { id: 'google', date: '2010-01-12' },
        { id: 'ms', date: '2010-01-14' },
      ],
    },
    actions: [
      { type: 'state', at: 1.3, target: 'detect', state: 'scanned' },
      { type: 'state', at: 5.0, target: 'adobe', state: 'scanned' },
      { type: 'state', at: 8.7, target: 'google', state: 'compromised' },
      { type: 'state', at: 12.3, target: 'ms', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 21,
    scene: { type: 'defense', measures: ['mfa', 'patch', 'training', 'segment', 'share', 'plan'] },
    actions: [
      { type: 'state', at: 1.5, target: 'mfa', state: 'protected' },
      { type: 'state', at: 4.8, target: 'patch', state: 'protected' },
      { type: 'state', at: 8.1, target: 'training', state: 'protected' },
      { type: 'state', at: 11.4, target: 'segment', state: 'protected' },
      { type: 'state', at: 14.7, target: 'share', state: 'protected' },
      { type: 'state', at: 18.0, target: 'plan', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'others',
    duration: 28,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'msmail', tone: 'ok' },
      { type: 'line', at: 6, key: 'yahoo', tone: 'ok' },
      { type: 'line', at: 11, key: 'nolink', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'ghostnet',
    duration: 28,
    scene: { type: 'card', id: 'ghostnet', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['personit', 'shareit', 'cautionit', 'leadit'] },
    actions: [
      { type: 'state', at: 1, target: 'personit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'shareit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'cautionit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'leadit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'google', values: { n: 20 } },
    { id: 'experts', values: { n: 34 } },
    { id: 'weeks', values: { n: 4 } },
    { id: 'days', values: { n: 2 } },
  ],
  lessons: ['targeted', 'count', 'attrib', 'decision'],
  protections: ['mfa', 'patch', 'training', 'segment', 'share', 'plan'],
};

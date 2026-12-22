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
    id: 'detect',
    duration: 13,
    scene: { type: 'card', id: 'detect', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'lure',
    duration: 14,
    scene: { type: 'flow', stages: ['lure', 'install', 'access'] },
    actions: [
      { type: 'state', at: 1, target: 'lure', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'lure', to: 'install', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'install', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'install', to: 'access', tone: 'danger' },
      { type: 'state', at: 6, target: 'access', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'gmail',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'goal', lines: 3 },
        { id: 'result', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'goal', state: 'scanned' },
      { type: 'state', at: 6, target: 'result', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'count',
    duration: 13,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'google', lines: 3 },
        { id: 'experts', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'google', state: 'scanned' },
      { type: 'state', at: 6, target: 'experts', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'adobe',
    duration: 13,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'adobe1', tone: 'ok' },
      { type: 'line', at: 3, key: 'adobe2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'adobe3', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'advisory',
    duration: 14,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'msadv', tone: 'warn' },
      { type: 'line', at: 3, key: 'msref', tone: 'ok' },
      { type: 'line', at: 5.8, key: 'mslimited', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'msname', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'decision',
    duration: 14,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'censor', tone: 'warn' },
      { type: 'line', at: 3, key: 'shut', tone: 'danger' },
      { type: 'line', at: 5.8, key: 'execs', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'wh', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 13,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'orig', tone: 'warn' },
      { type: 'line', at: 3, key: 'unclear', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'nogov', tone: 'ok' },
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
        { id: 'detect', date: '2009-12-15' },
        { id: 'adobe', date: '2010-01-02' },
        { id: 'google', date: '2010-01-12' },
        { id: 'ms', date: '2010-01-14' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'detect', state: 'scanned' },
      { type: 'state', at: 3, target: 'adobe', state: 'scanned' },
      { type: 'state', at: 5.2, target: 'google', state: 'compromised' },
      { type: 'state', at: 7.4, target: 'ms', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: { type: 'defense', measures: ['mfa', 'patch', 'training', 'segment', 'share', 'plan'] },
    actions: [
      { type: 'state', at: 1, target: 'mfa', state: 'protected' },
      { type: 'state', at: 3.2, target: 'patch', state: 'protected' },
      { type: 'state', at: 5.4, target: 'training', state: 'protected' },
      { type: 'state', at: 7.6, target: 'segment', state: 'protected' },
      { type: 'state', at: 9.8, target: 'share', state: 'protected' },
      { type: 'state', at: 12, target: 'plan', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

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
    id: 'targeted',
    duration: 41,
    scene: { type: 'card', id: 'targeted', style: 'quote' },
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
    id: 'wording',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_wording_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_wording_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_wording_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_wording_4', tone: 'warn' },
    ],
  },
  {
    id: 'lure',
    duration: 30,
    scene: { type: 'flow', stages: ['lure', 'install', 'access'] },
    actions: [
      { type: 'state', at: 1.7, target: 'lure', state: 'scanned' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'lure', to: 'install', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'install', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'install', to: 'access', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'access', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'gmail',
    duration: 30,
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
    id: 'activists',
    duration: 38,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_activists_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_activists_2', tone: 'danger' },
      { type: 'line', at: 16.9, key: 'x_activists_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_activists_4', tone: 'ok' },
    ],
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
    id: 'twentyvs34',
    duration: 37,
    scene: { type: 'card', id: 'twentyvs34', style: 'number' },
    actions: [],
  },
  {
    id: 'adobe',
    duration: 34,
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
    id: 'adobeknew',
    duration: 35,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_adobeknew_1', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'x_adobeknew_2', tone: 'warn' },
      { type: 'line', at: 15.7, key: 'x_adobeknew_3', tone: 'danger' },
      { type: 'line', at: 22.9, key: 'x_adobeknew_4', tone: 'ok' },
    ],
  },
  {
    id: 'advisory',
    duration: 31,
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
    id: 'ie',
    duration: 42,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_ie_1', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'x_ie_2', tone: 'ok' },
      { type: 'line', at: 18.6, key: 'x_ie_3', tone: 'warn' },
      { type: 'line', at: 27.2, key: 'x_ie_4', tone: 'ok' },
    ],
  },
  {
    id: 'decision',
    duration: 28,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'censor', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'shut', tone: 'danger' },
      { type: 'line', at: 9.9, key: 'execs', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'wh', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'googlecn',
    duration: 39,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_googlecn_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_googlecn_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_googlecn_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_googlecn_4', tone: 'ok' },
    ],
  },
  {
    id: 'attrib',
    duration: 27,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'orig', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'unclear', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'nogov', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'villeneuve',
    duration: 40,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_villeneuve_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_villeneuve_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_villeneuve_3', tone: 'ok' },
      { type: 'line', at: 26.0, key: 'x_villeneuve_4', tone: 'ok' },
    ],
  },
  {
    id: 'timeline',
    duration: 26,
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
      { type: 'state', at: 1.4, target: 'detect', state: 'scanned' },
      { type: 'state', at: 5.1, target: 'adobe', state: 'scanned' },
      { type: 'state', at: 8.8, target: 'google', state: 'compromised' },
      { type: 'state', at: 12.6, target: 'ms', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'gaps',
    duration: 41,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_gaps_1', tone: 'warn' },
      { type: 'line', at: 9.7, key: 'x_gaps_2', tone: 'warn' },
      { type: 'line', at: 18.1, key: 'x_gaps_3', tone: 'warn' },
      { type: 'line', at: 26.6, key: 'x_gaps_4', tone: 'warn' },
    ],
  },
  {
    id: 'defense',
    duration: 27,
    scene: { type: 'defense', measures: ['mfa', 'patch', 'training', 'segment', 'share', 'plan'] },
    actions: [
      { type: 'state', at: 1.7, target: 'mfa', state: 'protected' },
      { type: 'state', at: 5.4, target: 'patch', state: 'protected' },
      { type: 'state', at: 9.2, target: 'training', state: 'protected' },
      { type: 'state', at: 12.9, target: 'segment', state: 'protected' },
      { type: 'state', at: 16.7, target: 'share', state: 'protected' },
      { type: 'state', at: 20.4, target: 'plan', state: 'protected' },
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

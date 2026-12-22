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
    id: 'wiperwhat',
    duration: 40,
    scene: { type: 'card', id: 'wiperwhat', style: 'quote' },
    actions: [],
  },
  {
    id: 'aug15',
    duration: 24,
    scene: { type: 'card', id: 'aug15', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'announce',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'claim', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'pastebin', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'motive', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'wipe',
    duration: 28,
    scene: { type: 'disk', files: 8 },
    actions: [
      { type: 'state', at: 0.0, target: 'boot', state: 'healthy' },
      { type: 'state', at: 5.1, target: 'boot', state: 'compromised' },
      { type: 'state', at: 8.5, target: 'files', state: 'compromised' },
      { type: 'impact', at: 8.5 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'flag',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_flag_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_flag_2', tone: 'danger' },
      { type: 'line', at: 16.9, key: 'x_flag_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_flag_4', tone: 'ok' },
    ],
  },
  {
    id: 'scale',
    duration: 17,
    scene: { type: 'card', id: 'scale', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'threecounts',
    duration: 37,
    scene: { type: 'card', id: 'threecounts', style: 'number' },
    actions: [],
  },
  {
    id: 'offline',
    duration: 26,
    scene: {
      type: 'network',
      nodes: [
        { id: 'office1', kind: 'pc', x: 6, y: 8 },
        { id: 'office2', kind: 'pc', x: 6, y: 32 },
        { id: 'office3', kind: 'pc', x: 6, y: 56 },
        { id: 'corp', kind: 'router', x: 50, y: 32 },
        { id: 'plant', kind: 'server', x: 92, y: 58 },
      ],
      links: [
        ['office1', 'corp'],
        ['office2', 'corp'],
        ['office3', 'corp'],
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'office1', state: 'compromised' },
      { type: 'state', at: 1.7, target: 'office2', state: 'compromised' },
      { type: 'state', at: 2.5, target: 'office3', state: 'compromised' },
      { type: 'state', at: 6.0, target: 'corp', state: 'compromised' },
      { type: 'state', at: 8.5, target: 'plant', state: 'protected' },
      { type: 'impact', at: 6.0 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'silence',
    duration: 38,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_silence_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_silence_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_silence_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_silence_4', tone: 'ok' },
    ],
  },
  {
    id: 'restore',
    duration: 31,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'clean', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'restored', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'nodata', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'twelvedays',
    duration: 37,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_twelvedays_1', tone: 'danger' },
      { type: 'line', at: 8.8, key: 'x_twelvedays_2', tone: 'warn' },
      { type: 'line', at: 16.5, key: 'x_twelvedays_3', tone: 'ok' },
      { type: 'line', at: 24.1, key: 'x_twelvedays_4', tone: 'warn' },
    ],
  },
  {
    id: 'rasgas',
    duration: 28,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'ras1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'ras2', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'insider',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'claim', lines: 3 },
        { id: 'unknown', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'claim', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'unknown', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 25,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'intel', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'noevid', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'wiper', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'names', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'usintel',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_usintel_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_usintel_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_usintel_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_usintel_4', tone: 'ok' },
    ],
  },
  {
    id: 'shamoon2',
    duration: 29,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'nov', lines: 3 },
        { id: 'creds', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'nov', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'creds', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'second',
    duration: 44,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_second_1', tone: 'danger' },
      { type: 'line', at: 10.3, key: 'x_second_2', tone: 'danger' },
      { type: 'line', at: 19.4, key: 'x_second_3', tone: 'warn' },
      { type: 'line', at: 28.5, key: 'x_second_4', tone: 'warn' },
    ],
  },
  {
    id: 'timeline',
    duration: 32,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'attack', date: '2012-08-15' },
        { id: 'confirm', date: '2012-08-27' },
        { id: 'sh2a', date: '2016-11-17' },
        { id: 'sh2b', date: '2016-11-29' },
        { id: 'unit42', date: '2017-01-09' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'attack', state: 'compromised' },
      { type: 'state', at: 5.1, target: 'confirm', state: 'scanned' },
      { type: 'state', at: 8.8, target: 'sh2a', state: 'compromised' },
      { type: 'state', at: 12.6, target: 'sh2b', state: 'compromised' },
      { type: 'state', at: 16.3, target: 'unit42', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'unreadsh',
    duration: 41,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_unreadsh_1', tone: 'warn' },
      { type: 'line', at: 9.7, key: 'x_unreadsh_2', tone: 'warn' },
      { type: 'line', at: 18.1, key: 'x_unreadsh_3', tone: 'warn' },
      { type: 'line', at: 26.6, key: 'x_unreadsh_4', tone: 'warn' },
    ],
  },
  {
    id: 'defense',
    duration: 32,
    scene: {
      type: 'defense',
      measures: ['backup', 'segment', 'privileges', 'monitor', 'restore', 'plan'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'backup', state: 'protected' },
      { type: 'state', at: 5.4, target: 'segment', state: 'protected' },
      { type: 'state', at: 9.2, target: 'privileges', state: 'protected' },
      { type: 'state', at: 12.9, target: 'monitor', state: 'protected' },
      { type: 'state', at: 16.7, target: 'restore', state: 'protected' },
      { type: 'state', at: 20.4, target: 'plan', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'claim',
    duration: 28,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cover', lines: 3 },
        { id: 'proof', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'cover', state: 'scanned' },
      { type: 'state', at: 7, target: 'proof', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['backupit', 'splitit', 'adminit', 'restoreit'] },
    actions: [
      { type: 'state', at: 1, target: 'backupit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'splitit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'adminit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'restoreit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'computers', values: { n: 30000 } },
    { id: 'days', values: { n: 12 } },
    { id: 'years', values: { n: 4 } },
    { id: 'orgs', values: { n: 2 } },
  ],
  lessons: ['wiper', 'segment', 'recover', 'attrib'],
  protections: ['backup', 'segment', 'privileges', 'monitor', 'restore', 'plan'],
};

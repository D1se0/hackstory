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
    id: 'aug15',
    duration: 24,
    scene: { type: 'card', id: 'aug15', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'announce',
    duration: 23,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'claim', tone: 'warn' },
      { type: 'line', at: 4.9, key: 'pastebin', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'motive', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'wipe',
    duration: 20,
    scene: { type: 'disk', files: 8 },
    actions: [
      { type: 'state', at: 0.0, target: 'boot', state: 'healthy' },
      { type: 'state', at: 4.3, target: 'boot', state: 'compromised' },
      { type: 'state', at: 7.1, target: 'files', state: 'compromised' },
      { type: 'impact', at: 7.1 },
    ],
    note: true,
    info: { technical: true, defense: true },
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
    id: 'offline',
    duration: 20,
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
      { type: 'state', at: 0.7, target: 'office1', state: 'compromised' },
      { type: 'state', at: 1.4, target: 'office2', state: 'compromised' },
      { type: 'state', at: 2.1, target: 'office3', state: 'compromised' },
      { type: 'state', at: 5.0, target: 'corp', state: 'compromised' },
      { type: 'state', at: 7.1, target: 'plant', state: 'protected' },
      { type: 'impact', at: 5.0 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'restore',
    duration: 24,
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
    id: 'rasgas',
    duration: 20,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'ras1', tone: 'warn' },
      { type: 'line', at: 5.0, key: 'ras2', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'insider',
    duration: 22,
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
    duration: 20,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.7, key: 'intel', tone: 'warn' },
      { type: 'line', at: 4.3, key: 'noevid', tone: 'warn' },
      { type: 'line', at: 8.3, key: 'wiper', tone: 'ok' },
      { type: 'line', at: 12.0, key: 'names', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shamoon2',
    duration: 23,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'nov', lines: 3 },
        { id: 'creds', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'nov', state: 'scanned' },
      { type: 'state', at: 8.6, target: 'creds', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 24,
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
    id: 'defense',
    duration: 24,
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

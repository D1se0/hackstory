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
    id: 'aug15',
    duration: 14,
    scene: { type: 'card', id: 'aug15', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'announce',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'claim', tone: 'warn' },
      { type: 'line', at: 3, key: 'pastebin', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'motive', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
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
    id: 'scale',
    duration: 13,
    scene: { type: 'card', id: 'scale', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'offline',
    duration: 14,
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
      { type: 'state', at: 0.5, target: 'office1', state: 'compromised' },
      { type: 'state', at: 1, target: 'office2', state: 'compromised' },
      { type: 'state', at: 1.5, target: 'office3', state: 'compromised' },
      { type: 'state', at: 3.5, target: 'corp', state: 'compromised' },
      { type: 'state', at: 5, target: 'plant', state: 'protected' },
      { type: 'impact', at: 3.5 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'restore',
    duration: 14,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'clean', tone: 'ok' },
      { type: 'line', at: 3, key: 'restored', tone: 'ok' },
      { type: 'line', at: 5.8, key: 'nodata', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'rasgas',
    duration: 12,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'ras1', tone: 'warn' },
      { type: 'line', at: 3, key: 'ras2', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'insider',
    duration: 13,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'claim', lines: 3 },
        { id: 'unknown', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'claim', state: 'scanned' },
      { type: 'state', at: 6, target: 'unknown', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 14,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'intel', tone: 'warn' },
      { type: 'line', at: 3, key: 'noevid', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'wiper', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'names', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shamoon2',
    duration: 16,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'nov', lines: 3 },
        { id: 'creds', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'nov', state: 'scanned' },
      { type: 'state', at: 6, target: 'creds', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 13,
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
      { type: 'state', at: 0.8, target: 'attack', state: 'compromised' },
      { type: 'state', at: 3, target: 'confirm', state: 'scanned' },
      { type: 'state', at: 5.2, target: 'sh2a', state: 'compromised' },
      { type: 'state', at: 7.4, target: 'sh2b', state: 'compromised' },
      { type: 'state', at: 9.6, target: 'unit42', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['backup', 'segment', 'privileges', 'monitor', 'restore', 'plan'],
    },
    actions: [
      { type: 'state', at: 1, target: 'backup', state: 'protected' },
      { type: 'state', at: 3.2, target: 'segment', state: 'protected' },
      { type: 'state', at: 5.4, target: 'privileges', state: 'protected' },
      { type: 'state', at: 7.6, target: 'monitor', state: 'protected' },
      { type: 'state', at: 9.8, target: 'restore', state: 'protected' },
      { type: 'state', at: 12, target: 'plan', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

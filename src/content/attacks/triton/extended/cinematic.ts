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
    id: 'sis',
    duration: 29,
    scene: { type: 'layers', layers: ['process', 'control', 'safety', 'physical'] },
    actions: [
      { type: 'state', at: 1.7, target: 'process', state: 'healthy' },
      { type: 'state', at: 5.1, target: 'control', state: 'healthy' },
      { type: 'state', at: 8.5, target: 'safety', state: 'protected' },
      { type: 'state', at: 11.9, target: 'physical', state: 'protected' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'shutdown',
    duration: 22,
    scene: { type: 'card', id: 'shutdown', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'victim',
    duration: 24,
    scene: { type: 'map', places: [{ id: 'gulf', location: [47, 25], side: 'right' }] },
    camera: [
      { at: 0, zoom: 1 },
      { at: 8, focus: 'gulf', zoom: 3.4 },
    ],
    actions: [
      { type: 'state', at: 3.4, target: 'gulf', state: 'compromised' },
      { type: 'impact', at: 3.4 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'access',
    duration: 25,
    scene: { type: 'flow', stages: ['corp', 'workstation', 'sis'] },
    actions: [
      { type: 'state', at: 1.7, target: 'corp', state: 'compromised' },
      { type: 'packet', at: 3.0, duration: 3.0, from: 'corp', to: 'workstation', tone: 'warn' },
      { type: 'state', at: 6.0, target: 'workstation', state: 'compromised' },
      { type: 'packet', at: 7.7, duration: 3.0, from: 'workstation', to: 'sis', tone: 'danger' },
      { type: 'state', at: 11.0, target: 'sis', state: 'vulnerable' },
      { type: 'impact', at: 11.0 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'framework',
    duration: 23,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'tool', lines: 3 },
        { id: 'goal', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'tool', state: 'vulnerable' },
      { type: 'state', at: 9.9, target: 'goal', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'mistake',
    duration: 25,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'err1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'err2', tone: 'danger' },
      { type: 'line', at: 9.9, key: 'err3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'alert',
    duration: 19,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'june', date: '2017-06-01' },
        { id: 'august', date: '2017-08-01' },
        { id: 'dec', date: '2017-12-14' },
        { id: 'second', date: '2019-04-10' },
      ],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'june', state: 'compromised' },
      { type: 'state', at: 4.4, target: 'august', state: 'compromised' },
      { type: 'state', at: 7.6, target: 'dec', state: 'scanned' },
      { type: 'state', at: 10.8, target: 'second', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 28,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.7, key: 'none', tone: 'ok' },
      { type: 'line', at: 4.4, key: 'inst', tone: 'warn' },
      { type: 'line', at: 8.5, key: 'indict', tone: 'warn' },
      { type: 'line', at: 12.4, key: 'unproven', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'keyswitch',
    duration: 20,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'keys', lines: 3 },
        { id: 'segment', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'keys', state: 'protected' },
      { type: 'state', at: 8.6, target: 'segment', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 21,
    scene: {
      type: 'defense',
      measures: ['segregate', 'key', 'workstation', 'monitor', 'mfa', 'share'],
    },
    actions: [
      { type: 'state', at: 1.5, target: 'segregate', state: 'protected' },
      { type: 'state', at: 4.8, target: 'key', state: 'protected' },
      { type: 'state', at: 8.1, target: 'workstation', state: 'protected' },
      { type: 'state', at: 11.4, target: 'monitor', state: 'protected' },
      { type: 'state', at: 14.7, target: 'mfa', state: 'protected' },
      { type: 'state', at: 18.0, target: 'share', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['barrierit', 'mistakeit', 'unnamedit', 'chargeit'] },
    actions: [
      { type: 'state', at: 1, target: 'barrierit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'mistakeit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'unnamedit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'chargeit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'months', values: { n: 2 } },
    { id: 'since', values: { n: 2014 } },
    { id: 'second', values: { n: 2 } },
    { id: 'rewards', values: { n: 10 } },
  ],
  lessons: ['barrier', 'mistake', 'unnamed', 'charge'],
  protections: ['segregate', 'key', 'workstation', 'monitor', 'mfa', 'share'],
};

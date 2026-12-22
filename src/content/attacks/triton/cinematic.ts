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
    id: 'sis',
    duration: 17,
    scene: { type: 'layers', layers: ['process', 'control', 'safety', 'physical'] },
    actions: [
      { type: 'state', at: 1, target: 'process', state: 'healthy' },
      { type: 'state', at: 3, target: 'control', state: 'healthy' },
      { type: 'state', at: 5, target: 'safety', state: 'protected' },
      { type: 'state', at: 7, target: 'physical', state: 'protected' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'shutdown',
    duration: 15,
    scene: { type: 'card', id: 'shutdown', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'victim',
    duration: 14,
    scene: { type: 'map', places: [{ id: 'gulf', location: [47, 25], side: 'right' }] },
    camera: [
      { at: 0, zoom: 1 },
      { at: 8, focus: 'gulf', zoom: 3.4 },
    ],
    actions: [
      { type: 'state', at: 2, target: 'gulf', state: 'compromised' },
      { type: 'impact', at: 2 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'access',
    duration: 15,
    scene: { type: 'flow', stages: ['corp', 'workstation', 'sis'] },
    actions: [
      { type: 'state', at: 1, target: 'corp', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.8, from: 'corp', to: 'workstation', tone: 'warn' },
      { type: 'state', at: 3.6, target: 'workstation', state: 'compromised' },
      { type: 'packet', at: 4.6, duration: 1.8, from: 'workstation', to: 'sis', tone: 'danger' },
      { type: 'state', at: 6.6, target: 'sis', state: 'vulnerable' },
      { type: 'impact', at: 6.6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'framework',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'tool', lines: 3 },
        { id: 'goal', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'tool', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'goal', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'mistake',
    duration: 14,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'err1', tone: 'warn' },
      { type: 'line', at: 3, key: 'err2', tone: 'danger' },
      { type: 'line', at: 5.8, key: 'err3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'alert',
    duration: 13,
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
      { type: 'state', at: 0.8, target: 'june', state: 'compromised' },
      { type: 'state', at: 3, target: 'august', state: 'compromised' },
      { type: 'state', at: 5.2, target: 'dec', state: 'scanned' },
      { type: 'state', at: 7.4, target: 'second', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 19,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'none', tone: 'ok' },
      { type: 'line', at: 3, key: 'inst', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'indict', tone: 'warn' },
      { type: 'line', at: 8.4, key: 'unproven', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'keyswitch',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'keys', lines: 3 },
        { id: 'segment', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'keys', state: 'protected' },
      { type: 'state', at: 6, target: 'segment', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['segregate', 'key', 'workstation', 'monitor', 'mfa', 'share'],
    },
    actions: [
      { type: 'state', at: 1, target: 'segregate', state: 'protected' },
      { type: 'state', at: 3.2, target: 'key', state: 'protected' },
      { type: 'state', at: 5.4, target: 'workstation', state: 'protected' },
      { type: 'state', at: 7.6, target: 'monitor', state: 'protected' },
      { type: 'state', at: 9.8, target: 'mfa', state: 'protected' },
      { type: 'state', at: 12, target: 'share', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

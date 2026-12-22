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
    id: 'plant',
    duration: 40,
    scene: { type: 'card', id: 'plant', style: 'quote' },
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
    id: 'whosafe',
    duration: 40,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_whosafe_1', tone: 'ok' },
      { type: 'line', at: 9.5, key: 'x_whosafe_2', tone: 'ok' },
      { type: 'line', at: 17.7, key: 'x_whosafe_3', tone: 'ok' },
      { type: 'line', at: 26.0, key: 'x_whosafe_4', tone: 'warn' },
    ],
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
    id: 'victim2',
    duration: 24,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_victim2_1', tone: 'warn' },
      { type: 'line', at: 6.2, key: 'x_victim2_2', tone: 'warn' },
      { type: 'line', at: 11.1, key: 'x_victim2_3', tone: 'ok' },
      { type: 'line', at: 16.1, key: 'x_victim2_4', tone: 'ok' },
    ],
  },
  {
    id: 'access',
    duration: 32,
    scene: { type: 'flow', stages: ['corp', 'workstation', 'sis'] },
    actions: [
      { type: 'state', at: 1.7, target: 'corp', state: 'compromised' },
      { type: 'packet', at: 3.1, duration: 3.1, from: 'corp', to: 'workstation', tone: 'warn' },
      { type: 'state', at: 6.1, target: 'workstation', state: 'compromised' },
      { type: 'packet', at: 7.8, duration: 3.1, from: 'workstation', to: 'sis', tone: 'danger' },
      { type: 'state', at: 11.2, target: 'sis', state: 'vulnerable' },
      { type: 'impact', at: 11.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'framework',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'tool', lines: 3 },
        { id: 'goal', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'tool', state: 'vulnerable' },
      { type: 'state', at: 10.2, target: 'goal', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'names',
    duration: 38,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_names_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_names_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_names_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_names_4', tone: 'ok' },
    ],
  },
  {
    id: 'mistake',
    duration: 31,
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
    id: 'moderate',
    duration: 40,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_moderate_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_moderate_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_moderate_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_moderate_4', tone: 'ok' },
    ],
  },
  {
    id: 'alert',
    duration: 26,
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
      { type: 'state', at: 1.4, target: 'june', state: 'compromised' },
      { type: 'state', at: 5.1, target: 'august', state: 'compromised' },
      { type: 'state', at: 8.8, target: 'dec', state: 'scanned' },
      { type: 'state', at: 12.6, target: 'second', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'second',
    duration: 38,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_second_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_second_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_second_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_second_4', tone: 'warn' },
    ],
  },
  {
    id: 'attrib',
    duration: 35,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'none', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'inst', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'indict', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'unproven', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'indict',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_indict_1', tone: 'ok' },
      { type: 'line', at: 10.3, key: 'x_indict_2', tone: 'warn' },
      { type: 'line', at: 19.4, key: 'x_indict_3', tone: 'warn' },
      { type: 'line', at: 28.5, key: 'x_indict_4', tone: 'ok' },
    ],
  },
  {
    id: 'keyswitch',
    duration: 28,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'keys', lines: 3 },
        { id: 'segment', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'keys', state: 'protected' },
      { type: 'state', at: 10.2, target: 'segment', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'keys',
    duration: 39,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_keys_1', tone: 'ok' },
      { type: 'line', at: 9.3, key: 'x_keys_2', tone: 'ok' },
      { type: 'line', at: 17.3, key: 'x_keys_3', tone: 'ok' },
      { type: 'line', at: 25.4, key: 'x_keys_4', tone: 'ok' },
    ],
  },
  {
    id: 'defense',
    duration: 29,
    scene: {
      type: 'defense',
      measures: ['segregate', 'key', 'workstation', 'monitor', 'mfa', 'share'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'segregate', state: 'protected' },
      { type: 'state', at: 5.4, target: 'key', state: 'protected' },
      { type: 'state', at: 9.2, target: 'workstation', state: 'protected' },
      { type: 'state', at: 12.9, target: 'monitor', state: 'protected' },
      { type: 'state', at: 16.7, target: 'mfa', state: 'protected' },
      { type: 'state', at: 20.4, target: 'share', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'measures',
    duration: 39,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_measures_1', tone: 'ok' },
      { type: 'line', at: 9.3, key: 'x_measures_2', tone: 'ok' },
      { type: 'line', at: 17.3, key: 'x_measures_3', tone: 'ok' },
      { type: 'line', at: 25.4, key: 'x_measures_4', tone: 'ok' },
    ],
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

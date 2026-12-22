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
    id: 'cloud',
    duration: 24,
    scene: { type: 'layers', layers: ['bank', 'cloud', 'config', 'data'] },
    actions: [
      { type: 'state', at: 1.6, target: 'bank', state: 'healthy' },
      { type: 'state', at: 4.8, target: 'cloud', state: 'healthy' },
      { type: 'state', at: 8.0, target: 'config', state: 'vulnerable' },
      { type: 'state', at: 11.2, target: 'data', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'announce',
    duration: 27,
    scene: { type: 'card', id: 'announce', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'data',
    duration: 23,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'common', lines: 3 },
        { id: 'sensitive', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.5, target: 'common', state: 'vulnerable' },
      { type: 'state', at: 9.2, target: 'sensitive', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'tip',
    duration: 24,
    scene: { type: 'terminal', skin: 'chat' },
    actions: [
      { type: 'line', at: 0.8, key: 'tip1', tone: 'ok' },
      { type: 'line', at: 5.1, key: 'tip2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'tip3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'config',
    duration: 25,
    scene: { type: 'flow', stages: ['tool', 'misconfig', 'data'] },
    actions: [
      { type: 'state', at: 1.6, target: 'tool', state: 'scanned' },
      { type: 'packet', at: 2.8, duration: 2.5, from: 'tool', to: 'misconfig', tone: 'warn' },
      { type: 'state', at: 5.3, target: 'misconfig', state: 'vulnerable' },
      { type: 'packet', at: 6.9, duration: 2.5, from: 'misconfig', to: 'data', tone: 'danger' },
      { type: 'state', at: 9.4, target: 'data', state: 'compromised' },
      { type: 'impact', at: 9.4 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'motive',
    duration: 24,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'crypto', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'nofin', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'notpub', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'arrest',
    duration: 31,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'charged', lines: 3 },
        { id: 'verdict', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'charged', state: 'scanned' },
      { type: 'state', at: 9.3, target: 'verdict', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'fine',
    duration: 24,
    scene: { type: 'card', id: 'fine', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'later',
    duration: 22,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'july', date: '2019-07-29' },
        { id: 'occ', date: '2020-08-06' },
        { id: 'jury', date: '2022-06-01' },
        { id: 'end', date: '2022-08-31' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'july', state: 'compromised' },
      { type: 'state', at: 5.1, target: 'occ', state: 'scanned' },
      { type: 'state', at: 8.8, target: 'jury', state: 'scanned' },
      { type: 'state', at: 12.5, target: 'end', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 22,
    scene: {
      type: 'defense',
      measures: ['risk', 'config', 'least', 'minimize', 'report', 'audit'],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'risk', state: 'protected' },
      { type: 'state', at: 5.0, target: 'config', state: 'protected' },
      { type: 'state', at: 8.5, target: 'least', state: 'protected' },
      { type: 'state', at: 11.9, target: 'minimize', state: 'protected' },
      { type: 'state', at: 15.4, target: 'report', state: 'protected' },
      { type: 'state', at: 18.9, target: 'audit', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['cloudit', 'configit', 'tipit', 'boardit'] },
    actions: [
      { type: 'state', at: 1, target: 'cloudit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'configit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'tipit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'boardit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'people', values: { n: 106 } },
    { id: 'ssn', values: { n: 140000 } },
    { id: 'fine', values: { n: 80 } },
    { id: 'class', values: { n: 190 } },
  ],
  lessons: ['cloud', 'config', 'tip', 'board'],
  protections: ['risk', 'config', 'least', 'minimize', 'report', 'audit'],
};

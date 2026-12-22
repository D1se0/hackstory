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
    id: 'cloud',
    duration: 15,
    scene: { type: 'layers', layers: ['bank', 'cloud', 'config', 'data'] },
    actions: [
      { type: 'state', at: 1, target: 'bank', state: 'healthy' },
      { type: 'state', at: 3, target: 'cloud', state: 'healthy' },
      { type: 'state', at: 5, target: 'config', state: 'vulnerable' },
      { type: 'state', at: 7, target: 'data', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'announce',
    duration: 14,
    scene: { type: 'card', id: 'announce', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'data',
    duration: 15,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'common', lines: 3 },
        { id: 'sensitive', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'common', state: 'vulnerable' },
      { type: 'state', at: 6, target: 'sensitive', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'tip',
    duration: 14,
    scene: { type: 'terminal', skin: 'chat' },
    actions: [
      { type: 'line', at: 0.5, key: 'tip1', tone: 'ok' },
      { type: 'line', at: 3, key: 'tip2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'tip3', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'config',
    duration: 16,
    scene: { type: 'flow', stages: ['tool', 'misconfig', 'data'] },
    actions: [
      { type: 'state', at: 1, target: 'tool', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'tool', to: 'misconfig', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'misconfig', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'misconfig', to: 'data', tone: 'danger' },
      { type: 'state', at: 6, target: 'data', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'motive',
    duration: 14,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'crypto', tone: 'warn' },
      { type: 'line', at: 3, key: 'nofin', tone: 'ok' },
      { type: 'line', at: 5.8, key: 'notpub', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'arrest',
    duration: 20,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'charged', lines: 3 },
        { id: 'verdict', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'charged', state: 'scanned' },
      { type: 'state', at: 6, target: 'verdict', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'fine',
    duration: 15,
    scene: { type: 'card', id: 'fine', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'later',
    duration: 13,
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
      { type: 'state', at: 0.8, target: 'july', state: 'compromised' },
      { type: 'state', at: 3, target: 'occ', state: 'scanned' },
      { type: 'state', at: 5.2, target: 'jury', state: 'scanned' },
      { type: 'state', at: 7.4, target: 'end', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['risk', 'config', 'least', 'minimize', 'report', 'audit'],
    },
    actions: [
      { type: 'state', at: 1, target: 'risk', state: 'protected' },
      { type: 'state', at: 3.2, target: 'config', state: 'protected' },
      { type: 'state', at: 5.4, target: 'least', state: 'protected' },
      { type: 'state', at: 7.6, target: 'minimize', state: 'protected' },
      { type: 'state', at: 9.8, target: 'report', state: 'protected' },
      { type: 'state', at: 12, target: 'audit', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

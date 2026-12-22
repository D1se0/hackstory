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
    id: 'cloudwhat',
    duration: 42,
    scene: { type: 'card', id: 'cloudwhat', style: 'quote' },
    actions: [],
  },
  {
    id: 'cloud',
    duration: 33,
    scene: { type: 'layers', layers: ['bank', 'cloud', 'config', 'data'] },
    actions: [
      { type: 'state', at: 1.7, target: 'bank', state: 'healthy' },
      { type: 'state', at: 5.1, target: 'cloud', state: 'healthy' },
      { type: 'state', at: 8.5, target: 'config', state: 'vulnerable' },
      { type: 'state', at: 11.9, target: 'data', state: 'vulnerable' },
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
    id: 'numbers',
    duration: 43,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_numbers_1', tone: 'ok' },
      { type: 'line', at: 10.1, key: 'x_numbers_2', tone: 'warn' },
      { type: 'line', at: 19.0, key: 'x_numbers_3', tone: 'warn' },
      { type: 'line', at: 27.9, key: 'x_numbers_4', tone: 'danger' },
    ],
  },
  {
    id: 'data',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'common', lines: 3 },
        { id: 'sensitive', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'common', state: 'vulnerable' },
      { type: 'state', at: 10.2, target: 'sensitive', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'who',
    duration: 28,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_who_1', tone: 'warn' },
      { type: 'line', at: 7.0, key: 'x_who_2', tone: 'ok' },
      { type: 'line', at: 12.8, key: 'x_who_3', tone: 'ok' },
      { type: 'line', at: 18.6, key: 'x_who_4', tone: 'ok' },
    ],
  },
  {
    id: 'tip',
    duration: 30,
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
    id: 'thirty',
    duration: 39,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_thirty_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_thirty_2', tone: 'danger' },
      { type: 'line', at: 17.3, key: 'x_thirty_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_thirty_4', tone: 'ok' },
    ],
  },
  {
    id: 'config',
    duration: 31,
    scene: { type: 'flow', stages: ['tool', 'misconfig', 'data'] },
    actions: [
      { type: 'state', at: 1.7, target: 'tool', state: 'scanned' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'tool', to: 'misconfig', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'misconfig', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'misconfig', to: 'data', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'data', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'motive',
    duration: 30,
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
    id: 'verdict',
    duration: 40,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_verdict_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_verdict_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_verdict_3', tone: 'ok' },
      { type: 'line', at: 26.0, key: 'x_verdict_4', tone: 'ok' },
    ],
  },
  {
    id: 'arrest',
    duration: 38,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'charged', lines: 3 },
        { id: 'verdict', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'charged', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'verdict', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sentence',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_sentence_1', tone: 'danger' },
      { type: 'line', at: 10.3, key: 'x_sentence_2', tone: 'warn' },
      { type: 'line', at: 19.4, key: 'x_sentence_3', tone: 'ok' },
      { type: 'line', at: 28.5, key: 'x_sentence_4', tone: 'warn' },
    ],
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
    id: 'regulator',
    duration: 47,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_regulator_1', tone: 'danger' },
      { type: 'line', at: 10.9, key: 'x_regulator_2', tone: 'warn' },
      { type: 'line', at: 20.6, key: 'x_regulator_3', tone: 'warn' },
      { type: 'line', at: 30.3, key: 'x_regulator_4', tone: 'ok' },
    ],
  },
  {
    id: 'later',
    duration: 27,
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
      { type: 'state', at: 12.6, target: 'end', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'classaction',
    duration: 41,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_classaction_1', tone: 'warn' },
      { type: 'line', at: 9.7, key: 'x_classaction_2', tone: 'ok' },
      { type: 'line', at: 18.1, key: 'x_classaction_3', tone: 'warn' },
      { type: 'line', at: 26.6, key: 'x_classaction_4', tone: 'warn' },
    ],
  },
  {
    id: 'defense',
    duration: 29,
    scene: {
      type: 'defense',
      measures: ['risk', 'config', 'least', 'minimize', 'report', 'audit'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'risk', state: 'protected' },
      { type: 'state', at: 5.4, target: 'config', state: 'protected' },
      { type: 'state', at: 9.2, target: 'least', state: 'protected' },
      { type: 'state', at: 12.9, target: 'minimize', state: 'protected' },
      { type: 'state', at: 16.7, target: 'report', state: 'protected' },
      { type: 'state', at: 20.4, target: 'audit', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'actions',
    duration: 38,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_actions_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_actions_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_actions_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_actions_4', tone: 'ok' },
    ],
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

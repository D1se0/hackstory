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
    id: 'grid',
    duration: 38,
    scene: { type: 'card', id: 'grid', style: 'quote' },
    actions: [],
  },
  {
    id: 'dec23',
    duration: 25,
    scene: { type: 'card', id: 'dec23', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'first',
    duration: 40,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_first_1', tone: 'ok' },
      { type: 'line', at: 9.5, key: 'x_first_2', tone: 'ok' },
      { type: 'line', at: 17.7, key: 'x_first_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_first_4', tone: 'danger' },
    ],
  },
  {
    id: 'map',
    duration: 17,
    scene: {
      type: 'map',
      places: [
        { id: 'ivano', location: [24.71, 48.92], side: 'left' },
        { id: 'kyiv', location: [30.52, 50.45], side: 'top' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 9, focus: 'ivano', zoom: 4 },
    ],
    actions: [
      { type: 'state', at: 2.6, target: 'ivano', state: 'compromised' },
      { type: 'state', at: 5.2, target: 'kyiv', state: 'scanned' },
      { type: 'impact', at: 2.6 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'entry',
    duration: 31,
    scene: { type: 'flow', stages: ['mail', 'credentials', 'remote'] },
    actions: [
      { type: 'state', at: 1.7, target: 'mail', state: 'scanned' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'mail', to: 'credentials', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'credentials', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'credentials', to: 'remote', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'remote', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'blackenergy',
    duration: 42,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_blackenergy_1', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'x_blackenergy_2', tone: 'warn' },
      { type: 'line', at: 18.6, key: 'x_blackenergy_3', tone: 'warn' },
      { type: 'line', at: 27.2, key: 'x_blackenergy_4', tone: 'danger' },
    ],
  },
  {
    id: 'breakers',
    duration: 35,
    scene: {
      type: 'network',
      nodes: [
        { id: 'remote', kind: 'pc', x: 6, y: 32 },
        { id: 'center', kind: 'server', x: 38, y: 32 },
        { id: 'sub1', kind: 'router', x: 80, y: 8 },
        { id: 'sub2', kind: 'router', x: 80, y: 32 },
        { id: 'sub3', kind: 'router', x: 80, y: 56 },
      ],
      links: [
        ['remote', 'center'],
        ['center', 'sub1'],
        ['center', 'sub2'],
        ['center', 'sub3'],
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'remote', state: 'compromised' },
      { type: 'packet', at: 2.4, duration: 2.7, from: 'remote', to: 'center', tone: 'danger' },
      { type: 'state', at: 5.1, target: 'center', state: 'compromised' },
      { type: 'packet', at: 6.8, duration: 2.4, from: 'center', to: 'sub1', tone: 'danger' },
      { type: 'packet', at: 7.3, duration: 2.4, from: 'center', to: 'sub2', tone: 'danger' },
      { type: 'packet', at: 7.8, duration: 2.4, from: 'center', to: 'sub3', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'sub1', state: 'compromised' },
      { type: 'state', at: 10.7, target: 'sub2', state: 'compromised' },
      { type: 'state', at: 11.2, target: 'sub3', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'remote',
    duration: 39,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_remote_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_remote_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_remote_3', tone: 'danger' },
      { type: 'line', at: 25.4, key: 'x_remote_4', tone: 'danger' },
    ],
  },
  {
    id: 'dark',
    duration: 17,
    scene: { type: 'card', id: 'dark', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'phones',
    duration: 27,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'calls1', tone: 'danger' },
      { type: 'line', at: 5.1, key: 'calls2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'calls3', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'devices',
    duration: 29,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'fw', tone: 'danger' },
      { type: 'line', at: 5.1, key: 'ups', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'wiper', tone: 'danger' },
      { type: 'line', at: 14.3, key: 'restore', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'killdisk',
    duration: 44,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_killdisk_1', tone: 'danger' },
      { type: 'line', at: 10.3, key: 'x_killdisk_2', tone: 'danger' },
      { type: 'line', at: 19.4, key: 'x_killdisk_3', tone: 'danger' },
      { type: 'line', at: 28.5, key: 'x_killdisk_4', tone: 'warn' },
    ],
  },
  {
    id: 'manual',
    duration: 25,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'hands', lines: 3 },
        { id: 'after', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'hands', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'after', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'constrained',
    duration: 38,
    scene: { type: 'terminal', skin: 'chat' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_constrained_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_constrained_2', tone: 'ok' },
      { type: 'line', at: 16.9, key: 'x_constrained_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_constrained_4', tone: 'warn' },
    ],
  },
  {
    id: 'wider',
    duration: 24,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cisa', lines: 3 },
        { id: 'eset', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'cisa', state: 'scanned' },
      { type: 'state', at: 9.6, target: 'eset', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'attrib',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'sbu', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'sandworm', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'us', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'nocheck', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sbu',
    duration: 46,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_sbu_1', tone: 'warn' },
      { type: 'line', at: 10.7, key: 'x_sbu_2', tone: 'ok' },
      { type: 'line', at: 20.2, key: 'x_sbu_3', tone: 'warn' },
      { type: 'line', at: 29.7, key: 'x_sbu_4', tone: 'ok' },
    ],
  },
  {
    id: 'timeline',
    duration: 20,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'attack', date: '2015-12-23' },
        { id: 'reuters', date: '2015-12-31' },
        { id: 'eset', date: '2016-01-05' },
        { id: 'us', date: '2021-07-20' },
      ],
    },
    actions: [
      { type: 'state', at: 1.3, target: 'attack', state: 'compromised' },
      { type: 'state', at: 5.0, target: 'reuters', state: 'scanned' },
      { type: 'state', at: 8.7, target: 'eset', state: 'scanned' },
      { type: 'state', at: 12.3, target: 'us', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'gaps',
    duration: 40,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_gaps_1', tone: 'warn' },
      { type: 'line', at: 9.5, key: 'x_gaps_2', tone: 'warn' },
      { type: 'line', at: 17.7, key: 'x_gaps_3', tone: 'warn' },
      { type: 'line', at: 26.0, key: 'x_gaps_4', tone: 'warn' },
    ],
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['inventory', 'isolate', 'remote', 'mfa', 'whitelist', 'manual'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'inventory', state: 'protected' },
      { type: 'state', at: 5.4, target: 'isolate', state: 'protected' },
      { type: 'state', at: 9.2, target: 'remote', state: 'protected' },
      { type: 'state', at: 12.9, target: 'mfa', state: 'protected' },
      { type: 'state', at: 16.7, target: 'whitelist', state: 'protected' },
      { type: 'state', at: 20.4, target: 'manual', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'checklist',
    duration: 44,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_checklist_1', tone: 'ok' },
      { type: 'line', at: 10.3, key: 'x_checklist_2', tone: 'ok' },
      { type: 'line', at: 19.4, key: 'x_checklist_3', tone: 'ok' },
      { type: 'line', at: 28.5, key: 'x_checklist_4', tone: 'ok' },
    ],
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['remoteit', 'commsit', 'manualit', 'proofit'] },
    actions: [
      { type: 'state', at: 1, target: 'remoteit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'commsit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'manualit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'proofit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'customers', values: { n: 225000 } },
    { id: 'utilities', values: { n: 3 } },
    { id: 'minutes', values: { n: 30 } },
    { id: 'hours', values: { n: 6 } },
  ],
  lessons: ['remote', 'comms', 'manual', 'attrib'],
  protections: ['inventory', 'isolate', 'remote', 'mfa', 'whitelist', 'manual'],
};

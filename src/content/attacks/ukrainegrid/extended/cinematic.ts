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
    id: 'dec23',
    duration: 25,
    scene: { type: 'card', id: 'dec23', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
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
    duration: 24,
    scene: { type: 'flow', stages: ['mail', 'credentials', 'remote'] },
    actions: [
      { type: 'state', at: 1.5, target: 'mail', state: 'scanned' },
      { type: 'packet', at: 2.7, duration: 2.4, from: 'mail', to: 'credentials', tone: 'warn' },
      { type: 'state', at: 5.1, target: 'credentials', state: 'vulnerable' },
      { type: 'packet', at: 6.6, duration: 2.4, from: 'credentials', to: 'remote', tone: 'danger' },
      { type: 'state', at: 9.0, target: 'remote', state: 'compromised' },
      { type: 'impact', at: 9.0 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'breakers',
    duration: 26,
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
    id: 'dark',
    duration: 17,
    scene: { type: 'card', id: 'dark', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'phones',
    duration: 21,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'calls1', tone: 'danger' },
      { type: 'line', at: 4.8, key: 'calls2', tone: 'warn' },
      { type: 'line', at: 9.4, key: 'calls3', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'devices',
    duration: 23,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.7, key: 'fw', tone: 'danger' },
      { type: 'line', at: 4.3, key: 'ups', tone: 'warn' },
      { type: 'line', at: 8.3, key: 'wiper', tone: 'danger' },
      { type: 'line', at: 12.1, key: 'restore', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'manual',
    duration: 19,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'hands', lines: 3 },
        { id: 'after', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'hands', state: 'scanned' },
      { type: 'state', at: 8.1, target: 'after', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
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
    duration: 26,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'sbu', tone: 'warn' },
      { type: 'line', at: 4.6, key: 'sandworm', tone: 'warn' },
      { type: 'line', at: 8.9, key: 'us', tone: 'ok' },
      { type: 'line', at: 12.8, key: 'nocheck', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 15,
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
      { type: 'state', at: 1.0, target: 'attack', state: 'compromised' },
      { type: 'state', at: 3.8, target: 'reuters', state: 'scanned' },
      { type: 'state', at: 6.5, target: 'eset', state: 'scanned' },
      { type: 'state', at: 9.2, target: 'us', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 22,
    scene: {
      type: 'defense',
      measures: ['inventory', 'isolate', 'remote', 'mfa', 'whitelist', 'manual'],
    },
    actions: [
      { type: 'state', at: 1.5, target: 'inventory', state: 'protected' },
      { type: 'state', at: 4.7, target: 'isolate', state: 'protected' },
      { type: 'state', at: 7.9, target: 'remote', state: 'protected' },
      { type: 'state', at: 11.1, target: 'mfa', state: 'protected' },
      { type: 'state', at: 14.4, target: 'whitelist', state: 'protected' },
      { type: 'state', at: 17.6, target: 'manual', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

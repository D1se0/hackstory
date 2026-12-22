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
    id: 'dec23',
    duration: 13,
    scene: { type: 'card', id: 'dec23', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'map',
    duration: 13,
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
      { type: 'state', at: 2, target: 'ivano', state: 'compromised' },
      { type: 'state', at: 4, target: 'kyiv', state: 'scanned' },
      { type: 'impact', at: 2 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'entry',
    duration: 16,
    scene: { type: 'flow', stages: ['mail', 'credentials', 'remote'] },
    actions: [
      { type: 'state', at: 1, target: 'mail', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'mail', to: 'credentials', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'credentials', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'credentials', to: 'remote', tone: 'danger' },
      { type: 'state', at: 6, target: 'remote', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'breakers',
    duration: 14,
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
      { type: 'state', at: 0.5, target: 'remote', state: 'compromised' },
      { type: 'packet', at: 1.4, duration: 1.6, from: 'remote', to: 'center', tone: 'danger' },
      { type: 'state', at: 3, target: 'center', state: 'compromised' },
      { type: 'packet', at: 4, duration: 1.4, from: 'center', to: 'sub1', tone: 'danger' },
      { type: 'packet', at: 4.3, duration: 1.4, from: 'center', to: 'sub2', tone: 'danger' },
      { type: 'packet', at: 4.6, duration: 1.4, from: 'center', to: 'sub3', tone: 'danger' },
      { type: 'state', at: 6, target: 'sub1', state: 'compromised' },
      { type: 'state', at: 6.3, target: 'sub2', state: 'compromised' },
      { type: 'state', at: 6.6, target: 'sub3', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'dark',
    duration: 13,
    scene: { type: 'card', id: 'dark', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'phones',
    duration: 13,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'calls1', tone: 'danger' },
      { type: 'line', at: 3, key: 'calls2', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'calls3', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'devices',
    duration: 16,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'fw', tone: 'danger' },
      { type: 'line', at: 3, key: 'ups', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'wiper', tone: 'danger' },
      { type: 'line', at: 8.4, key: 'restore', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'manual',
    duration: 14,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'hands', lines: 3 },
        { id: 'after', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'hands', state: 'scanned' },
      { type: 'state', at: 6, target: 'after', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'wider',
    duration: 15,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cisa', lines: 3 },
        { id: 'eset', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'cisa', state: 'scanned' },
      { type: 'state', at: 6, target: 'eset', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'attrib',
    duration: 17,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'sbu', tone: 'warn' },
      { type: 'line', at: 3, key: 'sandworm', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'us', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'nocheck', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 12,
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
      { type: 'state', at: 0.8, target: 'attack', state: 'compromised' },
      { type: 'state', at: 3, target: 'reuters', state: 'scanned' },
      { type: 'state', at: 5.2, target: 'eset', state: 'scanned' },
      { type: 'state', at: 7.4, target: 'us', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 15,
    scene: {
      type: 'defense',
      measures: ['inventory', 'isolate', 'remote', 'mfa', 'whitelist', 'manual'],
    },
    actions: [
      { type: 'state', at: 1, target: 'inventory', state: 'protected' },
      { type: 'state', at: 3.2, target: 'isolate', state: 'protected' },
      { type: 'state', at: 5.4, target: 'remote', state: 'protected' },
      { type: 'state', at: 7.6, target: 'mfa', state: 'protected' },
      { type: 'state', at: 9.8, target: 'whitelist', state: 'protected' },
      { type: 'state', at: 12, target: 'manual', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

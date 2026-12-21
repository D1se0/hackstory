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
    id: 'friday',
    duration: 26,
    scene: { type: 'card', id: 'friday', style: 'date' },
    actions: [],
  },
  {
    id: 'artery',
    duration: 24,
    scene: { type: 'card', id: 'artery', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'depends',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'carries', lines: 3 },
        { id: 'relies', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'carries', state: 'scanned' },
      { type: 'state', at: 6, target: 'relies', state: 'vulnerable' },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'itot',
    duration: 32,
    scene: { type: 'layers', layers: ['it', 'ot'] },
    actions: [
      { type: 'state', at: 1, target: 'it', state: 'scanned' },
      { type: 'state', at: 1.6, target: 'ot', state: 'protected' },
      { type: 'packet', at: 3, duration: 1.6, from: 'it', to: 'ot', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'vpn',
    duration: 32,
    scene: { type: 'flow', stages: ['oldvpn', 'login', 'itnet'] },
    actions: [
      { type: 'state', at: 1, target: 'oldvpn', state: 'vulnerable' },
      { type: 'packet', at: 2, duration: 1.6, from: 'oldvpn', to: 'login', tone: 'danger' },
      { type: 'state', at: 3.8, target: 'login', state: 'compromised' },
      { type: 'packet', at: 5, duration: 1.6, from: 'login', to: 'itnet', tone: 'danger' },
      { type: 'state', at: 6.8, target: 'itnet', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'forgotten',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'known', lines: 3 },
        { id: 'unknown', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'known', state: 'protected' },
      { type: 'state', at: 7, target: 'unknown', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'darkside',
    duration: 30,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'inside', tone: 'warn' },
      { type: 'line', at: 6, key: 'deploy', tone: 'danger' },
      { type: 'line', at: 11, key: 'it', tone: 'danger' },
      { type: 'line', at: 16, key: 'ot', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'ransom',
    duration: 26,
    scene: { type: 'ransom' },
    actions: [{ type: 'impact', at: 0.2 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shutdown',
    duration: 32,
    scene: { type: 'flow', stages: ['itdown', 'scope', 'stop'] },
    actions: [
      { type: 'state', at: 1, target: 'itdown', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'itdown', to: 'scope', tone: 'warn' },
      { type: 'state', at: 3.2, target: 'scope', state: 'vulnerable' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'scope', to: 'stop', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'stop', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'shortages',
    duration: 32,
    scene: { type: 'grid', id: 'stations', cols: 24, rows: 5, legend: ['ok', 'damaged'] },
    actions: [{ type: 'progress', at: 1.5, duration: 10, key: 'damaged', to: 0.35 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'pay',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'decide', tone: 'warn' },
      { type: 'line', at: 6, key: 'amount', tone: 'warn' },
      { type: 'line', at: 11, key: 'advice', tone: 'ok' },
      { type: 'line', at: 16, key: 'fbi', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 32,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'attack', date: '2021-05-07' },
        { id: 'restart', date: '2021-05-12' },
        { id: 'seized', date: '2021-06-07' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'attack', state: 'compromised' },
      { type: 'state', at: 4, target: 'restart', state: 'protected' },
      { type: 'state', at: 8, target: 'seized', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'days',
    duration: 24,
    scene: { type: 'card', id: 'days', style: 'number' },
    actions: [],
  },
  {
    id: 'seized',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'follow', lines: 3 },
        { id: 'recovered', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'follow', state: 'scanned' },
      { type: 'state', at: 7, target: 'recovered', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'directive',
    duration: 30,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'tsa', tone: 'ok' },
      { type: 'line', at: 6, key: 'report', tone: 'ok' },
      { type: 'line', at: 11, key: 'coordinator', tone: 'ok' },
      { type: 'line', at: 16, key: 'review', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['mfaon', 'knowit', 'splitit', 'rehearse'] },
    actions: [
      { type: 'state', at: 1, target: 'mfaon', state: 'protected' },
      { type: 'state', at: 3.4, target: 'knowit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'splitit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'rehearse', state: 'protected' },
    ],
    info: { defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['mfa', 'inventory', 'segment', 'backups', 'manual', 'report'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'mfa', state: 'protected' },
      { type: 'state', at: 3.6, target: 'inventory', state: 'protected' },
      { type: 'state', at: 6, target: 'segment', state: 'protected' },
      { type: 'state', at: 8.4, target: 'backups', state: 'protected' },
      { type: 'state', at: 10.8, target: 'manual', state: 'protected' },
      { type: 'state', at: 13.2, target: 'report', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'miles', values: { n: 5500 } },
    { id: 'days', values: { n: 5 } },
    { id: 'btc', values: { n: 75 } },
    { id: 'recovered', values: { n: 64 } },
  ],
  lessons: ['oldaccess', 'segment', 'pay', 'dependency'],
  protections: ['mfa', 'inventory', 'segment', 'backups', 'manual', 'report'],
};

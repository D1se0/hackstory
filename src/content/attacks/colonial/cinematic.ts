import type { Action, Cinematic } from '../../../engine/types';

/**
 * Colonial Pipeline (2021). Textos en `i18n/film.*.ts`, fuentes en `index.ts`.
 * Las redes son esquemas ilustrativos: no se muestra ningún detalle técnico reproducible.
 */
const packet = (
  at: number,
  duration: number,
  from: string,
  to: string,
  tone: 'danger' | 'warn' | 'ok' = 'danger',
): Action => ({ type: 'packet', at, duration, from, to, tone });

const state = (at: number, target: string, value: Extract<Action, { type: 'state' }>['state']) =>
  ({ type: 'state', at, target, state: value }) as const;

const info = { technical: true, defense: true } as const;

export const steps: Cinematic['steps'] = [
  {
    id: 'pipeline',
    duration: 13,
    scene: { type: 'card', id: 'artery', style: 'number' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'itot',
    duration: 13,
    scene: { type: 'layers', layers: ['it', 'ot'] },
    actions: [
      { type: 'state', at: 1, target: 'it', state: 'scanned' },
      { type: 'state', at: 1.6, target: 'ot', state: 'protected' },
      { type: 'packet', at: 3, duration: 1.6, from: 'it', to: 'ot', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'vpn',
    duration: 14,
    scene: { type: 'flow', stages: ['oldvpn', 'itnet', 'shut'] },
    actions: [
      { type: 'state', at: 1, target: 'oldvpn', state: 'vulnerable' },
      { type: 'packet', at: 2, duration: 1.6, from: 'oldvpn', to: 'itnet', tone: 'danger' },
      { type: 'state', at: 3.8, target: 'itnet', state: 'compromised' },
      { type: 'packet', at: 5, duration: 1.6, from: 'itnet', to: 'shut', tone: 'warn' },
      { type: 'state', at: 6.8, target: 'shut', state: 'protected' },
    ],
    note: true,
    info,
  },
  {
    id: 'darkside',
    duration: 12,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'inside', tone: 'warn' },
      { type: 'line', at: 2.6, key: 'deploy', tone: 'danger' },
      { type: 'line', at: 4.8, key: 'it', tone: 'danger' },
      { type: 'line', at: 7, key: 'ot', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'ransom',
    duration: 11,
    scene: { type: 'ransom' },
    camera: [
      { at: 0, zoom: 1.12 },
      { at: 3, zoom: 1 },
    ],
    actions: [{ type: 'impact', at: 0.2 }],
    note: true,
    info,
  },
  {
    id: 'shutdown',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'itsystems', kind: 'server', x: 10, y: 32 },
        { id: 'decision', kind: 'key', x: 46, y: 32 },
        { id: 'opsystems', kind: 'server', x: 86, y: 32 },
      ],
      links: [
        ['itsystems', 'decision'],
        ['decision', 'opsystems'],
      ],
    },
    actions: [
      state(0.5, 'itsystems', 'compromised'),
      state(0.5, 'opsystems', 'protected'),
      packet(2, 2.2, 'itsystems', 'decision', 'warn'),
      state(4.6, 'decision', 'protected'),
      { type: 'impact', at: 6.4 },
    ],
    note: true,
    info,
  },
  {
    id: 'shortages',
    duration: 14,
    scene: { type: 'grid', id: 'stations', cols: 24, rows: 5, legend: ['ok', 'damaged'] },
    actions: [{ type: 'progress', at: 1.5, duration: 7, key: 'damaged', to: 0.35 }],
    note: true,
    info,
  },
  {
    id: 'pay',
    duration: 13,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'decide', tone: 'warn' },
      { type: 'line', at: 2.8, key: 'amount', tone: 'warn' },
      { type: 'line', at: 5.2, key: 'advice', tone: 'ok' },
      { type: 'line', at: 7.6, key: 'fbi', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'timeline',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'attack', date: '2021-05-07' },
        { id: 'restart', date: '2021-05-12' },
        { id: 'seized', date: '2021-06-07' },
      ],
    },
    actions: [
      state(0.8, 'attack', 'compromised'),
      state(4, 'restart', 'protected'),
      state(7.2, 'seized', 'scanned'),
    ],
    note: true,
    info,
  },
  {
    id: 'seized',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'colonial', kind: 'server', x: 8, y: 32 },
        { id: 'wallet', kind: 'file', x: 46, y: 32 },
        { id: 'fbi', kind: 'pc', x: 88, y: 32 },
      ],
      links: [
        ['colonial', 'wallet'],
        ['wallet', 'fbi'],
      ],
    },
    actions: [
      packet(1.8, 2.4, 'colonial', 'wallet', 'warn'),
      state(4.4, 'wallet', 'vulnerable'),
      packet(6, 2.4, 'wallet', 'fbi', 'ok'),
      state(8.6, 'wallet', 'protected'),
      state(9, 'fbi', 'protected'),
      { type: 'counter', at: 6, duration: 3, key: 'recovered', from: 0, to: 64 },
    ],
    note: true,
    info,
  },
  {
    id: 'directive',
    duration: 12,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'tsa', tone: 'ok' },
      { type: 'line', at: 2.6, key: 'report', tone: 'ok' },
      { type: 'line', at: 4.8, key: 'coordinator', tone: 'ok' },
      { type: 'line', at: 7, key: 'review', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'forgotten',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'scan', kind: 'pc', x: 10, y: 32 },
        { id: 'known', kind: 'server', x: 54, y: 10 },
        { id: 'unknown', kind: 'key', x: 54, y: 54 },
        { id: 'inventory', kind: 'file', x: 90, y: 32 },
      ],
      links: [
        ['scan', 'known'],
        ['scan', 'unknown'],
        ['known', 'inventory'],
      ],
    },
    actions: [
      state(0.5, 'known', 'protected'),
      state(0.5, 'unknown', 'vulnerable'),
      packet(2, 2, 'scan', 'known', 'ok'),
      packet(5, 2, 'known', 'inventory', 'ok'),
      state(8.4, 'unknown', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['mfa', 'inventory', 'segment', 'backups', 'manual', 'report'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['mfa', 'inventory', 'segment', 'backups', 'manual', 'report'].map((id, i) =>
      state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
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

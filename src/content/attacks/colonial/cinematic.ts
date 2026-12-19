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
    scene: {
      type: 'network',
      nodes: [
        { id: 'refinery', kind: 'server', x: 8, y: 32 },
        { id: 'line', kind: 'router', x: 40, y: 32 },
        { id: 'terminal', kind: 'server', x: 70, y: 12 },
        { id: 'airport', kind: 'pc', x: 70, y: 52 },
        { id: 'stations', kind: 'pc', x: 92, y: 32 },
      ],
      links: [
        ['refinery', 'line'],
        ['line', 'terminal'],
        ['line', 'airport'],
        ['terminal', 'stations'],
      ],
    },
    actions: [
      packet(1.5, 2, 'refinery', 'line', 'ok'),
      packet(3.2, 2, 'line', 'terminal', 'ok'),
      packet(3.6, 2, 'line', 'airport', 'ok'),
      packet(5.6, 2, 'terminal', 'stations', 'ok'),
      { type: 'counter', at: 1, duration: 8, key: 'miles', from: 0, to: 5500 },
    ],
    note: true,
    info,
  },
  {
    id: 'itot',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'office', kind: 'pc', x: 8, y: 14 },
        { id: 'billing', kind: 'server', x: 8, y: 50 },
        { id: 'wall', kind: 'router', x: 46, y: 32 },
        { id: 'control', kind: 'server', x: 88, y: 14 },
        { id: 'pumps', kind: 'server', x: 88, y: 50 },
      ],
      links: [
        ['office', 'wall'],
        ['billing', 'wall'],
        ['wall', 'control'],
        ['wall', 'pumps'],
      ],
    },
    actions: [
      state(0.5, 'wall', 'protected'),
      packet(2, 2.2, 'office', 'wall', 'ok'),
      packet(3, 2.2, 'billing', 'wall', 'ok'),
      packet(6.2, 2.2, 'wall', 'control', 'ok'),
      packet(7, 2.2, 'wall', 'pumps', 'ok'),
    ],
    note: true,
    info,
  },
  {
    id: 'vpn',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'intruder', kind: 'pc', x: 8, y: 32 },
        { id: 'oldvpn', kind: 'key', x: 46, y: 32 },
        { id: 'itnetwork', kind: 'server', x: 86, y: 32 },
      ],
      links: [
        ['intruder', 'oldvpn'],
        ['oldvpn', 'itnetwork'],
      ],
    },
    actions: [
      state(0.5, 'oldvpn', 'vulnerable'),
      packet(2, 2.2, 'intruder', 'oldvpn', 'warn'),
      state(4.4, 'oldvpn', 'compromised'),
      packet(5.2, 2.4, 'oldvpn', 'itnetwork'),
      state(7.8, 'itnetwork', 'compromised'),
      { type: 'impact', at: 7.8 },
    ],
    note: true,
    info,
  },
  {
    id: 'darkside',
    duration: 12,
    scene: { type: 'terminal' },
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
    scene: {
      type: 'network',
      nodes: [
        { id: 'pipeline', kind: 'router', x: 8, y: 32 },
        { id: 'depot', kind: 'server', x: 44, y: 32 },
        { id: 'station1', kind: 'pc', x: 86, y: 8 },
        { id: 'station2', kind: 'pc', x: 90, y: 32 },
        { id: 'station3', kind: 'pc', x: 86, y: 56 },
      ],
      links: [
        ['pipeline', 'depot'],
        ['depot', 'station1'],
        ['depot', 'station2'],
        ['depot', 'station3'],
      ],
    },
    actions: [
      state(0.5, 'pipeline', 'compromised'),
      packet(1.8, 2, 'pipeline', 'depot', 'warn'),
      state(4, 'depot', 'vulnerable'),
      packet(5, 2, 'depot', 'station1', 'warn'),
      packet(5.4, 2, 'depot', 'station2', 'warn'),
      packet(5.8, 2, 'depot', 'station3', 'warn'),
      state(8, 'station1', 'compromised'),
      state(8.4, 'station2', 'compromised'),
      state(8.8, 'station3', 'compromised'),
      { type: 'impact', at: 8 },
    ],
    note: true,
    info,
  },
  {
    id: 'pay',
    duration: 13,
    scene: { type: 'terminal' },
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
    scene: { type: 'terminal' },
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

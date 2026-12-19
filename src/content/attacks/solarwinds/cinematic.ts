import type { Action, Cinematic } from '../../../engine/types';

/**
 * SolarWinds (SUNBURST). Textos en `i18n/film.*.ts`, fuentes en `index.ts`.
 * Las redes son ilustrativas y no muestran detalles técnicos reproducibles.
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
    id: 'trust',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'vendor', kind: 'server', x: 10, y: 32 },
        { id: 'update', kind: 'file', x: 42, y: 32 },
        { id: 'client1', kind: 'pc', x: 80, y: 8 },
        { id: 'client2', kind: 'pc', x: 92, y: 32 },
        { id: 'client3', kind: 'pc', x: 80, y: 56 },
      ],
      links: [
        ['vendor', 'update'],
        ['update', 'client1'],
        ['update', 'client2'],
        ['update', 'client3'],
      ],
    },
    actions: [
      packet(1.5, 1.8, 'vendor', 'update', 'ok'),
      packet(3.6, 1.8, 'update', 'client1', 'ok'),
      packet(3.9, 1.8, 'update', 'client2', 'ok'),
      packet(4.2, 1.8, 'update', 'client3', 'ok'),
      state(6.5, 'client1', 'protected'),
      state(6.8, 'client2', 'protected'),
      state(7.1, 'client3', 'protected'),
    ],
    info,
  },
  {
    id: 'orion',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'orion', kind: 'server', x: 10, y: 32 },
        { id: 'router', kind: 'router', x: 50, y: 10 },
        { id: 'database', kind: 'server', x: 50, y: 54 },
        { id: 'laptop', kind: 'pc', x: 90, y: 32 },
      ],
      links: [
        ['orion', 'router'],
        ['orion', 'database'],
        ['router', 'laptop'],
        ['database', 'laptop'],
      ],
    },
    actions: [
      packet(1.5, 2, 'orion', 'router', 'ok'),
      packet(2.2, 2, 'orion', 'database', 'ok'),
      packet(5, 2, 'router', 'orion', 'ok'),
      packet(5.6, 2, 'database', 'orion', 'ok'),
    ],
    note: true,
    info,
  },
  {
    id: 'access',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'intruder', kind: 'pc', x: 10, y: 32 },
        { id: 'internet', kind: 'internet', x: 38, y: 32 },
        { id: 'build', kind: 'server', x: 78, y: 32 },
      ],
      links: [
        ['intruder', 'internet'],
        ['internet', 'build'],
      ],
    },
    actions: [
      state(0.5, 'build', 'vulnerable'),
      packet(2, 2, 'intruder', 'internet', 'warn'),
      packet(4, 2.4, 'internet', 'build'),
      state(6.4, 'build', 'compromised'),
      { type: 'impact', at: 6.4 },
    ],
    note: true,
    info,
  },
  {
    id: 'test',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'trial', date: '2019-10-01' },
        { id: 'builds', date: '2020-03-01' },
        { id: 'fireeye', date: '2020-12-08' },
      ],
    },
    actions: [
      state(0.8, 'trial', 'vulnerable'),
      state(4, 'builds', 'compromised'),
      state(7.2, 'fireeye', 'scanned'),
    ],
    note: true,
    info,
  },
  {
    id: 'build',
    duration: 14,
    scene: { type: 'terminal' },
    camera: [
      { at: 0, zoom: 0.94 },
      { at: 14, zoom: 1.04 },
    ],
    actions: [
      { type: 'line', at: 0.5, key: 'source', tone: 'ok' },
      { type: 'line', at: 2.8, key: 'watch', tone: 'warn' },
      { type: 'line', at: 5.2, key: 'swap', tone: 'danger' },
      { type: 'line', at: 7.6, key: 'restore', tone: 'warn' },
      { type: 'line', at: 10, key: 'clean', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'update',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'vendor', kind: 'server', x: 10, y: 32 },
        { id: 'channel', kind: 'internet', x: 44, y: 32 },
        { id: 'client1', kind: 'pc', x: 80, y: 8 },
        { id: 'client2', kind: 'pc', x: 92, y: 32 },
        { id: 'client3', kind: 'pc', x: 80, y: 56 },
      ],
      links: [
        ['vendor', 'channel'],
        ['channel', 'client1'],
        ['channel', 'client2'],
        ['channel', 'client3'],
      ],
    },
    actions: [
      state(0.5, 'vendor', 'compromised'),
      packet(1.5, 2, 'vendor', 'channel'),
      packet(3.6, 2, 'channel', 'client1'),
      packet(3.9, 2, 'channel', 'client2'),
      packet(4.2, 2, 'channel', 'client3'),
      state(6.3, 'client1', 'vulnerable'),
      state(6.6, 'client2', 'vulnerable'),
      state(6.9, 'client3', 'vulnerable'),
      { type: 'counter', at: 2, duration: 7, key: 'downloads', from: 0, to: 18000 },
    ],
    note: true,
    info,
  },
  {
    id: 'sleep',
    duration: 12,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'installed', tone: 'ok' },
      { type: 'line', at: 2.6, key: 'wait', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'normal', tone: 'warn' },
      { type: 'line', at: 7, key: 'quiet', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'selective',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'actor', kind: 'pc', x: 8, y: 32 },
        { id: 'c1', kind: 'pc', x: 34, y: 4 },
        { id: 'c2', kind: 'pc', x: 54, y: 20 },
        { id: 'c3', kind: 'pc', x: 54, y: 42 },
        { id: 'c4', kind: 'pc', x: 34, y: 58 },
        { id: 'chosen1', kind: 'server', x: 88, y: 14 },
        { id: 'chosen2', kind: 'server', x: 88, y: 50 },
      ],
      links: [
        ['actor', 'c1'],
        ['actor', 'c2'],
        ['actor', 'c3'],
        ['actor', 'c4'],
        ['c2', 'chosen1'],
        ['c3', 'chosen2'],
      ],
    },
    actions: [
      state(0.5, 'c1', 'vulnerable'),
      state(0.5, 'c2', 'vulnerable'),
      state(0.5, 'c3', 'vulnerable'),
      state(0.5, 'c4', 'vulnerable'),
      packet(2, 2, 'actor', 'c1', 'warn'),
      packet(2.3, 2, 'actor', 'c2', 'warn'),
      packet(2.6, 2, 'actor', 'c3', 'warn'),
      packet(2.9, 2, 'actor', 'c4', 'warn'),
      state(5.4, 'c1', 'protected'),
      state(5.7, 'c4', 'protected'),
      state(6, 'c2', 'compromised'),
      state(6.3, 'c3', 'compromised'),
      packet(7.6, 2, 'c2', 'chosen1'),
      packet(8, 2, 'c3', 'chosen2'),
      state(9.8, 'chosen1', 'compromised'),
      state(10.2, 'chosen2', 'compromised'),
      { type: 'impact', at: 9.8 },
    ],
    note: true,
    info,
  },
  {
    id: 'discovery',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'fireeye', date: '2020-12-08' },
        { id: 'directive', date: '2020-12-13' },
        { id: 'statement', date: '2020-12-16' },
      ],
    },
    actions: [
      state(0.8, 'fireeye', 'scanned'),
      state(4, 'directive', 'protected'),
      state(7.2, 'statement', 'scanned'),
    ],
    note: true,
    info,
  },
  {
    id: 'scale',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'orion', kind: 'server', x: 10, y: 32 },
        { id: 'agency1', kind: 'server', x: 56, y: 8 },
        { id: 'agency2', kind: 'server', x: 56, y: 32 },
        { id: 'firm1', kind: 'server', x: 56, y: 56 },
        { id: 'firm2', kind: 'pc', x: 90, y: 20 },
        { id: 'firm3', kind: 'pc', x: 90, y: 46 },
      ],
      links: [
        ['orion', 'agency1'],
        ['orion', 'agency2'],
        ['orion', 'firm1'],
        ['firm1', 'firm2'],
        ['firm1', 'firm3'],
      ],
    },
    actions: [
      state(0.5, 'orion', 'compromised'),
      packet(1.5, 1.8, 'orion', 'agency1'),
      packet(1.8, 1.8, 'orion', 'agency2'),
      packet(2.1, 1.8, 'orion', 'firm1'),
      state(3.4, 'agency1', 'compromised'),
      state(3.7, 'agency2', 'compromised'),
      state(4, 'firm1', 'compromised'),
      packet(5, 1.8, 'firm1', 'firm2'),
      packet(5.3, 1.8, 'firm1', 'firm3'),
      state(6.8, 'firm2', 'compromised'),
      state(7.1, 'firm3', 'compromised'),
      { type: 'counter', at: 1.5, duration: 7, key: 'companies', from: 0, to: 100 },
    ],
    note: true,
    info,
  },
  {
    id: 'cleanup',
    duration: 12,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'order', tone: 'warn' },
      { type: 'line', at: 2.6, key: 'versions', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'fixed', tone: 'ok' },
      { type: 'line', at: 7, key: 'rebuild', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'attribution',
    duration: 12,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'statement', date: '2020-12-16' },
        { id: 'sanctions', date: '2021-04-15' },
      ],
    },
    actions: [state(0.8, 'statement', 'scanned'), state(4.4, 'sanctions', 'compromised')],
    note: true,
    info,
  },
  {
    id: 'verify',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'vendor', kind: 'server', x: 10, y: 32 },
        { id: 'gate', kind: 'key', x: 48, y: 32 },
        { id: 'client', kind: 'pc', x: 88, y: 32 },
      ],
      links: [
        ['vendor', 'gate'],
        ['gate', 'client'],
      ],
    },
    actions: [
      state(0.5, 'gate', 'protected'),
      state(0.8, 'client', 'protected'),
      packet(2, 2, 'vendor', 'gate', 'warn'),
      packet(4.6, 2, 'gate', 'client', 'ok'),
    ],
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['inventory', 'segment', 'privileges', 'monitor', 'vendors', 'build'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['inventory', 'segment', 'privileges', 'monitor', 'vendors', 'build'].map((id, i) =>
      state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'downloads', values: { n: 18000 } },
    { id: 'hacked', values: { n: 100 } },
    { id: 'agencies', values: { n: 9 } },
    { id: 'months', values: { n: 9 } },
  ],
  lessons: ['trust', 'vendors', 'visibility', 'selective'],
  protections: ['inventory', 'segment', 'privileges', 'monitor', 'vendors', 'build'],
};

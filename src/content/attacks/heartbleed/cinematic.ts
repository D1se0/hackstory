import type { Action, Cinematic } from '../../../engine/types';

/**
 * Heartbleed. Textos en `i18n/film.*.ts`, fuentes en `index.ts`.
 * Las redes son esquemas ilustrativos: no se muestra cómo se explota el fallo.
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
    id: 'padlock',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'user', kind: 'pc', x: 10, y: 32 },
        { id: 'lock', kind: 'key', x: 48, y: 32 },
        { id: 'site', kind: 'server', x: 86, y: 32 },
      ],
      links: [
        ['user', 'lock'],
        ['lock', 'site'],
      ],
    },
    actions: [
      state(0.5, 'lock', 'protected'),
      state(0.8, 'site', 'protected'),
      packet(2, 2, 'user', 'lock', 'ok'),
      packet(4.4, 2, 'lock', 'site', 'ok'),
      packet(7, 2, 'site', 'user', 'ok'),
    ],
    info,
  },
  {
    id: 'heartbeat',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'client', kind: 'pc', x: 12, y: 32 },
        { id: 'server', kind: 'server', x: 84, y: 32 },
      ],
      links: [['client', 'server']],
    },
    actions: [
      packet(1.5, 2.4, 'client', 'server', 'ok'),
      packet(4.2, 2.4, 'server', 'client', 'ok'),
      packet(7.4, 2.4, 'client', 'server', 'ok'),
      packet(10, 2.4, 'server', 'client', 'ok'),
    ],
    note: true,
    info,
  },
  {
    id: 'flaw',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'stranger', kind: 'pc', x: 8, y: 32 },
        { id: 'server', kind: 'server', x: 50, y: 32 },
        { id: 'secrets', kind: 'key', x: 88, y: 32 },
      ],
      links: [
        ['stranger', 'server'],
        ['server', 'secrets'],
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 9, focus: 'server', zoom: 1.12 },
    ],
    actions: [
      state(0.5, 'server', 'vulnerable'),
      packet(2, 2, 'stranger', 'server', 'warn'),
      packet(4.6, 2.2, 'secrets', 'server'),
      packet(6.8, 2.6, 'server', 'stranger'),
      state(9.4, 'server', 'compromised'),
      state(9.4, 'secrets', 'compromised'),
      { type: 'impact', at: 9.4 },
      { type: 'counter', at: 6.8, duration: 3, key: 'kb', from: 0, to: 64 },
    ],
    note: true,
    info,
  },
  {
    id: 'notrace',
    duration: 12,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'request', tone: 'warn' },
      { type: 'line', at: 2.6, key: 'logs', tone: 'ok' },
      { type: 'line', at: 4.8, key: 'repeat', tone: 'danger' },
      { type: 'line', at: 7, key: 'unknown', tone: 'danger' },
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
        { id: 'introduced', date: '2011-12-31' },
        { id: 'release', date: '2012-03-14' },
        { id: 'advisory', date: '2014-04-07' },
      ],
    },
    actions: [
      state(0.8, 'introduced', 'vulnerable'),
      state(4, 'release', 'compromised'),
      state(7.2, 'advisory', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'discovery',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'google', kind: 'pc', x: 10, y: 14 },
        { id: 'codenomicon', kind: 'pc', x: 10, y: 50 },
        { id: 'openssl', kind: 'server', x: 56, y: 32 },
        { id: 'fix', kind: 'file', x: 92, y: 32 },
      ],
      links: [
        ['google', 'openssl'],
        ['codenomicon', 'openssl'],
        ['openssl', 'fix'],
      ],
    },
    actions: [
      state(0.5, 'openssl', 'vulnerable'),
      packet(2, 2.2, 'google', 'openssl', 'warn'),
      packet(3.6, 2.2, 'codenomicon', 'openssl', 'warn'),
      packet(7, 2.2, 'openssl', 'fix', 'ok'),
      state(9.4, 'openssl', 'protected'),
      state(9.8, 'fix', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'shared',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'shop', kind: 'server', x: 84, y: 2 },
        { id: 'bank', kind: 'server', x: 84, y: 18 },
        { id: 'mail', kind: 'server', x: 84, y: 34 },
        { id: 'router', kind: 'router', x: 84, y: 50 },
        { id: 'library', kind: 'file', x: 30, y: 32 },
      ],
      links: [
        ['library', 'shop'],
        ['library', 'bank'],
        ['library', 'mail'],
        ['library', 'router'],
      ],
    },
    actions: [
      state(0.5, 'library', 'vulnerable'),
      packet(2, 1.8, 'library', 'shop', 'warn'),
      packet(2.3, 1.8, 'library', 'bank', 'warn'),
      packet(2.6, 1.8, 'library', 'mail', 'warn'),
      packet(2.9, 1.8, 'library', 'router', 'warn'),
      state(4.8, 'shop', 'vulnerable'),
      state(5.1, 'bank', 'vulnerable'),
      state(5.4, 'mail', 'vulnerable'),
      state(5.7, 'router', 'vulnerable'),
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
        { id: 'scanner', kind: 'pc', x: 10, y: 32 },
        { id: 'internet', kind: 'internet', x: 40, y: 32 },
        { id: 'site1', kind: 'server', x: 78, y: 10 },
        { id: 'site2', kind: 'server', x: 90, y: 32 },
        { id: 'site3', kind: 'server', x: 78, y: 54 },
      ],
      links: [
        ['scanner', 'internet'],
        ['internet', 'site1'],
        ['internet', 'site2'],
        ['internet', 'site3'],
      ],
    },
    actions: [
      packet(1, 1.6, 'scanner', 'internet', 'warn'),
      packet(2.6, 1.8, 'internet', 'site1', 'warn'),
      packet(2.8, 1.8, 'internet', 'site2', 'warn'),
      packet(3, 1.8, 'internet', 'site3', 'warn'),
      state(4.8, 'site1', 'vulnerable'),
      state(5.2, 'site2', 'vulnerable'),
      state(5.6, 'site3', 'vulnerable'),
      { type: 'counter', at: 2.6, duration: 7, key: 'sites', from: 0, to: 500000 },
    ],
    note: true,
    info,
  },
  {
    id: 'patch',
    duration: 12,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'advisory', tone: 'ok' },
      { type: 'line', at: 2.6, key: 'versions', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'fixed', tone: 'ok' },
      { type: 'line', at: 7, key: 'enough', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'keys',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'site', kind: 'server', x: 12, y: 32 },
        { id: 'oldkey', kind: 'key', x: 50, y: 12 },
        { id: 'newkey', kind: 'key', x: 50, y: 54 },
        { id: 'user', kind: 'pc', x: 88, y: 32 },
      ],
      links: [
        ['site', 'oldkey'],
        ['site', 'newkey'],
        ['oldkey', 'user'],
        ['newkey', 'user'],
      ],
    },
    actions: [
      state(0.5, 'site', 'protected'),
      state(0.5, 'oldkey', 'compromised'),
      packet(2, 2, 'user', 'oldkey', 'warn'),
      { type: 'impact', at: 4 },
      packet(6.4, 2, 'site', 'newkey', 'ok'),
      state(8.4, 'newkey', 'protected'),
      packet(9.6, 2, 'newkey', 'user', 'ok'),
    ],
    note: true,
    info,
  },
  {
    id: 'tax',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'attacker', kind: 'pc', x: 10, y: 32 },
        { id: 'portal', kind: 'server', x: 50, y: 32 },
        { id: 'taxpayers', kind: 'file', x: 88, y: 32 },
      ],
      links: [
        ['attacker', 'portal'],
        ['portal', 'taxpayers'],
      ],
    },
    actions: [
      state(0.5, 'portal', 'vulnerable'),
      packet(2, 2, 'attacker', 'portal', 'warn'),
      packet(4.4, 2.2, 'portal', 'attacker'),
      state(6.8, 'portal', 'compromised'),
      state(7, 'taxpayers', 'compromised'),
      { type: 'impact', at: 6.8 },
      { type: 'counter', at: 4.4, duration: 4, key: 'sins', from: 0, to: 900 },
    ],
    note: true,
    info,
  },
  {
    id: 'hospitals',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'intruder', kind: 'pc', x: 8, y: 32 },
        { id: 'vpn', kind: 'router', x: 40, y: 32 },
        { id: 'hospitals', kind: 'server', x: 70, y: 14 },
        { id: 'records', kind: 'file', x: 92, y: 40 },
      ],
      links: [
        ['intruder', 'vpn'],
        ['vpn', 'hospitals'],
        ['hospitals', 'records'],
      ],
    },
    actions: [
      state(0.5, 'vpn', 'vulnerable'),
      packet(2, 2, 'intruder', 'vpn', 'warn'),
      state(4.4, 'vpn', 'compromised'),
      packet(5.2, 2, 'vpn', 'hospitals'),
      state(7.4, 'hospitals', 'compromised'),
      packet(8.4, 2, 'hospitals', 'records'),
      state(10.4, 'records', 'compromised'),
      { type: 'impact', at: 7.4 },
      { type: 'counter', at: 7, duration: 4, key: 'patients', from: 0, to: 4500000 },
    ],
    note: true,
    info,
  },
  {
    id: 'funding',
    duration: 13,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'volunteers', tone: 'warn' },
      { type: 'line', at: 2.8, key: 'everywhere', tone: 'danger' },
      { type: 'line', at: 5.2, key: 'initiative', tone: 'ok' },
      { type: 'line', at: 7.6, key: 'hire', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['patch', 'rotate', 'passwords', 'forward', 'inventory', 'support'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['patch', 'rotate', 'passwords', 'forward', 'inventory', 'support'].map((id, i) =>
      state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'sites', values: { n: 500000 } },
    { id: 'kb', values: { n: 64 } },
    { id: 'sins', values: { n: 900 } },
    { id: 'patients', values: { n: 4500000 } },
  ],
  lessons: ['shared', 'trace', 'rotate', 'funding'],
  protections: ['patch', 'rotate', 'passwords', 'forward', 'inventory', 'support'],
};

import type { Action, Cinematic } from '../../../engine/types';

/**
 * Gusano Morris (1988). Textos en `i18n/film.*.ts`, fuentes en `index.ts`.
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
    id: 'network',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'university1', kind: 'server', x: 12, y: 10 },
        { id: 'university2', kind: 'server', x: 12, y: 54 },
        { id: 'backbone', kind: 'router', x: 46, y: 32 },
        { id: 'lab', kind: 'server', x: 82, y: 10 },
        { id: 'agency', kind: 'server', x: 82, y: 54 },
      ],
      links: [
        ['university1', 'backbone'],
        ['university2', 'backbone'],
        ['backbone', 'lab'],
        ['backbone', 'agency'],
      ],
    },
    actions: [
      packet(1.5, 2, 'university1', 'backbone', 'ok'),
      packet(2.5, 2, 'backbone', 'lab', 'ok'),
      packet(4, 2, 'agency', 'backbone', 'ok'),
      packet(5, 2, 'backbone', 'university2', 'ok'),
      { type: 'counter', at: 1, duration: 8, key: 'computers', from: 0, to: 60000 },
    ],
    info,
  },
  {
    id: 'student',
    duration: 12,
    scene: {
      type: 'network',
      nodes: [
        { id: 'student', kind: 'pc', x: 14, y: 32 },
        { id: 'program', kind: 'file', x: 54, y: 32 },
        { id: 'goal', kind: 'internet', x: 88, y: 32 },
      ],
      links: [
        ['student', 'program'],
        ['program', 'goal'],
      ],
    },
    actions: [
      packet(1.8, 2.2, 'student', 'program', 'warn'),
      state(4.4, 'program', 'vulnerable'),
      packet(6, 2.4, 'program', 'goal', 'warn'),
    ],
    note: true,
    info,
  },
  {
    id: 'release',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'cornell', kind: 'pc', x: 8, y: 32 },
        { id: 'mit', kind: 'server', x: 46, y: 32 },
        { id: 'internet', kind: 'internet', x: 86, y: 32 },
      ],
      links: [
        ['cornell', 'mit'],
        ['mit', 'internet'],
      ],
    },
    actions: [
      packet(1.8, 2.4, 'cornell', 'mit', 'warn'),
      state(4.6, 'mit', 'compromised'),
      packet(6.2, 2.4, 'mit', 'internet'),
      { type: 'impact', at: 8.6 },
    ],
    note: true,
    info,
  },
  {
    id: 'doors',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'worm', kind: 'file', x: 8, y: 32 },
        { id: 'mailservice', kind: 'server', x: 56, y: 6 },
        { id: 'userinfo', kind: 'server', x: 56, y: 32 },
        { id: 'passwords', kind: 'key', x: 56, y: 58 },
        { id: 'host', kind: 'server', x: 90, y: 32 },
      ],
      links: [
        ['worm', 'mailservice'],
        ['worm', 'userinfo'],
        ['worm', 'passwords'],
        ['mailservice', 'host'],
        ['userinfo', 'host'],
        ['passwords', 'host'],
      ],
    },
    actions: [
      state(0.5, 'mailservice', 'vulnerable'),
      state(0.5, 'userinfo', 'vulnerable'),
      state(0.5, 'passwords', 'vulnerable'),
      packet(2, 2, 'worm', 'mailservice', 'warn'),
      packet(2.4, 2, 'worm', 'userinfo', 'warn'),
      packet(2.8, 2, 'worm', 'passwords', 'warn'),
      state(5.4, 'host', 'compromised'),
      { type: 'impact', at: 5.4 },
    ],
    note: true,
    info,
  },
  {
    id: 'spread',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'first', kind: 'server', x: 8, y: 32 },
        { id: 'a', kind: 'server', x: 38, y: 10 },
        { id: 'b', kind: 'server', x: 38, y: 54 },
        { id: 'c', kind: 'server', x: 68, y: 20 },
        { id: 'd', kind: 'server', x: 68, y: 46 },
        { id: 'e', kind: 'server', x: 92, y: 32 },
      ],
      links: [
        ['first', 'a'],
        ['first', 'b'],
        ['a', 'c'],
        ['b', 'd'],
        ['c', 'e'],
        ['d', 'e'],
      ],
    },
    actions: [
      state(0.5, 'first', 'compromised'),
      packet(1.8, 1.6, 'first', 'a'),
      packet(2.1, 1.6, 'first', 'b'),
      state(3.5, 'a', 'compromised'),
      state(3.8, 'b', 'compromised'),
      packet(4.6, 1.6, 'a', 'c'),
      packet(4.9, 1.6, 'b', 'd'),
      state(6.4, 'c', 'compromised'),
      state(6.7, 'd', 'compromised'),
      packet(7.6, 1.6, 'c', 'e'),
      packet(7.9, 1.6, 'd', 'e'),
      state(9.4, 'e', 'compromised'),
      { type: 'counter', at: 1.5, duration: 8, key: 'infected', from: 0, to: 6000 },
    ],
    note: true,
    info,
  },
  {
    id: 'bug',
    duration: 13,
    scene: { type: 'terminal' },
    camera: [
      { at: 0, zoom: 0.94 },
      { at: 13, zoom: 1.04 },
    ],
    actions: [
      { type: 'line', at: 0.5, key: 'plan', tone: 'ok' },
      { type: 'line', at: 2.8, key: 'again', tone: 'warn' },
      { type: 'line', at: 5.2, key: 'copies', tone: 'danger' },
      { type: 'line', at: 7.6, key: 'frozen', tone: 'danger' },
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
        { id: 'release', date: '1988-11-02' },
        { id: 'thousands', date: '1988-11-03' },
        { id: 'eradicated', date: '1988-11-04' },
      ],
    },
    actions: [
      state(0.8, 'release', 'vulnerable'),
      state(4, 'thousands', 'compromised'),
      state(7.2, 'eradicated', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'clogged',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'expert', kind: 'pc', x: 8, y: 32 },
        { id: 'route', kind: 'router', x: 46, y: 32 },
        { id: 'colleagues', kind: 'pc', x: 88, y: 32 },
      ],
      links: [
        ['expert', 'route'],
        ['route', 'colleagues'],
      ],
    },
    actions: [
      state(0.5, 'route', 'compromised'),
      packet(2, 2.4, 'expert', 'route', 'warn'),
      packet(4.6, 2.4, 'expert', 'route', 'warn'),
      { type: 'impact', at: 7 },
      packet(8.4, 2.4, 'route', 'colleagues', 'ok'),
    ],
    note: true,
    info,
  },
  {
    id: 'cure',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'berkeley', kind: 'pc', x: 10, y: 14 },
        { id: 'purdue', kind: 'pc', x: 10, y: 50 },
        { id: 'fix', kind: 'file', x: 52, y: 32 },
        { id: 'sites', kind: 'server', x: 90, y: 32 },
      ],
      links: [
        ['berkeley', 'fix'],
        ['purdue', 'fix'],
        ['fix', 'sites'],
      ],
    },
    actions: [
      state(0.5, 'sites', 'compromised'),
      packet(2, 2.2, 'berkeley', 'fix', 'ok'),
      packet(3.4, 2.2, 'purdue', 'fix', 'ok'),
      packet(6.6, 2.4, 'fix', 'sites', 'ok'),
      state(9.2, 'sites', 'protected'),
      state(9.6, 'fix', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'damage',
    duration: 12,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'nodata', tone: 'ok' },
      { type: 'line', at: 2.6, key: 'time', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'cost', tone: 'warn' },
      { type: 'line', at: 7, key: 'worse', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'trial',
    duration: 13,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'nolaw', tone: 'warn' },
      { type: 'line', at: 2.8, key: 'convicted', tone: 'danger' },
      { type: 'line', at: 5.2, key: 'sentence', tone: 'warn' },
      { type: 'line', at: 7.6, key: 'appeal', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'response',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'incident', kind: 'server', x: 8, y: 32 },
        { id: 'center', kind: 'server', x: 50, y: 32 },
        { id: 'site1', kind: 'pc', x: 88, y: 10 },
        { id: 'site2', kind: 'pc', x: 88, y: 32 },
        { id: 'site3', kind: 'pc', x: 88, y: 54 },
      ],
      links: [
        ['incident', 'center'],
        ['center', 'site1'],
        ['center', 'site2'],
        ['center', 'site3'],
      ],
    },
    actions: [
      state(0.5, 'incident', 'compromised'),
      packet(2, 2.2, 'incident', 'center', 'warn'),
      state(4.6, 'center', 'protected'),
      packet(5.4, 2, 'center', 'site1', 'ok'),
      packet(5.8, 2, 'center', 'site2', 'ok'),
      packet(6.2, 2, 'center', 'site3', 'ok'),
      state(8, 'site1', 'protected'),
      state(8.4, 'site2', 'protected'),
      state(8.8, 'site3', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'patches',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'vendor', kind: 'server', x: 10, y: 32 },
        { id: 'fix', kind: 'file', x: 48, y: 32 },
        { id: 'site', kind: 'server', x: 88, y: 32 },
      ],
      links: [
        ['vendor', 'fix'],
        ['fix', 'site'],
      ],
    },
    actions: [
      state(0.5, 'site', 'vulnerable'),
      packet(2, 2.2, 'vendor', 'fix', 'ok'),
      packet(4.6, 2.4, 'fix', 'site', 'warn'),
      state(8, 'site', 'compromised'),
      { type: 'impact', at: 8 },
    ],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['patch', 'passwords', 'services', 'response', 'channel', 'monitor'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['patch', 'passwords', 'services', 'response', 'channel', 'monitor'].map((id, i) =>
      state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'computers', values: { n: 60000 } },
    { id: 'infected', values: { n: 6000 } },
    { id: 'days', values: { n: 2 } },
    { id: 'hours', values: { n: 400 } },
  ],
  lessons: ['first', 'patches', 'coordination', 'law'],
  protections: ['patch', 'passwords', 'services', 'response', 'channel', 'monitor'],
};

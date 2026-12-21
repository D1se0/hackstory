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
    scene: { type: 'card', id: 'size', style: 'number' },
    actions: [],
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
    scene: { type: 'card', id: 'mit', style: 'date' },
    actions: [],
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
    scene: { type: 'grid', id: 'infected', cols: 30, rows: 6, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 7, key: 'infected', to: 0.1 }],
    note: true,
    info,
  },
  {
    id: 'bug',
    duration: 13,
    scene: { type: 'terminal', skin: 'log' },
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
    scene: { type: 'inbox', messages: ['harvard', 'berkeley'] },
    actions: [
      { type: 'state', at: 2.2, target: 'harvard', state: 'vulnerable' },
      { type: 'state', at: 5.2, target: 'berkeley', state: 'scanned' },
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
    scene: { type: 'terminal', skin: 'memo' },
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
    scene: { type: 'terminal', skin: 'notice' },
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
    scene: { type: 'flow', stages: ['worm', 'cert', 'future'] },
    actions: [
      { type: 'state', at: 0.8, target: 'worm', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.5, from: 'worm', to: 'cert', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'cert', state: 'protected' },
      { type: 'packet', at: 4.4, duration: 1.5, from: 'cert', to: 'future', tone: 'ok' },
      { type: 'state', at: 6, target: 'future', state: 'protected' },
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

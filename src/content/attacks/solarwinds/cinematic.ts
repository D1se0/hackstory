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
    scene: { type: 'flow', stages: ['vendor', 'build', 'channel', 'customer'] },
    actions: [
      { type: 'state', at: 0.8, target: 'vendor', state: 'protected' },
      { type: 'packet', at: 1.6, duration: 1.2, from: 'vendor', to: 'build', tone: 'ok' },
      { type: 'state', at: 2.8, target: 'build', state: 'protected' },
      { type: 'packet', at: 3.6, duration: 1.2, from: 'build', to: 'channel', tone: 'ok' },
      { type: 'state', at: 4.8, target: 'channel', state: 'protected' },
      { type: 'packet', at: 5.6, duration: 1.2, from: 'channel', to: 'customer', tone: 'ok' },
      { type: 'state', at: 6.8, target: 'customer', state: 'protected' },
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
    scene: { type: 'layers', layers: ['factory', 'product', 'customers'] },
    actions: [
      { type: 'state', at: 0.8, target: 'factory', state: 'compromised' },
      { type: 'packet', at: 2, duration: 1.4, from: 'factory', to: 'product', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'product', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'product', to: 'customers', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'customers', state: 'vulnerable' },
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
    scene: { type: 'terminal', skin: 'log' },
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
    scene: { type: 'card', id: 'downloads', style: 'number' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'sleep',
    duration: 12,
    scene: { type: 'terminal', skin: 'memo' },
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
    scene: { type: 'grid', id: 'chosen', cols: 36, rows: 8, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 2, duration: 6, key: 'infected', to: 0.02 }],
    note: true,
    info,
  },
  {
    id: 'discovery',
    duration: 13,
    scene: {
      type: 'timeline',
      layout: 'ledger',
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
    scene: { type: 'card', id: 'toll', style: 'number' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'cleanup',
    duration: 12,
    scene: { type: 'terminal', skin: 'notice' },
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
      layout: 'ledger',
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

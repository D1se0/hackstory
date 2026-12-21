import type { Action, Cinematic } from '../../../engine/types';

/**
 * Log4Shell (2021). Textos en `i18n/film.*.ts`, fuentes en `index.ts`.
 * Las redes son esquemas ilustrativos: no se muestra cómo se explota el fallo ni código alguno.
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

const MEASURES = ['inventory', 'update', 'egress', 'vendors', 'response', 'support'];

export const steps: Cinematic['steps'] = [
  {
    id: 'library',
    duration: 13,
    scene: { type: 'dossier', pages: [{ id: 'csrb', lines: 3 }] },
    actions: [{ type: 'state', at: 2, target: 'csrb', state: 'scanned' }],
    note: true,
    info,
  },
  {
    id: 'volunteers',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'maintainers', kind: 'pc', x: 8, y: 32 },
        { id: 'project', kind: 'file', x: 46, y: 32 },
        { id: 'products', kind: 'server', x: 88, y: 32 },
      ],
      links: [
        ['maintainers', 'project'],
        ['project', 'products'],
      ],
    },
    actions: [
      packet(1.8, 2.2, 'maintainers', 'project', 'ok'),
      packet(5, 2.6, 'project', 'products', 'ok'),
      state(8, 'products', 'vulnerable'),
    ],
    note: true,
    info,
  },
  {
    id: 'discovery',
    duration: 13,
    scene: { type: 'card', id: 'notice', style: 'date' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'flaw',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'outside', kind: 'internet', x: 8, y: 32 },
        { id: 'service', kind: 'server', x: 46, y: 32 },
        { id: 'logbook', kind: 'file', x: 88, y: 32 },
      ],
      links: [
        ['outside', 'service'],
        ['service', 'logbook'],
      ],
    },
    actions: [
      state(0.5, 'logbook', 'vulnerable'),
      packet(2, 2.4, 'outside', 'service', 'warn'),
      packet(5, 2.4, 'service', 'logbook', 'warn'),
      state(7.6, 'logbook', 'compromised'),
      { type: 'impact', at: 7.6 },
    ],
    note: true,
    info,
  },
  {
    id: 'public',
    duration: 12,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'published', tone: 'warn' },
      { type: 'line', at: 2.6, key: 'scanning', tone: 'danger' },
      { type: 'line', at: 4.8, key: 'actors', tone: 'danger' },
      { type: 'line', at: 7, key: 'extended', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'where',
    duration: 14,
    scene: { type: 'layers', layers: ['app', 'vendor', 'logger'] },
    actions: [
      { type: 'state', at: 1, target: 'app', state: 'scanned' },
      { type: 'packet', at: 2, duration: 1.4, from: 'app', to: 'vendor', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'vendor', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'vendor', to: 'logger', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'logger', state: 'compromised' },
    ],
    note: true,
    info,
  },
  {
    id: 'patches',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'first', tone: 'warn' },
      { type: 'line', at: 3, key: 'incomplete', tone: 'danger' },
      { type: 'line', at: 5.6, key: 'second', tone: 'ok' },
      { type: 'line', at: 8, key: 'denial', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'timeline',
    duration: 14,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'reported', date: '2021-11-24' },
        { id: 'disclosed', date: '2021-12-09' },
        { id: 'fixed', date: '2021-12-13' },
        { id: 'directive', date: '2021-12-17' },
        { id: 'review', date: '2022-07-11' },
      ],
    },
    actions: [
      state(0.8, 'reported', 'scanned'),
      state(3, 'disclosed', 'compromised'),
      state(5.2, 'fixed', 'protected'),
      state(7.2, 'directive', 'protected'),
      state(9.4, 'review', 'scanned'),
    ],
    note: true,
    info,
  },
  {
    id: 'directive',
    duration: 13,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'ed', tone: 'ok' },
      { type: 'line', at: 2.6, key: 'list', tone: 'ok' },
      { type: 'line', at: 4.8, key: 'monitor', tone: 'ok' },
      { type: 'line', at: 7, key: 'report', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'wide',
    duration: 14,
    scene: { type: 'grid', id: 'probes', cols: 30, rows: 6, legend: ['ok', 'isolated'] },
    actions: [{ type: 'progress', at: 1.5, duration: 7, key: 'isolated', to: 0.92 }],
    note: true,
    info,
  },
  {
    id: 'review',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'board', kind: 'pc', x: 8, y: 32 },
        { id: 'report', kind: 'file', x: 48, y: 32 },
        { id: 'industry', kind: 'server', x: 88, y: 8 },
        { id: 'government', kind: 'server', x: 88, y: 56 },
      ],
      links: [
        ['board', 'report'],
        ['report', 'industry'],
        ['report', 'government'],
      ],
    },
    actions: [
      packet(1.6, 2.2, 'board', 'report', 'ok'),
      packet(4.8, 2.2, 'report', 'industry', 'ok'),
      packet(5.4, 2.2, 'report', 'government', 'ok'),
      { type: 'counter', at: 2, duration: 6, key: 'recommendations', from: 0, to: 19 },
    ],
    note: true,
    info,
  },
  {
    id: 'endemic',
    duration: 13,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'serious', tone: 'warn' },
      { type: 'line', at: 2.8, key: 'endemic', tone: 'danger' },
      { type: 'line', at: 5.2, key: 'identify', tone: 'warn' },
      { type: 'line', at: 7.6, key: 'volunteer', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'inventory',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'list', kind: 'file', x: 8, y: 32 },
        { id: 'software', kind: 'server', x: 50, y: 10 },
        { id: 'component', kind: 'key', x: 50, y: 54 },
        { id: 'alert', kind: 'pc', x: 90, y: 32 },
      ],
      links: [
        ['list', 'software'],
        ['software', 'component'],
        ['component', 'alert'],
      ],
    },
    actions: [
      state(0.5, 'component', 'vulnerable'),
      packet(2, 2, 'list', 'software', 'ok'),
      packet(4.6, 2, 'software', 'component', 'ok'),
      state(7, 'component', 'scanned'),
      packet(7.6, 2.2, 'component', 'alert', 'ok'),
      state(10, 'component', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: { type: 'defense', measures: MEASURES },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: MEASURES.map((id, i) => state(1.2 + i * 1.8, id, 'protected')),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'days', values: { n: 15 } },
    { id: 'recommendations', values: { n: 19 } },
    { id: 'organizations', values: { n: 80 } },
    { id: 'years', values: { n: 10 } },
  ],
  lessons: ['inventory', 'volunteers', 'patches', 'endemic'],
  protections: MEASURES,
};

import type { Action, Cinematic } from '../../../engine/types';

/**
 * NotPetya. Los textos están en `i18n/film.*.ts` y las fuentes en `index.ts`.
 * Los arcos de los mapas son ilustrativos.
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
    id: 'context',
    duration: 11,
    scene: {
      type: 'map',
      places: [
        { id: 'kyiv', location: [30.52, 50.45], side: 'top' },
        { id: 'odesa', location: [30.73, 46.48], side: 'right' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 8, focus: 'kyiv', zoom: 3.4 },
    ],
    actions: [state(3, 'kyiv', 'scanned'), state(5, 'odesa', 'scanned')],
    info,
  },
  {
    id: 'backdoor',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'attacker', kind: 'pc', x: 10, y: 32 },
        { id: 'vendor', kind: 'server', x: 40, y: 32 },
        { id: 'company1', kind: 'pc', x: 78, y: 12 },
        { id: 'company2', kind: 'pc', x: 90, y: 32 },
        { id: 'company3', kind: 'pc', x: 78, y: 52 },
      ],
      links: [
        ['attacker', 'vendor'],
        ['vendor', 'company1'],
        ['vendor', 'company2'],
        ['vendor', 'company3'],
      ],
    },
    camera: [
      { at: 0, focus: 'vendor', zoom: 1.5 },
      { at: 5, focus: 'vendor', zoom: 1.5 },
      { at: 8, zoom: 1 },
    ],
    actions: [
      packet(1.5, 2, 'attacker', 'vendor'),
      state(3.5, 'vendor', 'compromised'),
      packet(7, 1.8, 'vendor', 'company1', 'warn'),
      packet(7.4, 1.8, 'vendor', 'company2', 'warn'),
      packet(7.8, 1.8, 'vendor', 'company3', 'warn'),
      state(8.8, 'company1', 'vulnerable'),
      state(9.2, 'company2', 'vulnerable'),
      state(9.6, 'company3', 'vulnerable'),
    ],
    info,
  },
  {
    id: 'update',
    duration: 12,
    scene: { type: 'terminal' },
    camera: [
      { at: 0, zoom: 0.94 },
      { at: 12, zoom: 1.04 },
    ],
    actions: [
      { type: 'line', at: 0.5, key: 'date', tone: 'warn' },
      { type: 'line', at: 1.8, duration: 1.6, key: 'available', prompt: true },
      { type: 'progress', at: 3.8, duration: 2.8, key: 'install' },
      { type: 'line', at: 7, key: 'signed', tone: 'ok' },
      { type: 'line', at: 8.6, key: 'hidden', tone: 'danger' },
      { type: 'line', at: 10, key: 'inside', tone: 'danger' },
      { type: 'impact', at: 10 },
    ],
    note: true,
    info,
  },
  {
    id: 'exploit',
    duration: 12,
    scene: {
      type: 'network',
      nodes: [
        { id: 'first', kind: 'pc', x: 14, y: 32 },
        { id: 'old1', kind: 'server', x: 52, y: 12 },
        { id: 'old2', kind: 'pc', x: 52, y: 52 },
        { id: 'patched', kind: 'pc', x: 86, y: 32 },
      ],
      links: [
        ['first', 'old1'],
        ['first', 'old2'],
        ['first', 'patched'],
      ],
    },
    actions: [
      state(0.5, 'first', 'compromised'),
      state(1, 'patched', 'protected'),
      packet(2, 1.6, 'first', 'old1'),
      state(3.6, 'old1', 'compromised'),
      packet(4, 1.6, 'first', 'old2'),
      state(5.6, 'old2', 'compromised'),
      packet(7, 2, 'first', 'patched', 'warn'),
    ],
    info,
  },
  {
    id: 'credentials',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'first', kind: 'pc', x: 12, y: 32 },
        { id: 'password', kind: 'key', x: 38, y: 32 },
        { id: 'patched', kind: 'pc', x: 66, y: 12 },
        { id: 'domain', kind: 'server', x: 66, y: 52 },
        { id: 'everything', kind: 'server', x: 91, y: 32 },
      ],
      links: [
        ['first', 'password'],
        ['password', 'patched'],
        ['password', 'domain'],
        ['patched', 'everything'],
        ['domain', 'everything'],
      ],
    },
    actions: [
      state(0.5, 'first', 'compromised'),
      state(0.8, 'patched', 'protected'),
      packet(1.8, 1.6, 'first', 'password', 'warn'),
      state(3.4, 'password', 'compromised'),
      packet(5, 1.8, 'password', 'patched'),
      state(6.8, 'patched', 'compromised'),
      { type: 'impact', at: 6.8 },
      packet(7.4, 1.8, 'password', 'domain'),
      state(9.2, 'domain', 'compromised'),
      packet(10, 1.6, 'domain', 'everything'),
      state(11.6, 'everything', 'compromised'),
    ],
    info,
  },
  {
    id: 'boot',
    duration: 12,
    scene: { type: 'disk', files: 8 },
    actions: [{ type: 'impact', at: 6 }, state(6, 'boot', 'compromised')],
    note: true,
    info,
  },
  {
    id: 'fakecheck',
    duration: 14,
    scene: { type: 'disk', files: 8 },
    actions: [
      state(0, 'boot', 'compromised'),
      { type: 'progress', at: 1.5, duration: 7.5, key: 'check' },
      state(1.5, 'index', 'encrypted'),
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
    id: 'nopay',
    duration: 14,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, duration: 1.4, key: 'pay', prompt: true },
      { type: 'line', at: 2.6, duration: 1.6, key: 'proof', prompt: true },
      { type: 'line', at: 5, key: 'mailbox', tone: 'warn' },
      { type: 'line', at: 7, key: 'random', tone: 'danger' },
      { type: 'line', at: 9, key: 'nokey', tone: 'danger' },
      { type: 'line', at: 11, key: 'wiper', tone: 'danger' },
      { type: 'impact', at: 11 },
    ],
    note: true,
    info,
  },
  {
    id: 'world',
    duration: 12,
    scene: {
      type: 'map',
      places: [
        { id: 'ukraine', location: [30.52, 50.45], side: 'right' },
        { id: 'denmark', location: [12.57, 55.68], side: 'top' },
        { id: 'russia', location: [37.62, 55.76], side: 'top' },
        { id: 'usa', location: [-74.4, 40.5] },
        { id: 'netherlands', location: [4.9, 52.37], side: 'left' },
      ],
    },
    camera: [
      { at: 0, focus: 'ukraine', zoom: 2.6 },
      { at: 9, zoom: 1 },
    ],
    actions: [
      state(0.5, 'ukraine', 'compromised'),
      packet(2, 1.6, 'ukraine', 'russia'),
      state(3.6, 'russia', 'compromised'),
      packet(2.8, 1.8, 'ukraine', 'denmark'),
      state(4.6, 'denmark', 'compromised'),
      packet(3.6, 2, 'ukraine', 'netherlands'),
      state(5.6, 'netherlands', 'compromised'),
      packet(4.6, 2.8, 'ukraine', 'usa'),
      state(7.4, 'usa', 'compromised'),
      { type: 'counter', at: 1.5, duration: 8, key: 'countries', from: 1, to: 65 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'maersk',
    duration: 15,
    scene: {
      type: 'network',
      nodes: [
        { id: 'odesa', kind: 'pc', x: 9, y: 32 },
        { id: 'global', kind: 'router', x: 32, y: 32 },
        { id: 'ports', kind: 'server', x: 56, y: 12 },
        { id: 'directory', kind: 'server', x: 56, y: 52 },
        { id: 'ghana', kind: 'server', x: 89, y: 32 },
      ],
      links: [
        ['odesa', 'global'],
        ['global', 'ports'],
        ['global', 'directory'],
        ['directory', 'ghana'],
      ],
    },
    actions: [
      state(0.5, 'odesa', 'compromised'),
      packet(1, 1.4, 'odesa', 'global'),
      state(2.4, 'global', 'compromised'),
      packet(2.8, 1.4, 'global', 'ports'),
      state(4.2, 'ports', 'compromised'),
      packet(3.6, 1.4, 'global', 'directory'),
      state(5, 'directory', 'compromised'),
      { type: 'impact', at: 5 },
      state(7.5, 'ghana', 'protected'),
      packet(9, 2.2, 'ghana', 'directory', 'ok'),
      state(11.2, 'directory', 'protected'),
      packet(11.6, 1.4, 'directory', 'global', 'ok'),
      state(13, 'global', 'protected'),
    ],
    info,
  },
  {
    id: 'bill',
    duration: 14,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'merck' },
        { id: 'fedex' },
        { id: 'maersk' },
        { id: 'mondelez' },
        { id: 'chernobyl' },
      ],
    },
    actions: [
      state(1, 'merck', 'compromised'),
      state(2.6, 'fedex', 'compromised'),
      state(4.2, 'maersk', 'compromised'),
      state(5.8, 'mondelez', 'compromised'),
      state(7.4, 'chernobyl', 'vulnerable'),
      { type: 'counter', at: 1, duration: 9, key: 'billion', from: 0, to: 10 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'attribution',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'attack', date: '2017-06-27' },
        { id: 'governments', date: '2018-02-15' },
        { id: 'denial', date: '2018-02-15' },
        { id: 'charges', date: '2020-10-19' },
      ],
    },
    actions: [
      state(0.8, 'attack', 'compromised'),
      state(3, 'governments', 'vulnerable'),
      state(5.5, 'denial', 'scanned'),
      state(8, 'charges', 'vulnerable'),
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['segmentation', 'privileges', 'updates', 'offline', 'suppliers', 'rebuild'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['segmentation', 'privileges', 'updates', 'offline', 'suppliers', 'rebuild'].map(
      (id, i) => state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'countries', values: { n: 64 } },
    { id: 'machines', values: { n: 12500 } },
    { id: 'damage', values: { n: 10000 } },
    { id: 'maersk', values: { n: 45000 } },
  ],
  lessons: ['supply', 'credentials', 'wiper', 'collateral'],
  protections: ['segment', 'admin', 'update', 'backup', 'vendors', 'plan'],
};

import type { Action, Cinematic } from '../../../engine/types';

/**
 * Mirai. Los textos están en `i18n/film.*.ts` y las fuentes en `index.ts`.
 * Los arcos de los mapas y las posiciones de los dispositivos son ilustrativos.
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
    id: 'things',
    duration: 12,
    scene: { type: 'grid', id: 'devices', cols: 18, rows: 5, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 6, key: 'infected', to: 0.7 }],
    info,
  },
  {
    id: 'scan',
    duration: 12,
    scene: { type: 'terminal', skin: 'log' },
    camera: [
      { at: 0, zoom: 0.94 },
      { at: 12, zoom: 1.04 },
    ],
    actions: [
      { type: 'line', at: 0.5, key: 'seek', tone: 'warn' },
      { type: 'line', at: 2.4, key: 'try', tone: 'warn' },
      { type: 'line', at: 4.4, key: 'enter', tone: 'danger' },
      { type: 'line', at: 6.4, key: 'hide', tone: 'danger' },
      { type: 'line', at: 8.6, key: 'again', tone: 'danger' },
      { type: 'impact', at: 4.4 },
    ],
    note: true,
    info,
  },
  {
    id: 'spread',
    duration: 13,
    scene: { type: 'botnet', bots: 150 },
    actions: [
      { type: 'progress', at: 1, duration: 9, key: 'infect' },
      { type: 'counter', at: 1, duration: 9, key: 'devices', from: 0, to: 64500 },
    ],
    note: true,
    info,
  },
  {
    id: 'where',
    duration: 12,
    scene: {
      type: 'map',
      places: [
        { id: 'brazil', location: [-47.9, -15.8], side: 'right' },
        { id: 'colombia', location: [-74.1, 4.7], side: 'left' },
        { id: 'vietnam', location: [105.8, 21], side: 'right' },
        { id: 'china', location: [116.4, 39.9], side: 'top' },
        { id: 'korea', location: [127, 37.5], side: 'right' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 9, zoom: 1 },
    ],
    actions: [
      state(1.5, 'brazil', 'compromised'),
      state(3, 'colombia', 'compromised'),
      state(4.5, 'vietnam', 'compromised'),
      state(6, 'china', 'compromised'),
      state(7.5, 'korea', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'control',
    duration: 13,
    scene: { type: 'layers', layers: ['c2', 'swarm', 'victim'] },
    actions: [
      { type: 'state', at: 1, target: 'c2', state: 'compromised' },
      { type: 'packet', at: 2, duration: 1.4, from: 'c2', to: 'swarm', tone: 'danger' },
      { type: 'state', at: 3.4, target: 'swarm', state: 'compromised' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'swarm', to: 'victim', tone: 'danger' },
      { type: 'state', at: 5.8, target: 'victim', state: 'vulnerable' },
    ],
    info,
  },
  {
    id: 'krebs',
    duration: 13,
    scene: { type: 'botnet', bots: 150 },
    actions: [
      state(2, 'target', 'compromised'),
      { type: 'impact', at: 2 },
      { type: 'counter', at: 2, duration: 6, key: 'gbps', from: 0, to: 620 },
    ],
    note: true,
    info,
  },
  {
    id: 'ovh',
    duration: 12,
    scene: {
      type: 'map',
      places: [
        { id: 'ovh', location: [3.17, 50.69], side: 'top' },
        { id: 'brazil', location: [-47.9, -15.8], side: 'right' },
        { id: 'vietnam', location: [105.8, 21], side: 'right' },
      ],
    },
    camera: [
      { at: 0, focus: 'ovh', zoom: 2.4 },
      { at: 7, zoom: 1 },
    ],
    actions: [
      state(0.4, 'brazil', 'compromised'),
      state(0.4, 'vietnam', 'compromised'),
      packet(1.4, 2.6, 'brazil', 'ovh'),
      packet(1.8, 2.6, 'vietnam', 'ovh'),
      state(4.2, 'ovh', 'compromised'),
      { type: 'impact', at: 4.2 },
      { type: 'counter', at: 3.5, duration: 6, key: 'gbps', from: 0, to: 1100 },
    ],
    note: true,
    info,
  },
  {
    id: 'release',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'start', date: '2016-08-01' },
        { id: 'krebs', date: '2016-09-20' },
        { id: 'source', date: '2016-09-30' },
        { id: 'alert', date: '2016-10-14' },
        { id: 'dyn', date: '2016-10-21' },
      ],
    },
    actions: [
      state(0.8, 'start', 'compromised'),
      state(3, 'krebs', 'compromised'),
      state(5.2, 'source', 'vulnerable'),
      state(7.4, 'alert', 'scanned'),
      state(9.6, 'dyn', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'dns',
    duration: 14,
    scene: { type: 'flow', stages: ['browser', 'names', 'site'] },
    actions: [
      { type: 'packet', at: 1, duration: 1.4, from: 'browser', to: 'names', tone: 'ok' },
      { type: 'state', at: 2.6, target: 'names', state: 'protected' },
      { type: 'packet', at: 3.4, duration: 1.4, from: 'names', to: 'site', tone: 'ok' },
      { type: 'state', at: 4.8, target: 'site', state: 'protected' },
      { type: 'state', at: 6.5, target: 'names', state: 'compromised' },
      { type: 'packet', at: 7.2, duration: 1.4, from: 'browser', to: 'names', tone: 'danger' },
      { type: 'state', at: 8.8, target: 'site', state: 'vulnerable' },
    ],
    note: true,
    info,
  },
  {
    id: 'dyn',
    duration: 13,
    scene: { type: 'botnet', bots: 150 },
    actions: [
      state(1.5, 'target', 'compromised'),
      { type: 'impact', at: 1.5 },
      state(5.5, 'target', 'protected'),
      state(7.5, 'target', 'compromised'),
      { type: 'impact', at: 7.5 },
      { type: 'counter', at: 1.5, duration: 9, key: 'ips', from: 0, to: 107500 },
    ],
    note: true,
    info,
  },
  {
    id: 'outage',
    duration: 14,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'wave1' },
        { id: 'twitter' },
        { id: 'netflix' },
        { id: 'paypal' },
        { id: 'wave2' },
      ],
    },
    actions: [
      state(1, 'wave1', 'compromised'),
      state(3, 'twitter', 'vulnerable'),
      state(4.8, 'netflix', 'vulnerable'),
      state(6.6, 'paypal', 'vulnerable'),
      state(8.6, 'wave2', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'authors',
    duration: 14,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'code', date: '2016-09-30' },
        { id: 'plea', date: '2017-12-08' },
        { id: 'sentence', date: '2018-09-18' },
        { id: 'unknown' },
      ],
    },
    actions: [
      state(0.8, 'code', 'vulnerable'),
      state(3.4, 'plea', 'scanned'),
      state(6, 'sentence', 'scanned'),
      state(9, 'unknown', 'vulnerable'),
    ],
    note: true,
    info,
  },
  {
    id: 'variants',
    duration: 12,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'public', tone: 'warn' },
      { type: 'line', at: 2.4, key: 'variants', tone: 'danger' },
      { type: 'line', at: 4.6, key: 'servers', tone: 'danger' },
      { type: 'line', at: 6.8, key: 'liberia', tone: 'danger' },
      { type: 'line', at: 9, key: 'still', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['password', 'remote', 'updates', 'upnp', 'reboot', 'vendors'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['password', 'remote', 'updates', 'upnp', 'reboot', 'vendors'].map((id, i) =>
      state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'peak', values: { n: 600000 } },
    { id: 'krebs', values: { n: 620 } },
    { id: 'ovh', values: { n: 1100 } },
    { id: 'dyn', values: { n: 107500 } },
  ],
  lessons: ['password', 'scale', 'single', 'public'],
  protections: ['change', 'remote', 'update', 'upnp', 'segment', 'buy'],
};

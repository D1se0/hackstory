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
    scene: {
      type: 'network',
      nodes: [
        { id: 'camera', kind: 'camera', x: 12, y: 12 },
        { id: 'recorder', kind: 'server', x: 12, y: 52 },
        { id: 'router', kind: 'router', x: 48, y: 32 },
        { id: 'internet', kind: 'internet', x: 88, y: 32 },
      ],
      links: [
        ['camera', 'router'],
        ['recorder', 'router'],
        ['router', 'internet'],
      ],
    },
    actions: [
      packet(1, 1.8, 'camera', 'router', 'ok'),
      packet(1.6, 1.8, 'recorder', 'router', 'ok'),
      packet(3, 2, 'router', 'internet', 'ok'),
      state(6, 'camera', 'vulnerable'),
      state(7, 'recorder', 'vulnerable'),
      state(8, 'router', 'vulnerable'),
    ],
    info,
  },
  {
    id: 'scan',
    duration: 12,
    scene: { type: 'terminal' },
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
    scene: {
      type: 'network',
      nodes: [
        { id: 'owner', kind: 'pc', x: 9, y: 32 },
        { id: 'server', kind: 'server', x: 36, y: 32 },
        { id: 'bot1', kind: 'camera', x: 64, y: 10 },
        { id: 'bot2', kind: 'router', x: 64, y: 32 },
        { id: 'bot3', kind: 'camera', x: 64, y: 54 },
        { id: 'victim', kind: 'server', x: 91, y: 32 },
      ],
      links: [
        ['owner', 'server'],
        ['server', 'bot1'],
        ['server', 'bot2'],
        ['server', 'bot3'],
        ['bot1', 'victim'],
        ['bot2', 'victim'],
        ['bot3', 'victim'],
      ],
    },
    actions: [
      state(0.5, 'bot1', 'compromised'),
      state(0.5, 'bot2', 'compromised'),
      state(0.5, 'bot3', 'compromised'),
      packet(1.5, 1.6, 'owner', 'server', 'warn'),
      state(3.1, 'server', 'compromised'),
      packet(4, 1.6, 'server', 'bot1', 'warn'),
      packet(4.2, 1.6, 'server', 'bot2', 'warn'),
      packet(4.4, 1.6, 'server', 'bot3', 'warn'),
      packet(7, 2, 'bot1', 'victim'),
      packet(7.3, 2, 'bot2', 'victim'),
      packet(7.6, 2, 'bot3', 'victim'),
      packet(9.5, 2, 'bot1', 'victim'),
      packet(9.8, 2, 'bot2', 'victim'),
      packet(10.1, 2, 'bot3', 'victim'),
      state(9, 'victim', 'compromised'),
      { type: 'impact', at: 9 },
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
    scene: {
      type: 'network',
      nodes: [
        { id: 'you', kind: 'pc', x: 9, y: 32 },
        { id: 'directory', kind: 'server', x: 42, y: 32 },
        { id: 'siteA', kind: 'server', x: 82, y: 10 },
        { id: 'siteB', kind: 'server', x: 91, y: 32 },
        { id: 'siteC', kind: 'server', x: 82, y: 54 },
        { id: 'bots', kind: 'camera', x: 58, y: 58 },
      ],
      links: [
        ['you', 'directory'],
        ['directory', 'siteA'],
        ['directory', 'siteB'],
        ['directory', 'siteC'],
        ['bots', 'directory'],
      ],
    },
    actions: [
      packet(1, 1.4, 'you', 'directory', 'ok'),
      packet(2.4, 1.4, 'directory', 'you', 'ok'),
      packet(3.8, 1.8, 'you', 'siteB', 'ok'),
      state(6.5, 'bots', 'compromised'),
      packet(7, 1.4, 'bots', 'directory'),
      packet(7.4, 1.4, 'bots', 'directory'),
      packet(7.8, 1.4, 'bots', 'directory'),
      state(8.8, 'directory', 'compromised'),
      { type: 'impact', at: 8.8 },
      packet(10.5, 1.8, 'you', 'directory', 'warn'),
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
    scene: { type: 'terminal' },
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

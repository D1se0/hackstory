import type { Action, Cinematic } from '../../../../engine/types';

const packet = (
  at: number,
  duration: number,
  from: string,
  to: string,
  tone: 'danger' | 'warn' | 'ok' = 'danger',
): Action => ({ type: 'packet', at, duration, from, to, tone });
const state = (at: number, target: string, value: Extract<Action, { type: 'state' }>['state']) =>
  ({ type: 'state', at, target, state: value }) as const;
void packet;
void state;

export const steps: Cinematic['steps'] = [
  {
    id: 'summer',
    duration: 26,
    scene: { type: 'card', id: 'summer', style: 'date' },
    actions: [],
  },
  {
    id: 'things',
    duration: 30,
    scene: { type: 'grid', id: 'devices', cols: 18, rows: 5, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 10, key: 'infected', to: 0.7 }],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'factory',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'forgotten', lines: 3 },
        { id: 'defaults', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'forgotten', state: 'scanned' },
      { type: 'state', at: 6, target: 'defaults', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'scan',
    duration: 30,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'seek', tone: 'warn' },
      { type: 'line', at: 5, key: 'try', tone: 'warn' },
      { type: 'line', at: 10, key: 'enter', tone: 'danger' },
      { type: 'line', at: 15, key: 'hide', tone: 'danger' },
      { type: 'line', at: 20, key: 'again', tone: 'danger' },
      { type: 'impact', at: 10 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sixtytwo',
    duration: 24,
    scene: { type: 'card', id: 'sixtytwo', style: 'number' },
    actions: [],
    info: { technical: true },
  },
  {
    id: 'memory',
    duration: 32,
    scene: { type: 'flow', stages: ['found', 'inmem', 'reboot', 'again'] },
    actions: [
      { type: 'state', at: 1, target: 'found', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'found', to: 'inmem', tone: 'danger' },
      { type: 'state', at: 3.2, target: 'inmem', state: 'compromised' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'inmem', to: 'reboot', tone: 'ok' },
      { type: 'state', at: 5.6, target: 'reboot', state: 'protected' },
      { type: 'packet', at: 6.6, duration: 1.4, from: 'reboot', to: 'again', tone: 'warn' },
      { type: 'state', at: 8, target: 'again', state: 'compromised' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'spread',
    duration: 32,
    scene: { type: 'botnet', bots: 150 },
    actions: [
      { type: 'progress', at: 1, duration: 12, key: 'infect' },
      { type: 'counter', at: 1, duration: 12, key: 'devices', from: 0, to: 64500 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'growth',
    duration: 28,
    scene: {
      type: 'chart',
      id: 'growth',
      kind: 'line',
      points: [0.02, 0.17, 0.3, 0.45, 0.6, 0.74, 0.86, 0.95, 1],
      marks: [
        { id: 'ten', at: 0.17 },
        { id: 'twenty', at: 1 },
      ],
      draw: 12,
    },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'where',
    duration: 32,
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
    actions: [
      { type: 'state', at: 1.5, target: 'brazil', state: 'compromised' },
      { type: 'state', at: 3, target: 'colombia', state: 'compromised' },
      { type: 'state', at: 4.5, target: 'vietnam', state: 'compromised' },
      { type: 'state', at: 6, target: 'china', state: 'compromised' },
      { type: 'state', at: 7.5, target: 'korea', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'control',
    duration: 32,
    scene: { type: 'layers', layers: ['c2', 'swarm', 'victim'] },
    actions: [
      { type: 'state', at: 1, target: 'c2', state: 'compromised' },
      { type: 'packet', at: 2, duration: 1.4, from: 'c2', to: 'swarm', tone: 'danger' },
      { type: 'state', at: 3.4, target: 'swarm', state: 'compromised' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'swarm', to: 'victim', tone: 'danger' },
      { type: 'state', at: 5.8, target: 'victim', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'crowd',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'shop', lines: 3 },
        { id: 'queue', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'shop', state: 'scanned' },
      { type: 'state', at: 6, target: 'queue', state: 'vulnerable' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'krebs',
    duration: 30,
    scene: { type: 'botnet', bots: 150 },
    actions: [
      { type: 'state', at: 2, target: 'target', state: 'compromised' },
      { type: 'impact', at: 2 },
      { type: 'counter', at: 2, duration: 10, key: 'gbps', from: 0, to: 620 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'claim',
    duration: 30,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cisaattr', lines: 3 },
        { id: 'boast', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'cisaattr', state: 'scanned' },
      { type: 'state', at: 6, target: 'boast', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'ovh',
    duration: 30,
    scene: {
      type: 'map',
      places: [
        { id: 'ovh', location: [3.17, 50.69], side: 'top' },
        { id: 'brazil', location: [-47.9, -15.8], side: 'right' },
        { id: 'vietnam', location: [105.8, 21], side: 'right' },
      ],
    },
    actions: [
      { type: 'state', at: 0.4, target: 'brazil', state: 'compromised' },
      { type: 'state', at: 0.4, target: 'vietnam', state: 'compromised' },
      { type: 'packet', at: 1.4, duration: 2.6, from: 'brazil', to: 'ovh', tone: 'danger' },
      { type: 'packet', at: 1.8, duration: 2.6, from: 'vietnam', to: 'ovh', tone: 'danger' },
      { type: 'state', at: 4.2, target: 'ovh', state: 'compromised' },
      { type: 'impact', at: 4.2 },
      { type: 'counter', at: 3.5, duration: 8, key: 'gbps', from: 0, to: 1100 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'release',
    duration: 32,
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
      { type: 'state', at: 0.8, target: 'start', state: 'compromised' },
      { type: 'state', at: 3, target: 'krebs', state: 'compromised' },
      { type: 'state', at: 5.2, target: 'source', state: 'vulnerable' },
      { type: 'state', at: 7.4, target: 'alert', state: 'scanned' },
      { type: 'state', at: 9.6, target: 'dyn', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'dns',
    duration: 30,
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
    info: { technical: true, defense: true },
  },
  {
    id: 'dyn',
    duration: 32,
    scene: { type: 'botnet', bots: 150 },
    actions: [
      { type: 'state', at: 1.5, target: 'target', state: 'compromised' },
      { type: 'impact', at: 1.5 },
      { type: 'state', at: 5.5, target: 'target', state: 'protected' },
      { type: 'state', at: 7.5, target: 'target', state: 'compromised' },
      { type: 'impact', at: 7.5 },
      { type: 'counter', at: 1.5, duration: 10, key: 'ips', from: 0, to: 107500 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'dynfacts',
    duration: 34,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'confirmed', lines: 3 },
        { id: 'unverified', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'confirmed', state: 'protected' },
      { type: 'state', at: 7, target: 'unverified', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'outage',
    duration: 32,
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
      { type: 'state', at: 1, target: 'wave1', state: 'compromised' },
      { type: 'state', at: 3, target: 'twitter', state: 'vulnerable' },
      { type: 'state', at: 4.8, target: 'netflix', state: 'vulnerable' },
      { type: 'state', at: 6.6, target: 'paypal', state: 'vulnerable' },
      { type: 'state', at: 8.6, target: 'wave2', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'authors',
    duration: 32,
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
      { type: 'state', at: 0.8, target: 'code', state: 'vulnerable' },
      { type: 'state', at: 3.4, target: 'plea', state: 'scanned' },
      { type: 'state', at: 6, target: 'sentence', state: 'scanned' },
      { type: 'state', at: 9, target: 'unknown', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'sentence',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'terms', lines: 3 },
        { id: 'hypo', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'terms', state: 'scanned' },
      { type: 'state', at: 7, target: 'hypo', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'variants',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'public', tone: 'warn' },
      { type: 'line', at: 5, key: 'variants', tone: 'danger' },
      { type: 'line', at: 10, key: 'servers', tone: 'danger' },
      { type: 'line', at: 15, key: 'liberia', tone: 'danger' },
      { type: 'line', at: 20, key: 'still', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'peak',
    duration: 26,
    scene: { type: 'card', id: 'peak', style: 'number' },
    actions: [],
    note: true,
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['change', 'closeaccess', 'updatefw', 'separate'] },
    actions: [
      { type: 'state', at: 1, target: 'change', state: 'protected' },
      { type: 'state', at: 3.4, target: 'closeaccess', state: 'protected' },
      { type: 'state', at: 5.8, target: 'updatefw', state: 'protected' },
      { type: 'state', at: 8.2, target: 'separate', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['password', 'remote', 'updates', 'upnp', 'reboot', 'vendors'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'password', state: 'protected' },
      { type: 'state', at: 3.6, target: 'remote', state: 'protected' },
      { type: 'state', at: 6, target: 'updates', state: 'protected' },
      { type: 'state', at: 8.4, target: 'upnp', state: 'protected' },
      { type: 'state', at: 10.8, target: 'reboot', state: 'protected' },
      { type: 'state', at: 13.2, target: 'vendors', state: 'protected' },
    ],
    info: { technical: true, defense: true },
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

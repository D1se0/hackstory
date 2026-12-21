import type { Action, Cinematic } from '../../../engine/types';

/**
 * Stuxnet. Los textos están en `i18n/film.*.ts` y las fuentes en `index.ts`.
 * Las escenas de sala de control comprimen horas y semanas en segundos.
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
        { id: 'natanz', location: [51.73, 33.72], side: 'right' },
        { id: 'tehran', location: [51.39, 35.69], side: 'top' },
        { id: 'vienna', location: [16.37, 48.21], side: 'left' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 8, focus: 'natanz', zoom: 3.2 },
    ],
    actions: [state(3, 'natanz', 'scanned'), state(5, 'vienna', 'scanned')],
    info,
  },
  {
    id: 'airgap',
    duration: 12,
    scene: { type: 'flow', stages: ['web', 'engineering', 'plcs', 'machines'] },
    actions: [
      { type: 'state', at: 1, target: 'web', state: 'protected' },
      { type: 'state', at: 2, target: 'engineering', state: 'scanned' },
      { type: 'packet', at: 3, duration: 1.4, from: 'engineering', to: 'plcs', tone: 'warn' },
      { type: 'state', at: 4.6, target: 'plcs', state: 'scanned' },
      { type: 'packet', at: 5.4, duration: 1.4, from: 'plcs', to: 'machines', tone: 'warn' },
      { type: 'state', at: 7, target: 'machines', state: 'scanned' },
    ],
    info,
  },
  {
    id: 'usb',
    duration: 13,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'third', lines: 3 },
        { id: 'dutch', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'third', state: 'scanned' },
      { type: 'state', at: 4, target: 'dutch', state: 'vulnerable' },
    ],
    note: true,
    info,
  },
  {
    id: 'shortcut',
    duration: 13,
    scene: { type: 'terminal', skin: 'log' },
    camera: [
      { at: 0, zoom: 0.94 },
      { at: 13, zoom: 1.04 },
    ],
    actions: [
      { type: 'line', at: 0.6, duration: 1.4, key: 'plug', prompt: true },
      { type: 'line', at: 2.8, duration: 1.4, key: 'browse', prompt: true },
      { type: 'line', at: 4.8, key: 'icon' },
      { type: 'line', at: 6.4, key: 'flaw', tone: 'warn' },
      { type: 'line', at: 8.2, key: 'run', tone: 'danger' },
      { type: 'impact', at: 8.2 },
      { type: 'line', at: 10, key: 'noclick', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'disguise',
    duration: 12,
    scene: {
      type: 'network',
      nodes: [
        { id: 'realtek', kind: 'key', x: 14, y: 14 },
        { id: 'jmicron', kind: 'key', x: 14, y: 50 },
        { id: 'driver', kind: 'file', x: 48, y: 32 },
        { id: 'windows', kind: 'pc', x: 84, y: 32 },
      ],
      links: [
        ['realtek', 'driver'],
        ['jmicron', 'driver'],
        ['driver', 'windows'],
      ],
    },
    actions: [
      state(1, 'realtek', 'compromised'),
      packet(1.4, 1.6, 'realtek', 'driver', 'warn'),
      state(3.4, 'jmicron', 'compromised'),
      packet(3.8, 1.6, 'jmicron', 'driver', 'warn'),
      state(5.4, 'driver', 'vulnerable'),
      packet(6.4, 1.8, 'driver', 'windows'),
      state(8.2, 'windows', 'compromised'),
    ],
    info,
  },
  {
    id: 'spread',
    duration: 13,
    scene: { type: 'card', id: 'zerodays', style: 'number' },
    actions: [],
    info,
  },
  {
    id: 'world',
    duration: 12,
    scene: {
      type: 'map',
      places: [
        { id: 'iran', location: [52, 33], side: 'left' },
        { id: 'indonesia', location: [106.8, -6.2] },
        { id: 'india', location: [77.2, 28.6], side: 'top' },
        { id: 'azerbaijan', location: [49.9, 40.4], side: 'top' },
        { id: 'pakistan', location: [67, 24.9] },
      ],
    },
    camera: [
      { at: 0, focus: 'iran', zoom: 2.8 },
      { at: 9, focus: 'pakistan', zoom: 1.1 },
    ],
    actions: [
      state(0.6, 'iran', 'compromised'),
      packet(2, 2, 'iran', 'azerbaijan'),
      state(4, 'azerbaijan', 'compromised'),
      packet(3, 2, 'iran', 'pakistan'),
      state(5, 'pakistan', 'compromised'),
      packet(4, 2.4, 'iran', 'india'),
      state(6.4, 'india', 'compromised'),
      packet(5.5, 2.8, 'iran', 'indonesia'),
      state(8.3, 'indonesia', 'compromised'),
      { type: 'counter', at: 1, duration: 9, key: 'hosts', from: 0, to: 100000 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'target',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.6, duration: 1.4, key: 'siemens', prompt: true },
      { type: 'line', at: 2.8, duration: 1.4, key: 'controller', prompt: true },
      { type: 'line', at: 4.8, duration: 1.6, key: 'drives', prompt: true },
      { type: 'progress', at: 6.8, duration: 2.4, key: 'match' },
      { type: 'line', at: 9.4, key: 'no', tone: 'ok' },
      { type: 'line', at: 11, key: 'yes', tone: 'danger' },
      { type: 'impact', at: 11 },
    ],
    note: true,
    info,
  },
  {
    id: 'plc',
    duration: 11,
    scene: { type: 'layers', layers: ['engineer', 'library', 'controller'] },
    actions: [
      { type: 'state', at: 1, target: 'engineer', state: 'scanned' },
      { type: 'packet', at: 2, duration: 1.4, from: 'engineer', to: 'library', tone: 'warn' },
      { type: 'state', at: 3.4, target: 'library', state: 'compromised' },
      { type: 'packet', at: 4.4, duration: 1.4, from: 'library', to: 'controller', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'controller', state: 'compromised' },
    ],
    info,
  },
  {
    id: 'overpressure',
    duration: 15,
    scene: {
      type: 'control',
      metric: 'pressure',
      rotors: 8,
      max: 220,
      curve: [
        [0, 100],
        [5, 100],
        [12, 185],
        [15, 185],
      ],
      replayFrom: 3.5,
    },
    actions: [
      { type: 'impact', at: 5 },
      ...[2, 5, 7].map((n, i) => state(8 + i, `rotor${n}`, 'vulnerable')),
    ],
    note: true,
    info,
  },
  {
    id: 'speed',
    duration: 15,
    scene: {
      type: 'control',
      metric: 'speed',
      rotors: 8,
      max: 1600,
      curve: [
        [0, 1064],
        [2, 1064],
        [4, 1410],
        [6.5, 1410],
        [7.5, 1064],
        [9, 1064],
        [11, 2],
        [12, 2],
        [14, 1064],
      ],
    },
    actions: [
      { type: 'impact', at: 2 },
      state(4.2, 'rotor3', 'vulnerable'),
      state(5, 'rotor6', 'vulnerable'),
      state(6, 'rotor3', 'compromised'),
      { type: 'impact', at: 11 },
      state(13, 'rotor6', 'compromised'),
      state(13.6, 'rotor1', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'damage',
    duration: 12,
    scene: {
      type: 'control',
      metric: 'speed',
      rotors: 10,
      max: 1600,
      curve: [[0, 1064]],
    },
    actions: [
      ...[2, 7, 4, 9].map((n, i) => state(1.5 + i * 1.4, `rotor${n}`, 'compromised')),
      { type: 'counter', at: 1, duration: 8, key: 'replaced', from: 0, to: 1000 },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'discovery',
    duration: 13,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'sample', date: '2009-06-01' },
        { id: 'found', date: '2010-06-17' },
        { id: 'advisory', date: '2010-07-16' },
        { id: 'patch', date: '2010-08-02' },
        { id: 'analysis', date: '2010-09-30' },
      ],
    },
    actions: [
      state(0.8, 'sample', 'compromised'),
      state(2.8, 'found', 'vulnerable'),
      state(4.8, 'advisory', 'protected'),
      state(6.8, 'patch', 'protected'),
      state(8.8, 'analysis', 'protected'),
    ],
    info,
  },
  {
    id: 'attribution',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'usa', kind: 'server', x: 14, y: 14 },
        { id: 'israel', kind: 'server', x: 14, y: 50 },
        { id: 'weapon', kind: 'file', x: 50, y: 32 },
        { id: 'natanz', kind: 'rotor', x: 86, y: 32 },
      ],
      links: [
        ['usa', 'weapon'],
        ['israel', 'weapon'],
        ['weapon', 'natanz'],
      ],
    },
    actions: [
      packet(1.5, 2, 'usa', 'weapon', 'warn'),
      packet(1.5, 2, 'israel', 'weapon', 'warn'),
      state(3.5, 'usa', 'scanned'),
      state(3.5, 'israel', 'scanned'),
      packet(5, 2, 'weapon', 'natanz'),
      state(7, 'natanz', 'compromised'),
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['removable', 'allowlist', 'contractors', 'integrity', 'sensors', 'segmentation'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['removable', 'allowlist', 'contractors', 'integrity', 'sensors', 'segmentation'].map(
      (id, i) => state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'zerodays', values: { n: 4 } },
    { id: 'hosts', values: { n: 100000 } },
    { id: 'iran', values: { n: 60 } },
    { id: 'centrifuges', values: { n: 1000 } },
  ],
  lessons: ['physical', 'airgap', 'trust', 'escape'],
  protections: ['removable', 'inventory', 'allowlist', 'integrity', 'sensors', 'suppliers'],
};

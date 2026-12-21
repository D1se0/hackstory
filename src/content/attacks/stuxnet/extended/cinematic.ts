import type { Action, Cinematic } from '../../../../engine/types';

/**
 * Stuxnet, versión extendida: 32 pasos en seis partes. Cada parte usa una gramática visual
 * distinta (tarjetas, mapa, cuadrículas de máquinas, expedientes, capas, sala de control).
 * Textos en `i18n/film.*.ts`; fuentes en `index.ts`.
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
const infoT = { technical: true } as const;

export const steps: Cinematic['steps'] = [
  // ── I. El tablero ─────────────────────────────────────────────────────────────
  {
    id: 'revealed',
    duration: 28,
    scene: { type: 'card', id: 'revealed', style: 'date' },
    actions: [],
    note: true,
    info: infoT,
  },
  {
    id: 'world',
    duration: 30,
    scene: {
      type: 'map',
      places: [
        { id: 'natanz', location: [51.73, 33.72], side: 'right' },
        { id: 'tehran', location: [51.39, 35.69], side: 'top' },
        { id: 'vienna', location: [16.37, 48.21], side: 'left' },
        { id: 'newyork', location: [-74.0, 40.71], side: 'left' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 6, focus: 'vienna', zoom: 2.4 },
      { at: 13, focus: 'newyork', zoom: 2.2 },
      { at: 21, focus: 'natanz', zoom: 3.4 },
    ],
    actions: [
      state(2, 'natanz', 'scanned'),
      state(7, 'vienna', 'scanned'),
      state(14, 'newyork', 'scanned'),
      state(22, 'natanz', 'vulnerable'),
    ],
    note: true,
    info,
  },
  {
    id: 'cascade',
    duration: 32,
    scene: {
      type: 'grid',
      id: 'cascade',
      cols: 41,
      rows: 4,
      ratio: 1.7,
      legend: ['ok', 'isolated'],
    },
    actions: [
      { type: 'counter', at: 1, duration: 5, key: 'centrifuges', from: 0, to: 164 },
      { type: 'progress', at: 12, duration: 9, key: 'isolated', to: 0.07 },
    ],
    note: true,
    info,
  },
  {
    id: 'rpm',
    duration: 24,
    scene: { type: 'card', id: 'rpm', style: 'number' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'layers',
    duration: 32,
    scene: { type: 'layers', layers: ['it', 'control', 'physical'] },
    actions: [
      state(2, 'it', 'scanned'),
      state(8, 'control', 'scanned'),
      state(14, 'physical', 'scanned'),
      packet(19, 3, 'it', 'control', 'ok'),
      packet(23, 3, 'control', 'physical', 'ok'),
    ],
    note: true,
    info,
  },
  {
    id: 'protection',
    duration: 34,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cps', lines: 4 },
        { id: 'workaround', lines: 3 },
      ],
    },
    actions: [state(5, 'cps', 'scanned'), state(14, 'workaround', 'vulnerable')],
    note: true,
    info,
  },
  {
    id: 'olympic',
    duration: 34,
    scene: {
      type: 'map',
      places: [
        { id: 'washington', location: [-77.04, 38.9], side: 'left' },
        { id: 'jerusalem', location: [35.22, 31.77], side: 'left' },
        { id: 'natanz', location: [51.73, 33.72], side: 'right' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 8, focus: 'washington', zoom: 2.4 },
      { at: 17, focus: 'jerusalem', zoom: 3 },
      { at: 25, focus: 'natanz', zoom: 3 },
    ],
    actions: [
      state(4, 'washington', 'scanned'),
      state(14, 'jerusalem', 'scanned'),
      state(24, 'natanz', 'vulnerable'),
    ],
    note: true,
    info,
  },

  // ── II. El arma ───────────────────────────────────────────────────────────────
  {
    id: 'versions',
    duration: 32,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'sample07' },
        { id: 'jun09', date: '2009-06-22' },
        { id: 'mar10', date: '2010-03-01' },
        { id: 'apr10', date: '2010-04-14' },
        { id: 'found', date: '2010-06-17' },
      ],
    },
    actions: [
      state(1.5, 'sample07', 'scanned'),
      state(8, 'jun09', 'scanned'),
      state(14, 'mar10', 'vulnerable'),
      state(19, 'apr10', 'vulnerable'),
      state(25, 'found', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'twoattacks',
    duration: 36,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'pressure', lines: 4 },
        { id: 'rotor', lines: 4 },
      ],
    },
    actions: [state(5, 'pressure', 'scanned'), state(15, 'rotor', 'scanned')],
    note: true,
    info,
  },
  {
    id: 'sealed',
    duration: 34,
    scene: {
      type: 'grid',
      id: 'sealed',
      cols: 41,
      rows: 4,
      ratio: 1.7,
      legend: ['ok', 'isolated'],
    },
    actions: [
      { type: 'progress', at: 4, duration: 12, key: 'isolated', to: 0.62 },
      { type: 'progress', at: 8, duration: 18, key: 'stress' },
      { type: 'impact', at: 26 },
    ],
    note: true,
    info,
  },
  {
    id: 'loop',
    duration: 34,
    scene: {
      type: 'control',
      metric: 'pressure',
      rotors: 8,
      max: 220,
      curve: [
        [0, 100],
        [10, 100],
        [24, 185],
        [34, 185],
      ],
      replayFrom: 8,
    },
    actions: [
      { type: 'impact', at: 10 },
      ...[2, 5, 7].map((n, i) => state(18 + i * 3, `rotor${n}`, 'vulnerable')),
    ],
    note: true,
    info,
  },
  {
    id: 'speed',
    duration: 34,
    scene: {
      type: 'control',
      metric: 'speed',
      rotors: 8,
      max: 1600,
      curve: [
        [0, 1064],
        [4, 1064],
        [8, 1410],
        [14, 1410],
        [16, 1064],
        [19, 1064],
        [23, 2],
        [26, 2],
        [30, 1064],
      ],
    },
    actions: [
      { type: 'impact', at: 4 },
      state(9, 'rotor3', 'vulnerable'),
      state(11, 'rotor6', 'vulnerable'),
      state(14, 'rotor3', 'compromised'),
      { type: 'impact', at: 23 },
      state(28, 'rotor6', 'compromised'),
      state(30, 'rotor1', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'lowyield',
    duration: 26,
    scene: { type: 'card', id: 'lowyield', style: 'quote' },
    actions: [],
    note: true,
    info,
  },

  // ── III. El camino ────────────────────────────────────────────────────────────
  {
    id: 'airgap',
    duration: 30,
    scene: {
      type: 'network',
      nodes: [
        { id: 'internet', kind: 'internet', x: 8, y: 32 },
        { id: 'office', kind: 'pc', x: 29, y: 32 },
        { id: 'engineering', kind: 'pc', x: 51, y: 20 },
        { id: 'plc', kind: 'plc', x: 71, y: 45 },
        { id: 'rotors', kind: 'rotor', x: 92, y: 20 },
      ],
      links: [
        ['internet', 'office'],
        ['engineering', 'plc'],
        ['plc', 'rotors'],
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 12, focus: 'engineering', zoom: 1.7 },
      { at: 24, zoom: 1 },
    ],
    actions: [
      packet(2, 2.4, 'internet', 'office', 'warn'),
      state(5, 'office', 'scanned'),
      state(9, 'engineering', 'protected'),
      state(11, 'plc', 'protected'),
      state(13, 'rotors', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'crossing',
    duration: 36,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'contractor', lines: 3 },
        { id: 'usbtheory', lines: 3 },
        { id: 'dutch', lines: 4 },
      ],
    },
    actions: [
      state(5, 'contractor', 'scanned'),
      state(14, 'usbtheory', 'scanned'),
      state(24, 'dutch', 'vulnerable'),
    ],
    note: true,
    info,
  },
  {
    id: 'signed',
    duration: 30,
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
      state(2.4, 'jmicron', 'compromised'),
      packet(5, 3, 'realtek', 'driver', 'warn'),
      packet(6, 3, 'jmicron', 'driver', 'warn'),
      state(10, 'driver', 'vulnerable'),
      packet(13, 3, 'driver', 'windows', 'warn'),
      state(17, 'windows', 'protected'),
      state(21, 'windows', 'compromised'),
      { type: 'impact', at: 21 },
    ],
    note: true,
    info,
  },
  {
    id: 'fiveorgs',
    duration: 28,
    scene: { type: 'card', id: 'fiveorgs', style: 'number' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'trusted',
    duration: 36,
    scene: {
      type: 'network',
      nodes: [
        { id: 'plant', kind: 'plc', x: 6, y: 32 },
        { id: 'contractor', kind: 'pc', x: 28, y: 14 },
        { id: 'otherclient', kind: 'server', x: 52, y: 50 },
        { id: 'vpn', kind: 'key', x: 72, y: 14 },
        { id: 'world', kind: 'internet', x: 92, y: 40 },
      ],
      links: [
        ['plant', 'contractor'],
        ['contractor', 'otherclient'],
        ['otherclient', 'vpn'],
        ['vpn', 'world'],
      ],
    },
    actions: [
      state(1, 'plant', 'compromised'),
      packet(4, 3, 'plant', 'contractor'),
      state(8, 'contractor', 'compromised'),
      packet(10, 3, 'contractor', 'otherclient'),
      state(14, 'otherclient', 'compromised'),
      packet(17, 3, 'otherclient', 'vpn', 'warn'),
      state(21, 'vpn', 'vulnerable'),
      packet(23, 4, 'vpn', 'world', 'warn'),
      state(28, 'world', 'compromised'),
      { type: 'impact', at: 28 },
    ],
    note: true,
    info,
  },
  {
    id: 'hosts',
    duration: 32,
    scene: {
      type: 'grid',
      id: 'hosts',
      cols: 24,
      rows: 8,
      legend: ['ok', 'damaged', 'infected'],
      split: 0.6,
    },
    actions: [
      { type: 'progress', at: 3, duration: 22, key: 'infected' },
      { type: 'counter', at: 3, duration: 22, key: 'hosts', from: 0, to: 100000 },
    ],
    note: true,
    info,
  },
  {
    id: 'spreadmap',
    duration: 30,
    scene: {
      type: 'map',
      places: [
        { id: 'iran', location: [51.39, 33.0], side: 'left' },
        { id: 'indonesia', location: [106.85, -6.21], side: 'right' },
        { id: 'india', location: [77.21, 28.61], side: 'top' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 5, focus: 'iran', zoom: 3 },
      { at: 14, focus: 'india', zoom: 2.4 },
      { at: 22, focus: 'indonesia', zoom: 2.2 },
    ],
    actions: [
      state(3, 'iran', 'compromised'),
      state(14, 'india', 'vulnerable'),
      state(22, 'indonesia', 'vulnerable'),
    ],
    note: true,
    info,
  },
  {
    id: 'expiry',
    duration: 28,
    scene: { type: 'card', id: 'expiry', style: 'date' },
    actions: [],
    note: true,
    info,
  },

  // ── IV. El descubrimiento ─────────────────────────────────────────────────────
  {
    id: 'minsk',
    duration: 30,
    scene: {
      type: 'map',
      places: [
        { id: 'minsk', location: [27.57, 53.9], side: 'top' },
        { id: 'tehran', location: [51.39, 35.69], side: 'right' },
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 7, focus: 'minsk', zoom: 3.2 },
      { at: 20, focus: 'tehran', zoom: 2.4 },
    ],
    actions: [state(5, 'minsk', 'scanned'), state(21, 'tehran', 'vulnerable')],
    note: true,
    info,
  },
  {
    id: 'name',
    duration: 26,
    scene: { type: 'card', id: 'name', style: 'number' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'summer',
    duration: 34,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'jun17', date: '2010-06-17' },
        { id: 'jul16', date: '2010-07-16' },
        { id: 'jul19', date: '2010-07-19' },
        { id: 'aug02', date: '2010-08-02' },
        { id: 'sep30', date: '2010-09-30' },
      ],
    },
    actions: [
      state(1.5, 'jun17', 'compromised'),
      state(8, 'jul16', 'scanned'),
      state(13, 'jul19', 'scanned'),
      state(19, 'aug02', 'protected'),
      state(25, 'sep30', 'scanned'),
    ],
    note: true,
    info,
  },
  {
    id: 'puzzle',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'flaws', tone: 'warn' },
      { type: 'line', at: 6, key: 'signed', tone: 'warn' },
      { type: 'line', at: 11, key: 'step7', tone: 'danger' },
      { type: 'line', at: 17, key: 'guess', tone: 'ok' },
      { type: 'line', at: 23, key: 'hosts', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'lab',
    duration: 34,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'lab', lines: 4 },
        { id: 'anecdote', lines: 3 },
      ],
    },
    actions: [state(5, 'lab', 'protected'), state(14, 'anecdote', 'vulnerable')],
    note: true,
    info,
  },

  // ── V. Las sombras ────────────────────────────────────────────────────────────
  {
    id: 'a26',
    duration: 34,
    scene: {
      type: 'grid',
      id: 'a26',
      cols: 6,
      rows: 3,
      ratio: 1.3,
      legend: ['ok', 'isolated'],
    },
    actions: [
      { type: 'progress', at: 8, duration: 12, key: 'isolated', to: 11 / 18 },
      { type: 'counter', at: 8, duration: 12, key: 'cascades', from: 0, to: 11 },
    ],
    note: true,
    info,
  },
  {
    id: 'admission',
    duration: 26,
    scene: { type: 'card', id: 'admission', style: 'quote' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'attribution',
    duration: 38,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'reported', lines: 3 },
        { id: 'unconfirmed', lines: 3 },
        { id: 'caution', lines: 3 },
      ],
    },
    actions: [
      state(5, 'reported', 'scanned'),
      state(14, 'unconfirmed', 'vulnerable'),
      state(24, 'caution', 'protected'),
    ],
    note: true,
    info,
  },

  // ── VI. El legado ─────────────────────────────────────────────────────────────
  {
    id: 'depth',
    duration: 32,
    scene: { type: 'layers', layers: ['perimeter', 'network', 'controllers', 'process'] },
    actions: [
      state(2, 'perimeter', 'vulnerable'),
      state(2.6, 'network', 'vulnerable'),
      state(3.2, 'controllers', 'vulnerable'),
      state(3.8, 'process', 'vulnerable'),
      packet(6, 3, 'perimeter', 'process'),
      state(12, 'perimeter', 'protected'),
      state(16, 'network', 'protected'),
      state(20, 'controllers', 'protected'),
      state(24, 'process', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'opening',
    duration: 28,
    scene: { type: 'card', id: 'opening', style: 'quote' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 34,
    scene: {
      type: 'defense',
      measures: ['segment', 'logic', 'process', 'media', 'contractors', 'response'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['segment', 'logic', 'process', 'media', 'contractors', 'response'].map((id, i) =>
      state(2 + i * 3.5, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'centrifuges', values: { n: 164 } },
    { id: 'hosts', values: { n: 100000 } },
    { id: 'iran', values: { n: 60 } },
    { id: 'cascades', values: { n: 11 } },
  ],
  lessons: ['layers', 'airgap', 'screens', 'attribution', 'proliferation'],
  protections: ['segment', 'logic', 'process', 'media', 'contractors', 'response'],
};

import type { Action, Cinematic } from '../../../engine/types';

/**
 * BlueKeep. Los textos están en `i18n/film.*.ts` y las fuentes en `index.ts`.
 * Las redes y los mapas son ilustrativos: BlueKeep no provocó un gusano.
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
    duration: 12,
    scene: { type: 'card', id: 'port', style: 'number' },
    actions: [],
    info,
  },
  {
    id: 'flaw',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'stranger', kind: 'pc', x: 12, y: 32 },
        { id: 'login', kind: 'key', x: 46, y: 32 },
        { id: 'server', kind: 'server', x: 84, y: 32 },
      ],
      links: [
        ['stranger', 'login'],
        ['login', 'server'],
      ],
    },
    camera: [
      { at: 0, zoom: 1 },
      { at: 8, focus: 'login', zoom: 1.3 },
    ],
    actions: [
      state(0.5, 'server', 'vulnerable'),
      packet(2, 2, 'stranger', 'login', 'warn'),
      packet(4.6, 2.4, 'login', 'server'),
      state(7, 'server', 'compromised'),
      { type: 'impact', at: 7 },
    ],
    note: true,
    info,
  },
  {
    id: 'worm',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'first', kind: 'server', x: 10, y: 32 },
        { id: 'pc1', kind: 'pc', x: 40, y: 10 },
        { id: 'pc2', kind: 'pc', x: 40, y: 54 },
        { id: 'pc3', kind: 'pc', x: 72, y: 20 },
        { id: 'pc4', kind: 'pc', x: 72, y: 46 },
        { id: 'pc5', kind: 'pc', x: 94, y: 32 },
      ],
      links: [
        ['first', 'pc1'],
        ['first', 'pc2'],
        ['pc1', 'pc3'],
        ['pc2', 'pc4'],
        ['pc3', 'pc5'],
        ['pc4', 'pc5'],
      ],
    },
    actions: [
      state(0.5, 'first', 'compromised'),
      packet(2, 1.6, 'first', 'pc1'),
      packet(2.3, 1.6, 'first', 'pc2'),
      state(3.8, 'pc1', 'compromised'),
      state(4.1, 'pc2', 'compromised'),
      packet(5, 1.6, 'pc1', 'pc3'),
      packet(5.3, 1.6, 'pc2', 'pc4'),
      state(6.8, 'pc3', 'compromised'),
      state(7.1, 'pc4', 'compromised'),
      packet(8, 1.6, 'pc3', 'pc5'),
      packet(8.3, 1.6, 'pc4', 'pc5'),
      state(9.8, 'pc5', 'compromised'),
      { type: 'impact', at: 9.8 },
    ],
    note: true,
    info,
  },
  {
    id: 'patch',
    duration: 12,
    scene: { type: 'terminal' },
    camera: [
      { at: 0, zoom: 0.94 },
      { at: 12, zoom: 1.04 },
    ],
    actions: [
      { type: 'line', at: 0.5, key: 'date', tone: 'ok' },
      { type: 'line', at: 2.4, key: 'legacy', tone: 'warn' },
      { type: 'line', at: 4.6, key: 'unaffected', tone: 'ok' },
      { type: 'line', at: 6.8, key: 'auto', tone: 'ok' },
      { type: 'line', at: 9, key: 'rest', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'scan',
    duration: 13,
    scene: { type: 'card', id: 'exposed', style: 'number' },
    actions: [],
    note: true,
    info,
  },
  {
    id: 'warnings',
    duration: 13,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'patch', date: '2019-05-14' },
        { id: 'scan', date: '2019-05-28' },
        { id: 'nsa', date: '2019-06-04' },
      ],
    },
    actions: [
      state(0.8, 'patch', 'protected'),
      state(3.8, 'scan', 'vulnerable'),
      state(6.8, 'nsa', 'scanned'),
    ],
    note: true,
    info,
  },
  {
    id: 'module',
    duration: 12,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'tool', tone: 'warn' },
      { type: 'line', at: 2.6, key: 'crashes', tone: 'danger' },
      { type: 'line', at: 4.8, key: 'unstable', tone: 'warn' },
      { type: 'line', at: 7, key: 'waiting', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'first',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'operator', kind: 'pc', x: 10, y: 32 },
        { id: 'list', kind: 'file', x: 38, y: 32 },
        { id: 'target1', kind: 'server', x: 78, y: 10 },
        { id: 'target2', kind: 'server', x: 90, y: 32 },
        { id: 'target3', kind: 'server', x: 78, y: 54 },
      ],
      links: [
        ['operator', 'list'],
        ['list', 'target1'],
        ['list', 'target2'],
        ['list', 'target3'],
      ],
    },
    actions: [
      state(0.5, 'target1', 'vulnerable'),
      state(0.5, 'target2', 'vulnerable'),
      state(0.5, 'target3', 'vulnerable'),
      packet(1.5, 1.6, 'operator', 'list', 'warn'),
      packet(3.6, 1.8, 'list', 'target1'),
      packet(4.4, 1.8, 'list', 'target2'),
      packet(5.2, 1.8, 'list', 'target3'),
      state(5.4, 'target1', 'compromised'),
      { type: 'impact', at: 5.4 },
      state(7.8, 'target3', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'noworm',
    duration: 13,
    scene: { type: 'dossier', pages: [{ id: 'analysis', lines: 3 }] },
    actions: [{ type: 'state', at: 2, target: 'analysis', state: 'scanned' }],
    note: true,
    info,
  },
  {
    id: 'forgotten',
    duration: 12,
    scene: {
      type: 'network',
      nodes: [
        { id: 'company', kind: 'pc', x: 12, y: 32 },
        { id: 'patched', kind: 'server', x: 50, y: 12 },
        { id: 'box', kind: 'server', x: 50, y: 52 },
        { id: 'internet', kind: 'internet', x: 88, y: 32 },
      ],
      links: [
        ['company', 'patched'],
        ['company', 'box'],
        ['patched', 'internet'],
        ['box', 'internet'],
      ],
    },
    actions: [
      state(0.8, 'patched', 'protected'),
      state(2, 'box', 'vulnerable'),
      packet(4, 2.4, 'internet', 'box', 'warn'),
      packet(4.4, 2.4, 'internet', 'patched', 'warn'),
      state(7, 'box', 'compromised'),
    ],
    note: true,
    info,
  },
  {
    id: 'nla',
    duration: 13,
    scene: { type: 'flow', stages: ['intruder', 'gate', 'service'] },
    actions: [
      { type: 'state', at: 0.8, target: 'intruder', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'intruder', to: 'gate', tone: 'warn' },
      { type: 'state', at: 3.6, target: 'gate', state: 'protected' },
      { type: 'state', at: 4.2, target: 'service', state: 'protected' },
    ],
    info,
  },
  {
    id: 'window',
    duration: 13,
    scene: {
      type: 'timeline',
      layout: 'ledger',
      milestones: [
        { id: 'patch', date: '2019-05-14' },
        { id: 'module', date: '2019-09-06' },
        { id: 'attacks', date: '2019-11-02' },
      ],
    },
    actions: [
      state(0.8, 'patch', 'protected'),
      state(4.4, 'module', 'vulnerable'),
      state(7.4, 'attacks', 'compromised'),
      { type: 'counter', at: 1, duration: 8, key: 'days', from: 0, to: 172 },
    ],
    note: true,
    info,
  },
  {
    id: 'warning',
    duration: 12,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'miners', tone: 'warn' },
      { type: 'line', at: 2.6, key: 'noransom', tone: 'ok' },
      { type: 'line', at: 4.8, key: 'worse', tone: 'danger' },
      { type: 'line', at: 7, key: 'traces', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['patch', 'nla', 'exposure', 'inventory', 'legacy', 'monitor'],
    },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: ['patch', 'nla', 'exposure', 'inventory', 'legacy', 'monitor'].map((id, i) =>
      state(1.2 + i * 1.8, id, 'protected'),
    ),
    info,
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'exposed', values: { n: 950000 } },
    { id: 'days', values: { n: 172 } },
    { id: 'crashes', values: { n: 100 } },
    { id: 'nla', values: { n: 1235448 } },
  ],
  lessons: ['window', 'exposure', 'legacy', 'luck'],
  protections: ['patch', 'nla', 'close', 'inventory', 'replace', 'watch'],
};

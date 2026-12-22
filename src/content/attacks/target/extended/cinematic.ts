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
    id: 'intro',
    duration: 26,
    scene: { type: 'card', id: 'intro', style: 'date' },
    actions: [],
  },
  {
    id: 'season',
    duration: 22,
    scene: { type: 'card', id: 'season', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'vendor',
    duration: 22,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'fazio', lines: 3 },
        { id: 'weak', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'fazio', state: 'scanned' },
      { type: 'state', at: 9.4, target: 'weak', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'chain',
    duration: 24,
    scene: { type: 'flow', stages: ['vendorcreds', 'gateway', 'network'] },
    actions: [
      { type: 'state', at: 1.7, target: 'vendorcreds', state: 'compromised' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'vendorcreds', to: 'gateway', tone: 'warn' },
      { type: 'state', at: 5.8, target: 'gateway', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'gateway', to: 'network', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'network', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'segment',
    duration: 22,
    scene: {
      type: 'network',
      nodes: [
        { id: 'vendorpc', kind: 'pc', x: 6, y: 32 },
        { id: 'gate', kind: 'server', x: 34, y: 32 },
        { id: 'inner', kind: 'router', x: 62, y: 32 },
        { id: 'pos1', kind: 'pc', x: 92, y: 10 },
        { id: 'pos2', kind: 'pc', x: 92, y: 54 },
      ],
      links: [
        ['vendorpc', 'gate'],
        ['gate', 'inner'],
        ['inner', 'pos1'],
        ['inner', 'pos2'],
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'vendorpc', state: 'compromised' },
      { type: 'packet', at: 2.2, duration: 2.2, from: 'vendorpc', to: 'gate', tone: 'danger' },
      { type: 'state', at: 4.4, target: 'gate', state: 'compromised' },
      { type: 'packet', at: 6.0, duration: 2.2, from: 'gate', to: 'inner', tone: 'danger' },
      { type: 'state', at: 8.2, target: 'inner', state: 'compromised' },
      { type: 'packet', at: 9.7, duration: 2.2, from: 'inner', to: 'pos1', tone: 'danger' },
      { type: 'packet', at: 10.2, duration: 2.2, from: 'inner', to: 'pos2', tone: 'danger' },
      { type: 'state', at: 12.6, target: 'pos1', state: 'compromised' },
      { type: 'state', at: 13.0, target: 'pos2', state: 'compromised' },
      { type: 'impact', at: 12.6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'alerts',
    duration: 22,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'alert1', tone: 'warn' },
      { type: 'line', at: 4.7, key: 'alert2', tone: 'danger' },
      { type: 'line', at: 9.1, key: 'noreply', tone: 'danger' },
      { type: 'line', at: 13.2, key: 'auto', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'exfil',
    duration: 22,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'out1', tone: 'danger' },
      { type: 'line', at: 5.1, key: 'out2', tone: 'warn' },
      { type: 'line', at: 9.8, key: 'white', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'scale',
    duration: 23,
    scene: { type: 'card', id: 'scale', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'data',
    duration: 17,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cards', lines: 3 },
        { id: 'people', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'cards', state: 'scanned' },
      { type: 'state', at: 7.3, target: 'people', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'senate',
    duration: 24,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'rep1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'rep2', tone: 'ok' },
      { type: 'line', at: 9.9, key: 'rep3', tone: 'warn' },
      { type: 'line', at: 14.3, key: 'rep4', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'settlement',
    duration: 24,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'money', lines: 3 },
        { id: 'duty', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'money', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'duty', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'timeline',
    duration: 18,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'access', date: '2013-11-12' },
        { id: 'report', date: '2014-03-25' },
        { id: 'deal', date: '2017-05-23' },
      ],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'access', state: 'compromised' },
      { type: 'state', at: 6.0, target: 'report', state: 'scanned' },
      { type: 'state', at: 10.8, target: 'deal', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 21,
    scene: {
      type: 'defense',
      measures: ['vendors', 'twofactor', 'segment', 'alerts', 'egress', 'minimize'],
    },
    actions: [
      { type: 'state', at: 1.5, target: 'vendors', state: 'protected' },
      { type: 'state', at: 4.8, target: 'twofactor', state: 'protected' },
      { type: 'state', at: 8.1, target: 'segment', state: 'protected' },
      { type: 'state', at: 11.4, target: 'alerts', state: 'protected' },
      { type: 'state', at: 14.7, target: 'egress', state: 'protected' },
      { type: 'state', at: 18.0, target: 'minimize', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'hearing',
    duration: 28,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'cfo1', tone: 'warn' },
      { type: 'line', at: 6, key: 'cfo2', tone: 'ok' },
      { type: 'line', at: 11, key: 'cfo3', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['vendorit', 'alertit', 'splitit', 'dutyit'] },
    actions: [
      { type: 'state', at: 1, target: 'vendorit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'alertit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'splitit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'dutyit', state: 'protected' },
    ],
    info: { defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'cards', values: { n: 41000000 } },
    { id: 'people', values: { n: 60000000 } },
    { id: 'states', values: { n: 47 } },
    { id: 'settlement', values: { n: 18.5 } },
  ],
  lessons: ['vendor', 'alerts', 'segment', 'duty'],
  protections: ['vendors', 'twofactor', 'segment', 'alerts', 'egress', 'minimize'],
};

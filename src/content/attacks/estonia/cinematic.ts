import type { Action, Cinematic } from '../../../engine/types';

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
    id: 'monument',
    duration: 14,
    scene: { type: 'card', id: 'monument', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'ddos',
    duration: 14,
    scene: { type: 'flow', stages: ['crowd', 'server', 'down'] },
    actions: [
      { type: 'state', at: 1, target: 'crowd', state: 'compromised' },
      { type: 'packet', at: 1.8, duration: 1.6, from: 'crowd', to: 'server', tone: 'danger' },
      { type: 'state', at: 3.4, target: 'server', state: 'vulnerable' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'server', to: 'down', tone: 'warn' },
      { type: 'state', at: 6, target: 'down', state: 'compromised' },
      { type: 'impact', at: 6 },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'botnet',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'b1', kind: 'pc', x: 6, y: 6 },
        { id: 'b2', kind: 'pc', x: 6, y: 32 },
        { id: 'b3', kind: 'pc', x: 6, y: 58 },
        { id: 'edge', kind: 'router', x: 50, y: 32 },
        { id: 'site', kind: 'server', x: 92, y: 32 },
      ],
      links: [
        ['b1', 'edge'],
        ['b2', 'edge'],
        ['b3', 'edge'],
        ['edge', 'site'],
      ],
    },
    actions: [
      { type: 'state', at: 0.5, target: 'b1', state: 'compromised' },
      { type: 'state', at: 0.9, target: 'b2', state: 'compromised' },
      { type: 'state', at: 1.3, target: 'b3', state: 'compromised' },
      { type: 'packet', at: 2.2, duration: 1.6, from: 'b1', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 2.5, duration: 1.6, from: 'b2', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 2.8, duration: 1.6, from: 'b3', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 4.4, duration: 1.6, from: 'edge', to: 'site', tone: 'danger' },
      { type: 'state', at: 6.2, target: 'site', state: 'compromised' },
      { type: 'impact', at: 6.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'targets',
    duration: 13,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'state', lines: 3 },
        { id: 'private', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'state', state: 'scanned' },
      { type: 'state', at: 6, target: 'private', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'scale',
    duration: 12,
    scene: { type: 'card', id: 'scale', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'bank',
    duration: 14,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.5, key: 'hansa', tone: 'warn' },
      { type: 'line', at: 3, key: 'blocked', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'cost1', tone: 'warn' },
      { type: 'line', at: 8.2, key: 'cost2', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'block',
    duration: 13,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.5, key: 'foreign', tone: 'warn' },
      { type: 'line', at: 3, key: 'abroad', tone: 'danger' },
      { type: 'line', at: 6, key: 'cert', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 14,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.5, key: 'cyberriot', tone: 'warn' },
      { type: 'line', at: 3, key: 'circ', tone: 'warn' },
      { type: 'line', at: 5.8, key: 'denied', tone: 'ok' },
      { type: 'line', at: 8.4, key: 'nolink', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'trials',
    duration: 13,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'riot', lines: 3 },
        { id: 'nocase', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'riot', state: 'scanned' },
      { type: 'state', at: 6, target: 'nocase', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'timeline',
    duration: 12,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'start', date: '2007-04-27' },
        { id: 'bank', date: '2007-05-10' },
        { id: 'cable', date: '2007-06-04' },
        { id: 'trial', date: '2008-01-16' },
        { id: 'leak', date: '2010-12-09' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'start', state: 'compromised' },
      { type: 'state', at: 3, target: 'bank', state: 'vulnerable' },
      { type: 'state', at: 5.2, target: 'cable', state: 'scanned' },
      { type: 'state', at: 7.4, target: 'trial', state: 'scanned' },
      { type: 'state', at: 9.6, target: 'leak', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 14,
    scene: {
      type: 'defense',
      measures: ['capacity', 'provider', 'dns', 'contacts', 'offline', 'plan'],
    },
    actions: [
      { type: 'state', at: 1, target: 'capacity', state: 'protected' },
      { type: 'state', at: 3.2, target: 'provider', state: 'protected' },
      { type: 'state', at: 5.4, target: 'dns', state: 'protected' },
      { type: 'state', at: 7.6, target: 'contacts', state: 'protected' },
      { type: 'state', at: 9.8, target: 'offline', state: 'protected' },
      { type: 'state', at: 12, target: 'plan', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'days', values: { n: 22 } },
    { id: 'mbps', values: { n: 90 } },
    { id: 'hours', values: { n: 10 } },
    { id: 'machines', values: { n: 1000000 } },
  ],
  lessons: ['dependence', 'attrib', 'block', 'plan'],
  protections: ['capacity', 'provider', 'dns', 'contacts', 'offline', 'plan'],
};

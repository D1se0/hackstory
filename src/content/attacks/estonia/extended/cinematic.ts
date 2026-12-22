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
    id: 'monument',
    duration: 26,
    scene: { type: 'card', id: 'monument', style: 'date' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'ddos',
    duration: 23,
    scene: { type: 'flow', stages: ['crowd', 'server', 'down'] },
    actions: [
      { type: 'state', at: 1.6, target: 'crowd', state: 'compromised' },
      { type: 'packet', at: 3.0, duration: 2.6, from: 'crowd', to: 'server', tone: 'danger' },
      { type: 'state', at: 5.6, target: 'server', state: 'vulnerable' },
      { type: 'packet', at: 7.2, duration: 2.6, from: 'server', to: 'down', tone: 'warn' },
      { type: 'state', at: 9.9, target: 'down', state: 'compromised' },
      { type: 'impact', at: 9.9 },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'botnet',
    duration: 23,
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
      { type: 'state', at: 0.8, target: 'b1', state: 'compromised' },
      { type: 'state', at: 1.5, target: 'b2', state: 'compromised' },
      { type: 'state', at: 2.1, target: 'b3', state: 'compromised' },
      { type: 'packet', at: 3.6, duration: 2.6, from: 'b1', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 4.1, duration: 2.6, from: 'b2', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 4.6, duration: 2.6, from: 'b3', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 7.2, duration: 2.6, from: 'edge', to: 'site', tone: 'danger' },
      { type: 'state', at: 10.2, target: 'site', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'targets',
    duration: 18,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'state', lines: 3 },
        { id: 'private', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'state', state: 'scanned' },
      { type: 'state', at: 8.3, target: 'private', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'scale',
    duration: 19,
    scene: { type: 'card', id: 'scale', style: 'number' },
    actions: [],
    note: true,
    info: { technical: true },
  },
  {
    id: 'bank',
    duration: 21,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'hansa', tone: 'warn' },
      { type: 'line', at: 4.5, key: 'blocked', tone: 'warn' },
      { type: 'line', at: 8.7, key: 'cost1', tone: 'warn' },
      { type: 'line', at: 12.3, key: 'cost2', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'block',
    duration: 22,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'foreign', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'abroad', tone: 'danger' },
      { type: 'line', at: 10.2, key: 'cert', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attrib',
    duration: 21,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'cyberriot', tone: 'warn' },
      { type: 'line', at: 4.5, key: 'circ', tone: 'warn' },
      { type: 'line', at: 8.7, key: 'denied', tone: 'ok' },
      { type: 'line', at: 12.6, key: 'nolink', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'trials',
    duration: 21,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'riot', lines: 3 },
        { id: 'nocase', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'riot', state: 'scanned' },
      { type: 'state', at: 9.7, target: 'nocase', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'timeline',
    duration: 19,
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
      { type: 'state', at: 1.3, target: 'start', state: 'compromised' },
      { type: 'state', at: 4.8, target: 'bank', state: 'vulnerable' },
      { type: 'state', at: 8.2, target: 'cable', state: 'scanned' },
      { type: 'state', at: 11.7, target: 'trial', state: 'scanned' },
      { type: 'state', at: 15.2, target: 'leak', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 22,
    scene: {
      type: 'defense',
      measures: ['capacity', 'provider', 'dns', 'contacts', 'offline', 'plan'],
    },
    actions: [
      { type: 'state', at: 1.6, target: 'capacity', state: 'protected' },
      { type: 'state', at: 5.0, target: 'provider', state: 'protected' },
      { type: 'state', at: 8.5, target: 'dns', state: 'protected' },
      { type: 'state', at: 11.9, target: 'contacts', state: 'protected' },
      { type: 'state', at: 15.4, target: 'offline', state: 'protected' },
      { type: 'state', at: 18.9, target: 'plan', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
  {
    id: 'effects',
    duration: 28,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'infra', lines: 3 },
        { id: 'nophys', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'infra', state: 'scanned' },
      { type: 'state', at: 7, target: 'nophys', state: 'protected' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'delfi',
    duration: 28,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1, key: 'delfi1', tone: 'warn' },
      { type: 'line', at: 6, key: 'delfi2', tone: 'ok' },
      { type: 'line', at: 11, key: 'nato', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 30,
    scene: { type: 'layers', layers: ['capacityit', 'coordit', 'attribit', 'planit'] },
    actions: [
      { type: 'state', at: 1, target: 'capacityit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'coordit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'attribit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'planit', state: 'protected' },
    ],
    info: { defense: true },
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

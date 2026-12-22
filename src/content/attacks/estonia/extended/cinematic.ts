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
    id: 'ddoswhat',
    duration: 38,
    scene: { type: 'card', id: 'ddoswhat', style: 'quote' },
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
    id: 'prepared',
    duration: 41,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_prepared_1', tone: 'danger' },
      { type: 'line', at: 9.7, key: 'x_prepared_2', tone: 'warn' },
      { type: 'line', at: 18.1, key: 'x_prepared_3', tone: 'warn' },
      { type: 'line', at: 26.6, key: 'x_prepared_4', tone: 'ok' },
    ],
  },
  {
    id: 'ddos',
    duration: 31,
    scene: { type: 'flow', stages: ['crowd', 'server', 'down'] },
    actions: [
      { type: 'state', at: 1.7, target: 'crowd', state: 'compromised' },
      { type: 'packet', at: 3.1, duration: 2.7, from: 'crowd', to: 'server', tone: 'danger' },
      { type: 'state', at: 5.8, target: 'server', state: 'vulnerable' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'server', to: 'down', tone: 'warn' },
      { type: 'state', at: 10.2, target: 'down', state: 'compromised' },
      { type: 'impact', at: 10.2 },
    ],
    note: true,
    info: { defense: true },
  },
  {
    id: 'botnet',
    duration: 31,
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
      { type: 'state', at: 2.2, target: 'b3', state: 'compromised' },
      { type: 'packet', at: 3.7, duration: 2.7, from: 'b1', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 4.2, duration: 2.7, from: 'b2', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 4.8, duration: 2.7, from: 'b3', to: 'edge', tone: 'danger' },
      { type: 'packet', at: 7.5, duration: 2.7, from: 'edge', to: 'site', tone: 'danger' },
      { type: 'state', at: 10.5, target: 'site', state: 'compromised' },
      { type: 'impact', at: 10.5 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'million',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_million_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_million_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_million_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_million_4', tone: 'ok' },
    ],
  },
  {
    id: 'targets',
    duration: 24,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'state', lines: 3 },
        { id: 'private', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'state', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'private', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'plumbing',
    duration: 38,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_plumbing_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_plumbing_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_plumbing_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_plumbing_4', tone: 'ok' },
    ],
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
    id: 'notwar',
    duration: 35,
    scene: { type: 'card', id: 'notwar', style: 'number' },
    actions: [],
  },
  {
    id: 'bank',
    duration: 28,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'hansa', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'blocked', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'cost1', tone: 'warn' },
      { type: 'line', at: 13.9, key: 'cost2', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'hansabank',
    duration: 39,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_hansabank_1', tone: 'warn' },
      { type: 'line', at: 9.3, key: 'x_hansabank_2', tone: 'warn' },
      { type: 'line', at: 17.3, key: 'x_hansabank_3', tone: 'ok' },
      { type: 'line', at: 25.4, key: 'x_hansabank_4', tone: 'ok' },
    ],
  },
  {
    id: 'block',
    duration: 31,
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
    duration: 29,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 0.8, key: 'cyberriot', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'circ', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'denied', tone: 'ok' },
      { type: 'line', at: 14.3, key: 'nolink', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'ilves',
    duration: 42,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_ilves_1', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'x_ilves_2', tone: 'warn' },
      { type: 'line', at: 18.6, key: 'x_ilves_3', tone: 'ok' },
      { type: 'line', at: 27.2, key: 'x_ilves_4', tone: 'ok' },
    ],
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
    id: 'riots',
    duration: 38,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_riots_1', tone: 'ok' },
      { type: 'line', at: 9.1, key: 'x_riots_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_riots_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_riots_4', tone: 'ok' },
    ],
  },
  {
    id: 'timeline',
    duration: 26,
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
      { type: 'state', at: 1.4, target: 'start', state: 'compromised' },
      { type: 'state', at: 5.1, target: 'bank', state: 'vulnerable' },
      { type: 'state', at: 8.8, target: 'cable', state: 'scanned' },
      { type: 'state', at: 12.6, target: 'trial', state: 'scanned' },
      { type: 'state', at: 16.3, target: 'leak', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'unread',
    duration: 36,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_unread_1', tone: 'warn' },
      { type: 'line', at: 8.6, key: 'x_unread_2', tone: 'warn' },
      { type: 'line', at: 16.1, key: 'x_unread_3', tone: 'warn' },
      { type: 'line', at: 23.5, key: 'x_unread_4', tone: 'ok' },
    ],
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['capacity', 'provider', 'dns', 'contacts', 'offline', 'plan'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'capacity', state: 'protected' },
      { type: 'state', at: 5.4, target: 'provider', state: 'protected' },
      { type: 'state', at: 9.2, target: 'dns', state: 'protected' },
      { type: 'state', at: 12.9, target: 'contacts', state: 'protected' },
      { type: 'state', at: 16.7, target: 'offline', state: 'protected' },
      { type: 'state', at: 20.4, target: 'plan', state: 'protected' },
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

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
    id: 'thirdparty',
    duration: 41,
    scene: { type: 'card', id: 'thirdparty', style: 'quote' },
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
    duration: 29,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'fazio', lines: 3 },
        { id: 'weak', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'fazio', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'weak', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'stolencreds',
    duration: 39,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_stolencreds_1', tone: 'danger' },
      { type: 'line', at: 9.3, key: 'x_stolencreds_2', tone: 'danger' },
      { type: 'line', at: 17.3, key: 'x_stolencreds_3', tone: 'warn' },
      { type: 'line', at: 25.4, key: 'x_stolencreds_4', tone: 'ok' },
    ],
  },
  {
    id: 'chain',
    duration: 31,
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
    duration: 29,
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
      { type: 'packet', at: 2.4, duration: 2.4, from: 'vendorpc', to: 'gate', tone: 'danger' },
      { type: 'state', at: 4.8, target: 'gate', state: 'compromised' },
      { type: 'packet', at: 6.5, duration: 2.4, from: 'gate', to: 'inner', tone: 'danger' },
      { type: 'state', at: 8.8, target: 'inner', state: 'compromised' },
      { type: 'packet', at: 10.5, duration: 2.4, from: 'inner', to: 'pos1', tone: 'danger' },
      { type: 'packet', at: 11.0, duration: 2.4, from: 'inner', to: 'pos2', tone: 'danger' },
      { type: 'state', at: 13.6, target: 'pos1', state: 'compromised' },
      { type: 'state', at: 14.1, target: 'pos2', state: 'compromised' },
      { type: 'impact', at: 13.6 },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'flatnet',
    duration: 38,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_flatnet_1', tone: 'danger' },
      { type: 'line', at: 9.1, key: 'x_flatnet_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_flatnet_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_flatnet_4', tone: 'ok' },
    ],
  },
  {
    id: 'alerts',
    duration: 28,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 0.8, key: 'alert1', tone: 'warn' },
      { type: 'line', at: 5.1, key: 'alert2', tone: 'danger' },
      { type: 'line', at: 9.9, key: 'noreply', tone: 'danger' },
      { type: 'line', at: 14.3, key: 'auto', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'ignoredalerts',
    duration: 38,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_ignoredalerts_1', tone: 'danger' },
      { type: 'line', at: 9.1, key: 'x_ignoredalerts_2', tone: 'warn' },
      { type: 'line', at: 16.9, key: 'x_ignoredalerts_3', tone: 'warn' },
      { type: 'line', at: 24.8, key: 'x_ignoredalerts_4', tone: 'ok' },
    ],
  },
  {
    id: 'exfil',
    duration: 28,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 0.8, key: 'out1', tone: 'danger' },
      { type: 'line', at: 5.1, key: 'out2', tone: 'warn' },
      { type: 'line', at: 9.9, key: 'white', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'whitelist',
    duration: 38,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_whitelist_1', tone: 'warn' },
      { type: 'line', at: 9.1, key: 'x_whitelist_2', tone: 'danger' },
      { type: 'line', at: 16.9, key: 'x_whitelist_3', tone: 'ok' },
      { type: 'line', at: 24.8, key: 'x_whitelist_4', tone: 'ok' },
    ],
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
    id: 'fortyone',
    duration: 37,
    scene: { type: 'card', id: 'fortyone', style: 'number' },
    actions: [],
  },
  {
    id: 'data',
    duration: 24,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'cards', lines: 3 },
        { id: 'people', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'cards', state: 'scanned' },
      { type: 'state', at: 10.2, target: 'people', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'senate',
    duration: 31,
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
    id: 'limits',
    duration: 43,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_limits_1', tone: 'warn' },
      { type: 'line', at: 10.1, key: 'x_limits_2', tone: 'warn' },
      { type: 'line', at: 19.0, key: 'x_limits_3', tone: 'warn' },
      { type: 'line', at: 27.9, key: 'x_limits_4', tone: 'ok' },
    ],
  },
  {
    id: 'settlement',
    duration: 33,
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
    id: 'deal',
    duration: 39,
    scene: { type: 'terminal', skin: 'console' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_deal_1', tone: 'danger' },
      { type: 'line', at: 9.3, key: 'x_deal_2', tone: 'ok' },
      { type: 'line', at: 17.3, key: 'x_deal_3', tone: 'ok' },
      { type: 'line', at: 25.4, key: 'x_deal_4', tone: 'ok' },
    ],
  },
  {
    id: 'timeline',
    duration: 24,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'access', date: '2013-11-12' },
        { id: 'report', date: '2014-03-25' },
        { id: 'deal', date: '2017-05-23' },
      ],
    },
    actions: [
      { type: 'state', at: 1.4, target: 'access', state: 'compromised' },
      { type: 'state', at: 6.8, target: 'report', state: 'scanned' },
      { type: 'state', at: 12.2, target: 'deal', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'unreadtg',
    duration: 41,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1.2, key: 'x_unreadtg_1', tone: 'warn' },
      { type: 'line', at: 9.7, key: 'x_unreadtg_2', tone: 'warn' },
      { type: 'line', at: 18.1, key: 'x_unreadtg_3', tone: 'warn' },
      { type: 'line', at: 26.6, key: 'x_unreadtg_4', tone: 'warn' },
    ],
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['vendors', 'twofactor', 'segment', 'alerts', 'egress', 'minimize'],
    },
    actions: [
      { type: 'state', at: 1.7, target: 'vendors', state: 'protected' },
      { type: 'state', at: 5.4, target: 'twofactor', state: 'protected' },
      { type: 'state', at: 9.2, target: 'segment', state: 'protected' },
      { type: 'state', at: 12.9, target: 'alerts', state: 'protected' },
      { type: 'state', at: 16.7, target: 'egress', state: 'protected' },
      { type: 'state', at: 20.4, target: 'minimize', state: 'protected' },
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

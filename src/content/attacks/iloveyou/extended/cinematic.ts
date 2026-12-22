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
    id: 'may',
    duration: 26,
    scene: { type: 'card', id: 'may', style: 'date' },
    actions: [],
  },
  {
    id: 'mail',
    duration: 30,
    scene: { type: 'inbox', messages: ['friend', 'colleague', 'boss'] },
    actions: [
      { type: 'state', at: 2.2, target: 'friend', state: 'scanned' },
      { type: 'state', at: 5, target: 'colleague', state: 'scanned' },
      { type: 'state', at: 8, target: 'boss', state: 'scanned' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'bait',
    duration: 32,
    scene: { type: 'terminal', skin: 'chat' },
    actions: [
      { type: 'line', at: 1, key: 'from', tone: 'ok' },
      { type: 'line', at: 6, key: 'subject', tone: 'warn' },
      { type: 'line', at: 11, key: 'attached', tone: 'warn' },
      { type: 'line', at: 16, key: 'open', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'attachment',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'seems', lines: 2 },
        { id: 'is', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'seems', state: 'scanned' },
      { type: 'state', at: 6, target: 'is', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'spread',
    duration: 32,
    scene: { type: 'flow', stages: ['infectedpc', 'addressbook', 'contacts', 'newhosts'] },
    actions: [
      { type: 'state', at: 1, target: 'infectedpc', state: 'compromised' },
      {
        type: 'packet',
        at: 1.8,
        duration: 1.4,
        from: 'infectedpc',
        to: 'addressbook',
        tone: 'danger',
      },
      { type: 'state', at: 3.2, target: 'addressbook', state: 'vulnerable' },
      {
        type: 'packet',
        at: 4.2,
        duration: 1.4,
        from: 'addressbook',
        to: 'contacts',
        tone: 'danger',
      },
      { type: 'state', at: 5.6, target: 'contacts', state: 'vulnerable' },
      { type: 'packet', at: 6.6, duration: 1.4, from: 'contacts', to: 'newhosts', tone: 'danger' },
      { type: 'state', at: 8, target: 'newhosts', state: 'compromised' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'melissa',
    duration: 26,
    scene: { type: 'card', id: 'melissa', style: 'number' },
    actions: [],
    info: { technical: true },
  },
  {
    id: 'grid',
    duration: 30,
    scene: { type: 'grid', id: 'wave', cols: 28, rows: 8, legend: ['ok', 'infected'] },
    actions: [{ type: 'progress', at: 1.5, duration: 14, key: 'infected', to: 0.9 }],
    note: true,
    info: { defense: true },
  },
  {
    id: 'damage',
    duration: 32,
    scene: { type: 'terminal', skin: 'log' },
    actions: [
      { type: 'line', at: 1, key: 'mailall', tone: 'danger' },
      { type: 'line', at: 6, key: 'channels', tone: 'warn' },
      { type: 'line', at: 11, key: 'files', tone: 'danger' },
      { type: 'line', at: 16, key: 'workweek', tone: 'warn' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'hours',
    duration: 30,
    scene: {
      type: 'chart',
      id: 'day',
      kind: 'line',
      points: [0.02, 0.08, 0.2, 0.4, 0.62, 0.78, 0.9, 0.97, 1],
      marks: [
        { id: 'cert', at: 0.72 },
        { id: 'gao', at: 1 },
      ],
      draw: 12,
    },
    actions: [],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'federal',
    duration: 32,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'mostagencies', tone: 'danger' },
      { type: 'line', at: 6, key: 'fourteen', tone: 'warn' },
      { type: 'line', at: 11, key: 'messages', tone: 'warn' },
      { type: 'line', at: 16, key: 'offline', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'alert',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'nipc', lines: 3 },
        { id: 'survey', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'nipc', state: 'scanned' },
      { type: 'state', at: 7, target: 'survey', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'cost',
    duration: 32,
    scene: { type: 'terminal', skin: 'memo' },
    actions: [
      { type: 'line', at: 1, key: 'range', tone: 'warn' },
      { type: 'line', at: 6, key: 'nobasis', tone: 'warn' },
      { type: 'line', at: 11, key: 'limited', tone: 'ok' },
      { type: 'line', at: 16, key: 'next', tone: 'danger' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'trace',
    duration: 32,
    scene: { type: 'flow', stages: ['originpc', 'manila', 'nobody'] },
    actions: [
      { type: 'state', at: 1, target: 'originpc', state: 'scanned' },
      { type: 'packet', at: 1.8, duration: 1.4, from: 'originpc', to: 'manila', tone: 'warn' },
      { type: 'state', at: 3.2, target: 'manila', state: 'scanned' },
      { type: 'packet', at: 4.2, duration: 1.4, from: 'manila', to: 'nobody', tone: 'warn' },
      { type: 'state', at: 5.6, target: 'nobody', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'suspect',
    duration: 32,
    scene: {
      type: 'dossier',
      pages: [
        { id: 'raid', lines: 3 },
        { id: 'words', lines: 3 },
      ],
    },
    actions: [
      { type: 'state', at: 1, target: 'raid', state: 'scanned' },
      { type: 'state', at: 7, target: 'words', state: 'vulnerable' },
    ],
    note: true,
    info: { technical: true },
  },
  {
    id: 'timeline',
    duration: 32,
    scene: {
      type: 'timeline',
      milestones: [
        { id: 'outbreak', date: '2000-05-04' },
        { id: 'raid', date: '2000-05-08' },
        { id: 'senate', date: '2000-05-18' },
        { id: 'charged', date: '2000-06-29' },
        { id: 'dropped', date: '2000-08-21' },
      ],
    },
    actions: [
      { type: 'state', at: 0.8, target: 'outbreak', state: 'compromised' },
      { type: 'state', at: 3, target: 'raid', state: 'scanned' },
      { type: 'state', at: 5.2, target: 'senate', state: 'scanned' },
      { type: 'state', at: 7.4, target: 'charged', state: 'vulnerable' },
      { type: 'state', at: 9.6, target: 'dropped', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'law',
    duration: 32,
    scene: { type: 'terminal', skin: 'notice' },
    actions: [
      { type: 'line', at: 1, key: 'theft', tone: 'warn' },
      { type: 'line', at: 6, key: 'dropped', tone: 'ok' },
      { type: 'line', at: 11, key: 'nolaw', tone: 'warn' },
      { type: 'line', at: 16, key: 'retro', tone: 'ok' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'lessons',
    duration: 32,
    scene: { type: 'layers', layers: ['pauseit', 'toolsit', 'detectit', 'altchannel'] },
    actions: [
      { type: 'state', at: 1, target: 'pauseit', state: 'protected' },
      { type: 'state', at: 3.4, target: 'toolsit', state: 'protected' },
      { type: 'state', at: 5.8, target: 'detectit', state: 'protected' },
      { type: 'state', at: 8.2, target: 'altchannel', state: 'protected' },
    ],
    note: true,
    info: { technical: true, defense: true },
  },
  {
    id: 'defense',
    duration: 30,
    scene: {
      type: 'defense',
      measures: ['attachments', 'antivirus', 'scripts', 'detect', 'offline', 'training'],
    },
    actions: [
      { type: 'state', at: 1.2, target: 'attachments', state: 'protected' },
      { type: 'state', at: 3.6, target: 'antivirus', state: 'protected' },
      { type: 'state', at: 6, target: 'scripts', state: 'protected' },
      { type: 'state', at: 8.4, target: 'detect', state: 'protected' },
      { type: 'state', at: 10.8, target: 'offline', state: 'protected' },
      { type: 'state', at: 13.2, target: 'training', state: 'protected' },
    ],
    info: { technical: true, defense: true },
  },
];

export const ending: Omit<Cinematic['ending'], 'sources'> = {
  stats: [
    { id: 'hosts', values: { n: 420000 } },
    { id: 'reports', values: { n: 400 } },
    { id: 'agencies', values: { n: 14 } },
    { id: 'messages', values: { n: 7000000 } },
  ],
  lessons: ['known', 'looks', 'slow', 'law'],
  protections: ['attachments', 'antivirus', 'scripts', 'detect', 'offline', 'training'],
};

import type { Action, Cinematic } from '../../../engine/types';

/**
 * ILOVEYOU (2000). Textos en `i18n/film.*.ts`, fuentes en `index.ts`.
 * Las redes son esquemas ilustrativos: no se muestra ningún código del gusano.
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

const MEASURES = ['attachments', 'antivirus', 'scripts', 'detect', 'offline', 'training'];

export const steps: Cinematic['steps'] = [
  {
    id: 'mail',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'friend', kind: 'pc', x: 8, y: 32 },
        { id: 'mailserver', kind: 'server', x: 46, y: 32 },
        { id: 'you', kind: 'pc', x: 88, y: 32 },
      ],
      links: [
        ['friend', 'mailserver'],
        ['mailserver', 'you'],
      ],
    },
    actions: [
      packet(1.8, 2.4, 'friend', 'mailserver', 'ok'),
      packet(5, 2.4, 'mailserver', 'you', 'ok'),
    ],
    note: true,
    info,
  },
  {
    id: 'bait',
    duration: 12,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'from', tone: 'ok' },
      { type: 'line', at: 2.6, key: 'subject', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'attached', tone: 'warn' },
      { type: 'line', at: 7, key: 'open', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'attachment',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'user', kind: 'pc', x: 10, y: 32 },
        { id: 'document', kind: 'file', x: 50, y: 32 },
        { id: 'system', kind: 'server', x: 88, y: 32 },
      ],
      links: [
        ['user', 'document'],
        ['document', 'system'],
      ],
    },
    actions: [
      state(0.5, 'document', 'vulnerable'),
      packet(2, 2.2, 'user', 'document', 'warn'),
      state(4.4, 'document', 'compromised'),
      packet(5.2, 2.4, 'document', 'system'),
      state(7.8, 'system', 'compromised'),
      { type: 'impact', at: 7.8 },
    ],
    note: true,
    info,
  },
  {
    id: 'spread',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'victim', kind: 'pc', x: 8, y: 32 },
        { id: 'book', kind: 'file', x: 40, y: 32 },
        { id: 'contact1', kind: 'pc', x: 88, y: 6 },
        { id: 'contact2', kind: 'pc', x: 92, y: 32 },
        { id: 'contact3', kind: 'pc', x: 88, y: 58 },
      ],
      links: [
        ['victim', 'book'],
        ['book', 'contact1'],
        ['book', 'contact2'],
        ['book', 'contact3'],
      ],
    },
    actions: [
      state(0.5, 'victim', 'compromised'),
      packet(1.8, 2, 'victim', 'book', 'warn'),
      packet(4.4, 2, 'book', 'contact1'),
      packet(4.8, 2, 'book', 'contact2'),
      packet(5.2, 2, 'book', 'contact3'),
      state(7, 'contact1', 'compromised'),
      state(7.4, 'contact2', 'compromised'),
      state(7.8, 'contact3', 'compromised'),
      { type: 'impact', at: 7 },
    ],
    note: true,
    info,
  },
  {
    id: 'damage',
    duration: 12,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'mailall', tone: 'danger' },
      { type: 'line', at: 2.6, key: 'channels', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'files', tone: 'danger' },
      { type: 'line', at: 7, key: 'workweek', tone: 'warn' },
    ],
    note: true,
    info,
  },
  {
    id: 'hours',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'origin', kind: 'internet', x: 8, y: 32 },
        { id: 'firms', kind: 'server', x: 56, y: 6 },
        { id: 'agencies', kind: 'server', x: 90, y: 32 },
        { id: 'homes', kind: 'pc', x: 56, y: 58 },
      ],
      links: [
        ['origin', 'firms'],
        ['origin', 'homes'],
        ['firms', 'agencies'],
        ['homes', 'agencies'],
      ],
    },
    actions: [
      packet(1.5, 2, 'origin', 'firms'),
      packet(2.2, 2, 'origin', 'homes'),
      packet(4.6, 2, 'firms', 'agencies'),
      packet(5.2, 2, 'homes', 'agencies'),
      state(7, 'firms', 'compromised'),
      state(7.4, 'homes', 'compromised'),
      state(7.8, 'agencies', 'compromised'),
      { type: 'counter', at: 1, duration: 8, key: 'systems', from: 0, to: 300000 },
    ],
    note: true,
    info,
  },
  {
    id: 'federal',
    duration: 13,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'mostagencies', tone: 'danger' },
      { type: 'line', at: 2.6, key: 'fourteen', tone: 'warn' },
      { type: 'line', at: 4.8, key: 'messages', tone: 'warn' },
      { type: 'line', at: 7, key: 'offline', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'warning',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'center', kind: 'server', x: 8, y: 32 },
        { id: 'alertweb', kind: 'file', x: 50, y: 10 },
        { id: 'late', kind: 'pc', x: 90, y: 10 },
        { id: 'hit', kind: 'server', x: 90, y: 56 },
      ],
      links: [
        ['center', 'alertweb'],
        ['alertweb', 'late'],
        ['center', 'hit'],
      ],
    },
    actions: [
      state(0.5, 'hit', 'compromised'),
      packet(1.8, 2, 'center', 'hit', 'warn'),
      packet(4.8, 2.4, 'center', 'alertweb', 'ok'),
      packet(7.6, 2.4, 'alertweb', 'late', 'ok'),
      state(10, 'late', 'scanned'),
    ],
    note: true,
    info,
  },
  {
    id: 'cost',
    duration: 13,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'range', tone: 'warn' },
      { type: 'line', at: 2.8, key: 'nobasis', tone: 'warn' },
      { type: 'line', at: 5.2, key: 'limited', tone: 'ok' },
      { type: 'line', at: 7.6, key: 'next', tone: 'danger' },
    ],
    note: true,
    info,
  },
  {
    id: 'trace',
    duration: 14,
    scene: {
      type: 'network',
      nodes: [
        { id: 'investigators', kind: 'pc', x: 8, y: 32 },
        { id: 'source', kind: 'server', x: 48, y: 10 },
        { id: 'home', kind: 'pc', x: 90, y: 10 },
        { id: 'author', kind: 'key', x: 90, y: 56 },
      ],
      links: [
        ['investigators', 'source'],
        ['source', 'home'],
        ['source', 'author'],
      ],
    },
    actions: [
      state(0.5, 'author', 'vulnerable'),
      packet(1.8, 2.2, 'investigators', 'source', 'ok'),
      packet(4.6, 2.2, 'source', 'home', 'ok'),
      state(7, 'home', 'scanned'),
      packet(7.6, 2.2, 'source', 'author', 'warn'),
    ],
    note: true,
    info,
  },
  {
    id: 'timeline',
    duration: 14,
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
      state(0.8, 'outbreak', 'compromised'),
      state(2.8, 'raid', 'scanned'),
      state(6.4, 'senate', 'scanned'),
      state(8, 'charged', 'vulnerable'),
      state(9.6, 'dropped', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'law',
    duration: 13,
    scene: { type: 'terminal' },
    actions: [
      { type: 'line', at: 0.5, key: 'theft', tone: 'warn' },
      { type: 'line', at: 2.8, key: 'dropped', tone: 'ok' },
      { type: 'line', at: 5.2, key: 'nolaw', tone: 'warn' },
      { type: 'line', at: 7.6, key: 'retro', tone: 'ok' },
    ],
    note: true,
    info,
  },
  {
    id: 'trust',
    duration: 13,
    scene: {
      type: 'network',
      nodes: [
        { id: 'sender', kind: 'pc', x: 8, y: 32 },
        { id: 'message', kind: 'file', x: 46, y: 32 },
        { id: 'pause', kind: 'key', x: 88, y: 32 },
      ],
      links: [
        ['sender', 'message'],
        ['message', 'pause'],
      ],
    },
    actions: [
      state(0.5, 'message', 'vulnerable'),
      packet(1.8, 2.2, 'sender', 'message', 'ok'),
      packet(4.8, 2.4, 'message', 'pause', 'ok'),
      state(7.6, 'message', 'scanned'),
      state(8.4, 'pause', 'protected'),
    ],
    note: true,
    info,
  },
  {
    id: 'defense',
    duration: 14,
    scene: { type: 'defense', measures: MEASURES },
    camera: [
      { at: 0, zoom: 0.92 },
      { at: 2, zoom: 1 },
    ],
    actions: MEASURES.map((id, i) => state(1.2 + i * 1.8, id, 'protected')),
    info,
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
  protections: MEASURES,
};

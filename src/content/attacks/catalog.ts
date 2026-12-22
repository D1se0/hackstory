import type { AttackModule, Category, LonLat } from './types';

interface Entry {
  id: string;
  year: number;
  category: Category;
  /** Color propio de la historia; tiñe su ficha y su cinemática. */
  accent: string;
  /** Punto del marcador: lugar emblemático del caso, no necesariamente su origen. */
  location: LonLat;
  /** Sin `load`, el ataque se muestra como "Próximamente". */
  load?: () => Promise<AttackModule>;
}

/** Datos mínimos para pintar el mapa. Textos: `attacks.<id>.*` en los locales. */
const entries = [
  {
    id: 'morris',
    accent: '#d8ae7e',
    year: 1988,
    category: 'worm',
    location: [-71.09, 42.36],
    load: () => import('./morris'),
  },
  {
    id: 'stuxnet',
    accent: '#e9c53b',
    year: 2010,
    category: 'sabotage',
    location: [51.73, 33.72],
    load: () => import('./stuxnet'),
  },
  {
    id: 'heartbleed',
    accent: '#ff6b8a',
    year: 2014,
    category: 'vulnerability',
    location: [25.47, 65.01],
    load: () => import('./heartbleed'),
  },
  {
    id: 'mirai',
    accent: '#a98bff',
    year: 2016,
    category: 'botnet',
    location: [-71.46, 42.99],
    load: () => import('./mirai'),
  },
  {
    id: 'wannacry',
    accent: '#ff6b45',
    year: 2017,
    category: 'ransomware',
    location: [-0.13, 51.51],
    load: () => import('./wannacry'),
  },
  {
    id: 'notpetya',
    accent: '#6f9bff',
    year: 2017,
    category: 'sabotage',
    location: [30.52, 50.45],
    load: () => import('./notpetya'),
  },
  {
    id: 'bluekeep',
    accent: '#58c4f0',
    year: 2019,
    category: 'vulnerability',
    location: [-122.12, 47.67],
    load: () => import('./bluekeep'),
  },
  {
    id: 'solarwinds',
    accent: '#ffa24d',
    year: 2020,
    category: 'espionage',
    location: [-97.74, 30.27],
    load: () => import('./solarwinds'),
  },
  {
    id: 'colonial',
    accent: '#b4dc5a',
    year: 2021,
    category: 'ransomware',
    location: [-84.29, 34.08],
    load: () => import('./colonial'),
  },
  {
    id: 'log4shell',
    accent: '#f288c4',
    year: 2021,
    category: 'vulnerability',
    location: [120.15, 30.27],
    load: () => import('./log4shell'),
  },
  {
    id: 'iloveyou',
    accent: '#ff7a9c',
    year: 2000,
    category: 'worm',
    location: [120.98, 14.6],
    load: () => import('./iloveyou'),
  },
  {
    id: 'slammer',
    accent: '#7ad0ff',
    year: 2003,
    category: 'worm',
    location: [126.98, 37.57],
    load: () => import('./slammer'),
  },
  {
    id: 'estonia',
    accent: '#8aa9ff',
    year: 2007,
    category: 'botnet',
    location: [24.75, 59.44],
    load: () => import('./estonia'),
  },
  {
    id: 'aurora',
    accent: '#ffb86b',
    year: 2010,
    category: 'espionage',
    location: [-122.08, 37.39],
    load: () => import('./aurora'),
  },
  {
    id: 'shamoon',
    accent: '#ff6a3d',
    year: 2012,
    category: 'sabotage',
    location: [50.1, 26.3],
    load: () => import('./shamoon'),
  },
  {
    id: 'target',
    accent: '#ff5a5a',
    year: 2013,
    category: 'breach',
    location: [-93.27, 44.98],
    load: () => import('./target'),
  },
  {
    id: 'sony',
    accent: '#c58bff',
    year: 2014,
    category: 'sabotage',
    location: [-118.4, 34.02],
    load: () => import('./sony'),
  },
  {
    id: 'mtgox',
    accent: '#f7c948',
    year: 2014,
    category: 'fraud',
    location: [139.69, 35.69],
    load: () => import('./mtgox'),
  },
  {
    id: 'ukrainegrid',
    accent: '#ffd23f',
    year: 2015,
    category: 'sabotage',
    location: [24.71, 48.92],
    load: () => import('./ukrainegrid'),
  },
  {
    id: 'bangladeshbank',
    accent: '#5ee0b0',
    year: 2016,
    category: 'fraud',
    location: [90.41, 23.81],
    load: () => import('./bangladeshbank'),
  },
  {
    id: 'pegasus',
    accent: '#a0f0ff',
    year: 2016,
    category: 'espionage',
    location: [34.84, 32.16],
    load: () => import('./pegasus'),
  },
  {
    id: 'triton',
    accent: '#ff9f1c',
    year: 2017,
    category: 'sabotage',
    location: [45, 24],
    load: () => import('./triton'),
  },
  {
    id: 'capitalone',
    accent: '#6bc5ff',
    year: 2019,
    category: 'breach',
    location: [-77.2, 38.93],
    load: () => import('./capitalone'),
  },
  {
    id: 'spectre',
    accent: '#d0a3ff',
    year: 2018,
    category: 'vulnerability',
    location: [15.44, 47.07],
    load: () => import('./spectre'),
  },
  {
    id: 'kaseya',
    accent: '#78e08f',
    year: 2021,
    category: 'ransomware',
    location: [-80.19, 25.76],
    load: () => import('./kaseya'),
  },
  {
    id: 'xz',
    accent: '#ffa5c8',
    year: 2024,
    category: 'vulnerability',
    location: [-122.42, 37.77],
    load: () => import('./xz'),
  },
  {
    id: 'ashleymadison',
    accent: '#ff7a9c',
    year: 2015,
    category: 'breach',
    location: [-79.38, 43.65],
  },
  {
    id: 'ronin',
    accent: '#5ec2b7',
    year: 2022,
    category: 'fraud',
    location: [106.7, 10.78],
  },
  {
    id: 'optus',
    accent: '#ffb84d',
    year: 2022,
    category: 'breach',
    location: [151.21, -33.87],
  },
  {
    id: 'conticostarica',
    accent: '#e86f6f',
    year: 2022,
    category: 'ransomware',
    location: [-84.08, 9.93],
  },
  {
    id: 'changehealthcare',
    accent: '#7fd0ff',
    year: 2024,
    category: 'ransomware',
    location: [-86.78, 36.16],
  },
  {
    id: 'bybit',
    accent: '#f2c14e',
    year: 2025,
    category: 'fraud',
    location: [55.27, 25.2],
  },
] as const satisfies readonly Entry[];

export type AttackId = (typeof entries)[number]['id'];
export type AttackMeta = Omit<Entry, 'id'> & { id: AttackId };

export const ATTACKS: readonly AttackMeta[] = entries;

export const FIRST_YEAR = 1988;
export const LAST_YEAR = Math.max(new Date().getFullYear(), ...entries.map((a) => a.year));

export function findAttack(id: string | undefined): AttackMeta | undefined {
  return ATTACKS.find((attack) => attack.id === id);
}

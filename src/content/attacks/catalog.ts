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
  },
  {
    id: 'log4shell',
    accent: '#f288c4',
    year: 2021,
    category: 'vulnerability',
    location: [120.15, 30.27],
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

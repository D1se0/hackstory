import type { AttackModule, Category, LonLat } from './types';

interface Entry {
  id: string;
  year: number;
  category: Category;
  /** Punto del marcador: lugar emblemático del caso, no necesariamente su origen. */
  location: LonLat;
  /** Sin `load`, el ataque se muestra como "Próximamente". */
  load?: () => Promise<AttackModule>;
}

/** Datos mínimos para pintar el mapa. Textos: `attacks.<id>.*` en los locales. */
const entries = [
  { id: 'morris', year: 1988, category: 'worm', location: [-71.09, 42.36] },
  {
    id: 'stuxnet',
    year: 2010,
    category: 'sabotage',
    location: [51.73, 33.72],
    load: () => import('./stuxnet'),
  },
  { id: 'heartbleed', year: 2014, category: 'vulnerability', location: [25.47, 65.01] },
  { id: 'mirai', year: 2016, category: 'botnet', location: [-71.46, 42.99] },
  {
    id: 'wannacry',
    year: 2017,
    category: 'ransomware',
    location: [-0.13, 51.51],
    load: () => import('./wannacry'),
  },
  {
    id: 'notpetya',
    year: 2017,
    category: 'sabotage',
    location: [30.52, 50.45],
    load: () => import('./notpetya'),
  },
  { id: 'bluekeep', year: 2019, category: 'vulnerability', location: [-122.12, 47.67] },
  { id: 'solarwinds', year: 2020, category: 'espionage', location: [-97.74, 30.27] },
  { id: 'colonial', year: 2021, category: 'ransomware', location: [-84.29, 34.08] },
  { id: 'log4shell', year: 2021, category: 'vulnerability', location: [120.15, 30.27] },
] as const satisfies readonly Entry[];

export type AttackId = (typeof entries)[number]['id'];
export type AttackMeta = Omit<Entry, 'id'> & { id: AttackId };

export const ATTACKS: readonly AttackMeta[] = entries;

export const FIRST_YEAR = 1988;
export const LAST_YEAR = Math.max(new Date().getFullYear(), ...entries.map((a) => a.year));

export function findAttack(id: string | undefined): AttackMeta | undefined {
  return ATTACKS.find((attack) => attack.id === id);
}

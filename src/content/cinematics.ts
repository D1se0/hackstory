import type { CinematicModule } from '../engine/types';

/**
 * Cinemáticas disponibles, cargadas bajo demanda. Para publicar la de un ataque,
 * añade aquí su entrada: el motor no necesita cambios.
 */
export const CINEMATICS: Partial<Record<string, () => Promise<CinematicModule>>> = {
  notpetya: () => import('./attacks/notpetya'),
  colonial: () => import('./attacks/colonial'),
  log4shell: () => import('./attacks/log4shell'),
  iloveyou: () => import('./attacks/iloveyou'),
  shamoon: () => import('./attacks/shamoon'),
  aurora: () => import('./attacks/aurora'),
  estonia: () => import('./attacks/estonia'),
  slammer: () => import('./attacks/slammer'),
  morris: () => import('./attacks/morris'),
  heartbleed: () => import('./attacks/heartbleed'),
  solarwinds: () => import('./attacks/solarwinds'),
  bluekeep: () => import('./attacks/bluekeep'),
  mirai: () => import('./attacks/mirai'),
  stuxnet: () => import('./attacks/stuxnet'),
  'stuxnet-extended': () => import('./attacks/stuxnet/extended'),
  'wannacry-extended': () => import('./attacks/wannacry/extended'),
  'notpetya-extended': () => import('./attacks/notpetya/extended'),
  'mirai-extended': () => import('./attacks/mirai/extended'),
  'bluekeep-extended': () => import('./attacks/bluekeep/extended'),
  'solarwinds-extended': () => import('./attacks/solarwinds/extended'),
  'heartbleed-extended': () => import('./attacks/heartbleed/extended'),
  'morris-extended': () => import('./attacks/morris/extended'),
  'colonial-extended': () => import('./attacks/colonial/extended'),
  'log4shell-extended': () => import('./attacks/log4shell/extended'),
  'iloveyou-extended': () => import('./attacks/iloveyou/extended'),
  'slammer-extended': () => import('./attacks/slammer/extended'),
  'estonia-extended': () => import('./attacks/estonia/extended'),
  'aurora-extended': () => import('./attacks/aurora/extended'),
  'shamoon-extended': () => import('./attacks/shamoon/extended'),
  wannacry: () => import('./attacks/wannacry'),
  demo: () => import('./attacks/demo'),
};

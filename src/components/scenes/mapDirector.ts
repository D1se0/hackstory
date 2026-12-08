/**
 * Dirección de cámara de las escenas de globo. Todo es función pura del segundo,
 * así que pausar y buscar dan siempre el mismo encuadre.
 */
import type { LonLat } from '../../content/attacks/types';
import { easeInOut, clamp01 } from '../../engine/timeline';
import type { Action } from '../../engine/types';
import { angleBetween, centroid, slerp, toLonLat, toVec } from '../globe/math';

/** Segundos que tarda en girar hacia cada novedad. */
const TURN = 1.8;

export function isSpread(places: readonly LonLat[]): boolean {
  const middle = toVec(centroid(places));
  return places.some((p) => angleBetween(middle, toVec(p)) > 0.85);
}

/**
 * Con lugares repartidos por el planeta no caben todos a la vez: el globo va
 * girando hacia cada uno cuando le pasa algo.
 */
export function directedCenter(
  places: ReadonlyMap<string, LonLat>,
  actions: readonly Action[],
  local: number,
): LonLat {
  const events = actions
    .flatMap((a) => {
      if (a.type === 'state') return [{ at: a.at, id: a.target }];
      if (a.type === 'packet') return [{ at: a.at + a.duration * 0.6, id: a.to }];
      return [];
    })
    .filter((e) => places.has(e.id))
    .sort((a, b) => a.at - b.at);

  const all = [...places.values()];
  /** Los vecinos de un lugar: se encuadra el grupo, no solo el punto. */
  const around = (at: LonLat) => all.filter((p) => angleBetween(toVec(at), toVec(p)) < 0.75);
  const turns = events.map((e) => ({ at: e.at, to: centroid(around(places.get(e.id)!)) }));
  // Al terminar vuelve a la zona con más lugares.
  const busiest = all
    .map(around)
    .reduce((best, group) => (group.length > best.length ? group : best));
  if (turns.length) turns.push({ at: turns[turns.length - 1]!.at + 1.4, to: centroid(busiest) });

  let view = toVec(centroid(all));
  for (const turn of turns) {
    const t = clamp01((local - (turn.at - TURN * 0.6)) / TURN);
    if (t === 0) break;
    view = slerp(view, toVec(turn.to), easeInOut(t) * 0.85);
  }
  return toLonLat(view);
}

/** Longitud equivalente más cercana a `reference`, para no dar la vuelta larga. */
export const unwrap = (lon: number, reference: number) =>
  lon - Math.round((lon - reference) / 360) * 360;

/** El zoom de los datos se pensó para un mapa plano: en el globo se suaviza. */
export const globeZoom = (zoom: number) => 1 + (zoom - 1) * 0.45;

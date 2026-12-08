import { geoNaturalEarth1, geoPath } from 'd3-geo';
import type { LonLat } from '../../content/attacks/types';

/** Coordenadas "de mundo": el mapa proyectado sobre un lienzo virtual fijo. */
export const WORLD = { width: 1000, height: 500 };

export const projection = geoNaturalEarth1().fitExtent(
  [
    [0, 0],
    [WORLD.width, WORLD.height],
  ],
  { type: 'Sphere' },
);

export const pathFor = geoPath(projection);

export function project(location: LonLat): [number, number] {
  return projection([location[0], location[1]]) ?? [0, 0];
}

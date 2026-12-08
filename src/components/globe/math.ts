/** Geometría del globo: proyección ortográfica propia, sin dependencias. */
import type { LonLat } from '../../content/attacks/types';

export type Vec = readonly [number, number, number];

/** `lon`/`lat` miran al frente; `cx`, `cy` y `radius` sitúan el disco en píxeles. */
export interface GlobeView {
  lon: number;
  lat: number;
  cx: number;
  cy: number;
  radius: number;
}

export interface Projected {
  x: number;
  y: number;
  /** Profundidad: positiva en la cara visible. */
  z: number;
}

const RAD = Math.PI / 180;

export function toVec([lon, lat]: LonLat): Vec {
  const cos = Math.cos(lat * RAD);
  return [cos * Math.sin(lon * RAD), Math.sin(lat * RAD), cos * Math.cos(lon * RAD)];
}

export function toLonLat([x, y, z]: Vec): LonLat {
  return [Math.atan2(x, z) / RAD, Math.asin(Math.max(-1, Math.min(1, y))) / RAD];
}

/** Rotación que deja el centro de la vista mirando al espectador. */
export function rotator(view: Pick<GlobeView, 'lon' | 'lat'>) {
  const sinLon = Math.sin(view.lon * RAD);
  const cosLon = Math.cos(view.lon * RAD);
  const sinLat = Math.sin(view.lat * RAD);
  const cosLat = Math.cos(view.lat * RAD);
  return ([x, y, z]: Vec): Vec => {
    const x1 = x * cosLon - z * sinLon;
    const z1 = x * sinLon + z * cosLon;
    return [x1, y * cosLat - z1 * sinLat, y * sinLat + z1 * cosLat];
  };
}

export function projector(view: GlobeView) {
  const rotate = rotator(view);
  return (vec: Vec, lift = 1): Projected => {
    const [x, y, z] = rotate(vec);
    return {
      x: view.cx + x * view.radius * lift,
      y: view.cy - y * view.radius * lift,
      z: z * lift,
    };
  };
}

/** Un punto elevado se ve si está delante o asoma por fuera del disco. */
export function isVisible(view: GlobeView, point: Projected): boolean {
  return point.z > 0 || Math.hypot(point.x - view.cx, point.y - view.cy) > view.radius;
}

/** Punto intermedio por el círculo máximo. */
export function slerp(a: Vec, b: Vec, t: number): Vec {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const angle = Math.acos(dot);
  if (angle < 1e-4) return b;
  const sin = Math.sin(angle);
  const p = Math.sin((1 - t) * angle) / sin;
  const q = Math.sin(t * angle) / sin;
  return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
}

export function angleBetween(a: Vec, b: Vec): number {
  return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
}

/** Centro aproximado de varios lugares. */
export function centroid(points: readonly LonLat[]): LonLat {
  const sum = points
    .map(toVec)
    .reduce<Vec>((acc, v) => [acc[0] + v[0], acc[1] + v[1], acc[2] + v[2]], [0, 0, 0]);
  const length = Math.hypot(...sum);
  if (length < 1e-6) return points[0] ?? [0, 0];
  return toLonLat([sum[0] / length, sum[1] / length, sum[2] / length]);
}

export const clampLat = (lat: number) => Math.max(-72, Math.min(72, lat));

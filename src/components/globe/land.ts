/** Datos del mundo para el globo: puntos de tierra y contornos, calculados una vez. */
import { geoEquirectangular, geoPath } from 'd3-geo';
import { useCallback, useEffect, useState } from 'react';
import { feature, mesh } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldUrl from 'world-atlas/countries-110m.json?url';
import { toVec } from './math';
import type { Vec } from './math';

export interface Land {
  dots: readonly Vec[];
  borders: readonly (readonly Vec[])[];
}

/** Separación entre puntos, en grados. */
export const DOT_STEP = 1.15;
const MASK = { width: 1440, height: 720 };

/** Pinta la tierra en un lienzo plano y muestrea una rejilla uniforme sobre la esfera. */
function sampleDots(topology: Topology<{ countries: GeometryCollection }>): Vec[] {
  const canvas = document.createElement('canvas');
  canvas.width = MASK.width;
  canvas.height = MASK.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];
  const projection = geoEquirectangular().fitSize([MASK.width, MASK.height], { type: 'Sphere' });
  ctx.beginPath();
  geoPath(projection, ctx)(feature(topology, topology.objects.countries));
  ctx.fill();
  const pixels = ctx.getImageData(0, 0, MASK.width, MASK.height).data;

  const dots: Vec[] = [];
  // Sin la Antártida: ocupa sitio y no aporta.
  for (let lat = -57; lat <= 83; lat += DOT_STEP) {
    const step = DOT_STEP / Math.cos((lat * Math.PI) / 180);
    for (let lon = -180; lon < 180; lon += step) {
      const x = Math.floor(((lon + 180) / 360) * MASK.width);
      const y = Math.floor(((90 - lat) / 180) * MASK.height);
      if ((pixels[(y * MASK.width + x) * 4 + 3] ?? 0) > 127) dots.push(toVec([lon, lat]));
    }
  }
  return dots;
}

async function fetchLand(): Promise<Land> {
  const response = await fetch(worldUrl);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const topology = (await response.json()) as Topology<{ countries: GeometryCollection }>;
  const lines = mesh(topology, topology.objects.countries).coordinates;
  return {
    dots: sampleDots(topology),
    borders: lines.map((line) => line.map(([lon, lat]) => toVec([lon!, lat!]))),
  };
}

let cache: Promise<Land> | null = null;

export function useLand() {
  const [land, setLand] = useState<Land | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    cache ??= fetchLand();
    cache.then(
      (data) => active && setLand(data),
      () => {
        cache = null;
        if (active) setFailed(true);
      },
    );
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setFailed(false);
    setAttempt((n) => n + 1);
  }, []);

  return { land, failed, retry };
}

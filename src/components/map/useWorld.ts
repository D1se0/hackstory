import { geoCentroid } from 'd3-geo';
import { useCallback, useEffect, useState } from 'react';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldUrl from 'world-atlas/countries-110m.json?url';
import { pathFor } from './geo';

export const REGIONS = ['namerica', 'samerica', 'europe', 'africa', 'asia', 'oceania'] as const;
type Region = (typeof REGIONS)[number];

function regionOf([lon, lat]: [number, number]): Region {
  if (lon < -30) return lat >= 13 ? 'namerica' : 'samerica';
  if (lat >= 36 && lon < 45) return 'europe';
  if (lat < 36 && lon < 52) return 'africa';
  if (lat < 0 && lon > 110) return 'oceania';
  return 'asia';
}

/** Un `d` de SVG por región: pocos nodos en el DOM y encendido por zonas. */
export type World = Record<Region, string>;

async function fetchWorld(): Promise<World> {
  const response = await fetch(worldUrl);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const topology = (await response.json()) as Topology<{ countries: GeometryCollection }>;
  const world = Object.fromEntries(REGIONS.map((r) => [r, ''])) as World;
  for (const country of feature(topology, topology.objects.countries).features) {
    if (country.id === '010') continue; // Antártida: ocupa sitio y no aporta.
    world[regionOf(geoCentroid(country))] += pathFor(country) ?? '';
  }
  return world;
}

let cache: Promise<World> | null = null;

export function useWorld() {
  const [world, setWorld] = useState<World | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    cache ??= fetchWorld();
    cache.then(
      (data) => active && setWorld(data),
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

  return { world, failed, retry };
}

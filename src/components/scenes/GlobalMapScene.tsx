import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  actionsOf,
  cameraAt,
  easeInOut,
  easeOut,
  progressOf,
  stateOf,
} from '../../engine/timeline';
import type { Tone } from '../../engine/types';
import { drawGlobe, prepareCanvas } from '../globe/draw';
import { useLand } from '../globe/land';
import { centroid, clampLat, projector, toVec } from '../globe/math';
import type { GlobeView } from '../globe/math';
import { directedCenter, globeZoom, isSpread, unwrap } from './mapDirector';
import type { SceneProps } from './types';
import { useNarrow } from './useNarrow';

const TONES: Record<Tone, string> = {
  info: '#e6ecff',
  ok: '#8fdcb1',
  warn: '#efb757',
  danger: '#ff6a55',
};

/** Funde el globo arriba y abajo para que el escenario no se note como una caja. */
function fadeEdges(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const band = height * 0.09;
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  for (const [from, to] of [
    [0, band],
    [height, height - band],
  ] as const) {
    const fade = ctx.createLinearGradient(0, from, 0, to);
    fade.addColorStop(0, '#000');
    fade.addColorStop(1, 'rgb(0 0 0 / 0)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, Math.min(from, to), width, band);
  }
  ctx.restore();
}

export function GlobalMapScene({ step, scene, local, text, reduced }: SceneProps<'map'>) {
  const { t } = useTranslation();
  const { land } = useLand();
  const narrow = useNarrow();
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = box.current!;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const places = new Map(scene.places.map((p) => [p.id, p.location]));
  const locations = [...places.values()];
  const middle = centroid(locations);
  const spread = isSpread(locations);
  const wide = spread ? directedCenter(places, step.actions, local) : middle;
  const camera = cameraAt(
    step.camera,
    local,
    (focus) => {
      const [lon, lat] = (focus && places.get(focus)) || wide;
      return { x: unwrap(lon, middle[0]), y: lat };
    },
    reduced,
  );
  // Al entrar en la escena, el globo llega girando y creciendo.
  const arrive = reduced ? 1 : easeOut(Math.min(1, local / 1.8));
  const drift = reduced ? 0 : local * 0.35;
  const view: GlobeView = {
    lon: camera.x - (1 - arrive) * 55 + drift,
    lat: clampLat(camera.y - 6),
    cx: size.width / 2,
    cy: size.height * 0.52,
    radius:
      Math.min(size.width * 0.47, size.height * 0.43) *
      globeZoom(camera.zoom) *
      // Con el planeta entero en juego se acerca algo más, para que se lean los nombres.
      (spread && camera.zoom < 1.5 ? 1.28 : 1) *
      (0.8 + arrive * 0.2),
  };

  useLayoutEffect(() => {
    if (!canvas.current || !size.width) return;
    const ctx = prepareCanvas(canvas.current, size.width, size.height);
    if (!ctx) return;
    drawGlobe(ctx, {
      view,
      ...size,
      land,
      arcs: actionsOf(step.actions, 'packet').map((packet) => {
        const p = progressOf(local, packet.at, packet.duration);
        const eased = reduced && p > 0 ? 1 : easeInOut(p);
        return {
          from: toVec(places.get(packet.from)!),
          to: toVec(places.get(packet.to)!),
          color: TONES[packet.tone ?? 'info'],
          progress: eased,
          pulse: p > 0 && p < 1 ? 1 : undefined,
        };
      }),
    });
    fadeEdges(ctx, size.width, size.height);
  });

  // En móvil, con muchos lugares juntos, solo se rotula el último que ha cambiado.
  const latest =
    narrow && scene.places.length > 5
      ? scene.places
          .map((p) => ({ id: p.id, ...stateOf(step.actions, local, p.id) }))
          .sort((a, b) => a.age - b.age)[0]?.id
      : null;
  const project = projector(view);

  return (
    <div ref={box} className="absolute inset-0" role="img" aria-label={t('scene.map')}>
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      {size.width > 0 &&
        scene.places.map((place) => {
          const { x, y, z } = project(toVec(place.location));
          const { state, age } = stateOf(step.actions, local, place.id);
          return (
            <div
              key={place.id}
              className="cine-place"
              data-side={place.side}
              data-state={state}
              style={{
                transform: `translate(${x}px, ${y}px)`,
                opacity: Math.max(0, Math.min(1, z * 5)),
              }}
            >
              <span className="cine-place-dot" />
              {!reduced && age < 1.4 && (
                <span
                  className="cine-ripple"
                  style={{ transform: `scale(${0.4 + age * 3})`, opacity: 1 - age / 1.4 }}
                />
              )}
              {(!latest || latest === place.id) && (
                <span className="cine-place-label">{text(`places.${place.id}`)}</span>
              )}
            </div>
          );
        })}
    </div>
  );
}

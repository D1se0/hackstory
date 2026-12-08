import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toScreen } from '../../engine/camera';
import type { Size } from '../../engine/camera';
import { actionsOf, cameraAt, easeInOut, progressOf, stateOf } from '../../engine/timeline';
import { project } from '../map/geo';
import { useWorld } from '../map/useWorld';
import { homeCamera } from '../map/views';
import { WorldMap } from '../map/WorldMap';
import type { WorldMapHandle } from '../map/WorldMap';
import type { SceneProps } from './types';
import { useNarrow } from './useNarrow';

type Point = { x: number; y: number };

function bezier(a: Point, c: Point, b: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  };
}

/** Plano general. En vertical se ajusta a los lugares de la escena para no dejar ninguno fuera. */
function baseCamera(points: Point[], size: Size) {
  const home = homeCamera(size.width ? size : { width: 960, height: 540 });
  if (!size.width || size.width >= size.height) return home;
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const [left, right, top, bottom] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  return {
    x: (left + right) / 2,
    y: (top + bottom) / 2,
    // Con lugares muy juntos, el ajuste se dispararía: se limita para que se reconozca el mapa.
    scale: Math.min(
      home.scale * 1.6,
      size.width / ((right - left) * 1.3),
      size.height / ((bottom - top) * 1.4),
    ),
  };
}

export function GlobalMapScene({ step, scene, local, text, reduced }: SceneProps<'map'>) {
  const { t } = useTranslation();
  const { world } = useWorld();
  const narrow = useNarrow();
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<WorldMapHandle>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    const element = box.current!;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const places = new Map(
    scene.places.map((p) => {
      const [x, y] = project(p.location);
      return [p.id, { x, y }];
    }),
  );
  const home = baseCamera([...places.values()], size);
  const view = cameraAt(
    step.camera,
    local,
    (focus) => (focus && places.get(focus)) || { x: home.x, y: home.y },
    reduced,
  );
  const camera = { x: view.x, y: view.y, scale: home.scale * view.zoom };
  const screen = (id: string) => toScreen(camera, size, places.get(id)!);

  // Solo se toca el SVG del mapa si el encuadre cambia; en movimiento va sin halo.
  const applied = useRef('');
  useLayoutEffect(() => {
    const key = `${camera.x.toFixed(2)} ${camera.y.toFixed(2)} ${camera.scale.toFixed(4)} ${size.width} ${size.height} ${Boolean(world)}`;
    if (key === applied.current) return;
    map.current?.apply(camera, size, applied.current !== '' && !reduced);
    applied.current = key;
  });

  // En móvil, con muchos lugares juntos, solo se rotula el último que ha cambiado.
  const latest =
    narrow && scene.places.length > 5
      ? scene.places
          .map((p) => ({ id: p.id, ...stateOf(step.actions, local, p.id) }))
          .sort((a, b) => a.age - b.age)[0]?.id
      : null;

  return (
    <div ref={box} className="absolute inset-0" role="img" aria-label={t('scene.map')}>
      <WorldMap ref={map} world={world} booting={false} />
      {size.width > 0 && (
        <>
          <svg className="absolute inset-0 size-full" aria-hidden="true">
            {actionsOf(step.actions, 'packet').map((packet) => {
              const p = progressOf(local, packet.at, packet.duration);
              if (p === 0) return null;
              const a = screen(packet.from);
              const b = screen(packet.to);
              const lift = Math.hypot(b.x - a.x, b.y - a.y) * 0.28;
              const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - lift };
              const eased = reduced ? 1 : easeInOut(p);
              const head = bezier(a, c, b, eased);
              return (
                <g key={`${packet.from}-${packet.to}-${packet.at}`} data-tone={packet.tone}>
                  {['cine-arc cine-arc-glow', 'cine-arc'].map((className) => (
                    <path
                      key={className}
                      className={className}
                      d={`M${a.x} ${a.y}Q${c.x} ${c.y} ${b.x} ${b.y}`}
                      pathLength={1}
                      strokeDasharray={`${eased} 1`}
                    />
                  ))}
                  {p < 1 && <circle className="cine-head" cx={head.x} cy={head.y} r={4} />}
                </g>
              );
            })}
          </svg>
          {scene.places.map((place) => {
            const { x, y } = screen(place.id);
            const { state, age } = stateOf(step.actions, local, place.id);
            return (
              <div
                key={place.id}
                className="cine-place"
                data-side={place.side}
                data-state={state}
                style={{ transform: `translate(${x}px, ${y}px)` }}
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
        </>
      )}
    </div>
  );
}

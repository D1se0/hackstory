import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ATTACKS } from '../../content/attacks/catalog';
import type { AttackId, AttackMeta } from '../../content/attacks/catalog';
import type { AttackDetail, LonLat } from '../../content/attacks/types';
import { CameraController, focusOn, toScreen, zoomAt } from '../../engine/camera';
import type { Camera, Insets, Point, Size } from '../../engine/camera';
import { cx } from '../../utils/cx';
import { prefersReducedMotion } from '../../utils/motion';
import { Button } from '../ui/Button';
import { drawArcs } from './arcs';
import type { Arc } from './arcs';
import { declutter } from './declutter';
import { project } from './geo';
import { HoverCard } from './HoverCard';
import { useWorld } from './useWorld';
import { clampCamera, HOVER_CARD, homeCamera, insetsFor, SIDE_PANEL_BREAKPOINT } from './views';
import { WorldMap } from './WorldMap';
import type { WorldMapHandle } from './WorldMap';

const MARKER_SPACING = 32;
const LOCKED_ZOOM = 2.4;

const currentInsets = (element: Element, size: Size): Insets =>
  insetsFor(size, element.getBoundingClientRect().bottom, window.innerHeight);

const point = (location: LonLat): Point => {
  const [x, y] = project(location);
  return { x, y };
};

/** Tráfico de ambientación entre casos (no representa conexiones reales). */
const AMBIENT: [AttackId, AttackId, string][] = [
  ['morris', 'wannacry', '#22e4ff'],
  ['bluekeep', 'heartbleed', '#a58bff'],
  ['notpetya', 'colonial', '#ff3dbb'],
  ['log4shell', 'stuxnet', '#22e4ff'],
  ['solarwinds', 'wannacry', '#a58bff'],
  ['stuxnet', 'notpetya', '#ffb020'],
  ['heartbleed', 'log4shell', '#22e4ff'],
];
const ambientArcs: Arc[] = AMBIENT.map(([from, to, color]) => ({
  from: point(ATTACKS.find((a) => a.id === from)!.location),
  to: point(ATTACKS.find((a) => a.id === to)!.location),
  color,
}));

interface MapViewProps {
  attacks: readonly AttackMeta[];
  selected: AttackMeta | undefined;
  detail: AttackDetail | undefined;
  booting: boolean;
  onSelect: (id: AttackId) => void;
}

export function MapView({ attacks, selected, detail, booting, onSelect }: MapViewProps) {
  const { t } = useTranslation();
  const { world, failed, retry } = useWorld();
  const container = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const map = useRef<WorldMapHandle>(null);
  const card = useRef<HTMLDivElement>(null);
  const markers = useRef(new Map<AttackId, HTMLElement>());
  const impacts = useRef(new Map<string, HTMLElement>());
  const leaders = useRef<[Point, Point][]>([]);
  const [controller] = useState(() => new CameraController());
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });
  const [hovered, setHovered] = useState<AttackId | null>(null);

  const affected = useMemo(
    () => (selected && detail ? detail.affected.map((a) => ({ ...a, at: point(a.location) })) : []),
    [selected, detail],
  );
  const arcs = useMemo(() => {
    if (!selected) return ambientArcs;
    const from = point(selected.location);
    return affected.map((a) => ({ from, to: a.at, color: '#ff5566' }));
  }, [selected, affected]);

  // El bucle del canvas lee siempre los arcos vigentes sin reiniciarse.
  const arcsRef = useRef(arcs);
  const hoveredRef = useRef(hovered);
  const visibleRef = useRef(attacks);

  /** Coloca en el DOM todo lo que depende de la cámara. */
  const layoutRef = useRef((camera: Camera, area: Size) => {
    map.current?.apply(camera, area, controller.moving);

    const list = visibleRef.current;
    const truth = list.map((a) => toScreen(camera, area, point(a.location)));
    const spread = declutter(truth, MARKER_SPACING);
    leaders.current = [];
    list.forEach((attack, i) => {
      const to = spread[i]!;
      const element = markers.current.get(attack.id);
      if (element) element.style.transform = `translate(${to.x}px, ${to.y}px)`;
      if (Math.hypot(to.x - truth[i]!.x, to.y - truth[i]!.y) > 4) {
        leaders.current.push([truth[i]!, to]);
      }
      if (attack.id === hoveredRef.current && card.current) {
        const left =
          to.x + HOVER_CARD.width + 60 > area.width ? to.x - HOVER_CARD.width - 54 : to.x + 54;
        const top = Math.max(8, Math.min(to.y - 40, area.height - HOVER_CARD.height - 8));
        card.current.style.transform = `translate(${Math.max(8, left)}px, ${top}px)`;
      }
    });
    for (const [, element] of impacts.current) {
      const at = toScreen(camera, area, {
        x: Number(element.dataset.x),
        y: Number(element.dataset.y),
      });
      element.style.transform = `translate(${at.x}px, ${at.y}px)`;
    }
  });

  useLayoutEffect(() => {
    arcsRef.current = arcs;
    hoveredRef.current = hovered;
    visibleRef.current = attacks;
    layoutRef.current(controller.camera, controller.size);
  });

  useEffect(() => {
    const element = container.current!;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    const unsubscribe = controller.subscribe((camera, area) => layoutRef.current(camera, area));
    return () => {
      observer.disconnect();
      unsubscribe();
      controller.stop();
    };
  }, [controller]);

  // Encuadre: vista global o región del caso seleccionado.
  const framed = useRef<Size | null>(null);
  const selectedId = selected?.id;
  const view = detail?.mapView;
  useEffect(() => {
    if (!size.width || !size.height) return;
    const resized = framed.current !== size;
    framed.current = size;
    if (resized) controller.resize(size);

    const home = homeCamera(size);
    let target = home;
    const attack = ATTACKS.find((a) => a.id === selectedId);
    if (attack) {
      // Se espera al detalle para volar una sola vez a su encuadre.
      if (attack.load && !view) return;
      // En pantallas estrechas el hueco libre es pequeño: se centra en el propio marcador.
      const narrow = size.width < SIDE_PANEL_BREAKPOINT;
      const center = point(narrow ? attack.location : (view?.center ?? attack.location));
      const scale = home.scale * (view?.zoom ?? LOCKED_ZOOM);
      target = focusOn(center, scale, currentInsets(container.current!, size));
    }
    controller.flyTo(target, { instant: resized || prefersReducedMotion() });
  }, [controller, size, selectedId, view]);

  // Arrastre, pellizco, rueda y teclado.
  useEffect(() => {
    const element = container.current!;
    const pointers = new Map<number, Point>();
    const local = (event: { clientX: number; clientY: number }): Point => {
      const box = element.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const move = (dx: number, dy: number) => {
      const c = controller.camera;
      controller.set(
        clampCamera({ ...c, x: c.x - dx / c.scale, y: c.y - dy / c.scale }, controller.size),
      );
    };
    const zoom = (anchor: Point, factor: number) => {
      const c = controller.camera;
      controller.set(
        clampCamera(zoomAt(c, controller.size, anchor, c.scale * factor), controller.size),
      );
    };

    const onDown = (event: PointerEvent) => {
      if ((event.target as Element).closest('button, a')) return;
      element.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, local(event));
      controller.stop();
    };
    const onMove = (event: PointerEvent) => {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      const current = local(event);
      const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
      pointers.set(event.pointerId, current);
      if (!other) {
        move(current.x - previous.x, current.y - previous.y);
        return;
      }
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(current.x - other.x, current.y - other.y);
      move((current.x - previous.x) / 2, (current.y - previous.y) / 2);
      if (before > 0) {
        zoom({ x: (current.x + other.x) / 2, y: (current.y + other.y) / 2 }, after / before);
      }
    };
    const onUp = (event: PointerEvent) => pointers.delete(event.pointerId);
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      zoom(local(event), Math.exp(-event.deltaY * 0.0015));
    };
    const onKey = (event: KeyboardEvent) => {
      const step = 60;
      const pan: Record<string, [number, number]> = {
        ArrowLeft: [step, 0],
        ArrowRight: [-step, 0],
        ArrowUp: [0, step],
        ArrowDown: [0, -step],
      };
      const delta = pan[event.key];
      if (delta) move(...delta);
      else if (event.key === '+') zoom(center(), 1.4);
      else if (event.key === '-') zoom(center(), 1 / 1.4);
      else return;
      event.preventDefault();
    };
    const center = () => ({ x: controller.size.width / 2, y: controller.size.height / 2 });

    element.addEventListener('pointerdown', onDown);
    element.addEventListener('pointermove', onMove);
    element.addEventListener('pointerup', onUp);
    element.addEventListener('pointercancel', onUp);
    element.addEventListener('wheel', onWheel, { passive: false });
    element.addEventListener('keydown', onKey);
    return () => {
      element.removeEventListener('pointerdown', onDown);
      element.removeEventListener('pointermove', onMove);
      element.removeEventListener('pointerup', onUp);
      element.removeEventListener('pointercancel', onUp);
      element.removeEventListener('wheel', onWheel);
      element.removeEventListener('keydown', onKey);
    };
  }, [controller]);

  // Capa de arcos: un único requestAnimationFrame; baja la calidad si va lento.
  useEffect(() => {
    const element = canvas.current!;
    const ctx = element.getContext('2d');
    // Durante la intro la capa está oculta: no se gasta CPU en ella.
    if (!ctx || !size.width || booting) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    element.width = size.width * dpr;
    element.height = size.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const paint = (time: number | null, highQuality: boolean) => {
      ctx.clearRect(0, 0, size.width, size.height);
      const list = highQuality ? arcsRef.current : arcsRef.current.slice(0, 4);
      drawArcs(ctx, controller.camera, size, list, time, highQuality);
      ctx.strokeStyle = 'rgb(232 241 255 / 0.45)';
      ctx.fillStyle = '#e8f1ff';
      ctx.lineWidth = 1;
      for (const [from, to] of leaders.current) {
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(from.x, from.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReducedMotion()) {
      const unsubscribe = controller.subscribe(() => paint(null, true));
      return unsubscribe;
    }

    let frame = 0;
    let last: number | null = null;
    let average = 16;
    let highQuality = true;
    const loop = (now: number) => {
      average = average * 0.95 + Math.min(100, now - (last ?? now - 16)) * 0.05;
      last = now;
      if (average > 28) highQuality = false;
      paint(now / 1000, highQuality);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [controller, size, arcs, booting]);

  const zoomBy = (factor: number) => {
    const c = controller.camera;
    const next = zoomAt(c, size, { x: size.width / 2, y: size.height / 2 }, c.scale * factor);
    controller.flyTo(clampCamera(next, size), { instant: prefersReducedMotion() });
  };

  /** Al enfocar con teclado un marcador fuera de pantalla, la cámara lo trae. */
  const reveal = (attack: AttackMeta) => {
    const at = toScreen(controller.camera, size, point(attack.location));
    const margin = 40;
    const insets = selected ? currentInsets(container.current!, size) : { right: 0, bottom: 0 };
    const inside =
      at.x > margin &&
      at.y > margin &&
      at.x < size.width - insets.right - margin &&
      at.y < size.height - insets.bottom - margin;
    if (!inside && size.width) {
      controller.flyTo(focusOn(point(attack.location), controller.camera.scale, insets), {
        instant: prefersReducedMotion(),
      });
    }
  };

  const hoveredAttack = attacks.find((a) => a.id === hovered && a.id !== selected?.id);

  return (
    <div
      ref={container}
      role="region"
      aria-label={t('hub.mapLabel')}
      className="map-surface relative size-full touch-none overflow-clip select-none"
      data-world={world ? 'ready' : failed ? 'error' : 'loading'}
    >
      <WorldMap ref={map} world={world} booting={booting} />
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 size-full" />

      {affected.map((place) => (
        <span
          key={place.id}
          ref={(el) => {
            if (el) impacts.current.set(place.id, el);
            else impacts.current.delete(place.id);
          }}
          data-x={place.at.x}
          data-y={place.at.y}
          className="impact-dot pointer-events-none absolute top-0 left-0"
          aria-hidden="true"
        />
      ))}

      <ul className={cx('contents', booting && 'invisible')}>
        {attacks.map((attack) => (
          <li
            key={attack.id}
            ref={(el) => {
              if (el) markers.current.set(attack.id, el);
              else markers.current.delete(attack.id);
            }}
            className="absolute top-0 left-0 list-none"
          >
            <button
              type="button"
              data-marker={attack.id}
              className={cx(
                'marker',
                attack.load ? 'marker-live' : 'marker-locked',
                selected?.id === attack.id && 'marker-selected',
              )}
              aria-label={t(attack.load ? 'hub.markerAvailable' : 'hub.markerLocked', {
                name: t(`attacks.${attack.id}.name`),
                year: attack.year,
                category: t(`categories.${attack.category}`),
              })}
              aria-current={selected?.id === attack.id ? 'true' : undefined}
              aria-describedby={hoveredAttack?.id === attack.id ? 'attack-card' : undefined}
              onClick={() => onSelect(attack.id)}
              onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(attack.id)}
              onPointerLeave={() => setHovered(null)}
              onFocus={(e) => {
                if (e.currentTarget.matches(':focus-visible')) {
                  setHovered(attack.id);
                  reveal(attack);
                }
              }}
              onBlur={() => setHovered(null)}
              onKeyDown={(e) => e.key === 'Escape' && setHovered(null)}
            >
              <span className="marker-core" aria-hidden="true" />
              {attack.load && (
                <span className="marker-label" aria-hidden="true">
                  {t(`attacks.${attack.id}.name`)}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {hoveredAttack && <HoverCard ref={card} id="attack-card" attack={hoveredAttack} />}

      <div className="absolute right-3 bottom-3 z-10 flex flex-col gap-2">
        {(
          [
            ['+', 'hub.zoomIn', () => zoomBy(1.6)],
            ['−', 'hub.zoomOut', () => zoomBy(1 / 1.6)],
            [
              '⌂',
              'hub.resetView',
              () => controller.flyTo(homeCamera(size), { instant: prefersReducedMotion() }),
            ],
          ] as const
        ).map(([symbol, key, action]) => (
          <Button
            key={key}
            variant="ghost"
            className="size-11 !px-0 !text-lg"
            aria-label={t(key)}
            title={t(key)}
            onClick={action}
          >
            {symbol}
          </Button>
        ))}
      </div>

      {!world && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center p-6">
          <div role="status" className="glass pointer-events-auto rounded-md px-5 py-4 text-center">
            <p className="font-mono text-sm text-muted">
              {t(failed ? 'hub.error' : 'hub.loading')}
            </p>
            {failed && (
              <Button className="mt-3" onClick={retry}>
                {t('hub.retry')}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { ATTACKS } from '../../content/attacks/catalog';
import type { AttackId, AttackMeta } from '../../content/attacks/catalog';
import type { AttackDetail } from '../../content/attacks/types';
import { cx } from '../../utils/cx';
import { prefersReducedMotion } from '../../utils/motion';
import { readStorage, writeStorage } from '../../utils/storage';
import { Button } from '../ui/Button';
import { GlobeController } from './controller';
import { declutter } from './declutter';
import type { Point } from './declutter';
import { drawGlobe, prepareCanvas } from './draw';
import type { GlobeArc } from './draw';
import { frameGlobe, HOVER_CARD, PANEL_WIDTH, SHEET_RATIO, SIDE_PANEL_BREAKPOINT } from './frame';
import type { Area } from './frame';
import { HoverCard } from './HoverCard';
import { useLand } from './land';
import type { Land } from './land';
import { createPacer } from './pace';
import { centroid, clampLat, projector, toVec } from './math';
import type { GlobeView } from './math';

const SPIN_KEY = 'cac.spin';
const HOME = { lon: -28, lat: 30 };
const MARKER_SPACING = 30;
const LOCKED_ZOOM = 1.45;
const SPIN_SPEED = 3.2; // grados por segundo
const IDLE_MS = 3500;
const tool = 'size-9 cursor-pointer rounded-full text-base transition hover:bg-white/15 sm:size-10';

const clock = () => performance.now();

interface Size {
  width: number;
  height: number;
}

/** Tráfico de ambientación entre casos (no representa conexiones reales). */
const AMBIENT: [AttackId, AttackId][] = [
  ['morris', 'wannacry'],
  ['bluekeep', 'heartbleed'],
  ['notpetya', 'colonial'],
  ['log4shell', 'stuxnet'],
  ['solarwinds', 'wannacry'],
  ['stuxnet', 'notpetya'],
  ['heartbleed', 'log4shell'],
];
const find = (id: AttackId) => ATTACKS.find((a) => a.id === id)!;
/** Solo los tramos cuyos dos extremos siguen a la vista tras filtrar. */
const ambientArcs = (shown: readonly AttackMeta[]): GlobeArc[] =>
  AMBIENT.filter((pair) => pair.every((id) => shown.some((a) => a.id === id))).map(
    ([from, to]) => ({
      from: toVec(find(from).location),
      to: toVec(find(to).location),
      color: find(from).accent,
    }),
  );

interface GlobeStageProps {
  attacks: readonly AttackMeta[];
  selected: AttackMeta | undefined;
  detail: AttackDetail | undefined;
  booting: boolean;
  /** Alto de lo que la interfaz tapa arriba y abajo. */
  topInset: number;
  bottomInset: number;
  onSelect: (id: AttackId) => void;
}

export function GlobeStage(props: GlobeStageProps) {
  const { attacks, selected, detail, booting, topInset, bottomInset, onSelect } = props;
  const { t } = useTranslation();
  const { land, failed, retry } = useLand();
  const container = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const markers = useRef(new Map<AttackId, HTMLElement>());
  const impacts = useRef(new Map<string, HTMLElement>());
  const [controller] = useState(() => new GlobeController());
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });
  const [hovered, setHovered] = useState<AttackId | null>(null);
  const [spin, setSpin] = useState(() => readStorage(SPIN_KEY) !== 'off');

  const affected = useMemo(() => (selected && detail ? detail.affected : []), [selected, detail]);
  const arcs = useMemo(
    () =>
      selected
        ? affected.map((a) => ({
            from: toVec(selected.location),
            to: toVec(a.location),
            color: selected.accent,
          }))
        : ambientArcs(attacks),
    [selected, affected, attacks],
  );

  /** Lo que el bucle de pintado lee sin reiniciarse. */
  const live = useRef({
    attacks,
    affected,
    arcs,
    hovered,
    land: land as Land | null,
    size,
    spin,
    selected,
    booting,
    leaders: [] as [Point, Point][],
    arcsSince: 0,
    touchedAt: 0,
    wasBooting: false,
    dirty: true,
  });

  /** Coloca en el DOM todo lo que depende de la vista. */
  const layoutRef = useRef((view: GlobeView) => {
    const state = live.current;
    const project = projector(view);
    const points = state.attacks.map((a) => project(toVec(a.location)));
    const front = points.map((p, i) => ({ p, i })).filter(({ p }) => p.z > 0.08);
    const spread = declutter(
      front.map(({ p }) => p),
      MARKER_SPACING,
    );
    state.leaders = [];
    const placed = new Map<number, Point>();
    front.forEach(({ p, i }, k) => {
      const to = spread[k]!;
      placed.set(i, to);
      if (Math.hypot(to.x - p.x, to.y - p.y) > 4) state.leaders.push([p, to]);
    });

    state.attacks.forEach((attack, i) => {
      const element = markers.current.get(attack.id);
      if (!element) return;
      const at = placed.get(i) ?? points[i]!;
      element.style.transform = `translate(${at.x}px, ${at.y}px)`;
      element.toggleAttribute('data-back', !placed.has(i) && state.size.width > 0);
      if (attack.id === state.hovered && card.current) {
        const { width, height } = state.size;
        const left =
          at.x + HOVER_CARD.width + 60 > width ? at.x - HOVER_CARD.width - 30 : at.x + 30;
        const top = Math.max(8, Math.min(at.y - 50, height - HOVER_CARD.height - 8));
        card.current.style.transform = `translate(${Math.max(8, left)}px, ${top}px)`;
      }
    });
    for (const place of state.affected) {
      const element = impacts.current.get(place.id);
      if (!element) continue;
      const p = project(toVec(place.location));
      element.style.transform = `translate(${p.x}px, ${p.y}px)`;
      element.style.opacity = p.z > 0 ? '1' : '0';
    }
  });

  const paintRef = useRef((now: number | null, lite = false) => {
    const element = canvas.current;
    const state = live.current;
    if (!element || !state.size.width) return;
    const ctx = prepareCanvas(element, state.size.width, state.size.height);
    if (!ctx) return;
    const seconds = now === null ? null : now / 1000;
    const since = seconds === null ? Infinity : seconds - state.arcsSince;
    drawGlobe(ctx, {
      view: controller.view,
      width: state.size.width,
      height: state.size.height,
      land: state.land,
      lite,
      reveal: state.booting && seconds !== null ? Math.min(1, since / 2.6) : 1,
      arcs: state.arcs.map((arc, i) => ({
        ...arc,
        progress: seconds === null ? 1 : Math.max(0, Math.min(1, (since - i * 0.18) / 1.1)),
        pulse: seconds === null ? undefined : (seconds * 0.28 + i * 0.37) % 1,
      })),
    });
    ctx.strokeStyle = 'rgb(244 241 234 / 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [from, to] of state.leaders) {
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
    }
    ctx.stroke();
  });

  useLayoutEffect(() => {
    const state = live.current;
    if (state.arcs !== arcs || state.booting !== booting || state.land !== land) {
      state.arcsSince = clock() / 1000;
    }
    Object.assign(state, { attacks, affected, arcs, hovered, land, size, spin, selected, booting });
    state.dirty = true;
    layoutRef.current(controller.view);
    if (prefersReducedMotion()) paintRef.current(null);
  });

  useEffect(() => {
    const element = container.current!;
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    const unsubscribe = controller.subscribe((view) => {
      live.current.dirty = true;
      layoutRef.current(view);
      if (prefersReducedMotion()) paintRef.current(null);
    });
    return () => {
      observer.disconnect();
      unsubscribe();
      controller.stop();
    };
  }, [controller]);

  // Un único bucle: giro en reposo y pintado.
  useEffect(() => {
    if (prefersReducedMotion() || !canvas.current?.getContext('2d')) return;
    let frame = 0;
    let last: number | null = null;
    const pacer = createPacer();
    let painted = false;
    const loop = (now: number) => {
      const state = live.current;
      const gap = now - (last ?? now);
      const dt = Math.min(0.05, gap / 1000);
      last = now;
      if (painted) pacer.painted(now, gap - 17);
      painted = false;
      const idle = state.booting || now - state.touchedAt > IDLE_MS;
      const still = pacer.tooSlow;
      if (state.spin && !still && idle && !state.selected && !state.hovered && !controller.moving) {
        const speed = state.booting ? SPIN_SPEED * 3 : SPIN_SPEED;
        controller.set({ ...controller.view, lon: controller.view.lon + speed * dt });
      }
      // Arrastrando o volando se pinta siempre, para que responda al instante.
      const wanted = still
        ? state.dirty
        : pacer.due(now) || controller.moving || now - state.touchedAt < 200;
      if (wanted) {
        state.dirty = false;
        // Quieto, se pinta el resultado final (arcos completos), no un instante de la animación.
        paintRef.current(still ? null : now, pacer.cost > 14);
        painted = true;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [controller]);

  /** Hueco libre para el globo, con o sin ficha abierta. */
  const areaFor = (open: boolean): Area => {
    const wide = size.width >= SIDE_PANEL_BREAKPOINT;
    // El lienzo sube por detrás de la cabecera: esa franja no cuenta como libre.
    const header = Math.max(0, -(container.current?.offsetTop ?? 0));
    const area = { ...size, top: header + topInset, bottom: bottomInset, left: 0, right: 0 };
    if (open && wide) return { ...area, right: PANEL_WIDTH, top: header };
    if (open) {
      const box = container.current!.getBoundingClientRect();
      const covered = box.bottom - window.innerHeight * (1 - SHEET_RATIO);
      return { ...area, top: header, bottom: Math.min(size.height * 0.8, Math.max(0, covered)) };
    }
    // En escritorio el titular ocupa la izquierda y el globo se mete tras la tira de casos.
    // En la intro el globo va centrado detrás del titular.
    if (booting) return { ...area, top: 0, bottom: 0 };
    if (wide) return { ...area, top: header, left: size.width * 0.26, bottom: bottomInset * 0.55 };
    return area;
  };

  const home = (): GlobeView => {
    // En la intro, más grande que el hueco: el titular va encima.
    const fill = booting ? 1.2 : size.width >= SIDE_PANEL_BREAKPOINT ? 1.06 : 1;
    return { ...HOME, ...frameGlobe(areaFor(false), fill) };
  };

  const framed = useRef<string>('');
  const selectedId = selected?.id;
  const mapView = detail?.mapView;
  useEffect(() => {
    if (!size.width || !size.height) return;
    const layout = `${size.width}x${size.height}:${topInset}:${bottomInset}`;
    // Al salir de la intro, el globo se desliza a su sitio en lugar de saltar.
    const resized = framed.current !== layout && !(live.current.wasBooting && !booting);
    const first = framed.current === '';
    framed.current = layout;

    const attack = ATTACKS.find((a) => a.id === selectedId);
    let target: GlobeView;
    if (attack) {
      // Se espera al detalle para volar una sola vez a su encuadre.
      if (attack.load && !mapView) return;
      const narrow = size.width < SIDE_PANEL_BREAKPOINT;
      const [lon, lat] = narrow ? attack.location : (mapView?.center ?? attack.location);
      const zoom = mapView
        ? Math.max(1.25, Math.min(2.1, 1 + (mapView.zoom - 1) * 0.3))
        : LOCKED_ZOOM;
      const base = frameGlobe(areaFor(true));
      target = { lon, lat: clampLat(lat), ...base, radius: base.radius * zoom };
    } else {
      const { lon, lat } = first ? home() : controller.view;
      target = { ...home(), lon, lat };
    }
    controller.flyTo(target, { instant: resized || prefersReducedMotion() });
    live.current.wasBooting = booting;
    // `areaFor` y `home` solo dependen de lo que ya está en la lista.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controller, size, topInset, bottomInset, selectedId, mapView, booting]);

  // Al filtrar, el globo gira hacia los casos que quedan.
  const shownIds = attacks.map((a) => a.id).join();
  const previousIds = useRef(shownIds);
  useEffect(() => {
    if (previousIds.current === shownIds) return;
    previousIds.current = shownIds;
    if (selectedId || !attacks.length || attacks.length === ATTACKS.length) return;
    const [lon, lat] = centroid(attacks.map((a) => a.location));
    live.current.touchedAt = clock();
    controller.flyTo(
      { ...controller.destination, lon, lat: clampLat(lat) },
      { instant: prefersReducedMotion() },
    );
  }, [controller, shownIds, attacks, selectedId]);

  /** Radio mínimo y máximo respecto a la vista global. */
  const clampRadius = useRef((radius: number) => radius);
  useLayoutEffect(() => {
    clampRadius.current = (radius) => {
      const base = home().radius;
      return Math.max(base * 0.7, Math.min(base * 4, radius));
    };
  });

  // Arrastre, pellizco, rueda y teclado.
  useEffect(() => {
    const element = container.current!;
    const pointers = new Map<number, Point>();
    const touch = () => (live.current.touchedAt = clock());
    const zoom = (factor: number) =>
      controller.set({
        ...controller.view,
        radius: clampRadius.current(controller.view.radius * factor),
      });

    const onDown = (event: PointerEvent) => {
      touch();
      if ((event.target as Element).closest('button, a')) return;
      element.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      controller.stop();
    };
    const onMove = (event: PointerEvent) => {
      touch();
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      const current = { x: event.clientX, y: event.clientY };
      const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
      pointers.set(event.pointerId, current);
      if (!other) {
        controller.drag(current.x - previous.x, current.y - previous.y);
        return;
      }
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(current.x - other.x, current.y - other.y);
      if (before > 0) zoom(after / before);
    };
    const onUp = (event: PointerEvent) => pointers.delete(event.pointerId);
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      touch();
      zoom(Math.exp(-event.deltaY * 0.0012));
    };
    const onKey = (event: KeyboardEvent) => {
      const step = 60;
      const pan: Record<string, [number, number]> = {
        ArrowLeft: [step, 0],
        ArrowRight: [-step, 0],
        ArrowUp: [0, step],
        ArrowDown: [0, -step],
      };
      touch();
      const delta = pan[event.key];
      if (delta) controller.drag(...delta);
      else if (event.key === '+') zoom(1.35);
      else if (event.key === '-') zoom(1 / 1.35);
      else return;
      event.preventDefault();
    };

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

  const fly = (view: GlobeView) => {
    live.current.touchedAt = clock();
    controller.flyTo(view, { instant: prefersReducedMotion() });
  };
  const zoomBy = (factor: number) => {
    const view = controller.destination;
    fly({ ...view, radius: clampRadius.current(view.radius * factor) });
  };

  /** Al enfocar con teclado un marcador oculto, el globo gira hasta él. */
  const reveal = (attack: AttackMeta) => {
    if (!markers.current.get(attack.id)?.hasAttribute('data-back')) return;
    const [lon, lat] = attack.location;
    fly({ ...controller.destination, lon, lat: clampLat(lat) });
  };

  const hoveredAttack = attacks.find((a) => a.id === hovered && a.id !== selected?.id);

  const toggleSpin = () => {
    writeStorage(SPIN_KEY, spin ? 'off' : 'on');
    live.current.touchedAt = 0;
    setSpin(!spin);
  };

  return (
    <div
      ref={container}
      role="region"
      aria-label={t('hub.mapLabel')}
      className="map-surface absolute inset-0 touch-none overflow-clip select-none"
      data-world={land ? 'ready' : failed ? 'error' : 'loading'}
    >
      <canvas
        ref={canvas}
        className="globe-canvas pointer-events-none absolute inset-0 size-full"
      />

      {affected.map((place) => (
        <span
          key={place.id}
          ref={(el) => {
            if (el) impacts.current.set(place.id, el);
            else impacts.current.delete(place.id);
          }}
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
            className="marker-slot absolute top-0 left-0 list-none"
            style={{ '--color-accent': attack.accent } as CSSProperties}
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

      <div className="globe-tools glass absolute right-3 z-10 flex gap-1 rounded-full p-1 sm:flex-col">
        <button
          type="button"
          className={tool}
          aria-label={t('hub.zoomIn')}
          title={t('hub.zoomIn')}
          onClick={() => zoomBy(1.6)}
        >
          <span aria-hidden="true">{'+'}</span>
        </button>
        <button
          type="button"
          className={tool}
          aria-label={t('hub.zoomOut')}
          title={t('hub.zoomOut')}
          onClick={() => zoomBy(1 / 1.6)}
        >
          <span aria-hidden="true">{'−'}</span>
        </button>
        <button
          type="button"
          className={tool}
          aria-label={t('hub.resetView')}
          title={t('hub.resetView')}
          onClick={() => fly(home())}
        >
          <span aria-hidden="true">{'⌂'}</span>
        </button>
        <button
          type="button"
          className={tool}
          aria-label={t(spin ? 'hub.spinOff' : 'hub.spinOn')}
          title={t(spin ? 'hub.spinOff' : 'hub.spinOn')}
          onClick={toggleSpin}
        >
          <span aria-hidden="true" className="text-xs">
            {spin ? '❚❚' : '↻'}
          </span>
        </button>
      </div>

      {!land && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center p-6">
          <div role="status" className="glass pointer-events-auto rounded-md px-5 py-4 text-center">
            <p className="text-sm text-muted">{t(failed ? 'hub.error' : 'hub.loading')}</p>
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

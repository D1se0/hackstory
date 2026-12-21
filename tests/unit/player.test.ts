import { describe, expect, it } from 'vitest';
import { steps } from '../../src/content/attacks/demo/steps';
import { steps as wannacry } from '../../src/content/attacks/wannacry/cinematic';
import { createPlayerStore } from '../../src/engine/playerStore';
import {
  buildTimeline,
  cameraAt,
  counterValue,
  impactAt,
  progressOf,
  stateOf,
} from '../../src/engine/timeline';

const make = (mode?: 'narrated') => createPlayerStore([5, 10, 4], { mode });

describe('línea de tiempo maestra', () => {
  const timeline = buildTimeline([5, 10, 4]);

  it('sitúa cualquier instante en su paso', () => {
    expect(timeline.total).toBe(19);
    expect(timeline.locate(0)).toEqual({ index: 0, local: 0 });
    expect(timeline.locate(5)).toEqual({ index: 1, local: 0 });
    expect(timeline.locate(14.5)).toEqual({ index: 1, local: 9.5 });
    expect(timeline.locate(19)).toEqual({ index: 2, local: 4 });
    expect(timeline.locate(99)).toEqual({ index: 2, local: 4 });
  });
});

describe('reproductor', () => {
  it('solo avanza mientras se reproduce, y pausar lo congela de verdad', () => {
    const store = make();
    store.getState().tick(1);
    expect(store.getState().time).toBe(0);
    store.getState().play();
    store.getState().tick(2);
    store.getState().pause();
    const frozen = store.getState();
    store.getState().tick(100);
    expect(store.getState()).toBe(frozen);
    store.getState().play();
    store.getState().tick(0.5);
    expect(store.getState().time).toBe(2.5);
  });

  it('toggle alterna y la velocidad escala el avance', () => {
    const store = make();
    store.getState().toggle();
    store.getState().setSpeed(2);
    store.getState().tick(1);
    expect(store.getState().time).toBe(2);
    store.getState().setSpeed(0.5);
    store.getState().tick(1);
    expect(store.getState().time).toBe(2.5);
    store.getState().toggle();
    expect(store.getState().playing).toBe(false);
  });

  it('seek acota el tiempo y conserva reproducción o pausa', () => {
    const store = make();
    store.getState().seek(-3);
    expect(store.getState()).toMatchObject({ time: 0, playing: false });
    store.getState().play();
    store.getState().seek(7);
    expect(store.getState()).toMatchObject({ time: 7, playing: true });
    store.getState().seek(500);
    expect(store.getState()).toMatchObject({ time: 19, playing: false, finished: true });
    store.getState().seek(1);
    expect(store.getState().finished).toBe(false);
  });

  it('next, prev y goToStep saltan entre pasos', () => {
    const store = make();
    store.getState().next();
    expect(store.getState().time).toBe(5);
    store.getState().goToStep(2);
    expect(store.getState().time).toBe(15);
    store.getState().prev();
    expect(store.getState().time).toBe(5);
    store.getState().seek(9);
    store.getState().prev(); // avanzado el paso: vuelve a su inicio
    expect(store.getState().time).toBe(5);
    store.getState().goToStep(99);
    store.getState().next();
    expect(store.getState().finished).toBe(true);
    store.getState().prev();
    expect(store.getState()).toMatchObject({ time: 15, finished: false });
  });

  it('en modo continuo termina al final y volver a reproducir reinicia', () => {
    const store = make();
    store.getState().play();
    store.getState().tick(6);
    expect(store.getState().playing).toBe(true);
    store.getState().tick(100);
    expect(store.getState()).toMatchObject({ time: 19, playing: false, finished: true });
    store.getState().play();
    expect(store.getState()).toMatchObject({ time: 0, playing: true, finished: false });
  });

  it('en modo narrado espera al final de cada paso, incluido el último', () => {
    const store = make('narrated');
    store.getState().play();
    store.getState().tick(60);
    expect(store.getState()).toMatchObject({ playing: false, waiting: true });
    expect(store.timeline.locate(store.getState().time).index).toBe(0);
    store.getState().next(); // "Continuar"
    expect(store.getState()).toMatchObject({ time: 5, playing: true, waiting: false });
    store.getState().tick(60);
    store.getState().play();
    store.getState().tick(60);
    expect(store.getState()).toMatchObject({ waiting: true, finished: false });
    store.getState().play();
    expect(store.getState().finished).toBe(true);
  });
});

describe('estado visual', () => {
  const network = steps.find((s) => s.id === 'spread')!;

  it('depende solo del instante, se llegue reproduciendo o buscando', () => {
    const durations = steps.map((s) => s.duration);
    const played = createPlayerStore(durations);
    played.getState().play();
    for (let i = 0; i < 1500; i++) played.getState().tick(1 / 60);

    const sought = createPlayerStore(durations);
    sought.getState().seek(55);
    sought.getState().seek(3);
    sought.getState().seek(played.getState().time);

    const view = (store: typeof played) => {
      const { index, local } = store.timeline.locate(store.getState().time);
      const step = steps[index]!;
      const targets = step.actions.flatMap((a) => (a.type === 'state' ? [a.target] : []));
      return {
        step: step.id,
        states: targets.map((t) => stateOf(step.actions, local, t).state),
      };
    };
    expect(view(sought)).toEqual(view(played));
  });

  it('aplica el último cambio de estado y lo deshace al retroceder', () => {
    expect(stateOf(network.actions, 2, 'office').state).toBe('healthy');
    expect(stateOf(network.actions, 3.2, 'office').state).toBe('vulnerable');
    expect(stateOf(network.actions, 4, 'office').state).toBe('compromised');
    expect(stateOf(network.actions, 11, 'office').state).toBe('encrypted');
    expect(stateOf(network.actions, 0, 'office').state).toBe('healthy');
  });

  it('contadores, progreso y golpes de efecto son funciones del tiempo', () => {
    const counter = { type: 'counter', at: 1, duration: 2, key: 'x', from: 10, to: 20 } as const;
    expect(counterValue(counter, 0)).toBe(10);
    expect(counterValue(counter, 3)).toBe(20);
    expect(progressOf(2, 1, 2)).toBe(0.5);
    expect(progressOf(1, 1)).toBe(1);
    const impact = [{ type: 'impact', at: 1 } as const];
    expect(impactAt(impact, 0.9)).toBe(0);
    expect(impactAt(impact, 1)).toBe(1);
    expect(impactAt(impact, 3)).toBe(0);
  });

  it('interpola la cámara y, con movimiento reducido, salta entre encuadres', () => {
    const keyframes = [
      { at: 0, zoom: 1 },
      { at: 2, focus: 'a', zoom: 4 },
    ];
    const resolve = (focus?: string) => (focus ? { x: 1, y: 1 } : { x: 0, y: 0 });
    const half = cameraAt(keyframes, 1, resolve);
    expect(half.x).toBeCloseTo(0.5);
    expect(half.zoom).toBeCloseTo(2);
    expect(cameraAt(keyframes, 1, resolve, true)).toMatchObject({ x: 0, zoom: 1 });
    expect(cameraAt(keyframes, 5, resolve)).toMatchObject({ x: 1, zoom: 4 });
  });

  it('las acciones caben en su paso y apuntan a elementos que existen', () => {
    for (const step of [...steps, ...wannacry]) {
      const { scene } = step;
      const ids = new Set<string>(
        scene.type === 'map'
          ? scene.places.map((p) => p.id)
          : scene.type === 'network'
            ? scene.nodes.map((n) => n.id)
            : scene.type === 'machine'
              ? [...scene.files.map((f) => f.id), ...scene.processes]
              : scene.type === 'timeline'
                ? scene.milestones.map((m) => m.id)
                : scene.type === 'defense'
                  ? scene.measures
                  : scene.type === 'memory'
                    ? ['check']
                    : scene.type === 'layers'
                      ? scene.layers
                      : scene.type === 'flow'
                        ? scene.stages
                        : scene.type === 'inbox'
                          ? scene.messages
                          : scene.type === 'dossier'
                            ? scene.pages.map((page) => page.id)
                            : [],
      );
      for (const action of step.actions) {
        const end = action.at + ('duration' in action ? (action.duration ?? 0) : 0);
        expect(end, step.id).toBeLessThanOrEqual(step.duration);
        if (action.type === 'state') expect(ids, step.id).toContain(action.target);
        if (action.type === 'packet') {
          expect(ids, step.id).toContain(action.from);
          expect(ids, step.id).toContain(action.to);
        }
      }
    }
  });
});

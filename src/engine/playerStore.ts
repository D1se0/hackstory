import { createStore } from 'zustand/vanilla';
import { buildTimeline } from './timeline';
import type { Timeline } from './timeline';

export const SPEEDS = [0.5, 1, 1.5, 2] as const;
export type Speed = (typeof SPEEDS)[number];
export type Mode = 'continuous' | 'narrated';

/** Margen para quedarse "al final" de un paso sin entrar en el siguiente. */
const EDGE = 1e-4;

export interface PlayerState {
  time: number;
  playing: boolean;
  speed: Speed;
  mode: Mode;
  /** Modo narrado: detenido al final de un paso, a la espera de "Continuar". */
  waiting: boolean;
  /** Detenido al final de un paso hasta que termine la voz (el reproductor sigue «reproduciendo»). */
  holding: boolean;
  finished: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  seek: (time: number) => void;
  setSpeed: (speed: Speed) => void;
  setMode: (mode: Mode) => void;
  next: () => void;
  prev: () => void;
  goToStep: (index: number) => void;
  /** Avanza el reloj `seconds` segundos reales. */
  tick: (seconds: number) => void;
}

export function createPlayerStore(
  durations: readonly number[],
  initial: { mode?: Mode; speed?: Speed } = {},
) {
  const timeline: Timeline = buildTimeline(durations);
  const last = durations.length - 1;
  let holdWhen: ((step: number) => boolean) | null = null;

  const store = createStore<PlayerState>()((set, get) => ({
    time: 0,
    playing: false,
    speed: initial.speed ?? 1,
    mode: initial.mode ?? 'continuous',
    waiting: false,
    holding: false,
    finished: false,

    play() {
      const { finished, waiting, time } = get();
      if (finished) return set({ time: 0, finished: false, playing: true });
      if (!waiting) return set({ playing: true });
      const { index } = timeline.locate(time);
      if (index === last) {
        return set({ time: timeline.total, waiting: false, finished: true, playing: false });
      }
      set({ time: timeline.starts[index + 1], waiting: false, playing: true });
    },
    pause: () => set({ playing: false }),
    toggle: () => (get().playing ? get().pause() : get().play()),

    seek(time) {
      const next = Math.min(timeline.total, Math.max(0, time));
      const finished = next >= timeline.total;
      set({
        time: next,
        waiting: false,
        holding: false,
        finished,
        playing: finished ? false : get().playing,
      });
    },
    setSpeed: (speed) => set({ speed }),
    setMode: (mode) => set({ mode }),

    goToStep(index) {
      get().seek(timeline.starts[Math.min(last, Math.max(0, index))]!);
    },
    next() {
      if (get().waiting) return get().play();
      const { index } = timeline.locate(get().time);
      if (index === last) get().seek(timeline.total);
      else get().goToStep(index + 1);
    },
    prev() {
      const { time, finished } = get();
      const { index, local } = timeline.locate(time);
      // Como en un reproductor de vídeo: primero vuelve al inicio del paso actual.
      get().goToStep(finished || local > 2 || index === 0 ? index : index - 1);
    },

    tick(seconds) {
      const { playing, time, speed, mode, holding } = get();
      if (!playing) return;
      const { index } = timeline.locate(time);
      const end = timeline.starts[index]! + timeline.durations[index]!;
      const hold = holdWhen?.(index) ?? false;
      if (holding) {
        if (hold) return;
        set({ holding: false });
      }
      const next = time + seconds * speed;
      if (next >= end && hold) {
        set({ time: end - EDGE, holding: true });
      } else if (mode === 'narrated' && next >= end) {
        set({ time: end - EDGE, playing: false, waiting: true });
      } else if (next >= timeline.total) {
        set({ time: timeline.total, playing: false, finished: true });
      } else {
        set({ time: next });
      }
    },
  }));

  return Object.assign(store, {
    timeline,
    /** Pide esperar al final de un paso mientras la función devuelva `true`. */
    setHold(fn: ((step: number) => boolean) | null) {
      holdWhen = fn;
    },
  });
}

export type PlayerStore = ReturnType<typeof createPlayerStore>;

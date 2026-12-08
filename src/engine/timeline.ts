/**
 * Línea de tiempo maestra. Todo lo que se ve en el escenario es una función pura
 * de (paso, segundos dentro del paso): por eso pausar y buscar son exactos.
 */
import type { Action, CameraKeyframe, NodeState } from './types';

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;

export interface Timeline {
  starts: readonly number[];
  durations: readonly number[];
  total: number;
  locate: (time: number) => { index: number; local: number };
}

export function buildTimeline(durations: readonly number[]): Timeline {
  const starts: number[] = [];
  let total = 0;
  for (const duration of durations) {
    starts.push(total);
    total += duration;
  }
  return {
    starts,
    durations,
    total,
    locate(time) {
      let index = starts.length - 1;
      while (index > 0 && time < starts[index]!) index--;
      return { index, local: Math.min(durations[index]!, Math.max(0, time - starts[index]!)) };
    },
  };
}

/** Avance 0..1 de algo que empieza en `at` y dura `duration`. */
export function progressOf(local: number, at: number, duration = 0): number {
  if (local < at) return 0;
  return duration > 0 ? clamp01((local - at) / duration) : 1;
}

export function actionsOf<T extends Action['type']>(actions: readonly Action[], type: T) {
  return actions.filter((a): a is Extract<Action, { type: T }> => a.type === type);
}

export interface TargetState {
  state: NodeState;
  /** Segundos desde el último cambio; infinito si nunca cambió. */
  age: number;
}

export function stateOf(actions: readonly Action[], local: number, target: string): TargetState {
  let state: NodeState = 'healthy';
  let at = -Infinity;
  for (const action of actions) {
    if (action.type !== 'state' || action.target !== target) continue;
    if (action.at <= local && action.at >= at) ({ state, at } = action);
  }
  return { state, age: local - at };
}

export function counterValue(action: Extract<Action, { type: 'counter' }>, local: number): number {
  const from = action.from ?? 0;
  return Math.round(
    from + (action.to - from) * easeOut(progressOf(local, action.at, action.duration)),
  );
}

export interface View {
  x: number;
  y: number;
  zoom: number;
  rotate: number;
}

type Resolve = (focus: string | undefined) => { x: number; y: number };

/** Interpola entre fotogramas clave. Con `cut`, salta de uno a otro sin movimiento. */
export function cameraAt(
  keyframes: readonly CameraKeyframe[] | undefined,
  local: number,
  resolve: Resolve,
  cut = false,
): View {
  const view = (k: CameraKeyframe): View => ({
    ...resolve(k.focus),
    zoom: k.zoom,
    rotate: cut ? 0 : (k.rotate ?? 0),
  });
  if (!keyframes?.length) return { ...resolve(undefined), zoom: 1, rotate: 0 };

  let i = 0;
  while (i < keyframes.length - 1 && keyframes[i + 1]!.at <= local) i++;
  const from = keyframes[i]!;
  const to = keyframes[i + 1];
  if (cut || !to || local <= from.at) return view(from);

  const t = easeInOut(clamp01((local - from.at) / (to.at - from.at)));
  const a = view(from);
  const b = view(to);
  const mix = (p: number, q: number) => p + (q - p) * t;
  return {
    x: mix(a.x, b.x),
    y: mix(a.y, b.y),
    // El zoom se interpola en escala logarítmica para que no "acelere" al acercarse.
    zoom: a.zoom * (b.zoom / a.zoom) ** t,
    rotate: mix(a.rotate, b.rotate),
  };
}

export const IMPACT_SECONDS = 0.55;

/** Intensidad 0..1 del último golpe de efecto; decae sola. */
export function impactAt(actions: readonly Action[], local: number): number {
  let level = 0;
  for (const action of actions) {
    if (action.type !== 'impact') continue;
    const age = local - action.at;
    if (age >= 0 && age < IMPACT_SECONDS) level = Math.max(level, 1 - age / IMPACT_SECONDS);
  }
  return level;
}

/** Rebote suave al final: para cosas que "caen en su sitio". */
export const easeOutBack = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;

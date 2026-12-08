type Curve = readonly (readonly [number, number])[];

/** Duración de la grabación que se repite (segundos de la cinemática). */
const LOOP = 1.5;

/** Valor de una curva de puntos [segundo, valor], interpolando en línea recta. */
export function curveAt(curve: Curve, time: number): number {
  let [from, value] = curve[0]!;
  for (const [at, next] of curve) {
    if (time <= at)
      return at === from ? next : value + ((time - from) / (at - from)) * (next - value);
    [from, value] = [at, next];
  }
  return value;
}

/** Integral de la curva hasta `time`: cuánto ha girado la máquina. */
export function curveTurns(curve: Curve, time: number): number {
  const step = 0.05;
  let total = 0;
  for (let t = 0; t < time; t += step) total += curveAt(curve, t) * Math.min(step, time - t);
  return total;
}

/**
 * Lo que enseña la pantalla del operador: el valor real hasta `replayFrom` y,
 * desde ahí, los últimos segundos de normalidad en bucle.
 */
export function replayValue(curve: Curve, time: number, replayFrom?: number): number {
  const jitter = (t: number) => curveAt(curve, t) * (1 + Math.sin(t * 9) * 0.012);
  if (replayFrom === undefined || time < replayFrom) return jitter(time);
  const start = Math.max(0, replayFrom - LOOP);
  return jitter(start + ((time - replayFrom) % LOOP));
}

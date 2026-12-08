import { describe, expect, it } from 'vitest';
import { curveAt, curveTurns, replayValue } from '../../src/components/scenes/control';
import { cinematic } from '../../src/content/attacks/stuxnet';

const curve = [
  [0, 100],
  [4, 100],
  [8, 200],
] as const;

const scene = (id: string) => {
  const found = cinematic.steps.find((step) => step.id === id)!.scene;
  if (found.type !== 'control') throw new Error(id);
  return found;
};

describe('sala de control', () => {
  it('interpola el valor real y se mantiene al terminar la curva', () => {
    expect(curveAt(curve, 0)).toBe(100);
    expect(curveAt(curve, 6)).toBe(150);
    expect(curveAt(curve, 20)).toBe(200);
    expect(curveTurns(curve, 4)).toBeCloseTo(400, 0);
  });

  it('con grabación, la pantalla sigue marcando normalidad aunque la realidad se dispare', () => {
    expect(curveAt(curve, 8)).toBe(200);
    expect(replayValue(curve, 8, 3)).toBeGreaterThan(98);
    expect(replayValue(curve, 8, 3)).toBeLessThan(102);
    expect(replayValue(curve, 8)).toBeGreaterThan(190);
  });

  // Rigor: según Langner, solo el ataque de presión repetía lecturas grabadas.
  it('solo el sabotaje de presión falsea las lecturas', () => {
    expect(scene('overpressure').replayFrom).toBeDefined();
    expect(scene('speed').replayFrom).toBeUndefined();
  });
});

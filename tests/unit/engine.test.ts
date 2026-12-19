import { describe, expect, it } from 'vitest';
import { declutter } from '../../src/components/globe/declutter';
import { filterAttacks } from '../../src/components/hub/filtering';
import { ATTACKS } from '../../src/content/attacks/catalog';
import { typedText, typingProgress } from '../../src/engine/typewriter';

describe('tecleo', () => {
  const slot = { start: 100, duration: 1000 };

  it('avanza siempre y termina completo', () => {
    let previous = -1;
    for (let t = 0; t <= 1200; t += 20) {
      const progress = typingProgress(t, slot);
      expect(progress).toBeGreaterThanOrEqual(previous);
      previous = progress;
    }
    expect(previous).toBe(1);
  });

  it('conserva la posición relativa al cambiar de texto (idioma)', () => {
    expect(typedText('abcdefghij', 0.5)).toBe('abcde');
    expect(typedText('abcdefghijklmnopqrst', 0.5)).toBe('abcdefghij');
  });
});

describe('separación de marcadores', () => {
  it('separa puntos solapados, incluso idénticos', () => {
    const points = [
      { x: 10, y: 10 },
      { x: 10, y: 10 },
      { x: 14, y: 12 },
    ];
    const out = declutter(points, 30);
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const d = Math.hypot(out[i]!.x - out[j]!.x, out[i]!.y - out[j]!.y);
        expect(d).toBeGreaterThan(28);
      }
    }
  });

  it('no mueve los que ya están separados', () => {
    const points = [
      { x: 0, y: 0 },
      { x: 100, y: 100 },
    ];
    expect(declutter(points, 30)).toEqual(points);
  });
});

describe('filtros', () => {
  it('combina categorías y rango de años', () => {
    const ids = (list: typeof ATTACKS) => list.map((a) => a.id);
    expect(filterAttacks(ATTACKS, [], [1988, 2026])).toHaveLength(ATTACKS.length);
    expect(ids(filterAttacks(ATTACKS, ['ransomware'], [1988, 2018]))).toEqual(['wannacry']);
    expect(ids(filterAttacks(ATTACKS, ['worm', 'botnet'], [1988, 2008]))).toEqual([
      'morris',
      'iloveyou',
      'slammer',
      'estonia',
    ]);
    expect(ids(filterAttacks(ATTACKS, ['worm', 'botnet'], [2010, 2026]))).toEqual(['mirai']);
  });
});

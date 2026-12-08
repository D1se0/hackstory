import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createPlayerStore } from '../../src/engine/playerStore';
import { useClock } from '../../src/engine/useClock';

/** Reloj con fotogramas a mano: `frame(ms)` entrega el siguiente en ese instante. */
function setup() {
  let next: FrameRequestCallback = () => {};
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    next = callback;
    return 1;
  });
  vi.stubGlobal('cancelAnimationFrame', () => {});
  const store = createPlayerStore([60]);
  store.getState().play();
  const hook = renderHook(() => useClock(store));
  return { store, hook, frame: (now: number) => act(() => next(now)) };
}

afterEach(() => vi.unstubAllGlobals());

describe('reloj', () => {
  it('sigue el tiempo real aunque solo haya 5 fotogramas por segundo', () => {
    const { store, frame } = setup();
    for (let now = 0; now <= 2000; now += 200) frame(now);
    expect(store.getState().time).toBeCloseTo(2);
  });

  it('un parón largo no se salta la escena', () => {
    const { store, frame } = setup();
    frame(0);
    frame(30_000);
    expect(store.getState().time).toBeCloseTo(0.25);
  });

  it('recorta adornos tras un rato lento, no a la primera', () => {
    const { hook, frame } = setup();
    frame(0);
    frame(300);
    expect(hook.result.current.lite).toBe(false);
    for (let now = 600; now <= 2100; now += 300) frame(now);
    expect(hook.result.current.lite).toBe(true);
  });
});

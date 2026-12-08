import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import type { PlayerStore } from './playerStore';

/** Avance máximo por fotograma: la película sigue el tiempo real hasta los 4 fps. */
const MAX_STEP = 0.25;
/** Milisegundos acumulados yendo lento antes de recortar adornos. */
const SLOW_BUDGET = 1500;

/**
 * Un único `requestAnimationFrame` mueve toda la cinemática, y solo mientras se
 * reproduce. Devuelve `lite` si el equipo no llega: se recortan los adornos.
 */
export function useClock(store: PlayerStore): { lite: boolean } {
  const playing = useStore(store, (s) => s.playing);
  const [lite, setLite] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last: number | null = null;
    let slow = 0;
    const loop = (now: number) => {
      if (last !== null) {
        const elapsed = now - last;
        // Se mide en tiempo, no en fotogramas: si no, cuanto más lento, más tarda en notarlo.
        slow = elapsed > 32 ? slow + elapsed : Math.max(0, slow - elapsed / 2);
        if (slow > SLOW_BUDGET) setLite(true);
        // Un parón largo (pestaña en segundo plano) no debe saltarse la escena.
        store.getState().tick(Math.min(MAX_STEP, elapsed / 1000));
      }
      last = now;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [playing, store]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) store.getState().pause();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [store]);

  return { lite };
}

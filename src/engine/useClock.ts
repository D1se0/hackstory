import { useEffect, useState } from 'react';
import { useStore } from 'zustand';
import type { PlayerStore } from './playerStore';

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
        slow = Math.max(0, slow + (elapsed > 32 ? 1 : -0.5));
        if (slow > 45) setLite(true);
        // Un parón largo (pestaña en segundo plano) no debe saltarse la escena.
        store.getState().tick(Math.min(0.1, elapsed / 1000));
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

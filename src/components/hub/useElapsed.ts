import { useEffect, useState } from 'react';

/** Milisegundos transcurridos hasta `total`; limpia su requestAnimationFrame. */
export function useElapsed(total: number, skip: boolean): number {
  const [elapsed, setElapsed] = useState(skip ? total : 0);

  useEffect(() => {
    if (skip) return;
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now;
      const next = Math.min(total, now - start);
      setElapsed(next);
      if (next < total) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [total, skip]);

  return elapsed;
}

export interface Point {
  x: number;
  y: number;
}

/** Separa marcadores que se solaparían en pantalla, moviéndolos lo mínimo. */
export function declutter(
  points: readonly Point[],
  minDistance: number,
  iterations = 120,
): Point[] {
  const result = points.map((p) => ({ ...p }));
  for (let pass = 0; pass < iterations; pass++) {
    let moved = false;
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        const a = result[i]!;
        const b = result[j]!;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy);
        if (distance >= minDistance - 0.5) continue;
        // Puntos idénticos: dirección determinista según el índice.
        const ux = distance ? dx / distance : Math.cos(j);
        const uy = distance ? dy / distance : Math.sin(j);
        const push = (minDistance - distance) / 2;
        a.x -= ux * push;
        a.y -= uy * push;
        b.x += ux * push;
        b.y += uy * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return result;
}

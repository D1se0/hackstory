/**
 * Cadencia de repintado según lo que cuesta pintar. El coste es el retraso con el
 * que llega el fotograma siguiente: el rasterizado ocurre fuera del JavaScript.
 */
export function createPacer() {
  let cost = 0;
  let next = 0;
  return {
    /** Milisegundos de más, de media, que añade cada pintado. */
    get cost() {
      return cost;
    },
    /** Equipo que no puede con la animación: se pinta solo cuando algo cambia. */
    get tooSlow() {
      return cost > 30;
    },
    due: (now: number) => now >= next,
    painted(now: number, extra: number) {
      cost = cost * 0.7 + Math.max(0, Math.min(200, extra)) * 0.3;
      // Hasta 12 ms de retraso se pinta siempre; más, se espacia (mínimo 10 por segundo).
      next = cost <= 12 ? now : now + Math.min(100, cost * 3);
    },
  };
}

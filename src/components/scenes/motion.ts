/** Animación de las escenas como función pura del segundo (nada de CSS temporizado). */
import type { CSSProperties } from 'react';
import { clamp01, easeOut, easeOutBack, progressOf } from '../../engine/timeline';

/** 0..1 de la entrada del elemento `index`, escalonada. */
export function entrance(local: number, index: number, reduced: boolean, delay = 0.1): number {
  return reduced ? 1 : easeOut(progressOf(local, delay + index * 0.07, 0.7));
}

/** Entrada con rebote. */
export function pop(local: number, at: number, reduced: boolean): number {
  if (reduced) return local >= at ? 1 : 0;
  // El redondeo puede dar un cero negativo, y SVG rechaza radios negativos.
  return Math.max(0, easeOutBack(progressOf(local, at, 0.55)));
}

/** Ventana que llega girando en 3D y luego flota casi imperceptiblemente. */
export function floating(local: number, reduced: boolean, side = -1): CSSProperties {
  if (reduced) return {};
  const away = 1 - easeOut(clamp01(local / 1.3));
  const y = side * (away * 24 + Math.sin(local * 0.45) * 2.2);
  const x = away * 14 + Math.cos(local * 0.37) * 1.4;
  return {
    transform: `perspective(1600px) translateY(${away * 60}px) rotateY(${y}deg) rotateX(${x}deg)`,
  };
}

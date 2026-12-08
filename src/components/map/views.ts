import type { Camera, Insets, Size } from '../../engine/camera';
import { project, WORLD } from './geo';

/** Ancho del panel lateral a partir de `lg`; debe coincidir con AttackPanel. */
export const PANEL_WIDTH = 416;
export const SIDE_PANEL_BREAKPOINT = 1024;
export const HOVER_CARD = { width: 272, height: 196 };

const containScale = ({ width, height }: Size) => Math.min(width / 960, height / 440);

/** Vista global. En vertical se acerca (se puede desplazar) para que no quede diminuta. */
export function homeCamera(size: Size): Camera {
  const portrait = size.width < size.height;
  if (!portrait) {
    const [x, y] = project([8, 14]);
    return { x, y, scale: containScale(size) };
  }
  // Se llena el alto con el mundo, sin pasarse de ancho para no perder casos.
  const [x] = project([-48, 36]);
  const scale = Math.max(containScale(size), Math.min(size.height / 470, size.width / 400));
  return { x, y: WORLD.height / 2 - 10, scale };
}

export function clampCamera(camera: Camera, size: Size): Camera {
  const min = containScale(size) * 0.9;
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  return {
    x: clamp(camera.x, 0, WORLD.width),
    y: clamp(camera.y, 0, WORLD.height),
    scale: clamp(camera.scale, min, min * 14),
  };
}

/** Altura de la hoja inferior respecto a la ventana; coincide con `h-[55dvh]` de la ficha. */
export const SHEET_RATIO = 0.55;

/**
 * Zona del mapa que tapa la ficha: columna a la derecha o hoja inferior.
 * `mapBottom` es la posición en la ventana del borde inferior del mapa.
 */
export function insetsFor(size: Size, mapBottom: number, viewportHeight: number): Insets {
  if (size.width >= SIDE_PANEL_BREAKPOINT) return { right: PANEL_WIDTH, bottom: 0 };
  const covered = mapBottom - viewportHeight * (1 - SHEET_RATIO);
  return { right: 0, bottom: Math.min(size.height * 0.8, Math.max(0, covered)) };
}

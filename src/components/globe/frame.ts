/** Dónde va el globo según el hueco disponible. */
import type { GlobeView } from './math';

/** Ancho del panel lateral a partir de `lg`; debe coincidir con AttackPanel. */
export const PANEL_WIDTH = 440;
export const SIDE_PANEL_BREAKPOINT = 1024;
/** Altura de la hoja inferior respecto a la ventana; coincide con `h-[58dvh]` de la ficha. */
export const SHEET_RATIO = 0.58;
export const HOVER_CARD = { width: 288, height: 210 };

export interface Area {
  width: number;
  height: number;
  /** Zonas tapadas por la interfaz. */
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/** Disco centrado en la zona libre, tan grande como quepa (por `fill`). */
export function frameGlobe(area: Area, fill = 1): Pick<GlobeView, 'cx' | 'cy' | 'radius'> {
  const width = Math.max(80, area.width - area.left - area.right);
  const height = Math.max(80, area.height - area.top - area.bottom);
  return {
    cx: area.left + width / 2,
    cy: area.top + height / 2,
    radius: Math.min(width * 0.47, height * 0.48) * fill,
  };
}

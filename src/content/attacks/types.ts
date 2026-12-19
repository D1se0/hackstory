/** [longitud, latitud] en grados. */
export type LonLat = readonly [number, number];

export const CATEGORIES = [
  'worm',
  'ransomware',
  'sabotage',
  'botnet',
  'espionage',
  'vulnerability',
  'breach',
  'fraud',
] as const;
export type Category = (typeof CATEGORIES)[number];

/**
 * Detalle de un ataque: se carga bajo demanda. Su cinemática se registra aparte en
 * `content/cinematics.ts` (tipos en `engine/types.ts`). Los textos viven en `i18n/`.
 */
export interface AttackDetail {
  /** Encuadre del mapa al seleccionarlo; `zoom` es relativo a la vista global. */
  mapView: { center: LonLat; zoom: number };
  /** Párrafos de historia: claves `history.<id>`. */
  history: readonly string[];
  /** Claves `affected.<id>`. */
  affected: readonly { id: string; location: LonLat }[];
  /** Claves `stats.<id>.value|label`; `values` se formatean según el idioma. */
  stats: readonly { id: string; values: Record<string, number> }[];
  /** Claves `sources.<id>`. */
  sources: readonly { id: string; url: string }[];
}

export interface AttackModule {
  detail: AttackDetail;
  resources: { es: object; en: object };
}

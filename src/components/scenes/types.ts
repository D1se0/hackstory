import type { Scene, Step } from '../../engine/types';

export interface SceneProps<T extends Scene['type']> {
  step: Step;
  scene: Extract<Scene, { type: T }>;
  /** Segundos dentro del paso: única fuente de verdad de lo que se dibuja. */
  local: number;
  /** Traductor del contenido de la cinemática. */
  text: (key: string, values?: Record<string, number>) => string;
  /** `prefers-reduced-motion`: sin desplazamientos ni glitches. */
  reduced: boolean;
}

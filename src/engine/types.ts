import type { LonLat } from '../content/attacks/types';

/** Tipos de una cinemática. Los datos solo llevan ids; los textos viven en i18n. */
export type Tone = 'info' | 'ok' | 'warn' | 'danger';

export type NodeState =
  'healthy' | 'scanned' | 'vulnerable' | 'compromised' | 'encrypted' | 'protected';

export type NodeKind = 'pc' | 'server' | 'router' | 'hospital' | 'internet';

/** `at` y `duration`: segundos desde el inicio del paso, a velocidad 1x. */
export type Action =
  /** Línea de terminal (`lines.<key>`). Con `duration` se teclea; sin ella, aparece. */
  | { type: 'line'; at: number; duration?: number; key: string; tone?: Tone; prompt?: boolean }
  /** Barra de progreso (`progress.<key>`). */
  | { type: 'progress'; at: number; duration: number; key: string }
  /** Paquete que viaja entre dos nodos o lugares. */
  | { type: 'packet'; at: number; duration: number; from: string; to: string; tone?: Tone }
  /** Cambio de estado de un nodo, lugar, archivo, proceso, hito o medida. */
  | { type: 'state'; at: number; target: string; state: NodeState }
  /** Contador en pantalla (`counters.<key>`). */
  | { type: 'counter'; at: number; duration: number; key: string; from?: number; to: number }
  /** Golpe de efecto: sacudida de cámara y glitch breve. */
  | { type: 'impact'; at: number };

export type Scene =
  /** `places.<id>` */
  | { type: 'map'; places: readonly { id: string; location: LonLat }[] }
  /** `nodes.<id>`; coordenadas en un lienzo de 100 × 64. */
  | {
      type: 'network';
      nodes: readonly { id: string; kind: NodeKind; x: number; y: number }[];
      links: readonly (readonly [string, string])[];
    }
  /** `terminal.title` */
  | { type: 'terminal' }
  /** `files.<id>`, `processes.<id>` */
  | {
      type: 'machine';
      files: readonly { id: string; ext: string; lockedExt: string }[];
      processes: readonly string[];
    }
  /** `ransom.*`; `countdown` en segundos. */
  | { type: 'ransom'; countdown: number }
  /** `milestones.<id>`; fecha ISO. */
  | { type: 'timeline'; milestones: readonly { id: string; date: string }[] }
  /** `measures.<id>` */
  | { type: 'defense'; measures: readonly string[] };

export interface CameraKeyframe {
  at: number;
  /** Id del elemento a enfocar; sin él, el centro de la escena. */
  focus?: string;
  zoom: number;
  rotate?: number;
}

/** Textos: `steps.<id>.{title,narration,heading,body,technical,defense}`. */
export interface Step {
  id: string;
  duration: number;
  scene: Scene;
  camera?: readonly CameraKeyframe[];
  actions: readonly Action[];
  /** Qué bloques opcionales tiene el panel de información. */
  info?: { technical?: boolean; defense?: boolean };
}

export interface Cinematic {
  id: string;
  /** Marca en pantalla que todo es inventado. */
  fictional?: boolean;
  steps: readonly Step[];
  ending: {
    /** `ending.stats.<id>.{value,label}` */
    stats: readonly { id: string; values: Record<string, number> }[];
    /** `ending.lessons.<id>` */
    lessons: readonly string[];
    /** `ending.protections.<id>` */
    protections: readonly string[];
    /** `sources.<id>` */
    sources: readonly { id: string; url: string }[];
  };
}

export interface CinematicModule {
  cinematic: Cinematic;
  resources: { es: object; en: object };
}

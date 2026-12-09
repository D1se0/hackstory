import type { LonLat } from '../content/attacks/types';

/** Tipos de una cinemática. Los datos solo llevan ids; los textos viven en i18n. */
export type Tone = 'info' | 'ok' | 'warn' | 'danger';

export type NodeState =
  'healthy' | 'scanned' | 'vulnerable' | 'compromised' | 'encrypted' | 'protected';

export type NodeKind =
  | 'pc'
  | 'server'
  | 'router'
  | 'hospital'
  | 'internet'
  | 'file'
  | 'key'
  | 'usb'
  | 'plc'
  | 'rotor'
  | 'camera';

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
  /** `places.<id>`; `side` coloca la etiqueta cuando varios lugares están juntos. */
  | {
      type: 'map';
      places: readonly { id: string; location: LonLat; side?: 'left' | 'right' | 'top' }[];
    }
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
  /** `ransom.*`; `countdown` en segundos (sin él, no hay cuenta atrás). */
  | { type: 'ransom'; countdown?: number }
  /** `milestones.<id>`; fecha ISO, opcional si la lista no es cronológica. */
  | { type: 'timeline'; milestones: readonly { id: string; date?: string }[] }
  /**
   * Desbordamiento de memoria explicado como concepto: `memory.*`. La acción
   * `progress` con clave `incoming` llena las celdas; el estado `protected` de
   * `check` muestra qué cambia el parche.
   */
  | { type: 'memory'; reserved: number; adjacent: number }
  /** `measures.<id>` */
  | { type: 'defense'; measures: readonly string[] }
  /**
   * Proceso industrial frente a la pantalla del operador: `control.*`. `curve` son
   * pares [segundo, valor] del valor real; desde `replayFrom` la pantalla repite
   * una grabación de la normalidad. Las máquinas son `rotor1`…`rotorN`.
   */
  | {
      type: 'control';
      metric: 'pressure' | 'speed';
      rotors: number;
      max: number;
      curve: readonly (readonly [number, number])[];
      replayFrom?: number;
    }
  /**
   * Disco: arranque, índice y archivos: `disk.*`. Estados de `boot` e `index`
   * (`compromised`/`encrypted`) rompen cada parte; la acción `progress` con clave
   * `check` muestra la falsa comprobación de disco.
   */
  | { type: 'disk'; files: number }
  /**
   * Botnet: `bots` dispositivos alrededor de un objetivo: `botnet.*`. La acción
   * `progress` con clave `infect` los va sumando; el estado del objetivo `target`
   * (`compromised` = saturado, `protected` = recuperado) activa o corta el ataque.
   */
  | { type: 'botnet'; bots: number };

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
  /** Aviso visible sobre el escenario (`steps.<id>.note`). */
  note?: boolean;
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

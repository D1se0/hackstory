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
  /** `to`: valor final (0..1) en las cuadrículas; por defecto 1. */
  | { type: 'progress'; at: number; duration: number; key: string; to?: number }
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
  /**
   * `terminal.title`. `skin` cambia el aspecto sin tocar el contenido: consola (por
   * defecto), registro numerado, aviso oficial sobre papel, memorando tipográfico o
   * conversación (las líneas con `prompt` van a la derecha).
   */
  | { type: 'terminal'; skin?: 'console' | 'log' | 'notice' | 'memo' | 'chat' }
  /** `files.<id>`, `processes.<id>` */
  | {
      type: 'machine';
      files: readonly { id: string; ext: string; lockedExt: string }[];
      processes: readonly string[];
    }
  /** `ransom.*`; `countdown` en segundos (sin él, no hay cuenta atrás). */
  | { type: 'ransom'; countdown?: number }
  /** `milestones.<id>`; fecha ISO, opcional si la lista no es cronológica. */
  | {
      type: 'timeline';
      milestones: readonly { id: string; date?: string }[];
      /** `rail` (por defecto): raíl horizontal; `ledger`: libro de fechas en vertical. */
      layout?: 'rail' | 'ledger';
    }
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
  | { type: 'botnet'; bots: number }
  /**
   * Capas apiladas (p. ej. informática, control, físico): `layers.<id>.{name,desc}`.
   * El estado de cada capa se pinta con `state`; los `packet` entre capas son pulsos
   * que recorren el raíl.
   */
  | { type: 'layers'; layers: readonly string[] }
  /**
   * Cuadrícula de máquinas o equipos: `grid.<id>.title` y `grid.<id>.<leyenda>`.
   * Las acciones `progress` con claves `isolated`, `damaged` e `infected` (0..1) van
   * cambiando celdas en un orden fijo; `stress` hace vibrar las demás. Con `split`,
   * esa fracción de las celdas infectadas se pinta como `damaged` y el resto como `infected`.
   */
  | {
      type: 'grid';
      id: string;
      cols: number;
      rows: number;
      /** Proporción alto/ancho de cada celda (por defecto 1). */
      ratio?: number;
      legend: readonly ('ok' | 'isolated' | 'damaged' | 'infected')[];
      split?: number;
    }
  /**
   * Expedientes que se escriben solos: `docs.<id>.{title,stamp,l1..lN}`. El estado de
   * cada página (`state`) colorea su sello: azul = informado, ámbar = discutido,
   * verde = confirmado, rojo = grave.
   */
  | { type: 'dossier'; pages: readonly { id: string; lines: number }[] }
  /** Tarjeta tipográfica a pantalla completa: `cards.<id>.{kicker,main,caption}`. */
  | { type: 'card'; id: string; style: 'date' | 'number' | 'quote' }
  /**
   * Gráfica que se dibuja sola: `charts.<id>.{title,from,to}` y `charts.<id>.<marca>`.
   * `points` son valores 0..1 repartidos a lo largo del eje; cada marca (`at` 0..1)
   * aparece cuando la curva llega a ella. `bars` dibuja columnas en vez de línea.
   * Se dibuja entre los segundos 0,8 y `draw` (por defecto 12).
   */
  | {
      type: 'chart';
      id: string;
      kind: 'line' | 'bars';
      points: readonly number[];
      marks?: readonly { id: string; at: number }[];
      draw?: number;
    }
  /**
   * Cadena de etapas (p. ej. una cadena de suministro): `flow.<id>.{name,desc}`.
   * El estado de cada etapa se pinta con `state` y los `packet` entre etapas son un
   * testigo que recorre la cadena.
   */
  | { type: 'flow'; stages: readonly string[] }
  /**
   * Bandeja de correo: `inbox.title` y `inbox.<id>.{from,subject,preview}`. Los mensajes
   * entran uno a uno; `state` los abre (`scanned`) o los infecta (`compromised`).
   */
  | { type: 'inbox'; messages: readonly string[] };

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

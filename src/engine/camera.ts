import { interpolateZoom } from 'd3-interpolate';

/** `x`, `y`: punto del mundo en el centro de la pantalla. `scale`: píxeles por unidad. */
export interface Camera {
  x: number;
  y: number;
  scale: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Insets {
  right: number;
  bottom: number;
}

export interface Point {
  x: number;
  y: number;
}

export function toScreen(camera: Camera, size: Size, point: Point): Point {
  return {
    x: (point.x - camera.x) * camera.scale + size.width / 2,
    y: (point.y - camera.y) * camera.scale + size.height / 2,
  };
}

export function toWorld(camera: Camera, size: Size, point: Point): Point {
  return {
    x: (point.x - size.width / 2) / camera.scale + camera.x,
    y: (point.y - size.height / 2) / camera.scale + camera.y,
  };
}

/** Cambia el zoom manteniendo fijo el punto de pantalla `anchor`. */
export function zoomAt(camera: Camera, size: Size, anchor: Point, scale: number): Camera {
  const world = toWorld(camera, size, anchor);
  return {
    x: world.x - (anchor.x - size.width / 2) / scale,
    y: world.y - (anchor.y - size.height / 2) / scale,
    scale,
  };
}

/** Cámara que sitúa `target` en el centro de la zona no tapada por paneles. */
export function focusOn(target: Point, scale: number, insets: Insets): Camera {
  return {
    x: target.x + insets.right / 2 / scale,
    y: target.y + insets.bottom / 2 / scale,
    scale,
  };
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

type Listener = (camera: Camera, size: Size) => void;

/**
 * Cámara animada fuera del ciclo de render de React: los suscriptores escriben
 * directamente en el DOM en cada fotograma.
 */
export class CameraController {
  camera: Camera = { x: 0, y: 0, scale: 1 };
  size: Size = { width: 0, height: 0 };
  private frame: number | null = null;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.camera, this.size);
    return () => this.listeners.delete(listener);
  }

  set(camera: Camera): void {
    this.stop();
    this.apply(camera);
  }

  resize(size: Size): void {
    this.size = size;
    this.apply(this.camera);
  }

  /** Vuelo suave (van Wijk): se aleja, se desplaza y vuelve a acercarse. */
  flyTo(target: Camera, { instant = false } = {}): void {
    this.stop();
    const { width } = this.size;
    if (instant || width === 0) {
      this.apply(target);
      return;
    }
    const view = (c: Camera): [number, number, number] => [c.x, c.y, width / c.scale];
    const path = interpolateZoom(view(this.camera), view(target));
    const duration = Math.min(1600, Math.max(700, path.duration));
    let start: number | null = null;

    const step = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / duration);
      if (t === 1) {
        this.frame = null; // antes de notificar: `moving` ya es false
        this.apply(target);
        return;
      }
      const [x, y, w] = path(easeInOutCubic(t));
      this.apply({ x, y, scale: width / w });
      this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  get moving(): boolean {
    return this.frame !== null;
  }

  stop(): void {
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null;
  }

  dispose(): void {
    this.stop();
    this.listeners.clear();
  }

  private apply(camera: Camera): void {
    this.camera = camera;
    for (const listener of this.listeners) listener(camera, this.size);
  }
}

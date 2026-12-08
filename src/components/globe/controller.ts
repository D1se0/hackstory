/**
 * Vuelos del globo fuera del ciclo de render de React: los suscriptores pintan
 * directamente en cada fotograma.
 */
import { clampLat, slerp, toLonLat, toVec, angleBetween } from './math';
import type { GlobeView } from './math';

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Vista intermedia: gira por el círculo máximo y se aleja a mitad de viaje. */
export function between(from: GlobeView, to: GlobeView, t: number): GlobeView {
  const a = toVec([from.lon, from.lat]);
  const b = toVec([to.lon, to.lat]);
  const [lon, lat] = toLonLat(slerp(a, b, t));
  const mix = (p: number, q: number) => p + (q - p) * t;
  const dip = Math.sin(Math.PI * t) * Math.min(0.28, angleBetween(a, b) * 0.16);
  return {
    lon,
    lat,
    cx: mix(from.cx, to.cx),
    cy: mix(from.cy, to.cy),
    radius: from.radius * (to.radius / from.radius) ** t * (1 - dip),
  };
}

type Listener = (view: GlobeView) => void;

export class GlobeController {
  view: GlobeView = { lon: -20, lat: 28, cx: 0, cy: 0, radius: 1 };
  private frame: number | null = null;
  private target: GlobeView | null = null;
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  set(view: GlobeView): void {
    this.stop();
    this.apply(view);
  }

  /** Arrastre: los grados dependen del radio para que la superficie siga al dedo. */
  drag(dx: number, dy: number): void {
    const degrees = 180 / Math.PI / this.view.radius;
    this.set({
      ...this.view,
      lon: this.view.lon - dx * degrees,
      lat: clampLat(this.view.lat + dy * degrees),
    });
  }

  /** Dónde acabará la cámara: el destino del vuelo en curso o la vista actual. */
  get destination(): GlobeView {
    return this.moving && this.target ? this.target : this.view;
  }

  flyTo(target: GlobeView, { instant = false } = {}): void {
    this.stop();
    this.target = target;
    if (instant) {
      this.apply(target);
      return;
    }
    const from = this.view;
    const travel = angleBetween(toVec([from.lon, from.lat]), toVec([target.lon, target.lat]));
    const duration = 900 + Math.min(900, travel * 520);
    let start: number | null = null;
    const step = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / duration);
      if (t === 1) {
        this.frame = null; // antes de notificar: `moving` ya es false
        this.apply(target);
        return;
      }
      this.apply(between(from, target, ease(t)));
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

  private apply(view: GlobeView): void {
    this.view = view;
    for (const listener of this.listeners) listener(view);
  }
}

/** Pinta el globo en un canvas. Función pura de la vista y del instante. */
import { DOT_STEP } from './land';
import type { Land } from './land';
import { angleBetween, isVisible, projector, rotator, slerp, toVec } from './math';
import type { GlobeView, Vec } from './math';

export interface GlobeArc {
  from: Vec;
  to: Vec;
  color: string;
  /** 0..1 trazado; por defecto, completo. */
  progress?: number;
  /** 0..1 posición del destello que lo recorre. */
  pulse?: number;
}

export interface GlobeScene {
  view: GlobeView;
  width: number;
  height: number;
  land: Land | null;
  arcs?: readonly GlobeArc[];
  /** 0..1: los puntos van encendiéndose (intro). */
  reveal?: number;
  /** Sin contornos ni halo: para equipos lentos o en movimiento. */
  lite?: boolean;
}

/** Luz desde arriba a la izquierda: da volumen de fotografía en blanco y negro. */
const LIGHT: Vec = [-0.48, 0.55, 0.68];
const TONES = [0.14, 0.24, 0.38, 0.55, 0.74, 0.95];
const SQUARE_BELOW = 1.7;
/** Por debajo de este radio las fronteras apenas se ven: no se trazan. */
const BORDERS_FROM = 260;

function atmosphere(ctx: CanvasRenderingContext2D, { cx, cy, radius }: GlobeView) {
  const halo = ctx.createRadialGradient(cx, cy, radius * 0.96, cx, cy, radius * 1.28);
  halo.addColorStop(0, 'rgb(214 222 240 / 0.2)');
  halo.addColorStop(0.25, 'rgb(214 222 240 / 0.07)');
  halo.addColorStop(1, 'rgb(214 222 240 / 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 1.28, 0, Math.PI * 2);
  ctx.fill();
}

function ocean(ctx: CanvasRenderingContext2D, { cx, cy, radius }: GlobeView) {
  const fill = ctx.createRadialGradient(
    cx - radius * 0.45,
    cy - radius * 0.5,
    radius * 0.1,
    cx,
    cy,
    radius,
  );
  fill.addColorStop(0, '#25262c');
  fill.addColorStop(0.6, '#121216');
  fill.addColorStop(1, '#09090c');
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
}

/** Traza una polilínea cortándola al pasar a la cara oculta. */
function stroke(
  ctx: CanvasRenderingContext2D,
  line: readonly Vec[],
  project: ReturnType<typeof projector>,
) {
  let pen = false;
  for (const vec of line) {
    const p = project(vec);
    if (p.z <= 0) {
      pen = false;
      continue;
    }
    if (pen) ctx.lineTo(p.x, p.y);
    else ctx.moveTo(p.x, p.y);
    pen = true;
  }
}

const graticule: Vec[][] = [
  ...Array.from({ length: 12 }, (_, i) =>
    Array.from({ length: 41 }, (_, j) => toVec([i * 30, -80 + j * 4])),
  ),
  ...[-60, -30, 0, 30, 60].map((lat) =>
    Array.from({ length: 91 }, (_, j) => toVec([-180 + j * 4, lat])),
  ),
];

function dots(ctx: CanvasRenderingContext2D, scene: GlobeScene, land: Land) {
  const { view, width, height, reveal = 1 } = scene;
  const rotate = rotator(view);
  const base = Math.max(0.55, view.radius * ((DOT_STEP * Math.PI) / 180) * 0.31);
  const buckets: number[][] = TONES.map(() => []);

  for (let i = 0; i < land.dots.length; i++) {
    // Encendido pseudoaleatorio pero estable.
    if (reveal < 1 && ((i * 2654435761) % 1000) / 1000 > reveal) continue;
    const [x, y, z] = rotate(land.dots[i]!);
    if (z <= 0.02) continue;
    const px = view.cx + x * view.radius;
    const py = view.cy - y * view.radius;
    if (px < -4 || py < -4 || px > width + 4 || py > height + 4) continue;
    const light = x * LIGHT[0] + y * LIGHT[1] + z * LIGHT[2];
    const tone = Math.max(0, Math.min(TONES.length - 1, Math.floor((light + 0.15) * 6)));
    // Hacia el borde los puntos se encogen: da curvatura.
    buckets[tone]!.push(px, py, base * (0.45 + 0.55 * z));
  }

  buckets.forEach((bucket, tone) => {
    ctx.fillStyle = `rgb(244 241 234 / ${TONES[tone]})`;
    ctx.beginPath();
    for (let i = 0; i < bucket.length; i += 3) {
      const r = bucket[i + 2]!;
      // Un punto de un par de píxeles se ve igual cuadrado y cuesta mucho menos.
      if (base < SQUARE_BELOW) {
        ctx.rect(bucket[i]! - r * 0.89, bucket[i + 1]! - r * 0.89, r * 1.78, r * 1.78);
      } else {
        ctx.moveTo(bucket[i]! + r, bucket[i + 1]!);
        ctx.arc(bucket[i]!, bucket[i + 1]!, r, 0, Math.PI * 2);
      }
    }
    ctx.fill();
  });
}

/** Puntos de un arco elevado entre dos lugares. */
function arcPoints(arc: GlobeArc, until: number): { vec: Vec; lift: number }[] {
  const height = 0.05 + angleBetween(arc.from, arc.to) * 0.14;
  const steps = 48;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = (i / steps) * until;
    return { vec: slerp(arc.from, arc.to, t), lift: 1 + Math.sin(Math.PI * t) * height };
  });
}

function arcs(ctx: CanvasRenderingContext2D, view: GlobeView, list: readonly GlobeArc[]) {
  const project = projector(view);
  ctx.lineCap = 'round';
  for (const arc of list) {
    const progress = arc.progress ?? 1;
    if (progress <= 0) continue;
    const points = arcPoints(arc, progress).map((p) => project(p.vec, p.lift));
    const trace = (from: number, to: number) => {
      ctx.beginPath();
      let pen = false;
      for (let i = from; i <= to; i++) {
        const p = points[i]!;
        if (!isVisible(view, p)) pen = false;
        else if (pen) ctx.lineTo(p.x, p.y);
        else {
          ctx.moveTo(p.x, p.y);
          pen = true;
        }
      }
      ctx.stroke();
    };
    ctx.strokeStyle = arc.color;
    ctx.globalAlpha = 0.16;
    ctx.lineWidth = 6;
    trace(0, points.length - 1);
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 1.3;
    trace(0, points.length - 1);
    if (arc.pulse !== undefined) {
      const head = Math.round(arc.pulse * (points.length - 1));
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2.6;
      trace(Math.max(0, head - 7), head);
    }
    ctx.globalAlpha = 1;
  }
}

export function drawGlobe(ctx: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { view, width, height, land, lite } = scene;
  ctx.clearRect(0, 0, width, height);
  if (!lite) atmosphere(ctx, view);
  ocean(ctx, view);
  const project = projector(view);

  ctx.lineWidth = 0.6;
  ctx.strokeStyle = 'rgb(244 241 234 / 0.07)';
  ctx.beginPath();
  for (const line of graticule) stroke(ctx, line, project);
  ctx.stroke();

  if (land) {
    dots(ctx, scene, land);
    if (!lite && view.radius >= BORDERS_FROM) {
      ctx.strokeStyle = 'rgb(244 241 234 / 0.2)';
      ctx.beginPath();
      for (const line of land.borders) stroke(ctx, line, project);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = 'rgb(244 241 234 / 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(view.cx, view.cy, view.radius, 0, Math.PI * 2);
  ctx.stroke();

  if (scene.arcs) arcs(ctx, view, scene.arcs);
}

/** Ajusta el canvas a su tamaño en pantalla (con densidad limitada a 2). */
export function prepareCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
): CanvasRenderingContext2D | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(width * dpr);
  const h = Math.round(height * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

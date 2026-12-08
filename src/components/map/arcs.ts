import { toScreen } from '../../engine/camera';
import type { Camera, Point, Size } from '../../engine/camera';

export interface Arc {
  from: Point;
  to: Point;
  color: string;
}

const TAIL = 0.22;
const SEGMENTS = 12;

function bezier(a: Point, c: Point, b: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  };
}

/** `time` en segundos; `null` dibuja la versión estática (movimiento reducido). */
export function drawArcs(
  ctx: CanvasRenderingContext2D,
  camera: Camera,
  size: Size,
  arcs: readonly Arc[],
  time: number | null,
  highQuality: boolean,
): void {
  ctx.lineCap = 'round';
  arcs.forEach((arc, index) => {
    const a = toScreen(camera, size, arc.from);
    const b = toScreen(camera, size, arc.to);
    const lift = Math.hypot(b.x - a.x, b.y - a.y) * 0.28;
    const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - lift };

    ctx.strokeStyle = arc.color;
    ctx.globalAlpha = 0.18;
    ctx.lineWidth = 1;
    ctx.setLineDash(time === null ? [4, 6] : []);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(c.x, c.y, b.x, b.y);
    ctx.stroke();
    if (time === null) return;

    // Cometa que recorre el arco, con estela que se desvanece.
    const head = ((time * 0.22 + index * 0.37) % 1) * (1 + TAIL);
    ctx.lineWidth = 1.8;
    for (let i = 0; i < SEGMENTS; i++) {
      const t0 = head - TAIL + (TAIL * i) / SEGMENTS;
      const t1 = t0 + TAIL / SEGMENTS;
      if (t1 < 0 || t0 > 1) continue;
      const p0 = bezier(a, c, b, Math.max(0, t0));
      const p1 = bezier(a, c, b, Math.min(1, t1));
      ctx.globalAlpha = (i + 1) / SEGMENTS;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
    if (head <= 1) {
      const p = bezier(a, c, b, head);
      ctx.globalAlpha = 1;
      ctx.fillStyle = arc.color;
      ctx.shadowColor = arc.color;
      ctx.shadowBlur = highQuality ? 12 : 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  });
  ctx.globalAlpha = 1;
  ctx.setLineDash([]);
}

import { clamp01, easeOut, progressOf } from '../../engine/timeline';
import type { SceneProps } from './types';

const W = 100;
const H = 50;

function valueAt(points: readonly number[], at: number) {
  const x = clamp01(at) * (points.length - 1);
  const i = Math.floor(x);
  const next = Math.min(points.length - 1, i + 1);
  return (points[i] ?? 0) + ((points[next] ?? 0) - (points[i] ?? 0)) * (x - i);
}

/** Gráfica que se dibuja sola, con marcas que aparecen al llegar la curva. */
export function ChartScene({ scene, local, text, reduced }: SceneProps<'chart'>) {
  const draw = reduced ? 1 : easeOut(progressOf(local, 0.8, (scene.draw ?? 12) - 0.8));
  const { points } = scene;
  const step = W / (points.length - 1);
  const coords = points.map((v, i) => [i * step, H - v * (H - 4) - 2] as const);
  const line = coords
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(' ');
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  const barWidth = (W / points.length) * 0.62;

  return (
    <figure className="cine-chart" data-kind={scene.kind}>
      <figcaption>{text(`charts.${scene.id}.title`)}</figcaption>
      <div className="cine-chart-plot">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} vectorEffect="non-scaling-stroke" />
          ))}
          <defs>
            <clipPath id={`chart-clip-${scene.id}`}>
              <rect x="0" y="0" width={W * draw} height={H} />
            </clipPath>
          </defs>
          {scene.kind === 'line' ? (
            <g clipPath={`url(#chart-clip-${scene.id})`}>
              <path className="cine-chart-area" d={area} />
              <path className="cine-chart-line" d={line} vectorEffect="non-scaling-stroke" />
            </g>
          ) : (
            points.map((v, i) => {
              const grow = clamp01(draw * points.length - i);
              const h = v * (H - 4) * grow;
              return (
                <rect
                  key={i}
                  className="cine-chart-bar"
                  x={i * (W / points.length) + (W / points.length - barWidth) / 2}
                  y={H - h}
                  width={barWidth}
                  height={h}
                />
              );
            })
          )}
        </svg>
        {scene.marks?.map((mark) => {
          const y = valueAt(points, mark.at);
          const shown = clamp01((draw - mark.at) * 8);
          return (
            <span
              key={mark.id}
              className="cine-chart-mark"
              style={{
                left: `${mark.at * 100}%`,
                bottom: `${(y * (H - 4) + 2) * (100 / H)}%`,
                opacity: shown,
                transform: reduced ? undefined : `translate(-50%, ${(1 - shown) * 8}px)`,
              }}
            >
              <i aria-hidden="true" />
              {text(`charts.${scene.id}.${mark.id}`)}
            </span>
          );
        })}
      </div>
      <p className="cine-chart-axis">
        <span>{text(`charts.${scene.id}.from`)}</span>
        <span>{text(`charts.${scene.id}.to`)}</span>
      </p>
    </figure>
  );
}

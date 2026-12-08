import { useTranslation } from 'react-i18next';
import { actionsOf, easeInOut, progressOf, stateOf } from '../../engine/timeline';
import { NODE_ICONS } from './icons';
import { entrance, pop } from './motion';
import type { SceneProps } from './types';
import { useNarrow } from './useNarrow';

type Point = { x: number; y: number };

/** Punto de control de un enlace ligeramente curvado. */
function bend(a: Point, b: Point, side: number): Point {
  return {
    x: (a.x + b.x) / 2 - (b.y - a.y) * 0.12 * side,
    y: (a.y + b.y) / 2 + (b.x - a.x) * 0.12 * side,
  };
}

function along(a: Point, c: Point, b: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    y: u * u * a.y + 2 * u * t * c.y + t * t * b.y,
  };
}

const TRAIL = Array.from({ length: 9 }, (_, i) => i);

export function NetworkScene({ step, scene, local, text, reduced }: SceneProps<'network'>) {
  const { t } = useTranslation();
  const narrow = useNarrow();
  const placed = narrow ? scene.nodes.map((n) => ({ ...n, x: n.y, y: n.x })) : scene.nodes;
  const nodes = new Map(placed.map((n) => [n.id, n]));
  const packets = actionsOf(step.actions, 'packet').map((packet) => ({
    ...packet,
    progress: progressOf(local, packet.at, packet.duration),
  }));

  /** El enlace entre dos nodos, en el mismo orden en que se dibuja. */
  const route = (from: string, to: string) => {
    const index = scene.links.findIndex(
      ([a, b]) => (a === from && b === to) || (a === to && b === from),
    );
    const side = index % 2 === 0 ? 1 : -1;
    const [first, second] = index === -1 ? [from, to] : scene.links[index]!;
    const a = nodes.get(first)!;
    const b = nodes.get(second)!;
    const c = bend(a, b, side);
    return { a, c, b, forward: first === from };
  };

  return (
    <svg
      className={narrow ? 'cine-network is-narrow' : 'cine-network'}
      viewBox={narrow ? '0 0 64 100' : '0 0 100 64'}
      role="img"
      aria-label={t('scene.network')}
    >
      {scene.links.map(([from, to], i) => {
        const { a, c, b } = route(from, to);
        const used = packets.find(
          (p) =>
            p.progress > 0 &&
            ((p.from === from && p.to === to) || (p.from === to && p.to === from)),
        );
        const d = `M${a.x} ${a.y}Q${c.x} ${c.y} ${b.x} ${b.y}`;
        return (
          <g key={`${from}-${to}`} data-tone={used?.tone}>
            <path
              className="cine-link"
              d={d}
              pathLength={1}
              strokeDasharray={`${entrance(local, i, reduced, 0.4)} 1`}
            />
            {used && (
              <path
                className="cine-flow"
                d={d}
                strokeDashoffset={reduced ? 0 : -local * 7 * (used.from === from ? 1 : -1)}
              />
            )}
          </g>
        );
      })}

      {placed.map((node, i) => {
        const { state, age } = stateOf(step.actions, local, node.id);
        const scale = pop(local, 0.1 + i * 0.08, reduced);
        const hit = !reduced && age < 1.2;
        const alert = state === 'compromised' || state === 'encrypted';
        const bob = reduced ? 0 : Math.sin(local * 1.3 + i * 1.7) * 0.35;
        return (
          <g key={node.id} transform={`translate(${node.x} ${node.y})`} data-node={node.id}>
            <g className="cine-node" data-state={state}>
              <ellipse className="cine-node-floor" cy={6.4} rx={5.4 * scale} ry={1.3 * scale} />
              <g transform={`translate(0 ${bob}) scale(${scale})`}>
                <circle className="cine-node-halo" r={8.4 + (hit ? (1.2 - age) * 2 : 0)} />
                {hit && <circle className="cine-wave" r={5.4 + age * 9} opacity={1 - age / 1.2} />}
                {hit &&
                  Array.from({ length: 10 }, (_, k) => {
                    const angle = (k / 10) * Math.PI * 2;
                    const near = 6 + age * 9;
                    return (
                      <line
                        key={k}
                        className="cine-spark"
                        x1={Math.cos(angle) * near}
                        y1={Math.sin(angle) * near}
                        x2={Math.cos(angle) * (near + 2.4 * (1 - age / 1.2))}
                        y2={Math.sin(angle) * (near + 2.4 * (1 - age / 1.2))}
                        opacity={1 - age / 1.2}
                      />
                    );
                  })}
                {alert && (
                  <circle
                    className="cine-orbit"
                    r={6.9}
                    transform={`rotate(${reduced ? 0 : local * 40})`}
                  />
                )}
                <circle className="cine-node-body" r={5.4} />
                <path className="cine-node-shine" d="M-4.2 -2.2a4.8 4.8 0 0 1 6 -2.4" />
                <path
                  className="cine-node-icon"
                  d={NODE_ICONS[node.kind]}
                  transform="translate(-3.6 -3.6) scale(0.3)"
                />
              </g>
              <text className="cine-node-name" y={10} opacity={Math.min(1, scale)}>
                {text(`nodes.${node.id}`)}
              </text>
              {state !== 'healthy' && (
                <text className="cine-node-state" y={-8.2}>
                  {t(`scene.state.${state}`)}
                </text>
              )}
            </g>
          </g>
        );
      })}

      {!reduced &&
        packets
          .filter((p) => p.progress > 0 && p.progress < 1)
          .map((packet) => {
            const { a, c, b, forward } = route(packet.from, packet.to);
            return TRAIL.map((i) => {
              const k = easeInOut(Math.max(0, packet.progress - i * 0.025));
              const point = along(a, c, b, forward ? k : 1 - k);
              return (
                <circle
                  key={`${packet.from}-${packet.to}-${packet.at}-${i}`}
                  className="cine-packet"
                  data-tone={packet.tone}
                  cx={point.x}
                  cy={point.y}
                  r={1.25 - i * 0.12}
                  opacity={1 - i * 0.11}
                />
              );
            });
          })}
    </svg>
  );
}

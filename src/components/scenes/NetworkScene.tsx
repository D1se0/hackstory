import { useTranslation } from 'react-i18next';
import { actionsOf, easeInOut, progressOf, stateOf } from '../../engine/timeline';
import { NODE_ICONS } from './icons';
import type { SceneProps } from './types';
import { useNarrow } from './useNarrow';

export function NetworkScene({ step, scene, local, text, reduced }: SceneProps<'network'>) {
  const { t } = useTranslation();
  const narrow = useNarrow();
  const placed = narrow ? scene.nodes.map((n) => ({ ...n, x: n.y, y: n.x })) : scene.nodes;
  const nodes = new Map(placed.map((n) => [n.id, n]));
  const packets = actionsOf(step.actions, 'packet').map((packet) => ({
    ...packet,
    progress: progressOf(local, packet.at, packet.duration),
  }));

  return (
    <svg
      className={narrow ? 'cine-network is-narrow' : 'cine-network'}
      viewBox={narrow ? '0 0 64 100' : '0 0 100 64'}
      role="img"
      aria-label={t('scene.network')}
    >
      {scene.links.map(([from, to]) => {
        const a = nodes.get(from)!;
        const b = nodes.get(to)!;
        const used = packets.find(
          (p) =>
            p.progress > 0 &&
            ((p.from === from && p.to === to) || (p.from === to && p.to === from)),
        );
        return (
          <line
            key={`${from}-${to}`}
            className="cine-link"
            data-tone={used?.tone}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
          />
        );
      })}
      {!reduced &&
        packets
          .filter((p) => p.progress > 0 && p.progress < 1)
          .map((packet) => {
            const a = nodes.get(packet.from)!;
            const b = nodes.get(packet.to)!;
            return [0, 0.09, 0.18].map((lag, i) => {
              const k = easeInOut(Math.max(0, packet.progress - lag));
              return (
                <circle
                  key={`${packet.from}-${packet.to}-${packet.at}-${i}`}
                  className="cine-packet"
                  data-tone={packet.tone}
                  cx={a.x + (b.x - a.x) * k}
                  cy={a.y + (b.y - a.y) * k}
                  r={1.15 - i * 0.3}
                  opacity={1 - i * 0.32}
                />
              );
            });
          })}
      {placed.map((node) => {
        const { state, age } = stateOf(step.actions, local, node.id);
        return (
          <g key={node.id} transform={`translate(${node.x} ${node.y})`} data-node={node.id}>
            <g className="cine-node" data-state={state}>
              {!reduced && age < 1.2 && (
                <circle className="cine-wave" r={5.4 + age * 7} opacity={1 - age / 1.2} />
              )}
              <circle className="cine-node-body" r={5.4} />
              <path d={NODE_ICONS[node.kind]} transform="translate(-3.6 -3.6) scale(0.3)" />
              <text className="cine-node-name" y={8.6}>
                {text(`nodes.${node.id}`)}
              </text>
              {state !== 'healthy' && (
                <text className="cine-node-state" y={-7}>
                  {t(`scene.state.${state}`)}
                </text>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

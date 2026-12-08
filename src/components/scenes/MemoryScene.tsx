import { actionsOf, progressOf, stateOf } from '../../engine/timeline';
import { floating, pop } from './motion';
import type { SceneProps } from './types';

/** Un mensaje más grande que su hueco desborda la memoria vecina. Solo el concepto. */
export function MemoryScene({ step, scene, local, text, reduced }: SceneProps<'memory'>) {
  const total = scene.reserved + scene.adjacent + 1;
  const incoming = actionsOf(step.actions, 'progress').find((a) => a.key === 'incoming');
  const patched = stateOf(step.actions, local, 'check').state === 'protected';
  const arrived = incoming
    ? Math.floor(progressOf(local, incoming.at, incoming.duration) * total)
    : 0;
  // Con el parche, lo que no cabe se rechaza.
  const filled = patched ? Math.min(arrived, scene.reserved) : arrived;
  const hijacked = filled === total;

  const groups = [
    { id: 'reserved', from: 0, size: scene.reserved, color: 'var(--color-accent)', grow: 4 },
    {
      id: 'adjacent',
      from: scene.reserved,
      size: scene.adjacent,
      color: 'var(--color-amber)',
      grow: 3,
    },
    { id: 'control', from: total - 1, size: 1, color: 'var(--color-alt)', grow: 1 },
  ] as const;

  return (
    <div className="cine-memory" style={floating(local, reduced)}>
      {incoming && (
        <div className="cine-progress">
          <p>{text('memory.incoming')}</p>
          <div>
            <span
              style={{ transform: `scaleX(${progressOf(local, incoming.at, incoming.duration)})` }}
            />
          </div>
        </div>
      )}
      <div className="cine-memory-groups">
        {groups.map((group) => (
          <div
            key={group.id}
            className="cine-memory-group"
            style={{ flexGrow: group.grow, flexBasis: 0, ['--group' as string]: group.color }}
          >
            <h2>{text(`memory.${group.id}`)}</h2>
            <div className="cine-memory-cells">
              {Array.from({ length: group.size }, (_, i) => {
                const index = group.from + i;
                const at = incoming
                  ? incoming.at + ((index + 1) / total) * incoming.duration
                  : Infinity;
                const landed = index < filled ? pop(local, at, reduced) : 1;
                return (
                  <span
                    key={index}
                    style={{ transform: `translateY(${(1 - landed) * -40}px)` }}
                    className="cine-cell"
                    data-fill={
                      index < filled ? (index < scene.reserved ? 'ok' : 'over') : undefined
                    }
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p
        className="cine-memory-verdict"
        data-testid="verdict"
        style={{
          ['--verdict' as string]: patched ? 'var(--color-green)' : 'var(--color-red)',
        }}
      >
        {patched ? text('memory.patched') : hijacked ? text('memory.hijacked') : ''}
      </p>
    </div>
  );
}

import { actionsOf, progressOf } from '../../engine/timeline';
import type { SceneProps } from './types';

/** Un salto coprimo con `n` reparte las celdas «afectadas» sin formar bandas. */
function stride(n: number): number {
  for (const candidate of [97, 89, 83, 79, 73, 71, 67, 61, 59, 53]) {
    if (n % candidate !== 0) return candidate;
  }
  return 1;
}

const LEGEND_STATE = {
  ok: 'healthy',
  isolated: 'scanned',
  damaged: 'compromised',
  infected: 'vulnerable',
} as const;

/** Cuadrícula de equipos o máquinas cuyo estado depende solo del segundo. */
export function GridScene({ step, scene, local, text, reduced }: SceneProps<'grid'>) {
  const n = scene.cols * scene.rows;
  const jump = stride(n);
  const value = (key: string) => {
    const action = actionsOf(step.actions, 'progress').find((a) => a.key === key);
    return action ? progressOf(local, action.at, action.duration) * (action.to ?? 1) : 0;
  };
  const damaged = Math.round(value('damaged') * n);
  const isolated = Math.round(value('isolated') * n);
  const infected = Math.round(value('infected') * n);
  const stress = reduced ? 0 : value('stress');
  const tick = local * 9;

  const cells = Array.from({ length: n }, (_, i) => {
    const order = (i * jump + 5) % n;
    let state: 'ok' | 'isolated' | 'damaged' | 'infected' = 'ok';
    if (order < damaged) state = 'damaged';
    else if (order < damaged + isolated) state = 'isolated';
    else if (order < infected) {
      state = scene.split !== undefined && order < scene.split * n ? 'damaged' : 'infected';
    }
    return { i, state };
  });

  return (
    <figure className="cine-grid">
      <figcaption>{text(`grid.${scene.id}.title`)}</figcaption>
      <div
        className="cine-grid-cells"
        style={{
          maxWidth: `${scene.cols * 2.4}rem`,
          gridTemplateColumns: `repeat(${scene.cols}, 1fr)`,
          ['--ratio' as string]: scene.ratio ?? 1,
        }}
        aria-hidden="true"
      >
        {cells.map(({ i, state }) => (
          <span
            key={i}
            data-state={LEGEND_STATE[state]}
            style={
              stress && state === 'ok'
                ? {
                    transform: `translate(${Math.sin(tick + i) * stress * 1.6}px, ${Math.cos(tick * 1.3 + i * 2) * stress * 1.6}px)`,
                    background: `color-mix(in srgb, var(--color-amber) ${Math.round(stress * 70)}%, var(--color-surface))`,
                  }
                : undefined
            }
          />
        ))}
      </div>
      <ul className="cine-grid-legend">
        {scene.legend.map((key) => (
          <li key={key} data-state={LEGEND_STATE[key]}>
            <i aria-hidden="true" />
            {text(`grid.${scene.id}.${key}`)}
          </li>
        ))}
      </ul>
    </figure>
  );
}

import { clamp01, easeInOut, actionsOf, progressOf, stateOf } from '../../engine/timeline';
import { entrance } from './motion';
import type { SceneProps } from './types';

/** Capas apiladas con un raíl por el que viajan pulsos: informática → control → físico. */
export function LayersScene({ step, scene, local, text, reduced }: SceneProps<'layers'>) {
  const count = scene.layers.length;
  const centre = (id: string) => ((scene.layers.indexOf(id) + 0.5) / count) * 100;
  const pulses = actionsOf(step.actions, 'packet').filter(
    (p) => local >= p.at && local <= p.at + p.duration,
  );

  return (
    <div className="cine-layers">
      <svg
        className="cine-layers-rail"
        viewBox="0 0 10 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="5" x2="5" y1="2" y2="98" vectorEffect="non-scaling-stroke" />
      </svg>
      {pulses.map((pulse) => {
        const t = easeInOut(clamp01(progressOf(local, pulse.at, pulse.duration)));
        const y = centre(pulse.from) + (centre(pulse.to) - centre(pulse.from)) * t;
        return (
          <span
            key={`${pulse.at}-${pulse.from}-${pulse.to}`}
            className="cine-layers-pulse"
            data-tone={pulse.tone ?? 'danger'}
            style={{ top: `${y}%` }}
            aria-hidden="true"
          />
        );
      })}
      <ol>
        {scene.layers.map((id, i) => {
          const { state, age } = stateOf(step.actions, local, id);
          const enter = entrance(local, i, reduced, 0.15);
          const flash = reduced ? 0 : Math.max(0, 1 - age / 1.2);
          return (
            <li
              key={id}
              data-state={state}
              style={{
                opacity: 0.15 + enter * 0.85,
                transform: reduced ? undefined : `translateY(${(1 - enter) * 40}px)`,
                boxShadow: flash ? `0 0 ${flash * 34}px -4px var(--state)` : undefined,
              }}
            >
              <h2>{text(`layers.${id}.name`)}</h2>
              <p>{text(`layers.${id}.desc`)}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

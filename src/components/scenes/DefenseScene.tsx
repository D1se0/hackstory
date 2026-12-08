import { clamp01, easeOut, stateOf } from '../../engine/timeline';
import { CHECK_ICON, SHIELD_ICON } from './icons';
import type { SceneProps } from './types';

export function DefenseScene({ step, scene, local, text, reduced }: SceneProps<'defense'>) {
  const states = scene.measures.map((id) => ({ id, ...stateOf(step.actions, local, id) }));
  const active = states.filter((m) => m.state === 'protected').length / scene.measures.length;

  return (
    <div className="cine-defense">
      <svg viewBox="0 0 24 24" className="cine-shield" aria-hidden="true">
        <path d={SHIELD_ICON} style={{ fillOpacity: 0.08 + active * 0.22 }} />
        <path
          d={SHIELD_ICON}
          pathLength={1}
          strokeDasharray={`${active} 1`}
          className="cine-charge"
        />
        <path d={CHECK_ICON} opacity={active === 1 ? 1 : 0} />
      </svg>
      <ul>
        {states.map((measure) => {
          const on = measure.state === 'protected';
          const enter = on ? (reduced ? 1 : easeOut(clamp01(measure.age / 0.6))) : 0;
          return (
            <li key={measure.id} data-state={measure.state}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={CHECK_ICON} pathLength={1} strokeDasharray={`${enter} 1`} />
              </svg>
              {text(`measures.${measure.id}`)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

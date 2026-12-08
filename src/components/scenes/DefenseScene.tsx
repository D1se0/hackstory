import { clamp01, easeOut, stateOf } from '../../engine/timeline';
import { CHECK_ICON, SHIELD_ICON } from './icons';
import type { SceneProps } from './types';

export function DefenseScene({ step, scene, local, text, reduced }: SceneProps<'defense'>) {
  const states = scene.measures.map((id) => ({ id, ...stateOf(step.actions, local, id) }));
  const active = states.filter((m) => m.state === 'protected').length / scene.measures.length;

  return (
    <div className="cine-defense">
      <svg viewBox="-8 -8 40 40" className="cine-shield" aria-hidden="true">
        {!reduced &&
          Array.from({ length: 14 }, (_, i) => {
            // Amenazas que se acercan: si ya hay defensa, rebotan antes de tocar.
            const phase = (local * 0.32 + i * 0.137) % 1;
            const blocked = (i % 7) / 7 < active;
            const floor = blocked ? 13 : 4;
            const travel =
              blocked && phase > 0.7 ? 1 - (phase - 0.7) * 2 : phase / (blocked ? 0.7 : 1);
            const radius = 21 - (21 - floor) * Math.min(1, travel);
            const angle = i * 2.4;
            return (
              <circle
                key={i}
                className="cine-threat"
                data-blocked={blocked}
                cx={12 + Math.cos(angle) * radius}
                cy={12 + Math.sin(angle) * radius}
                r={0.55}
                opacity={Math.sin(Math.PI * phase)}
              />
            );
          })}
        {[0, 1].map((ring) => {
          const phase = reduced ? 0 : (local * 0.3 + ring / 2) % 1;
          return (
            <circle
              key={ring}
              className="cine-aura"
              cx="12"
              cy="12"
              r={11 + phase * 8}
              opacity={(1 - phase) * active * 0.5}
            />
          );
        })}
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

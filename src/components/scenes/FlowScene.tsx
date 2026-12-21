import { actionsOf, clamp01, easeInOut, progressOf, stateOf } from '../../engine/timeline';
import { entrance } from './motion';
import type { SceneProps } from './types';

/** Cadena de etapas con un testigo que la recorre (cadena de suministro, de ataque…). */
export function FlowScene({ step, scene, local, text, reduced }: SceneProps<'flow'>) {
  const count = scene.stages.length;
  const centre = (id: string) => ((scene.stages.indexOf(id) + 0.5) / count) * 100;
  const tokens = actionsOf(step.actions, 'packet').filter(
    (p) => local >= p.at && local <= p.at + p.duration,
  );

  return (
    <div className="cine-flow">
      <div className="cine-flow-track" aria-hidden="true" />
      {tokens.map((token) => {
        const t = easeInOut(clamp01(progressOf(local, token.at, token.duration)));
        const p = centre(token.from) + (centre(token.to) - centre(token.from)) * t;
        return (
          <span
            key={`${token.at}-${token.from}-${token.to}`}
            className="cine-flow-token"
            data-tone={token.tone ?? 'danger'}
            style={{ ['--p' as string]: p }}
            aria-hidden="true"
          />
        );
      })}
      <ol>
        {scene.stages.map((id, i) => {
          const { state, age } = stateOf(step.actions, local, id);
          const enter = entrance(local, i, reduced, 0.2);
          const flash = reduced ? 0 : Math.max(0, 1 - age / 1.2);
          return (
            <li
              key={id}
              data-state={state}
              style={{
                opacity: 0.15 + enter * 0.85,
                transform: reduced ? undefined : `translateY(${(1 - enter) * 24}px)`,
                boxShadow: flash ? `0 6px ${flash * 30}px -6px var(--state)` : undefined,
              }}
            >
              <span className="cine-flow-index" aria-hidden="true">
                {i + 1}
              </span>
              <h2>{text(`flow.${id}.name`)}</h2>
              <p>{text(`flow.${id}.desc`)}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

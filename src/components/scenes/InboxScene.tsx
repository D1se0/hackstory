import { easeOut, progressOf, stateOf } from '../../engine/timeline';
import type { SceneProps } from './types';

/** Bandeja de correo: los mensajes entran uno a uno y se abren o se infectan. */
export function InboxScene({ step, scene, local, text, reduced }: SceneProps<'inbox'>) {
  return (
    <div className="cine-inbox">
      <header>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <strong>{text('inbox.title')}</strong>
      </header>
      <ul>
        {scene.messages.map((id, i) => {
          const { state, age } = stateOf(step.actions, local, id);
          const enter = reduced ? 1 : easeOut(progressOf(local, 0.5 + i * 0.8, 0.6));
          const flash = reduced ? 0 : Math.max(0, 1 - age / 1);
          return (
            <li
              key={id}
              data-state={state}
              style={{
                opacity: enter,
                transform: reduced ? undefined : `translateX(${(1 - enter) * -36}px)`,
                boxShadow: flash ? `0 0 ${flash * 26}px -6px var(--state)` : undefined,
              }}
            >
              <strong>{text(`inbox.${id}.from`)}</strong>
              <span>{text(`inbox.${id}.subject`)}</span>
              <small>{text(`inbox.${id}.preview`)}</small>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

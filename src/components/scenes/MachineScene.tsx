import { useTranslation } from 'react-i18next';
import { actionsOf, progressOf, stateOf } from '../../engine/timeline';
import { FILE_ICON, LOCK_ICON } from './icons';
import { entrance, floating } from './motion';
import { ProgressBar } from './ProgressBar';
import type { SceneProps } from './types';

const GLYPHS = '#%&@$*+=?<>/';
const SCRAMBLE_SECONDS = 0.6;

/** Texto "revuelto" determinista: depende solo del instante, así que se puede pausar. */
function scramble(name: string, age: number): string {
  const frame = Math.floor(age * 14);
  return Array.from(name, (_, i) => GLYPHS[(i * 7 + frame * 5) % GLYPHS.length]).join('');
}

export function MachineScene({ step, scene, local, text, reduced }: SceneProps<'machine'>) {
  const { t } = useTranslation();

  return (
    <div className="cine-window w-[min(54rem,94%)]" style={floating(local, reduced, 1)}>
      <div className="grid gap-3 p-3 sm:grid-cols-[11rem_1fr] sm:gap-5 sm:p-5">
        <section>
          <h2 className="cine-heading">{t('scene.processes')}</h2>
          <ul className="flex flex-wrap gap-2 sm:flex-col">
            {scene.processes.map((id, i) => (
              <li
                style={{
                  opacity: entrance(local, i, reduced, 0.3),
                  transform: `translateX(${(entrance(local, i, reduced, 0.3) - 1) * 24}px)`,
                }}
                key={id}
                className="cine-process"
                data-state={stateOf(step.actions, local, id).state}
              >
                {text(`processes.${id}`)}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="cine-heading">{t('scene.files')}</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {scene.files.map((file, i) => {
              const enter = entrance(local, i, reduced, 0.4);
              const { state, age } = stateOf(step.actions, local, file.id);
              const locked = state === 'encrypted';
              const scrambling = locked && !reduced && age < SCRAMBLE_SECONDS;
              const name = text(`files.${file.id}`);
              return (
                <li
                  key={file.id}
                  className="cine-file"
                  data-state={state}
                  data-file={file.id}
                  style={{
                    opacity: enter,
                    // Al cifrarse, la tarjeta da una vuelta completa sobre sí misma.
                    transform: `translateY(${(1 - enter) * 28}px) perspective(500px) rotateY(${
                      scrambling ? (age / SCRAMBLE_SECONDS) * 360 : 0
                    }deg)`,
                  }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={locked && !scrambling ? LOCK_ICON : FILE_ICON} />
                  </svg>
                  <span>
                    {scrambling ? scramble(name, age) : name}.
                    <b>{locked ? file.lockedExt : file.ext}</b>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      {actionsOf(step.actions, 'progress').map((bar) => (
        <div key={bar.key} className="px-3 pb-3 sm:px-5 sm:pb-5">
          <ProgressBar
            label={text(`progress.${bar.key}`)}
            value={progressOf(local, bar.at, bar.duration)}
          />
        </div>
      ))}
    </div>
  );
}

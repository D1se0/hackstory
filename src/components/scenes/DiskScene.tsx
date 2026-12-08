import { actionsOf, progressOf, stateOf } from '../../engine/timeline';
import { FILE_ICON } from './icons';
import { floating } from './motion';
import { Platter } from './Platter';
import { ProgressBar } from './ProgressBar';
import type { SceneProps } from './types';

/** Caracteres para el índice ilegible; se eligen en función del segundo. */
const NOISE = '#%&@?$*=';

export function DiskScene({ step, scene, local, text, reduced }: SceneProps<'disk'>) {
  const broken = (part: string) => {
    const { state } = stateOf(step.actions, local, part);
    return state === 'compromised' || state === 'encrypted';
  };
  const boot = broken('boot');
  const index = broken('index');
  const check = actionsOf(step.actions, 'progress').find((a) => a.key === 'check');
  const tick = reduced ? 0 : Math.floor(local * 8);

  return (
    <div className="cine-disk" style={floating(local, reduced)}>
      <Platter local={reduced ? 0 : local} boot={boot} index={index} />
      <section className="cine-disk-part" data-broken={boot}>
        <h2>{text('disk.boot')}</h2>
      </section>
      <section className="cine-disk-part" data-broken={index}>
        <h2>{text('disk.index')}</h2>
        <div className="cine-disk-entries" aria-hidden="true">
          {Array.from({ length: scene.files }, (_, i) => (
            <span key={i}>
              {index ? NOISE[(i * 5 + tick) % NOISE.length]!.repeat(2) : `→${i + 1}`}
            </span>
          ))}
        </div>
      </section>
      <h2>{text('disk.files')}</h2>
      <div className="cine-disk-files" data-lost={index} aria-hidden="true">
        {Array.from({ length: scene.files }, (_, i) => (
          <svg key={i} viewBox="0 0 24 24">
            <path d={FILE_ICON} />
          </svg>
        ))}
      </div>
      <p className="cine-disk-verdict" data-lost={boot || index} data-testid="disk-verdict">
        {text(index ? 'disk.lost' : boot ? 'disk.noboot' : 'disk.ok')}
      </p>
      {check && local >= check.at && (
        <div className="cine-disk-check">
          <p>{text('progress.check')}</p>
          <ProgressBar
            label={text('disk.checking')}
            value={progressOf(local, check.at, check.duration)}
          />
        </div>
      )}
    </div>
  );
}

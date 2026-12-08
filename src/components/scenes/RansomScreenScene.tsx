import { typedText, typingProgress } from '../../engine/typewriter';
import { LOCK_ICON } from './icons';
import type { SceneProps } from './types';

function clock(seconds: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
}

export function RansomScreenScene({ scene, local, text, reduced }: SceneProps<'ransom'>) {
  const body = text('ransom.body');
  return (
    <div className="cine-ransom">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={LOCK_ICON} />
      </svg>
      <h2>{text('ransom.title')}</h2>
      <p>
        {reduced ? body : typedText(body, typingProgress(local, { start: 0.6, duration: 3.5 }))}
      </p>
      {scene.countdown !== undefined && (
        <div>
          <span className="cine-heading">{text('ransom.timer')}</span>
          <p className="cine-countdown" data-testid="countdown">
            {clock(Math.max(0, scene.countdown - Math.floor(local)))}
          </p>
        </div>
      )}
      <span className="cine-fake-button">{text('ransom.pay')}</span>
    </div>
  );
}

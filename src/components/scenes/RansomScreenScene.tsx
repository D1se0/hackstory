import { typedText, typingProgress } from '../../engine/typewriter';
import { floating, pop } from './motion';
import type { SceneProps } from './types';

function clock(seconds: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
}

export function RansomScreenScene({ scene, local, text, reduced }: SceneProps<'ransom'>) {
  const body = text('ransom.body');
  // El candado se cierra de golpe al empezar.
  const shut = pop(local, 0.35, reduced);
  return (
    <div className="cine-ransom" style={floating(local, reduced, 1)}>
      {!reduced &&
        [0, 1, 2].map((ring) => {
          const phase = (local * 0.4 + ring / 3) % 1;
          return (
            <span
              key={ring}
              className="cine-alarm-ring"
              aria-hidden="true"
              style={{ transform: `scale(${0.3 + phase * 1.5})`, opacity: (1 - phase) * 0.45 }}
            />
          );
        })}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 11V8a4 4 0 0 1 8 0v3" transform={`translate(0 ${(1 - shut) * -3.5})`} />
        <rect x="5" y="11" width="14" height="10" rx="2.5" />
        <path d="M12 15v2.5" />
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

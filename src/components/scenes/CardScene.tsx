import { clamp01, easeOut, progressOf } from '../../engine/timeline';
import type { SceneProps } from './types';

/** Tarjeta tipográfica: una fecha, una cifra o una cita, a pantalla completa. */
export function CardScene({ scene, local, text, reduced }: SceneProps<'card'>) {
  const kicker = easeOut(progressOf(local, 0.2, 0.8));
  const main = reduced ? 1 : easeOut(progressOf(local, 0.5, 1.4));
  const rule = reduced ? 1 : easeOut(progressOf(local, 1.2, 1.2));
  const caption = reduced ? 1 : easeOut(clamp01((local - 2.2) / 1));
  return (
    <figure className="cine-card" data-style={scene.style}>
      <p className="eyebrow" style={{ opacity: reduced ? 1 : kicker }}>
        {text(`cards.${scene.id}.kicker`)}
      </p>
      <blockquote
        style={{
          opacity: main,
          transform: reduced
            ? undefined
            : `translateY(${(1 - main) * 30}px) scale(${0.96 + main * 0.04})`,
          letterSpacing: reduced ? undefined : `${(1 - main) * 0.06}em`,
        }}
      >
        {text(`cards.${scene.id}.main`)}
      </blockquote>
      <span
        className="cine-card-rule"
        style={{ transform: `scaleX(${rule})` }}
        aria-hidden="true"
      />
      <figcaption style={{ opacity: caption }}>{text(`cards.${scene.id}.caption`)}</figcaption>
    </figure>
  );
}

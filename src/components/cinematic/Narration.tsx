import { Fragment } from 'react';
import { clamp01 } from '../../engine/timeline';

/** Subtítulo que entra palabra a palabra según el avance 0..1. */
export function Narration({ text, progress }: { text: string; progress: number }) {
  const words = text.split(' ');
  const head = progress * (words.length + 3);
  return words.map((word, i) => {
    const shown = clamp01((head - i) / 3);
    return (
      <Fragment key={i}>
        <span
          className="cine-word"
          style={{ opacity: shown, transform: `translateY(${(1 - shown) * 0.5}em)` }}
        >
          {word}
        </span>{' '}
      </Fragment>
    );
  });
}

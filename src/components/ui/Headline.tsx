import { Fragment } from 'react';
import type { CSSProperties } from 'react';

/** Titular que entra palabra a palabra; las `emphasis` últimas van en cursiva y color. */
export function Headline({ text, emphasis = 2 }: { text: string; emphasis?: number }) {
  const words = text.split(' ');
  return words.map((word, i) => (
    <Fragment key={`${i}-${word}`}>
      <span className="headline-word" style={{ '--i': i } as CSSProperties}>
        {i >= words.length - emphasis ? <em className="text-accent">{word}</em> : word}
      </span>{' '}
    </Fragment>
  ));
}

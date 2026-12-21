import { actionsOf, progressOf } from '../../engine/timeline';
import { typedText, typingProgress } from '../../engine/typewriter';
import { floating } from './motion';
import { ProgressBar } from './ProgressBar';
import type { SceneProps } from './types';

/** Una misma lista de líneas, con cinco aspectos distintos según `skin`. */
export function TerminalScene({ step, scene, local, text, reduced }: SceneProps<'terminal'>) {
  const skin = scene.skin ?? 'console';
  const entries = [...actionsOf(step.actions, 'line'), ...actionsOf(step.actions, 'progress')]
    .filter((a) => a.at <= local)
    .sort((a, b) => a.at - b.at);

  const body = entries.map((entry, index) => {
    if (entry.type === 'progress') {
      return (
        <ProgressBar
          key={entry.key}
          label={text(`progress.${entry.key}`)}
          value={progressOf(local, entry.at, entry.duration)}
        />
      );
    }
    const full = text(`lines.${entry.key}`);
    const typed =
      entry.duration && !reduced
        ? typedText(full, typingProgress(local, { start: entry.at, duration: entry.duration }))
        : full;
    const enter = reduced ? 1 : Math.min(1, (local - entry.at) / 0.35);
    return (
      <p
        style={{ opacity: enter, transform: `translateX(${(1 - enter) * -14}px)` }}
        key={entry.key}
        data-tone={entry.tone}
        data-side={entry.prompt ? 'right' : 'left'}
        className={entry.prompt && skin === 'console' ? 'cine-prompt' : undefined}
      >
        {typed}
        {index === entries.length - 1 && <span className="caret cine-blink" />}
      </p>
    );
  });

  if (skin === 'memo') {
    return (
      <div className="cine-memo" role="group" aria-label={text('terminal.title')}>
        <div>{body}</div>
      </div>
    );
  }
  if (skin === 'notice') {
    return (
      <div
        className="cine-notice"
        role="group"
        aria-label={text('terminal.title')}
        style={floating(local, reduced, 1)}
      >
        <header aria-hidden="true" />
        <div>{body}</div>
      </div>
    );
  }
  return (
    <div
      className="cine-window w-[min(46rem,92%)]"
      data-skin={skin}
      style={floating(local, reduced)}
    >
      {!reduced && skin === 'console' && (
        <div
          className="cine-scan"
          style={{ transform: `translateY(${((local * 22) % 130) - 15}cqh)` }}
        />
      )}
      <div className="cine-window-bar">
        <span />
        <span />
        <span />
        <p>{text('terminal.title')}</p>
      </div>
      <div className="cine-terminal" data-skin={skin}>
        {body}
      </div>
    </div>
  );
}

import { actionsOf, progressOf } from '../../engine/timeline';
import { typedText, typingProgress } from '../../engine/typewriter';
import { floating } from './motion';
import { ProgressBar } from './ProgressBar';
import type { SceneProps } from './types';

export function TerminalScene({ step, local, text, reduced }: SceneProps<'terminal'>) {
  const entries = [...actionsOf(step.actions, 'line'), ...actionsOf(step.actions, 'progress')]
    .filter((a) => a.at <= local)
    .sort((a, b) => a.at - b.at);

  return (
    <div className="cine-window w-[min(46rem,92%)]" style={floating(local, reduced)}>
      {!reduced && (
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
      <div className="cine-terminal">
        {entries.map((entry, index) => {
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
              ? typedText(
                  full,
                  typingProgress(local, { start: entry.at, duration: entry.duration }),
                )
              : full;
          const enter = reduced ? 1 : Math.min(1, (local - entry.at) / 0.35);
          return (
            <p
              style={{ opacity: enter, transform: `translateX(${(1 - enter) * -14}px)` }}
              key={entry.key}
              data-tone={entry.tone}
              className={entry.prompt ? 'cine-prompt' : undefined}
            >
              {typed}
              {index === entries.length - 1 && <span className="caret cine-blink" />}
            </p>
          );
        })}
      </div>
    </div>
  );
}

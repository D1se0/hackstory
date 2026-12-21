import { useTranslation } from 'react-i18next';
import { clamp01, easeOut, stateOf } from '../../engine/timeline';
import type { SceneProps } from './types';

export function TimelineScene({ step, scene, local, text, reduced }: SceneProps<'timeline'>) {
  const { i18n } = useTranslation();
  const date = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'medium', timeZone: 'UTC' });

  // El raíl avanza hasta el último hito que ha aparecido.
  const drawn = scene.milestones.reduce((reached, milestone, i) => {
    const { state, age } = stateOf(step.actions, local, milestone.id);
    if (state === 'healthy') return reached;
    const enter = reduced ? 1 : easeOut(clamp01(age / 0.9));
    return Math.max(reached, (i + enter) / scene.milestones.length);
  }, 0);

  if (scene.layout === 'ledger') {
    const day = new Intl.DateTimeFormat(i18n.language, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
    return (
      <ol className="cine-ledger">
        {scene.milestones.map((milestone) => {
          const { state, age } = stateOf(step.actions, local, milestone.id);
          const enter = state === 'healthy' ? 0 : reduced ? 1 : easeOut(clamp01(age / 0.8));
          return (
            <li
              key={milestone.id}
              data-state={state}
              style={{
                opacity: 0.18 + enter * 0.82,
                transform: reduced ? undefined : `translateX(${(1 - enter) * 40}px)`,
              }}
            >
              {milestone.date ? (
                <time dateTime={milestone.date}>{day.format(new Date(milestone.date))}</time>
              ) : (
                <span aria-hidden="true" />
              )}
              <p>{text(`milestones.${milestone.id}`)}</p>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol className="cine-milestones">
      <li className="cine-rail" aria-hidden="true">
        <span style={{ transform: `scaleX(${drawn})` }} />
      </li>
      {scene.milestones.map((milestone) => {
        const { state, age } = stateOf(step.actions, local, milestone.id);
        const shown = state !== 'healthy';
        const enter = shown ? (reduced ? 1 : easeOut(clamp01(age / 0.7))) : 0;
        return (
          <li key={milestone.id} data-state={state}>
            <span
              className="cine-milestone-dot"
              style={{ transform: `scale(${shown ? 1 + (1 - enter) * 1.5 : 1})` }}
            />
            <div
              style={{
                opacity: 0.18 + enter * 0.82,
                transform: reduced ? undefined : `translateY(${(1 - enter) * 34}px)`,
              }}
            >
              {milestone.date && (
                <time dateTime={milestone.date}>{date.format(new Date(milestone.date))}</time>
              )}
              <p>{text(`milestones.${milestone.id}`)}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

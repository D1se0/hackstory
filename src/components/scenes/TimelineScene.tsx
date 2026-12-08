import { useTranslation } from 'react-i18next';
import { clamp01, easeOut, stateOf } from '../../engine/timeline';
import type { SceneProps } from './types';

export function TimelineScene({ step, scene, local, text, reduced }: SceneProps<'timeline'>) {
  const { i18n } = useTranslation();
  const date = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'medium', timeZone: 'UTC' });

  return (
    <ol className="cine-milestones">
      {scene.milestones.map((milestone) => {
        const { state, age } = stateOf(step.actions, local, milestone.id);
        const shown = state !== 'healthy';
        const enter = shown ? (reduced ? 1 : easeOut(clamp01(age / 0.7))) : 0;
        return (
          <li key={milestone.id} data-state={state}>
            <span className="cine-milestone-dot" />
            <div
              style={{
                opacity: 0.18 + enter * 0.82,
                transform: reduced ? undefined : `translateY(${(1 - enter) * 14}px)`,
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

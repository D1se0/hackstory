import { clamp01, easeOut, easeOutBack, progressOf, stateOf } from '../../engine/timeline';
import type { SceneProps } from './types';

const PAGE_DELAY = 0.9;
const LINE_GAP = 1.15;
const LINE_TYPING = 1;

/** Expedientes cuyas líneas se escriben solas y reciben un sello según su estado. */
export function DossierScene({ step, scene, local, text, reduced }: SceneProps<'dossier'>) {
  return (
    <div className="cine-dossier" data-pages={scene.pages.length}>
      {scene.pages.map((page, p) => {
        const start = 0.3 + p * PAGE_DELAY;
        const enter = reduced ? 1 : easeOut(progressOf(local, start, 0.7));
        const { state, age } = stateOf(step.actions, local, page.id);
        const stamped = state !== 'healthy';
        const pop = reduced ? 1 : Math.max(0, easeOutBack(clamp01(age / 0.5)));
        return (
          <article
            key={page.id}
            data-state={state}
            style={{
              opacity: 0.1 + enter * 0.9,
              transform: reduced
                ? undefined
                : `translateY(${(1 - enter) * 36}px) rotate(${(p % 2 ? 1 : -1) * (1 - enter) * 3}deg)`,
            }}
          >
            <header>
              <h2>{text(`docs.${page.id}.title`)}</h2>
              {stamped && (
                <p
                  className="cine-stamp"
                  style={{ transform: `scale(${1 + (1 - pop) * 0.8})`, opacity: pop }}
                >
                  {text(`docs.${page.id}.stamp`)}
                </p>
              )}
            </header>
            <ol>
              {Array.from({ length: page.lines }, (_, k) => {
                const full = text(`docs.${page.id}.l${k + 1}`);
                const at = start + 0.6 + k * LINE_GAP;
                const shown = reduced
                  ? full.length
                  : Math.floor(full.length * clamp01(progressOf(local, at, LINE_TYPING)));
                return (
                  <li key={k} aria-label={full}>
                    <span aria-hidden="true">{full.slice(0, shown)}</span>
                    <span className="cine-dossier-sizer" aria-hidden="true">
                      {full.slice(shown)}
                    </span>
                  </li>
                );
              })}
            </ol>
          </article>
        );
      })}
    </div>
  );
}

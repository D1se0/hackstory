import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ATTACKS, FIRST_YEAR, LAST_YEAR } from '../../content/attacks/catalog';
import type { AttackId } from '../../content/attacks/catalog';
import { useHubStore } from '../../store/hubStore';
import { cx } from '../../utils/cx';
import { assignLanes } from './filtering';

const SPAN = LAST_YEAR - FIRST_YEAR;
const sorted = [...ATTACKS].sort((a, b) => a.year - b.year);
const ticks = Array.from({ length: SPAN + 1 }, (_, i) => FIRST_YEAR + i);
const percent = (year: number) => ((year - FIRST_YEAR) / SPAN) * 100;

interface TimelineProps {
  visible: ReadonlySet<AttackId>;
  selected: AttackId | undefined;
  onSelect: (id: AttackId) => void;
}

export function Timeline({ visible, selected, onSelect }: TimelineProps) {
  const { t } = useTranslation();
  const [from, to] = useHubStore((s) => s.years);
  const setYears = useHubStore((s) => s.setYears);
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1000);

  useLayoutEffect(() => {
    const element = track.current!;
    const measure = () => setWidth(element.clientWidth || 1000);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    // En pantallas estrechas se empieza por los años recientes, donde están los casos.
    const box = scroller.current!;
    box.scrollLeft = box.scrollWidth;
    return () => observer.disconnect();
  }, []);

  const lanes = assignLanes(
    sorted.map((a) => a.year),
    width / SPAN,
    26,
  );
  const laneCount = Math.max(...lanes) + 1;

  return (
    <section
      aria-label={t('timeline.label')}
      className="hub-chrome border-t border-line bg-bg/85 px-3 py-2"
    >
      <div ref={scroller} className="scrollbar-none overflow-x-auto">
        <div className="min-w-[46rem] px-4">
          <div ref={track} className="relative" style={{ height: laneCount * 26 + 4 }}>
            {sorted.map((attack, i) => (
              <button
                key={attack.id}
                type="button"
                disabled={!visible.has(attack.id)}
                aria-label={`${t(`attacks.${attack.id}.name`)}, ${attack.year}`}
                title={`${t(`attacks.${attack.id}.name`)} · ${attack.year}`}
                aria-current={selected === attack.id ? 'true' : undefined}
                onClick={() => onSelect(attack.id)}
                className={cx(
                  'timeline-dot',
                  attack.load && 'timeline-dot-live',
                  selected === attack.id && 'timeline-dot-selected',
                )}
                style={{ left: `${percent(attack.year)}%`, bottom: lanes[i]! * 26 }}
              />
            ))}
          </div>

          <div className="relative h-6">
            <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
            <div
              className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-linear-to-r from-cyan to-magenta"
              style={{ left: `${percent(from)}%`, right: `${100 - percent(to)}%` }}
            />
            {(['from', 'to'] as const).map((edge) => (
              <input
                key={edge}
                type="range"
                className="year-range"
                min={FIRST_YEAR}
                max={LAST_YEAR}
                value={edge === 'from' ? from : to}
                aria-label={t(`timeline.${edge}`)}
                onChange={(event) => {
                  const year = Number(event.target.value);
                  if (edge === 'from') setYears(Math.min(year, to), to);
                  else setYears(from, Math.max(year, from));
                }}
              />
            ))}
          </div>

          <div className="relative h-4" aria-hidden="true">
            {ticks
              .filter(
                (y) => y === FIRST_YEAR || y === LAST_YEAR || (y % 4 === 0 && LAST_YEAR - y > 1),
              )
              .map((year) => (
                <span
                  key={year}
                  className="absolute -translate-x-1/2 font-mono text-[0.65rem] text-muted"
                  style={{ left: `${percent(year)}%` }}
                >
                  {year}
                </span>
              ))}
          </div>
        </div>
      </div>
      <p className="sr-only" role="status">
        {t('timeline.range', { from, to })}
      </p>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { ATTACKS, FIRST_YEAR, LAST_YEAR } from '../../content/attacks/catalog';
import type { AttackId } from '../../content/attacks/catalog';
import { useHubStore } from '../../store/hubStore';
import { cx } from '../../utils/cx';
import { prefersReducedMotion } from '../../utils/motion';
import { spotlight } from '../ui/spotlight';

const SPAN = LAST_YEAR - FIRST_YEAR;
const sorted = [...ATTACKS].sort((a, b) => a.year - b.year);
const percent = (year: number) => ((year - FIRST_YEAR) / SPAN) * 100;

interface TimelineProps {
  visible: ReadonlySet<AttackId>;
  selected: AttackId | undefined;
  onSelect: (id: AttackId) => void;
}

/** Los casos como portadas en orden cronológico, con el rango de años debajo. */
export function Timeline({ visible, selected, onSelect }: TimelineProps) {
  const { t } = useTranslation();
  const [from, to] = useHubStore((s) => s.years);
  const setYears = useHubStore((s) => s.setYears);
  const scroller = useRef<HTMLOListElement>(null);

  // Se empieza por el primer caso disponible y se centra el elegido.
  useEffect(() => {
    const box = scroller.current!;
    const target = selected
      ? box.querySelector<HTMLElement>(`[data-case="${selected}"]`)
      : box.querySelector<HTMLElement>('.case-live');
    if (!target || !box.scrollTo) return;
    const left = selected
      ? target.offsetLeft - (box.clientWidth - target.offsetWidth) / 2
      : target.offsetLeft - 16;
    box.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [selected]);

  return (
    <section aria-label={t('timeline.label')}>
      <ol ref={scroller} className="case-strip scrollbar-none">
        {sorted.map((attack, i) => (
          <li key={attack.id} className="reveal" style={{ '--i': i } as CSSProperties}>
            <button
              type="button"
              data-case={attack.id}
              disabled={!visible.has(attack.id)}
              aria-current={selected === attack.id ? 'true' : undefined}
              onClick={() => onSelect(attack.id)}
              onPointerMove={spotlight}
              className={cx('case spotlight', attack.load && 'case-live')}
              style={{ '--color-accent': attack.accent } as CSSProperties}
            >
              {/* El nombre va primero en el DOM (y en el nombre accesible); el año, arriba con CSS. */}
              <span className="case-name">{t(`attacks.${attack.id}.name`)}</span>{' '}
              <span className="case-year">{attack.year}</span>{' '}
              <span className="case-meta">
                {attack.load ? t(`categories.${attack.category}`) : t('common.comingSoon')}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="mx-4 flex items-center gap-3 sm:mx-6">
        <span className="font-mono text-[0.68rem] text-muted" aria-hidden="true">
          {from}
        </span>
        <div className="relative h-6 grow">
          <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
          <div
            className="absolute top-1/2 h-px -translate-y-1/2 bg-text"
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
        <span className="font-mono text-[0.68rem] text-muted" aria-hidden="true">
          {to}
        </span>
      </div>
      <p className="sr-only" role="status">
        {t('timeline.range', { from, to })}
      </p>
    </section>
  );
}

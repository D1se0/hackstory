import { useTranslation } from 'react-i18next';
import { CATEGORIES } from '../../content/attacks/types';
import { useHubStore } from '../../store/hubStore';
import { cx } from '../../utils/cx';

const chip =
  'min-h-9 shrink-0 cursor-pointer rounded-full border px-3 font-mono text-[0.7rem] tracking-wider uppercase transition duration-300';
const on = 'border-cyan bg-cyan text-bg font-bold shadow-glow-cyan';
const off = 'border-line bg-surface/80 text-muted hover:border-cyan/60 hover:text-text';

export function Filters() {
  const { t } = useTranslation();
  const categories = useHubStore((s) => s.categories);
  const toggle = useHubStore((s) => s.toggleCategory);
  const clear = useHubStore((s) => s.clearCategories);

  return (
    <div
      role="group"
      aria-label={t('filters.label')}
      className="scrollbar-none flex gap-2 overflow-x-auto p-1"
    >
      <button
        type="button"
        aria-pressed={categories.length === 0}
        className={cx(chip, categories.length === 0 ? on : off)}
        onClick={clear}
      >
        {t('filters.all')}
      </button>
      {CATEGORIES.map((category) => {
        const active = categories.includes(category);
        return (
          <button
            key={category}
            type="button"
            aria-pressed={active}
            className={cx(chip, active ? on : off)}
            onClick={() => toggle(category)}
          >
            {t(`categories.${category}`)}
          </button>
        );
      })}
    </div>
  );
}

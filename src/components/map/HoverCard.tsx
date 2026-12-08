import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { AttackMeta } from '../../content/attacks/catalog';
import { Badge } from '../ui/Badge';
import { HOVER_CARD } from './views';

export const HoverCard = forwardRef<HTMLDivElement, { attack: AttackMeta; id: string }>(
  function HoverCard({ attack, id }, ref) {
    const { t } = useTranslation();
    return (
      <div
        ref={ref}
        id={id}
        role="tooltip"
        className="pointer-events-none absolute top-0 left-0 z-20"
        style={{ width: HOVER_CARD.width }}
      >
        <div className="glass hover-card rounded-md p-4">
          <p className="flex items-baseline justify-between gap-3">
            <span className="font-display text-base font-bold uppercase">
              {t(`attacks.${attack.id}.name`)}
            </span>
            <span className="font-mono text-sm text-cyan">{attack.year}</span>
          </p>
          <p className="mt-1 font-mono text-[0.7rem] tracking-widest text-muted uppercase">
            {t(`categories.${attack.category}`)}
          </p>
          <p className="mt-2 text-sm leading-snug text-muted">
            {t(`attacks.${attack.id}.summary`)}
          </p>
          {!attack.load && (
            <p className="mt-3">
              <Badge tone="amber">{t('common.comingSoon')}</Badge>
            </p>
          )}
        </div>
      </div>
    );
  },
);

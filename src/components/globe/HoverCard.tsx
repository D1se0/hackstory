import { forwardRef } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import type { AttackMeta } from '../../content/attacks/catalog';
import { Badge } from '../ui/Badge';
import { HOVER_CARD } from './frame';

export const HoverCard = forwardRef<HTMLDivElement, { attack: AttackMeta; id: string }>(
  function HoverCard({ attack, id }, ref) {
    const { t } = useTranslation();
    return (
      <div
        ref={ref}
        id={id}
        role="tooltip"
        className="pointer-events-none absolute top-0 left-0 z-20"
        style={{ width: HOVER_CARD.width, '--color-accent': attack.accent } as CSSProperties}
      >
        <div className="glass hover-card rounded-md p-5">
          <p className="eyebrow text-accent">
            {`${attack.year} · ${t(`categories.${attack.category}`)}`}
          </p>
          <p className="mt-2 font-display text-3xl leading-none">
            {t(`attacks.${attack.id}.name`)}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t(`attacks.${attack.id}.summary`)}
          </p>
          {!attack.load && (
            <p className="mt-3">
              <Badge tone="muted">{t('common.comingSoon')}</Badge>
            </p>
          )}
        </div>
      </div>
    );
  },
);

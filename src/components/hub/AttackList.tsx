import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import type { AttackId, AttackMeta } from '../../content/attacks/catalog';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { spotlight } from '../ui/spotlight';

interface AttackListProps {
  open: boolean;
  attacks: readonly AttackMeta[];
  onClose: () => void;
  onSelect: (id: AttackId) => void;
}

/** Alternativa accesible al mapa: los mismos casos, en una lista. */
export function AttackList({ open, attacks, onClose, onSelect }: AttackListProps) {
  const { t } = useTranslation();
  return (
    <Modal open={open} title={t('hub.openList')} onClose={onClose}>
      {attacks.length === 0 && <p>{t('filters.empty')}</p>}
      <ul className="max-h-[55dvh] overflow-y-auto p-1">
        {attacks.map((attack) => (
          <li key={attack.id} className="border-b border-line last:border-0">
            <button
              type="button"
              onClick={() => onSelect(attack.id)}
              onPointerMove={spotlight}
              className="spotlight flex w-full cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 rounded-sm px-3 py-3 text-left"
              style={{ '--color-accent': attack.accent } as CSSProperties}
            >
              <span className="font-mono text-sm text-accent">{attack.year}</span>
              <span className="grow font-display text-2xl text-text">
                {t(`attacks.${attack.id}.name`)}
              </span>
              <span className="eyebrow">{t(`categories.${attack.category}`)}</span>
              {!attack.load && <Badge tone="muted">{t('common.comingSoon')}</Badge>}
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

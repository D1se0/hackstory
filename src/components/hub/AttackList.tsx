import { useTranslation } from 'react-i18next';
import type { AttackId, AttackMeta } from '../../content/attacks/catalog';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';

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
      <ul className="max-h-[55dvh] space-y-2 overflow-y-auto p-1">
        {attacks.map((attack) => (
          <li key={attack.id}>
            <button
              type="button"
              onClick={() => onSelect(attack.id)}
              className="flex w-full cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 rounded-sm border border-line bg-bg/50 px-3 py-2.5 text-left transition hover:border-cyan"
            >
              <span className="font-mono text-sm text-cyan">{attack.year}</span>
              <span className="grow font-bold text-text">{t(`attacks.${attack.id}.name`)}</span>
              <span className="font-mono text-[0.7rem] tracking-widest uppercase">
                {t(`categories.${attack.category}`)}
              </span>
              {!attack.load && <Badge tone="amber">{t('common.comingSoon')}</Badge>}
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}

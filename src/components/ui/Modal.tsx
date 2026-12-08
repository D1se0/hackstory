import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './Button';

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Sobre <dialog> nativo: el navegador gestiona foco atrapado, Escape y retorno del foco. */
export function Modal({ open, title, onClose, children }: ModalProps) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      className="glass m-auto w-[min(34rem,calc(100vw-2rem))] rounded-lg p-7 text-text backdrop:bg-bg/80 backdrop:backdrop-blur-sm"
    >
      <h2 id={titleId} className="mb-4 text-xl font-bold text-cyan">
        {title}
      </h2>
      <div className="space-y-3 leading-relaxed text-muted">{children}</div>
      <div className="mt-6 flex justify-end">
        <Button onClick={onClose}>{t('common.close')}</Button>
      </div>
    </dialog>
  );
}

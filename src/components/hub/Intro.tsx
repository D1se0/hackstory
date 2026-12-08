import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { typedText, typingProgress } from '../../engine/typewriter';
import { cx } from '../../utils/cx';
import { prefersReducedMotion } from '../../utils/motion';
import { Button } from '../ui/Button';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useElapsed } from './useElapsed';

const lines = ['archive', 'map', 'cases', 'ready'] as const;
const slot = (index: number) => ({ start: 1100 + index * 650, duration: 560 });
const TOTAL = slot(lines.length - 1).start + 700;

export function Intro({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const [reduced] = useState(prefersReducedMotion);
  const elapsed = useElapsed(TOTAL, reduced);
  const ready = elapsed >= TOTAL;

  useEffect(() => {
    const element = dialog.current!;
    if (!element.open) element.showModal();
    skip.current?.focus();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={t('intro.label')}
      onCancel={(event) => {
        event.preventDefault();
        onDone();
      }}
      className="intro m-0 flex h-dvh max-h-none w-screen max-w-none flex-col text-text backdrop:bg-transparent"
    >
      <div className="flex items-center justify-end gap-3 p-4 sm:px-8">
        <LanguageSwitcher />
        <button
          ref={skip}
          type="button"
          onClick={onDone}
          className="min-h-11 cursor-pointer rounded-sm border border-line bg-surface/70 px-4 font-mono text-xs font-bold tracking-widest uppercase hover:border-cyan"
        >
          {t('intro.skip')}
        </button>
      </div>

      <div className="flex grow flex-col items-center justify-center px-5 pb-16 text-center">
        <svg viewBox="0 0 32 32" className="intro-logo size-24 sm:size-28" aria-hidden="true">
          <path pathLength="1" d="M16 3 27.3 9.5v13L16 29 4.7 22.5v-13Z" />
          <path pathLength="1" d="M16 8.5 22.5 12v8L16 23.5 9.5 20v-8Z" />
          <circle cx="16" cy="16" r="3.2" />
        </svg>
        <h2 className="intro-title mt-6 text-[clamp(1.6rem,5.5vw,3.5rem)] leading-tight font-black uppercase">
          {t('common.brand')}
        </h2>
        <p className="text-neon mt-2 font-display text-sm font-bold tracking-widest uppercase sm:text-lg">
          {t('intro.tagline')}
        </p>

        <ul className="mt-8 min-h-32 w-full max-w-md space-y-1.5 text-left font-mono text-sm">
          {lines.map((line, index) => {
            const progress = typingProgress(elapsed, slot(index));
            const text = t(`intro.boot.${line}`);
            return (
              <li key={line} className={cx('flex gap-2', progress === 0 && 'invisible')}>
                <span className="text-green" aria-hidden="true">
                  {'›'}
                </span>
                <span className="sr-only">{text}</span>
                <span aria-hidden="true" className="text-muted">
                  {typedText(text, progress)}
                  {progress > 0 && progress < 1 && <span className="caret" />}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-4 h-0.5 w-full max-w-md bg-line" aria-hidden="true">
          <div
            className="h-full origin-left bg-linear-to-r from-cyan to-magenta"
            style={{ transform: `scaleX(${elapsed / TOTAL})` }}
          />
        </div>

        <Button className={cx('mt-8', !ready && 'invisible')} onClick={onDone}>
          {t('intro.enter')}
        </Button>
      </div>
    </dialog>
  );
}

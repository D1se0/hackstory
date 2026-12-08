import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../utils/cx';
import { prefersReducedMotion } from '../../utils/motion';
import { Button } from '../ui/Button';
import { Headline } from '../ui/Headline';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';

/** Cuando el titular ya ha entrado, aparece el botón. */
const READY_MS = 1900;

/** Portada: el globo se enciende detrás mientras entra el titular. */
export function Intro({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(prefersReducedMotion);

  useEffect(() => {
    const element = dialog.current!;
    if (!element.open) element.showModal();
    skip.current?.focus();
    const timer = window.setTimeout(() => setReady(true), READY_MS);
    return () => {
      window.clearTimeout(timer);
      element.close();
    };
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
      <div className="flex items-center justify-between gap-3 p-4 sm:px-8 sm:py-6">
        <p className="eyebrow max-sm:invisible">{t('common.brand')}</p>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            ref={skip}
            type="button"
            onClick={onDone}
            className="min-h-11 cursor-pointer rounded-full border border-line bg-white/5 px-5 text-xs whitespace-nowrap font-medium backdrop-blur-md hover:border-white/40"
          >
            {t('intro.skip')}
          </button>
        </div>
      </div>

      <div className="flex grow flex-col items-center justify-center px-5 pb-20 text-center">
        <h2 className="max-w-[14ch] text-[clamp(3rem,10vw,9.5rem)] leading-[0.92]">
          <Headline text={t('intro.tagline')} />
        </h2>
        <p className="reveal mt-8 max-w-md text-base leading-relaxed text-muted [--i:12] sm:text-lg">
          {t('intro.lead')}
        </p>
        <Button className={cx('mt-10 !min-h-13 !px-9', !ready && 'invisible')} onClick={onDone}>
          {t('intro.enter')}
          <span aria-hidden="true">{'→'}</span>
        </Button>
      </div>
    </dialog>
  );
}

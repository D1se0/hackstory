import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { Step } from '../../engine/types';
import { Button } from '../ui/Button';
import { Icon } from './Icon';

interface InfoPanelProps {
  step: Step;
  text: (key: string) => string;
  playing: boolean;
  autoPause: boolean;
  onAutoPause: (value: boolean) => void;
  onPause: () => void;
  onClose: () => void;
}

/** Columna lateral en escritorio y hoja inferior en pantallas estrechas. */
export function InfoPanel(props: InfoPanelProps) {
  const { step, text, playing } = props;
  const { t } = useTranslation();
  const heading = useRef<HTMLHeadingElement>(null);
  const key = `steps.${step.id}`;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    heading.current?.focus();
    return () => opener?.focus();
  }, []);

  return (
    <aside
      className="cine-info attack-panel absolute inset-x-0 bottom-0 z-30 flex max-h-[75%] flex-col rounded-t-lg border border-line shadow-panel lg:inset-y-3 lg:right-3 lg:left-auto lg:max-h-none lg:w-[26rem] lg:rounded-lg"
      aria-label={t('player.info')}
    >
      <div className="flex items-start gap-3 border-b border-line p-4">
        <div className="mr-auto">
          <p className="font-mono text-xs tracking-widest text-cyan uppercase">
            {text(`${key}.title`)}
          </p>
          <h2 ref={heading} tabIndex={-1} className="mt-1 text-lg font-bold outline-none">
            {text(`${key}.heading`)}
          </h2>
        </div>
        <button
          type="button"
          className="cine-control"
          aria-label={t('info.close')}
          onClick={props.onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      <div className="space-y-4 overflow-y-auto p-4 leading-relaxed">
        {playing && (
          <div className="flex flex-wrap items-center gap-3 rounded-sm border border-amber/50 bg-amber/10 p-3 text-sm">
            <p className="mr-auto">{t('info.running')}</p>
            <Button variant="ghost" onClick={props.onPause}>
              {t('info.pause')}
            </Button>
          </div>
        )}
        <p>{text(`${key}.body`)}</p>
        {step.info?.technical && (
          <details key={step.id} className="rounded-sm border border-line p-3">
            <summary className="cursor-pointer font-mono text-xs tracking-widest text-magenta uppercase">
              {t('info.technical')}
            </summary>
            <p className="mt-2 text-sm text-muted">{text(`${key}.technical`)}</p>
          </details>
        )}
        {step.info?.defense && (
          <div className="rounded-sm border border-green/40 bg-green/10 p-3">
            <h3 className="font-mono text-xs tracking-widest text-green uppercase">
              {t('info.defense')}
            </h3>
            <p className="mt-2 text-sm">{text(`${key}.defense`)}</p>
          </div>
        )}
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={props.autoPause}
            onChange={(event) => props.onAutoPause(event.target.checked)}
          />
          {t('info.autoPause')}
        </label>
      </div>
    </aside>
  );
}

import { m } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { AttackMeta } from '../../content/attacks/catalog';
import type { AttackDetail } from '../../content/attacks/types';
import { formatNumber } from '../../utils/format';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { buttonStyles } from '../ui/buttonStyles';

interface AttackPanelProps {
  attack: AttackMeta;
  detail: AttackDetail | undefined;
  failed: boolean;
  onClose: () => void;
}

const sectionTitle = 'mb-3 font-mono text-xs font-bold tracking-[0.2em] text-cyan uppercase';

/** Textos del namespace del ataque: sus claves son dinámicas, no tipables. */
type ContentT = (key: string, options?: Record<string, unknown>) => string;
type FixedT = { getFixedT: (lng: null, ns: string) => ContentT };

export function AttackPanel({ attack, detail, failed, onClose }: AttackPanelProps) {
  const { t, i18n } = useTranslation();
  const heading = useRef<HTMLHeadingElement>(null);
  const content = (i18n as unknown as FixedT).getFixedT(null, attack.id);
  const language = i18n.language;

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [attack.id]);

  const formatted = (values: Record<string, number>) =>
    Object.fromEntries(Object.entries(values).map(([k, v]) => [k, formatNumber(v, language)]));

  return (
    <m.aside
      aria-labelledby="panel-title"
      className="attack-panel glass fixed inset-x-0 bottom-0 z-30 flex h-[55dvh] flex-col rounded-t-lg lg:absolute lg:inset-y-3 lg:right-3 lg:left-auto lg:h-auto lg:w-[25rem] lg:rounded-lg"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <header className="flex items-start gap-3 border-b border-line px-5 pt-4 pb-3">
        <div className="min-w-0 grow">
          <p className="flex flex-wrap items-center gap-2">
            <Badge tone={attack.load ? 'red' : 'muted'}>{t(`categories.${attack.category}`)}</Badge>
            <span className="font-mono text-sm text-cyan">{attack.year}</span>
            {!attack.load && <Badge tone="amber">{t('common.comingSoon')}</Badge>}
          </p>
          <h2
            ref={heading}
            id="panel-title"
            tabIndex={-1}
            className="mt-2 text-2xl font-black uppercase outline-none"
          >
            {t(`attacks.${attack.id}.name`)}
          </h2>
          <p className="font-mono text-xs text-muted">{t(`attacks.${attack.id}.place`)}</p>
        </div>
        <Button
          variant="ghost"
          className="size-11 shrink-0 !px-0 !text-lg"
          aria-label={t('panel.close')}
          onClick={onClose}
        >
          {'✕'}
        </Button>
      </header>

      {/* La zona desplazable debe poder recorrerse con teclado. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div tabIndex={0} className="grow space-y-6 overflow-y-auto overscroll-contain px-5 py-4">
        <p className="text-base leading-relaxed">{t(`attacks.${attack.id}.summary`)}</p>

        {!attack.load && <p className="leading-relaxed text-muted">{t('panel.locked')}</p>}

        {attack.load && !detail && (
          <p role="status" className="font-mono text-sm text-muted">
            {t(failed ? 'panel.error' : 'panel.loading')}
          </p>
        )}

        {detail && (
          <>
            <section>
              <h3 className={sectionTitle}>{t('panel.stats')}</h3>
              <dl className="grid grid-cols-2 gap-2">
                {detail.stats.map((stat) => (
                  <div
                    key={stat.id}
                    className="flex flex-col-reverse justify-end rounded-sm border border-line bg-bg/50 p-3"
                  >
                    <dt className="mt-1 text-xs leading-snug text-muted">
                      {content(`stats.${stat.id}.label`)}
                    </dt>
                    <dd className="font-display text-xl font-bold text-amber">
                      {content(`stats.${stat.id}.value`, formatted(stat.values))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <h3 className={sectionTitle}>{t('panel.history')}</h3>
              <div className="space-y-3 text-sm leading-relaxed text-muted">
                {detail.history.map((id) => (
                  <p key={id}>{content(`history.${id}`)}</p>
                ))}
              </div>
            </section>

            <section>
              <h3 className={sectionTitle}>{t('panel.affected')}</h3>
              <p className="mb-2 text-xs text-muted">{t('panel.affectedNote')}</p>
              <ul className="space-y-1.5 text-sm">
                {detail.affected.map((place) => (
                  <li key={place.id} className="flex items-center gap-2">
                    <span className="size-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {content(`affected.${place.id}`)}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className={sectionTitle}>{t('panel.sources')}</h3>
              <ul className="space-y-1 text-sm">
                {detail.sources.map((source) => (
                  <li key={source.id}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block py-1 text-muted underline decoration-cyan/50 underline-offset-4 hover:text-cyan"
                    >
                      {content(`sources.${source.id}`)}
                      <span className="sr-only">{` (${t('panel.newTab')})`}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </div>

      {attack.load && (
        <footer className="border-t border-line p-4">
          <Link to={`/cinematica/${attack.id}`} className={buttonStyles('primary', 'w-full')}>
            <span aria-hidden="true">{'▶'}</span>
            {t('panel.watch')}
          </Link>
        </footer>
      )}
    </m.aside>
  );
}

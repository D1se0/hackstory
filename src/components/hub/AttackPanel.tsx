import { m } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { AttackMeta } from '../../content/attacks/catalog';
import type { AttackDetail } from '../../content/attacks/types';
import { CINEMATICS } from '../../content/cinematics';
import { extendedId } from '../../content/extended';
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

const sectionTitle = 'eyebrow mb-4 !font-mono text-accent';
const turn = (i: number) => ({ '--i': i }) as CSSProperties;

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
      className="attack-panel glass fixed inset-x-0 bottom-0 z-30 flex h-[58dvh] flex-col overflow-hidden rounded-t-lg lg:absolute lg:inset-y-3 lg:right-3 lg:left-auto lg:h-auto lg:w-[26.5rem] lg:rounded-lg"
      style={{ '--color-accent': attack.accent } as CSSProperties}
      initial={{ opacity: 0, y: 60, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <header className="panel-header relative flex items-start gap-3 px-6 pt-5 pb-4">
        <span className="panel-year" aria-hidden="true">
          {attack.year}
        </span>
        <div className="min-w-0 grow">
          <p className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{t(`categories.${attack.category}`)}</Badge>
            <span className="font-mono text-sm text-muted">{attack.year}</span>
            {!attack.load && <Badge tone="muted">{t('common.comingSoon')}</Badge>}
          </p>
          <h2
            ref={heading}
            id="panel-title"
            tabIndex={-1}
            className="mt-3 text-5xl leading-none outline-none"
          >
            {t(`attacks.${attack.id}.name`)}
          </h2>
          <p className="mt-2 text-sm text-muted">{t(`attacks.${attack.id}.place`)}</p>
        </div>
        <Button
          variant="ghost"
          className="relative size-11 shrink-0 !px-0 !text-base"
          aria-label={t('panel.close')}
          onClick={onClose}
        >
          {'✕'}
        </Button>
      </header>

      {/* La zona desplazable debe poder recorrerse con teclado. */}
      <div
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="panel-body grow space-y-8 overflow-y-auto overscroll-contain px-6 py-5"
      >
        <p className="reveal font-display text-2xl leading-snug" style={turn(1)}>
          {t(`attacks.${attack.id}.summary`)}
        </p>

        {!attack.load && <p className="leading-relaxed text-muted">{t('panel.locked')}</p>}

        {attack.load && !detail && (
          <p role="status" className="font-mono text-sm text-muted">
            {t(failed ? 'panel.error' : 'panel.loading')}
          </p>
        )}

        {detail && (
          <>
            <section className="reveal" style={turn(2)}>
              <h3 className={sectionTitle}>{t('panel.stats')}</h3>
              <dl className="grid grid-cols-2 gap-x-5 gap-y-5">
                {detail.stats.map((stat) => (
                  <div
                    key={stat.id}
                    className="flex flex-col-reverse justify-end border-t border-line pt-3"
                  >
                    <dt className="mt-2 text-xs leading-snug text-muted">
                      {content(`stats.${stat.id}.label`)}
                    </dt>
                    <dd className="font-display text-3xl leading-none text-accent">
                      {content(`stats.${stat.id}.value`, formatted(stat.values))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="reveal" style={turn(3)}>
              <h3 className={sectionTitle}>{t('panel.history')}</h3>
              <div className="space-y-3 text-sm leading-relaxed text-muted">
                {detail.history.map((id) => (
                  <p key={id}>{content(`history.${id}`)}</p>
                ))}
              </div>
            </section>

            <section className="reveal" style={turn(3)}>
              <h3 className={sectionTitle}>{t('panel.affected')}</h3>
              <p className="mb-2 text-xs text-muted">{t('panel.affectedNote')}</p>
              <ul className="space-y-1.5 text-sm">
                {detail.affected.map((place) => (
                  <li key={place.id} className="flex items-center gap-2">
                    <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {content(`affected.${place.id}`)}
                  </li>
                ))}
              </ul>
            </section>

            <section className="reveal" style={turn(3)}>
              <h3 className={sectionTitle}>{t('panel.sources')}</h3>
              <ul className="space-y-1 text-sm">
                {detail.sources.map((source) => (
                  <li key={source.id}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block py-1 text-muted underline decoration-accent/50 underline-offset-4 hover:text-accent"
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
        <footer className="grid gap-2 border-t border-line p-4">
          <Link to={`/cinematica/${attack.id}`} className={buttonStyles('primary', 'w-full')}>
            <span aria-hidden="true">{'▶'}</span>
            {t('panel.watch')}
          </Link>
          {CINEMATICS[extendedId(attack.id)] && (
            <Link
              to={`/cinematica/${extendedId(attack.id)}`}
              className={buttonStyles('ghost', 'w-full')}
            >
              {t('panel.watchExtended')}
            </Link>
          )}
        </footer>
      )}
    </m.aside>
  );
}

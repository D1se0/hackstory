import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { Cinematic } from '../../engine/types';
import { Button } from '../ui/Button';
import { buttonStyles } from '../ui/buttonStyles';

interface EndScreenProps {
  cinematic: Cinematic;
  text: (key: string, values?: Record<string, number>) => string;
  exitTo: string;
  onReplay: () => void;
}

export function EndScreen({ cinematic, text, exitTo, onReplay }: EndScreenProps) {
  const { t } = useTranslation();
  const [sources, setSources] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const { ending } = cinematic;

  useEffect(() => title.current?.focus(), []);

  const turn = (i: number) => ({ '--i': i }) as CSSProperties;
  const list = (group: 'lessons' | 'protections', heading: string, color: string, i: number) => (
    <section className="glass reveal rounded-lg p-6" style={turn(i)}>
      <h3 className={`eyebrow mb-4 !font-mono ${color}`}>{heading}</h3>
      <ul className="text-sm leading-relaxed">
        {ending[group].map((id, n) => (
          <li key={id} className="flex gap-4 border-t border-line py-3">
            <span className={`font-display text-xl leading-none ${color}`} aria-hidden="true">
              {n + 1}
            </span>
            {text(`ending.${group}.${id}`)}
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="cine absolute inset-0 z-10 overflow-y-auto px-4 py-6" data-testid="ending">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 py-4">
        <h2
          ref={title}
          tabIndex={-1}
          className="reveal text-center text-5xl outline-none sm:text-7xl"
        >
          {t('ending.title')}
        </h2>
        <section>
          <h3 className="sr-only">{t('ending.impact')}</h3>
          <ul className="flex flex-col gap-3 sm:flex-row">
            {ending.stats.map((stat, i) => (
              <li
                key={stat.id}
                className="reveal flex-1 border-t border-line pt-4 text-center"
                style={turn(i + 2)}
              >
                <p className="font-display text-5xl leading-none text-accent lg:text-6xl">
                  {text(`ending.stats.${stat.id}.value`, stat.values)}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {text(`ending.stats.${stat.id}.label`, stat.values)}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-3 md:grid-cols-2">
          {list('lessons', t('ending.lessons'), 'text-accent', 6)}
          {list('protections', t('ending.protect'), 'text-green', 7)}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={onReplay}>{t('ending.replay')}</Button>
          <Link to={exitTo} className={buttonStyles('ghost')}>
            {t('ending.back')}
          </Link>
          <Button variant="ghost" aria-expanded={sources} onClick={() => setSources(!sources)}>
            {t('ending.sources')}
          </Button>
        </div>
        {sources && (
          <ul className="space-y-2 text-center text-sm">
            {ending.sources.map((source) => (
              <li key={source.id}>
                <a
                  className="text-accent underline"
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {text(`sources.${source.id}`)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

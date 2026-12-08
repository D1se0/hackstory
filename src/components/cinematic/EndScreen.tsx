import { useEffect, useRef, useState } from 'react';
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

  const list = (group: 'lessons' | 'protections', heading: string, color: string) => (
    <section className="glass rounded-md p-4">
      <h3 className={`mb-3 text-sm font-bold tracking-widest uppercase ${color}`}>{heading}</h3>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
        {ending[group].map((id) => (
          <li key={id}>{text(`ending.${group}.${id}`)}</li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className="cine absolute inset-0 z-10 overflow-y-auto px-4 py-6" data-testid="ending">
      <div className="mx-auto flex max-w-4xl flex-col gap-5">
        <h2 ref={title} tabIndex={-1} className="text-center text-2xl font-black outline-none">
          {t('ending.title')}
        </h2>
        <section>
          <h3 className="sr-only">{t('ending.impact')}</h3>
          <ul className="grid gap-3 sm:grid-cols-3">
            {ending.stats.map((stat) => (
              <li key={stat.id} className="glass rounded-md p-4 text-center">
                <p className="font-display text-3xl font-black text-amber">
                  {text(`ending.stats.${stat.id}.value`, stat.values)}
                </p>
                <p className="text-sm text-muted">
                  {text(`ending.stats.${stat.id}.label`, stat.values)}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-3 md:grid-cols-2">
          {list('lessons', t('ending.lessons'), 'text-magenta')}
          {list('protections', t('ending.protect'), 'text-green')}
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
                  className="text-cyan underline"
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

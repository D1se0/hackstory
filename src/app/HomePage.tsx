import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { buttonStyles } from '../components/ui/buttonStyles';
import { Modal } from '../components/ui/Modal';
import { Panel } from '../components/ui/Panel';
import { RadarOrnament } from '../components/ui/RadarOrnament';

const features = ['map', 'cinematic', 'defense'] as const;
const featureAccent = {
  map: 'bg-cyan',
  cinematic: 'bg-magenta',
  defense: 'bg-green',
} as const;

export function HomePage() {
  const { t } = useTranslation();
  const [noticeOpen, setNoticeOpen] = useState(false);

  return (
    <>
      <section className="grid items-center gap-10 py-10 lg:grid-cols-[1.25fr_1fr] lg:py-12">
        <div>
          <Badge tone="amber">{t('home.eyebrow')}</Badge>
          <h1 className="mt-6 font-black uppercase">
            <span className="block text-[clamp(1.25rem,3.2vw,2.25rem)] leading-tight tracking-wide">
              {t('home.titleLead')}
            </span>{' '}
            <span className="text-neon mt-2 block text-[clamp(2.25rem,7vw,4.75rem)] leading-[1.05]">
              {t('home.titleAccent')}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{t('home.subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => setNoticeOpen(true)}>{t('home.ctaNotice')}</Button>
            <Link to="/diseno" className={buttonStyles('ghost')}>
              {t('home.ctaDesign')}
            </Link>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-md">
          <RadarOrnament />
          <figcaption className="mt-3 text-center font-mono text-xs tracking-widest text-muted uppercase">
            {t('home.radarCaption')}
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="sr-only">
          {t('home.featuresHeading')}
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <li key={feature}>
              <Panel className="relative flex h-full flex-col items-start gap-3 overflow-hidden transition duration-500 ease-out-expo hover:-translate-y-1 hover:border-cyan/50">
                <span
                  className={`absolute inset-x-0 top-0 h-0.5 ${featureAccent[feature]}`}
                  aria-hidden="true"
                />
                <h3 className="text-base font-bold uppercase">
                  {t(`home.features.${feature}.title`)}
                </h3>
                <p className="grow leading-relaxed text-muted">
                  {t(`home.features.${feature}.body`)}
                </p>
                <Badge tone="muted">{t('common.comingSoon')}</Badge>
              </Panel>
            </li>
          ))}
        </ul>
      </section>

      <Modal open={noticeOpen} title={t('notice.title')} onClose={() => setNoticeOpen(false)}>
        <p>{t('notice.conceptual')}</p>
        <p>{t('notice.noExploits')}</p>
      </Modal>
    </>
  );
}

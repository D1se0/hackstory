import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { buttonStyles } from '../components/ui/buttonStyles';
import { Panel } from '../components/ui/Panel';

const ISSUES_URL = 'https://github.com/D1se0/hackstory/issues';

export default function AboutPage() {
  const { t } = useTranslation();
  const heading = 'mb-2 text-sm font-bold tracking-widest uppercase';

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 py-8 leading-relaxed">
      <h1 className="text-3xl font-black">{t('about.title')}</h1>
      <p className="text-lg">{t('about.intro')}</p>

      <section className="rounded-md border border-amber/50 bg-amber/10 p-5">
        <h2 className={`${heading} text-amber`}>{t('notice.title')}</h2>
        <p>{t('notice.conceptual')}</p>
        <p className="mt-2">{t('notice.noExploits')}</p>
        <p className="mt-2 font-semibold">{t('about.legal')}</p>
      </section>

      <Panel>
        <h2 className={`${heading} text-accent`}>{t('about.methodTitle')}</h2>
        <p>{t('about.method')}</p>
        <p className="mt-2">{t('about.report')}</p>
        <a className="mt-1 inline-block text-accent underline" href={ISSUES_URL} rel="noreferrer">
          {t('about.issues')}
        </a>
      </Panel>
      <Panel>
        <h2 className={`${heading} text-green`}>{t('about.privacyTitle')}</h2>
        <p>{t('about.privacy')}</p>
        <p className="mt-2 text-muted">{t('about.hosting')}</p>
      </Panel>
      <Panel>
        <h2 className={`${heading} text-alt`}>{t('about.accessTitle')}</h2>
        <p>{t('about.access')}</p>
      </Panel>
      <Panel>
        <h2 className={`${heading} text-muted`}>{t('about.creditsTitle')}</h2>
        <p>{t('about.map')}</p>
        <p>{t('about.fonts')}</p>
      </Panel>

      <div className="flex flex-wrap gap-3">
        <Link to="/" className={buttonStyles()}>
          {t('cinematic.back')}
        </Link>
        <Link to="/cinematica/demo" className={buttonStyles('ghost')}>
          {t('about.demo')}
        </Link>
      </div>
    </div>
  );
}

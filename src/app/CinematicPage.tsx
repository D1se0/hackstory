import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { buttonStyles } from '../components/ui/buttonStyles';
import { Logo } from '../components/ui/Logo';
import { Panel } from '../components/ui/Panel';
import { findAttack } from '../content/attacks/catalog';

/** Pantalla provisional: el reproductor llega en la Fase 2. */
export function CinematicPage() {
  const { t } = useTranslation();
  const attack = findAttack(useParams().id);

  if (!attack?.load) return <Navigate to="/" replace />;

  return (
    <div className="grid grow place-items-center py-10">
      <Panel className="flex w-full max-w-lg flex-col items-center gap-4 !p-8 text-center">
        <span className="scale-[2.2] py-3">
          <Logo />
        </span>
        <Badge tone="amber">{t('cinematic.status')}</Badge>
        <h1 className="text-3xl font-black uppercase">{t(`attacks.${attack.id}.name`)}</h1>
        <p className="leading-relaxed text-muted">{t('cinematic.body')}</p>
        <Link to={`/ataque/${attack.id}`} className={buttonStyles('primary', 'mt-2')}>
          {t('cinematic.back')}
        </Link>
      </Panel>
    </div>
  );
}

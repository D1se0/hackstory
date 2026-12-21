import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Player } from '../components/cinematic/Player';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { buttonStyles } from '../components/ui/buttonStyles';
import { Logo } from '../components/ui/Logo';
import { Panel } from '../components/ui/Panel';
import { findAttack } from '../content/attacks/catalog';
import { CINEMATICS } from '../content/cinematics';
import { baseAttackId } from '../content/extended';
import type { Cinematic } from '../engine/types';
import i18n from '../i18n';

function Loader({ id, exitTo }: { id: string; exitTo: string }) {
  const { t } = useTranslation();
  const [cinematic, setCinematic] = useState<Cinematic | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    CINEMATICS[id]!().then(
      (module) => {
        i18n.addResourceBundle('es', id, module.resources.es, true);
        i18n.addResourceBundle('en', id, module.resources.en, true);
        if (active) setCinematic(module.cinematic);
      },
      () => active && setFailed(true),
    );
    return () => {
      active = false;
    };
  }, [id, attempt]);

  if (cinematic) return <Player cinematic={cinematic} exitTo={exitTo} />;
  return (
    <div className="grid grow place-content-center justify-items-center gap-4 p-6" role="status">
      <p className="font-mono text-muted">
        {failed ? t('cinematic.failed') : t('cinematic.loading')}
      </p>
      {failed && (
        <>
          <Button
            onClick={() => {
              setFailed(false);
              setAttempt((n) => n + 1);
            }}
          >
            {t('hub.retry')}
          </Button>
          <Link to={exitTo} className={buttonStyles('ghost')}>
            {t('cinematic.back')}
          </Link>
        </>
      )}
    </div>
  );
}

export default function CinematicPage() {
  const { t } = useTranslation();
  const { id = '' } = useParams();
  const attack = findAttack(baseAttackId(id));
  const exitTo = attack ? `/ataque/${attack.id}` : '/';

  if (CINEMATICS[id]) return <Loader key={id} id={id} exitTo={exitTo} />;
  if (!attack?.load) return <Navigate to="/" replace />;

  return (
    <div className="grid grow place-items-center py-10">
      <Panel className="flex w-full max-w-lg flex-col items-center gap-4 !p-8 text-center">
        <span className="scale-[2.2] py-3">
          <Logo />
        </span>
        <Badge tone="amber">{t('cinematic.status')}</Badge>
        <h1 className="text-4xl">{t(`attacks.${attack.id}.name`)}</h1>
        <p className="text-muted">{t('cinematic.body')}</p>
        <Link to="/cinematica/demo" className={buttonStyles()}>
          {t('cinematic.demo')}
        </Link>
        <Link to={exitTo} className={buttonStyles('ghost')}>
          {t('cinematic.back')}
        </Link>
      </Panel>
    </div>
  );
}

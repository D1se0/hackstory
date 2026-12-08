import { AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AttackList } from '../components/hub/AttackList';
import { AttackPanel } from '../components/hub/AttackPanel';
import { Filters } from '../components/hub/Filters';
import { filterAttacks } from '../components/hub/filtering';
import { Intro } from '../components/hub/Intro';
import { Timeline } from '../components/hub/Timeline';
import { useAttackDetail } from '../components/hub/useAttackDetail';
import { MapView } from '../components/map/MapView';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { ATTACKS, findAttack } from '../content/attacks/catalog';
import type { AttackId } from '../content/attacks/catalog';
import { useHubStore } from '../store/hubStore';

const tool = '!min-h-9 !px-3 !text-[0.7rem]';

export function HubPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const selected = findAttack(id);
  const { detail, failed } = useAttackDetail(selected);
  const categories = useHubStore((s) => s.categories);
  const years = useHubStore((s) => s.years);
  const introOpen = useHubStore((s) => s.introOpen);
  const { closeIntro, openIntro, resetFilters } = useHubStore.getState();
  const [listOpen, setListOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  // La intro solo se muestra al entrar por la portada, no desde un enlace directo.
  const showIntro = introOpen && !id;

  const filtered = useMemo(() => filterAttacks(ATTACKS, categories, years), [categories, years]);
  // El caso abierto sigue en el mapa aunque los filtros lo excluyan.
  const onMap = useMemo(
    () => ATTACKS.filter((a) => filtered.includes(a) || a === selected),
    [filtered, selected],
  );
  const visible = useMemo(() => new Set(filtered.map((a) => a.id)), [filtered]);

  const select = useCallback(
    (attack: AttackId) => {
      setListOpen(false);
      navigate(`/ataque/${attack}`);
    },
    [navigate],
  );

  const close = useCallback(() => {
    navigate('/');
    // Devuelve el foco al marcador que abrió la ficha.
    if (id) {
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>(`[data-marker="${id}"]`)?.focus(),
      );
    }
  }, [navigate, id]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        !document.querySelector('dialog[open]')
      ) {
        close();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, close]);

  if (id && !selected) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-0 grow flex-col">
      <div className="hub-chrome flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-line px-3 py-2 sm:px-5">
        <h1 className="text-sm font-bold uppercase sm:text-base">{t('hub.title')}</h1>
        <p className="font-mono text-xs text-muted max-sm:sr-only" role="status">
          {t('hub.count', { n: filtered.length, total: ATTACKS.length })}
        </p>
        <div className="order-last w-full min-w-0 xl:order-none xl:w-auto xl:flex-1 xl:basis-0">
          <Filters />
        </div>
        <div className="ml-auto flex gap-2">
          <Button
            variant="ghost"
            className={tool}
            title={t('hub.openList')}
            onClick={() => setListOpen(true)}
          >
            <span aria-hidden="true" className="sm:hidden">
              {'☰'}
            </span>
            <span className="max-sm:sr-only">{t('hub.openList')}</span>
          </Button>
          <Button
            variant="ghost"
            className={tool}
            aria-label={t('notice.title')}
            title={t('notice.title')}
            onClick={() => setNoticeOpen(true)}
          >
            {'ⓘ'}
          </Button>
          <Button
            variant="ghost"
            className={tool}
            aria-label={t('hub.replayIntro')}
            title={t('hub.replayIntro')}
            onClick={() => {
              navigate('/');
              openIntro();
            }}
          >
            {'↻'}
          </Button>
        </div>
      </div>

      {/* La lista va antes que la ficha para que esta reciba el foco al abrirse. */}
      <AttackList
        open={listOpen}
        attacks={filtered}
        onClose={() => setListOpen(false)}
        onSelect={select}
      />

      <div className="relative min-h-0 grow">
        <MapView
          attacks={onMap}
          selected={selected}
          detail={detail}
          booting={showIntro}
          onSelect={select}
        />

        {filtered.length === 0 && !selected && (
          <div className="glass absolute top-4 left-1/2 w-max max-w-[90%] -translate-x-1/2 rounded-md px-5 py-4 text-center">
            <p className="mb-3 text-sm">{t('filters.empty')}</p>
            <Button onClick={resetFilters}>{t('filters.reset')}</Button>
          </div>
        )}

        <AnimatePresence>
          {selected && (
            <AttackPanel
              key="panel"
              attack={selected}
              detail={detail}
              failed={failed}
              onClose={close}
            />
          )}
        </AnimatePresence>
      </div>

      <Timeline visible={visible} selected={selected?.id} onSelect={select} />

      <Modal open={noticeOpen} title={t('notice.title')} onClose={() => setNoticeOpen(false)}>
        <p>{t('notice.conceptual')}</p>
        <p>{t('notice.noExploits')}</p>
      </Modal>

      {showIntro && <Intro onDone={closeIntro} />}
    </div>
  );
}

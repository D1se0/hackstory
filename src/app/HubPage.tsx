import { AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { GlobeStage } from '../components/globe/GlobeStage';
import { AttackList } from '../components/hub/AttackList';
import { AttackPanel } from '../components/hub/AttackPanel';
import { Filters } from '../components/hub/Filters';
import { filterAttacks } from '../components/hub/filtering';
import { Intro } from '../components/hub/Intro';
import { Timeline } from '../components/hub/Timeline';
import { useAttackDetail } from '../components/hub/useAttackDetail';
import { Button } from '../components/ui/Button';
import { Headline } from '../components/ui/Headline';
import { Modal } from '../components/ui/Modal';
import { ATTACKS, findAttack } from '../content/attacks/catalog';
import type { AttackId } from '../content/attacks/catalog';
import { useHubStore } from '../store/hubStore';
import { cx } from '../utils/cx';

const tool =
  'glass grid size-11 cursor-pointer place-items-center rounded-full text-base transition hover:border-white/40';

/** Mide el alto de un elemento para que el globo se encuadre en lo que queda libre. */
function useHeight() {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => setHeight(element.offsetHeight);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, []);
  return [ref, height] as const;
}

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
  const [heroRef, heroHeight] = useHeight();
  const [dockRef, dockHeight] = useHeight();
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
    <div
      className={cx('hub relative min-h-0 grow', selected && 'has-panel')}
      style={
        {
          '--color-accent': selected?.accent ?? '#ff8a5c',
          '--dock': `${dockHeight}px`,
        } as CSSProperties
      }
    >
      {/* La lista va antes que la ficha para que esta reciba el foco al abrirse. */}
      <AttackList
        open={listOpen}
        attacks={filtered}
        onClose={() => setListOpen(false)}
        onSelect={select}
      />

      <GlobeStage
        attacks={onMap}
        selected={selected}
        detail={detail}
        booting={showIntro}
        topInset={heroHeight}
        bottomInset={dockHeight}
        onSelect={select}
      />

      <div ref={heroRef} className="hub-chrome hub-hero">
        <p className="eyebrow text-muted" role="status">
          {t('hub.count', { n: filtered.length, total: ATTACKS.length })}
        </p>
        <h1 className="mt-3 text-[clamp(2.1rem,4.6vw,5rem)] leading-[0.98]">
          <Headline text={t('hub.title')} />
        </h1>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted max-lg:sr-only">
          {t('hub.lead')}
        </p>
        <div className="pointer-events-auto mt-5 flex gap-2 max-lg:mt-3">
          <Button variant="ghost" onClick={() => setListOpen(true)}>
            {t('hub.openList')}
          </Button>
          <button
            type="button"
            className={tool}
            aria-label={t('notice.title')}
            title={t('notice.title')}
            onClick={() => setNoticeOpen(true)}
          >
            <span aria-hidden="true">{'ⓘ'}</span>
          </button>
          <button
            type="button"
            className={tool}
            aria-label={t('hub.replayIntro')}
            title={t('hub.replayIntro')}
            onClick={() => {
              navigate('/');
              openIntro();
            }}
          >
            <span aria-hidden="true">{'▷'}</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 && !selected && (
        <div className="glass absolute top-1/3 left-1/2 z-10 w-max max-w-[90%] -translate-x-1/2 rounded-md px-5 py-4 text-center">
          <p className="mb-3 text-sm">{t('filters.empty')}</p>
          <Button onClick={resetFilters}>{t('filters.reset')}</Button>
        </div>
      )}

      <div ref={dockRef} className="hub-chrome hub-dock">
        <Filters />
        <Timeline visible={visible} selected={selected?.id} onSelect={select} />
      </div>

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

      <Modal open={noticeOpen} title={t('notice.title')} onClose={() => setNoticeOpen(false)}>
        <p>{t('notice.conceptual')}</p>
        <p>{t('notice.noExploits')}</p>
      </Modal>

      {showIntro && <Intro onDone={closeIntro} />}
    </div>
  );
}

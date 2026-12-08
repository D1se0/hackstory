import { domAnimation, LazyMotion, m, MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Backdrop } from '../components/ui/Backdrop';
import { Hud } from '../components/ui/Hud';
import { CINEMATICS } from '../content/cinematics';
import { cx } from '../utils/cx';
import { HubPage } from './HubPage';

// El mapa carga de entrada; el resto de pantallas, cuando se visitan.
const AboutPage = lazy(() => import('./AboutPage'));
const CinematicPage = lazy(() => import('./CinematicPage'));
const DesignPage = lazy(() => import('./DesignPage'));

export function App() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  // El mapa y sus fichas son la misma pantalla: no se remonta al abrir un caso.
  const isHub = pathname === '/' || pathname.startsWith('/ataque/');
  const screen = isHub ? 'hub' : pathname;
  // El reproductor ocupa toda la pantalla y trae su propia cabecera.
  const immersive = Boolean(CINEMATICS[pathname.replace('/cinematica/', '')]);

  const hub = <HubPage />;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Backdrop />
        <div
          className={cx(
            'flex flex-col',
            immersive ? 'h-dvh' : isHub ? 'h-dvh min-h-[34rem]' : 'min-h-dvh',
          )}
        >
          {/* Un ancla chocaría con HashRouter, así que el salto se hace moviendo el foco. */}
          <button
            type="button"
            onClick={() => document.getElementById('content')?.focus()}
            className="sr-only z-40 rounded-sm bg-accent px-4 py-2 font-bold text-bg focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
          >
            {t('common.skipToContent')}
          </button>
          {!immersive && <Hud />}
          <m.main
            key={screen}
            id="content"
            tabIndex={-1}
            className={cx(
              'flex w-full grow flex-col outline-none',
              isHub || immersive ? 'min-h-0' : 'mx-auto max-w-7xl px-4 pb-12 sm:px-8',
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense
              fallback={<p className="m-auto font-mono text-muted">{t('common.loading')}</p>}
            >
              <Routes>
                <Route path="/" element={hub} />
                <Route path="/ataque/:id" element={hub} />
                <Route path="/cinematica/:id" element={<CinematicPage />} />
                <Route path="/diseno" element={<DesignPage />} />
                <Route path="/acerca" element={<AboutPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </m.main>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

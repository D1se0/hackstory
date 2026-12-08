import { domAnimation, LazyMotion, m, MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Backdrop } from '../components/ui/Backdrop';
import { Hud } from '../components/ui/Hud';
import { DesignPage } from './DesignPage';
import { HomePage } from './HomePage';

export function App() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Backdrop />
        <div className="flex min-h-dvh flex-col">
          {/* Un ancla chocaría con HashRouter, así que el salto se hace moviendo el foco. */}
          <button
            type="button"
            onClick={() => document.getElementById('content')?.focus()}
            className="sr-only z-30 rounded-sm bg-cyan px-4 py-2 font-bold text-bg focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
          >
            {t('common.skipToContent')}
          </button>
          <Hud />
          <m.main
            key={pathname}
            id="content"
            tabIndex={-1}
            className="mx-auto w-full max-w-7xl grow px-4 pb-12 outline-none sm:px-8"
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/diseno" element={<DesignPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </m.main>
          <footer className="border-t border-line px-4 py-5 text-center font-mono text-xs text-muted">
            {t('home.footer')}
          </footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

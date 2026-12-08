import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from 'zustand';
import { createPlayerStore } from '../../engine/playerStore';
import type { Mode, PlayerStore } from '../../engine/playerStore';
import { createSound } from '../../engine/sound';
import type { Cue } from '../../engine/sound';
import { actionsOf, counterValue } from '../../engine/timeline';
import type { Action, Cinematic } from '../../engine/types';
import { typedText, typingProgress } from '../../engine/typewriter';
import { useClock } from '../../engine/useClock';
import { cx } from '../../utils/cx';
import { readStorage, writeStorage } from '../../utils/storage';
import { SceneRenderer } from '../scenes/SceneRenderer';
import { Button } from '../ui/Button';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { Logo } from '../ui/Logo';
import { Controls } from './Controls';
import { EndScreen } from './EndScreen';
import { InfoPanel } from './InfoPanel';
import { useContentText } from './useContentText';

const SOUND_KEY = 'cac.sound';
const MODE_KEY = 'cac.mode';
const AUTOPAUSE_KEY = 'cac.autopause';

function cueFor(action: Action): Cue | null {
  if (action.type === 'line') return 'key';
  if (action.type === 'packet') return 'packet';
  if (action.type === 'impact') return 'alert';
  if (action.type === 'state' && action.state === 'protected') return 'shield';
  return null;
}

/** Dispara los efectos de las acciones que el reloj acaba de cruzar. */
function useSoundCues(store: PlayerStore, cinematic: Cinematic, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const sound = createSound();
    const mood = (time: number) =>
      cinematic.steps[store.timeline.locate(time).index]!.scene.type === 'defense'
        ? 'calm'
        : 'tension';
    const initial = store.getState();
    if (initial.playing) sound.ambient(mood(initial.time));
    const unsubscribe = store.subscribe((state, previous) => {
      sound.ambient(state.playing ? mood(state.time) : null);
      if (!state.playing || state.time <= previous.time || state.time - previous.time > 0.5) return;
      const now = store.timeline.locate(state.time);
      const before = store.timeline.locate(previous.time);
      const since = before.index === now.index ? before.local : -1;
      for (const action of cinematic.steps[now.index]!.actions) {
        const cue = cueFor(action);
        if (cue && action.at > since && action.at <= now.local) sound.play(cue);
      }
    });
    return () => {
      unsubscribe();
      sound.dispose();
    };
  }, [store, cinematic, enabled]);
}

function useFullscreen(target: React.RefObject<HTMLElement | null>) {
  const supported = typeof document !== 'undefined' && document.fullscreenEnabled === true;
  const [active, setActive] = useState(false);
  useEffect(() => {
    const sync = () => setActive(document.fullscreenElement !== null);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);
  const toggle = useCallback(() => {
    if (!supported) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void target.current?.requestFullscreen();
  }, [supported, target]);
  return { active: supported ? active : null, toggle };
}

interface PlayerProps {
  cinematic: Cinematic;
  exitTo: string;
}

export function Player({ cinematic, exitTo }: PlayerProps) {
  const { t, i18n } = useTranslation();
  const text = useContentText(cinematic.id);
  const reduced = useReducedMotion() ?? false;
  const [store] = useState(() =>
    createPlayerStore(
      cinematic.steps.map((s) => s.duration),
      { mode: readStorage(MODE_KEY) === 'narrated' ? 'narrated' : 'continuous' },
    ),
  );
  const { lite } = useClock(store);
  const time = useStore(store, (s) => s.time);
  const playing = useStore(store, (s) => s.playing);
  const finished = useStore(store, (s) => s.finished);
  const mode = useStore(store, (s) => s.mode);

  const [started, setStarted] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [sound, setSound] = useState(() => readStorage(SOUND_KEY) === 'on');
  const [autoPause, setAutoPause] = useState(() => readStorage(AUTOPAUSE_KEY) === 'on');
  const root = useRef<HTMLDivElement>(null);
  const fullscreen = useFullscreen(root);
  useSoundCues(store, cinematic, sound);

  useEffect(() => writeStorage(MODE_KEY, mode), [mode]);

  const { index, local } = store.timeline.locate(time);
  const step = cinematic.steps[index]!;
  const titles = cinematic.steps.map((s) => text(`steps.${s.id}.title`));

  const toggleSound = useCallback(() => {
    setSound((on) => {
      writeStorage(SOUND_KEY, on ? 'off' : 'on');
      return !on;
    });
  }, []);
  const toggleInfo = useCallback(() => {
    if (!infoOpen && autoPause) store.getState().pause();
    setInfoOpen(!infoOpen);
  }, [infoOpen, autoPause, store]);

  const start = (selected: Mode) => {
    store.getState().setMode(selected);
    store.getState().play();
    setStarted(true);
  };

  useEffect(() => {
    if (!started) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement;
      // Los controles con foco conservan su comportamiento nativo.
      if (event.key === ' ' && target.closest('button, a, select, input, summary')) return;
      if (event.key.startsWith('Arrow') && target.closest('select, input')) return;
      const player = store.getState();
      const actions: Record<string, () => void> = {
        ' ': player.toggle,
        ArrowLeft: player.prev,
        ArrowRight: player.next,
        i: toggleInfo,
        m: toggleSound,
        f: fullscreen.toggle,
        Escape: () => setInfoOpen(false),
      };
      const action = actions[event.key];
      if (!action) return;
      event.preventDefault();
      action();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, store, toggleInfo, toggleSound, fullscreen.toggle]);

  const narration = text(`steps.${step.id}.narration`);
  const shown = reduced
    ? narration
    : typedText(
        narration,
        typingProgress(local, { start: 0.3, duration: Math.min(5, step.duration * 0.55) }),
      );
  const number = new Intl.NumberFormat(i18n.language);

  return (
    <div
      ref={root}
      className={cx('cine flex h-full min-h-0 flex-col', started && !playing && 'is-paused')}
      aria-label={t('player.region')}
      role="region"
    >
      <header className="relative z-20 flex items-center gap-3 border-b border-line bg-bg/80 px-3 py-2 sm:px-5">
        <span className="max-sm:hidden">
          <Logo />
        </span>
        <div className="mr-auto min-w-0">
          <h1 className="text-xs font-bold uppercase sm:truncate sm:text-sm sm:tracking-wider">
            {text('title')}
          </h1>
          <p className="truncate font-mono text-xs text-muted" data-testid="step-title">
            {titles[index]}
          </p>
        </div>
        {cinematic.fictional && (
          <p className="rounded-full border border-amber/60 px-3 py-1 font-mono text-[0.65rem] tracking-widest text-amber uppercase max-sm:hidden">
            {t('player.fictional')}
          </p>
        )}
        <LanguageSwitcher />
      </header>

      <div className="relative flex min-h-0 grow flex-col">
        <div
          className={cx('cine-stage grow', infoOpen && 'lg:mr-[27rem]')}
          data-testid="stage"
          data-step={step.id}
        >
          {/* Antes de empezar, el primer plano ya resuelto hace de telón de fondo. */}
          <div className={cx('absolute inset-0', !started && 'opacity-30')} aria-hidden={!started}>
            <SceneRenderer
              key={step.id}
              step={step}
              local={started ? local : step.duration}
              time={time}
              text={text}
              reduced={reduced}
              lite={lite}
            />
          </div>
          <ul className="absolute top-3 right-3 flex flex-col items-end gap-2">
            {actionsOf(step.actions, 'counter')
              .filter((c) => started && c.at <= local)
              .map((counter) => (
                <li key={counter.key} className="glass rounded-sm px-3 py-1.5 text-right">
                  <p className="font-display text-xl font-black text-amber tabular-nums">
                    {number.format(counterValue(counter, local))}
                  </p>
                  <p className="font-mono text-[0.65rem] text-muted uppercase">
                    {text(`counters.${counter.key}`)}
                  </p>
                </li>
              ))}
          </ul>
        </div>

        {/* El texto completo va a lectores de pantalla; el tecleo es solo visual. */}
        <div className={cx('relative z-10 px-4 pb-2 text-center', infoOpen && 'lg:mr-[27rem]')}>
          {started && step.note && <p className="cine-note">{text(`steps.${step.id}.note`)}</p>}
          <p className="sr-only" aria-live="polite">
            {started && narration}
          </p>
          <p
            aria-hidden="true"
            className="mx-auto min-h-[3.2em] max-w-3xl text-sm leading-relaxed sm:text-lg"
            data-testid="narration"
          >
            {started && shown}
          </p>
        </div>

        {!started && (
          <div className="absolute inset-0 z-10 grid place-items-center overflow-y-auto p-4">
            <div className="glass flex max-w-lg flex-col items-center gap-4 rounded-lg p-6 text-center sm:p-8">
              {cinematic.fictional && (
                <p className="font-mono text-xs tracking-widest text-amber uppercase">
                  {t('player.fictional')}
                </p>
              )}
              <h2 className="text-2xl font-black">{text('title')}</h2>
              <p className="text-muted">{text('subtitle')}</p>
              <p className="text-sm text-muted">{text('intro')}</p>
              <Button onClick={() => start('continuous')}>{t('player.continuous')}</Button>
              <Button variant="ghost" onClick={() => start('narrated')}>
                {t('player.narrated')}
              </Button>
              <p className="font-mono text-[0.7rem] text-muted max-sm:hidden">{t('player.keys')}</p>
            </div>
          </div>
        )}

        {finished && (
          <EndScreen
            cinematic={cinematic}
            text={text}
            exitTo={exitTo}
            onReplay={() => store.getState().play()}
          />
        )}

        {infoOpen && (
          <InfoPanel
            step={step}
            text={text}
            playing={playing}
            autoPause={autoPause}
            onAutoPause={(value) => {
              writeStorage(AUTOPAUSE_KEY, value ? 'on' : 'off');
              setAutoPause(value);
              if (value) store.getState().pause();
            }}
            onPause={() => store.getState().pause()}
            onClose={() => setInfoOpen(false)}
          />
        )}
      </div>

      {started && (
        <Controls
          store={store}
          titles={titles}
          exitTo={exitTo}
          sound={sound}
          onToggleSound={toggleSound}
          fullscreen={fullscreen.active}
          onToggleFullscreen={fullscreen.toggle}
          infoOpen={infoOpen}
          onToggleInfo={toggleInfo}
        />
      )}
    </div>
  );
}

import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useStore } from 'zustand';
import { createPlayerStore } from '../../engine/playerStore';
import type { Mode, PlayerStore } from '../../engine/playerStore';
import { createSound } from '../../engine/sound';
import { hasVoice } from '../../engine/voice';
import type { Cue } from '../../engine/sound';
import { actionsOf, counterValue, impactAt } from '../../engine/timeline';
import { findAttack } from '../../content/attacks/catalog';
import { CINEMATICS } from '../../content/cinematics';
import { baseAttackId, extendedId, isExtended } from '../../content/extended';
import type { Action, Cinematic } from '../../engine/types';
import { typingProgress } from '../../engine/typewriter';
import { useClock } from '../../engine/useClock';
import { cx } from '../../utils/cx';
import { readStorage, writeStorage } from '../../utils/storage';
import { SceneRenderer } from '../scenes/SceneRenderer';
import { Button } from '../ui/Button';
import { Headline } from '../ui/Headline';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { Logo } from '../ui/Logo';
import { Atmosphere } from './Atmosphere';
import { Controls } from './Controls';
import { EndScreen } from './EndScreen';
import { InfoPanel } from './InfoPanel';
import { Narration } from './Narration';
import { useContentText } from './useContentText';
import { useNarrationVoice } from './useNarrationVoice';

const SOUND_KEY = 'cac.sound';
const VOICE_KEY = 'cac.voice';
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
  const [voicePref, setVoicePref] = useState(() => readStorage(VOICE_KEY) !== 'off');
  const [autoPause, setAutoPause] = useState(() => readStorage(AUTOPAUSE_KEY) === 'on');
  const root = useRef<HTMLDivElement>(null);
  const fullscreen = useFullscreen(root);
  useSoundCues(store, cinematic, sound);
  const voiceAvailable = hasVoice(cinematic.id, i18n.language);
  useNarrationVoice(store, cinematic, i18n.language, voicePref && voiceAvailable);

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
  const toggleVoice = useCallback(() => {
    setVoicePref((on) => {
      writeStorage(VOICE_KEY, on ? 'off' : 'on');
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
        v: toggleVoice,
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
  }, [started, store, toggleInfo, toggleSound, toggleVoice, fullscreen.toggle]);

  const narration = text(`steps.${step.id}.narration`);
  const spoken = reduced
    ? 1
    : typingProgress(local, { start: 0.3, duration: Math.min(5, step.duration * 0.55) });
  const accent = findAttack(baseAttackId(cinematic.id))?.accent ?? '#b9a3ff';
  const number = new Intl.NumberFormat(i18n.language, { useGrouping: 'always' });

  return (
    <div
      ref={root}
      className={cx('cine flex h-full min-h-0 flex-col', started && !playing && 'is-paused')}
      style={{ '--color-accent': accent } as CSSProperties}
      aria-label={t('player.region')}
      role="region"
    >
      <header className="relative z-20 flex items-center gap-3 px-3 py-3 sm:px-6">
        <span className="max-sm:hidden">
          <Logo />
        </span>
        <h1 className="mr-auto min-w-0 text-lg leading-tight sm:truncate sm:text-2xl">
          {text('title')}
        </h1>
        {cinematic.fictional && (
          <p className="eyebrow rounded-full border border-amber/60 px-3 py-1 text-amber max-sm:hidden">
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
          data-scene={step.scene.type}
        >
          <Atmosphere
            time={time}
            local={started ? local : step.duration}
            chapter={index + 1}
            impact={started && !reduced ? impactAt(step.actions, local) : 0}
            reduced={reduced}
            lite={lite}
          />
          {/* Antes de empezar, el primer plano ya resuelto hace de telón de fondo. */}
          <div className={cx('absolute inset-0', !started && 'opacity-35')} aria-hidden={!started}>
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
          {started && (
            <div className="cine-chapter">
              <p className="eyebrow text-accent" aria-hidden="true">
                {`${String(index + 1).padStart(2, '0')} / ${cinematic.steps.length}`}
              </p>
              <p className="cine-chapter-title" data-testid="step-title">
                <Narration
                  text={titles[index]!}
                  progress={reduced ? 1 : typingProgress(local, { start: 0.1, duration: 0.9 })}
                />
              </p>
            </div>
          )}
          <ul className="cine-counters">
            {actionsOf(step.actions, 'counter')
              .filter((c) => started && c.at <= local)
              .map((counter) => (
                <li key={counter.key} className="glass rounded-md px-4 py-2 text-right">
                  <p className="font-display text-3xl leading-none text-accent tabular-nums sm:text-4xl">
                    {number.format(counterValue(counter, local))}
                  </p>
                  <p className="eyebrow mt-1 text-muted">{text(`counters.${counter.key}`)}</p>
                </li>
              ))}
          </ul>
        </div>

        {/* El texto completo va a lectores de pantalla; la entrada por palabras es visual. */}
        <div className={cx('relative z-10 px-4 pb-3 text-center', infoOpen && 'lg:mr-[27rem]')}>
          {started && step.note && <p className="cine-note">{text(`steps.${step.id}.note`)}</p>}
          <p className="sr-only" aria-live="polite">
            {started && narration}
          </p>
          <p aria-hidden="true" className="cine-subtitle" data-testid="narration">
            {started && <Narration text={narration} progress={spoken} />}
          </p>
        </div>

        {!started && (
          <div className="cine-cover absolute inset-0 z-10 overflow-y-auto">
            <div className="m-auto flex max-w-3xl flex-col items-center gap-5 p-6 text-center">
              {cinematic.fictional && <p className="eyebrow text-amber">{t('player.fictional')}</p>}
              <h2 className="text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95]">
                <Headline text={text('title')} emphasis={1} />
              </h2>
              <p className="reveal font-display text-2xl text-muted italic [--i:6]">
                {text('subtitle')}
              </p>
              <p className="reveal max-w-xl text-sm leading-relaxed text-muted [--i:8]">
                {text('intro')}
              </p>
              <div className="reveal flex flex-wrap justify-center gap-3 [--i:10]">
                <Button className="!min-h-13 !px-8" onClick={() => start('continuous')}>
                  <span aria-hidden="true">{'▶'}</span>
                  {t('player.continuous')}
                </Button>
                <Button
                  variant="ghost"
                  className="!min-h-13 !px-8"
                  onClick={() => start('narrated')}
                >
                  {t('player.narrated')}
                </Button>
              </div>
              {(isExtended(cinematic.id) || CINEMATICS[extendedId(cinematic.id)]) && (
                <Link
                  className="reveal text-sm text-muted underline decoration-accent/50 underline-offset-4 hover:text-accent [--i:11]"
                  to={`/cinematica/${
                    isExtended(cinematic.id) ? baseAttackId(cinematic.id) : extendedId(cinematic.id)
                  }`}
                >
                  {t(isExtended(cinematic.id) ? 'player.short' : 'player.extended')}
                </Link>
              )}
              <p className="eyebrow text-muted max-sm:hidden">{t('player.keys')}</p>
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
          voice={voicePref}
          voiceAvailable={voiceAvailable}
          onToggleVoice={toggleVoice}
          fullscreen={fullscreen.active}
          onToggleFullscreen={fullscreen.toggle}
          infoOpen={infoOpen}
          onToggleInfo={toggleInfo}
        />
      )}
    </div>
  );
}

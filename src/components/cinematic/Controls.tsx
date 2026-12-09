import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useStore } from 'zustand';
import { SPEEDS } from '../../engine/playerStore';
import type { Mode, PlayerStore, Speed } from '../../engine/playerStore';
import { cx } from '../../utils/cx';
import { Icon } from './Icon';

interface ControlsProps {
  store: PlayerStore;
  titles: readonly string[];
  exitTo: string;
  sound: boolean;
  onToggleSound: () => void;
  /** Voz activada y si hay una voz local para el idioma. */
  voice: boolean;
  voiceAvailable: boolean;
  onToggleVoice: () => void;
  fullscreen: boolean | null;
  onToggleFullscreen: () => void;
  infoOpen: boolean;
  onToggleInfo: () => void;
}

function formatTime(seconds: number): string {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function Controls(props: ControlsProps) {
  const { store, titles, exitTo, sound, fullscreen, infoOpen } = props;
  const { t } = useTranslation();
  const time = useStore(store, (s) => s.time);
  const playing = useStore(store, (s) => s.playing);
  const speed = useStore(store, (s) => s.speed);
  const mode = useStore(store, (s) => s.mode);
  const waiting = useStore(store, (s) => s.waiting);
  const { timeline } = store;
  const { index } = timeline.locate(time);
  const player = store.getState();
  const voiceLabel = !props.voiceAvailable
    ? t('player.voiceNone')
    : props.voice
      ? t('player.voiceOff')
      : t('player.voiceOn');
  const playLabel = playing ? t('player.pause') : waiting ? t('player.continue') : t('player.play');

  return (
    <div className="cine-dock glass relative z-20 mx-1.5 mb-1.5 rounded-lg px-2 pt-1 pb-2 sm:mx-6 sm:mb-4 sm:px-5">
      <div className="cine-scrub">
        <div className="cine-track">
          <span style={{ transform: `scaleX(${time / timeline.total})` }} />
        </div>
        <input
          type="range"
          className="cine-range"
          min={0}
          max={timeline.total}
          step={0.1}
          value={time}
          aria-label={t('player.progress')}
          aria-valuetext={t('player.position', {
            current: formatTime(time),
            total: formatTime(timeline.total),
          })}
          onChange={(event) => player.seek(Number(event.target.value))}
        />
        {timeline.starts.slice(1).map((start, i) => (
          <button
            key={start}
            type="button"
            className="cine-marker"
            style={{ left: `${(start / timeline.total) * 100}%` }}
            aria-label={t('player.stepMarker', { n: i + 2, title: titles[i + 1] })}
            title={titles[i + 1]}
            onClick={() => player.goToStep(i + 1)}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="cine-control"
          aria-label={t('player.prev')}
          onClick={player.prev}
        >
          <Icon name="prev" />
        </button>
        <button
          type="button"
          className={cx('cine-control cine-primary', waiting && 'px-4')}
          aria-label={playLabel}
          onClick={player.toggle}
        >
          <Icon name={playing ? 'pause' : 'play'} />
          {waiting && <span>{t('player.continue')}</span>}
        </button>
        <button
          type="button"
          className="cine-control"
          aria-label={t('player.next')}
          onClick={player.next}
        >
          <Icon name="next" />
        </button>
        <p className="mr-auto font-mono text-xs text-muted tabular-nums" data-testid="position">
          {formatTime(time)} / {formatTime(timeline.total)}
          <span className="ml-3 max-lg:hidden">
            {t('player.step', { n: index + 1, total: titles.length })}
          </span>
        </p>

        <button
          type="button"
          className="cine-control"
          aria-expanded={infoOpen}
          aria-label={t('player.info')}
          onClick={props.onToggleInfo}
        >
          <Icon name="info" />
          <span className="max-lg:hidden">{t('player.info')}</span>
          <span className="lg:hidden">{t('player.infoShort')}</span>
        </button>
        <select
          className="cine-control max-sm:w-0 max-sm:grow"
          aria-label={t('player.mode')}
          value={mode}
          onChange={(event) => player.setMode(event.target.value as Mode)}
        >
          <option value="continuous">{t('player.continuousShort')}</option>
          <option value="narrated">{t('player.narratedShort')}</option>
        </select>
        <select
          className="cine-control"
          aria-label={t('player.speed')}
          value={speed}
          onChange={(event) => player.setSpeed(Number(event.target.value) as Speed)}
        >
          {SPEEDS.map((value) => (
            <option key={value} value={value}>
              {`${value}×`}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="cine-control"
          aria-label={sound ? t('player.soundOff') : t('player.soundOn')}
          aria-pressed={sound}
          onClick={props.onToggleSound}
        >
          <Icon name={sound ? 'soundOn' : 'soundOff'} />
        </button>
        <button
          type="button"
          className="cine-control"
          aria-label={voiceLabel}
          aria-pressed={props.voice && props.voiceAvailable}
          disabled={!props.voiceAvailable}
          title={props.voiceAvailable ? undefined : t('player.voiceNone')}
          onClick={props.onToggleVoice}
        >
          <Icon name={props.voice && props.voiceAvailable ? 'voiceOn' : 'voiceOff'} />
        </button>
        {fullscreen !== null && (
          <button
            type="button"
            className="cine-control"
            aria-label={fullscreen ? t('player.exitFullscreen') : t('player.fullscreen')}
            onClick={props.onToggleFullscreen}
          >
            <Icon name={fullscreen ? 'exitFullscreen' : 'fullscreen'} />
          </button>
        )}
        <Link to={exitTo} className="cine-control" aria-label={t('player.exit')}>
          <Icon name="close" />
        </Link>
      </div>
    </div>
  );
}

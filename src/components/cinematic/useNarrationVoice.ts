import { useEffect } from 'react';
import type { PlayerStore } from '../../engine/playerStore';
import type { Cinematic } from '../../engine/types';
import { audioTimeFor, clipFor, clipRate, SPEECH_START, voiceUrl } from '../../engine/voice';

/** Un salto mayor que esto entre dos cambios del reloj es una búsqueda, no avance normal. */
const SEEK_JUMP = 0.6;
/** Desfase tolerado entre el audio y el reloj antes de recolocarlo. */
const DRIFT = 0.5;
/** Margen extra de espera al final del paso si el audio tarda en terminar. */
const GRACE_MS = 5000;

/**
 * Reproduce el audio de cada paso sincronizado con el reloj. Pausar, buscar y
 * cambiar la velocidad lo siguen; si el audio no termina antes del final del
 * paso, el reloj espera (`holding`).
 */
export function useNarrationVoice(
  store: PlayerStore,
  cinematic: Cinematic,
  language: string,
  enabled: boolean,
) {
  useEffect(() => {
    if (!enabled || typeof Audio === 'undefined') return;
    const base = import.meta.env.BASE_URL;
    const audio = new Audio();
    audio.preload = 'auto';
    /** Paso que tiene cargado el audio, el que ya terminó y si está sonando. */
    let loaded = -1;
    let finished = -1;
    let running = false;
    /** Si el audio está sonando ahora (no en pausa): no se fía de `audio.paused`. */
    let sounding = false;
    let deadline = 0;

    const pause = () => {
      sounding = false;
      audio.pause();
    };
    const play = () => {
      sounding = true;
      audio.play().catch(done);
    };
    const done = () => {
      running = false;
      sounding = false;
      finished = loaded;
    };
    audio.addEventListener('ended', done);
    audio.addEventListener('error', done);

    store.setHold((step) => running && step === loaded && Date.now() < deadline);

    const reset = () => {
      pause();
      running = false;
      loaded = -1;
      finished = -1;
    };

    const unsubscribe = store.subscribe((state, previous) => {
      const { index, local } = store.timeline.locate(state.time);
      if (state.time < previous.time || state.time - previous.time > SEEK_JUMP) reset();
      if (!state.playing || state.finished) {
        pause();
        return;
      }
      const step = cinematic.steps[index]!;
      const clip = clipFor(cinematic.id, language, step.id);
      if (!clip || local < SPEECH_START || finished === index) return;

      const rate = clipRate(clip.d, step.duration, state.speed);
      const arm = () => {
        deadline = Date.now() + ((clip.d - audio.currentTime) / rate) * 1000 + GRACE_MS;
      };
      if (loaded !== index) {
        audio.src = voiceUrl(base, cinematic.id, language, step.id);
        audio.playbackRate = rate;
        audio.currentTime = audioTimeFor(local, rate);
        loaded = index;
        finished = -1;
        running = true;
        arm();
        play();
        // El siguiente paso, al caché, para que no haya hueco.
        const next = cinematic.steps[index + 1];
        if (next) void fetch(voiceUrl(base, cinematic.id, language, next.id)).catch(() => {});
      } else if (running) {
        if (audio.playbackRate !== rate) audio.playbackRate = rate;
        if (!sounding) {
          arm();
          play();
        } else if (!state.holding) {
          const expected = audioTimeFor(local, rate);
          if (Math.abs(audio.currentTime - expected) > DRIFT) audio.currentTime = expected;
        }
      }
    });

    return () => {
      unsubscribe();
      audio.removeEventListener('ended', done);
      audio.removeEventListener('error', done);
      pause();
      audio.removeAttribute('src');
      store.setHold(null);
    };
  }, [store, cinematic, language, enabled]);
}

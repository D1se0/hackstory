import { useEffect, useState } from 'react';
import type { PlayerStore } from '../../engine/playerStore';
import { createNarrator, fitRate, pickVoice, SPEECH_START, speechWindow } from '../../engine/voice';
import type { Cinematic } from '../../engine/types';

/** Retraso antes de hablar: al arrastrar el control de progreso no se atropellan voces. */
const DEBOUNCE_MS = 250;
/** Un salto mayor que esto entre dos cambios del reloj es una búsqueda, no avance normal. */
const SEEK_JUMP = 0.6;

const synth = () => (typeof window !== 'undefined' ? (window.speechSynthesis ?? null) : null);

/** La voz local para el idioma, o `null` (sin voces, o solo en línea). */
export function useSpeechVoice(language: string): SpeechSynthesisVoice | null {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  useEffect(() => {
    const speech = synth();
    if (!speech) return;
    const update = () =>
      setVoice(
        pickVoice(speech.getVoices(), language, navigator.languages ?? [navigator.language]),
      );
    update();
    speech.addEventListener?.('voiceschanged', update);
    return () => speech.removeEventListener?.('voiceschanged', update);
  }, [language]);
  return voice;
}

/**
 * Dice en voz alta la narración de cada paso. Si no termina antes del final del
 * paso, el reloj espera (`holding`); pausar y buscar cortan la voz.
 */
export function useNarrationVoice(
  store: PlayerStore,
  cinematic: Cinematic,
  text: (key: string) => string,
  voice: SpeechSynthesisVoice | null,
) {
  useEffect(() => {
    const speech = synth();
    if (!voice || !speech) return;
    const narrator = createNarrator(speech, (value) => new SpeechSynthesisUtterance(value));
    let timer: ReturnType<typeof setTimeout> | null = null;
    let startedAt = 0;
    let budget = 0;
    /** Paso cuya voz está a punto de empezar (en espera del retraso). */
    let scheduled = -1;

    // También se espera si la voz aún no ha arrancado: una búsqueda cerca del final del paso
    // no debe dejar pasar el paso sin narrarlo.
    store.setHold(
      (step) => scheduled === step || (narrator.pending(step) && Date.now() - startedAt < budget),
    );

    const speak = () => {
      timer = null;
      scheduled = -1;
      const { time, playing, speed } = store.getState();
      const { index, local } = store.timeline.locate(time);
      if (!playing || local < SPEECH_START || narrator.isSpeaking() || narrator.finished(index)) {
        return;
      }
      const step = cinematic.steps[index]!;
      const narration = text(`steps.${step.id}.narration`);
      const rate = fitRate(narration, speechWindow(step.duration, speed)) * Math.min(speed, 1.5);
      narrator.speak({ step: index, text: narration, voice, rate });
      startedAt = Date.now();
      // Si el navegador nunca avisa del final, no se deja el reloj parado para siempre.
      budget = (narration.length / (14 * rate)) * 1000 * 1.5 + 4000;
    };

    const unsubscribe = store.subscribe((state, previous) => {
      const { index, local } = store.timeline.locate(state.time);
      const jumped = state.time < previous.time || state.time - previous.time > SEEK_JUMP;
      if (jumped) {
        narrator.forget();
        if (timer) clearTimeout(timer);
        timer = null;
        scheduled = -1;
      }
      if (!state.playing || state.finished) {
        narrator.stop();
        if (timer) clearTimeout(timer);
        timer = null;
        scheduled = -1;
        return;
      }
      const needed = local >= SPEECH_START && !narrator.isSpeaking() && !narrator.finished(index);
      if (needed && !timer) {
        scheduled = index;
        timer = setTimeout(speak, DEBOUNCE_MS);
      }
    });

    return () => {
      unsubscribe();
      if (timer) clearTimeout(timer);
      narrator.forget();
      store.setHold(null);
    };
  }, [store, cinematic, text, voice]);
}

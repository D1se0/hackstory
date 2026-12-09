/**
 * Narración con la voz del navegador (Web Speech). Solo se usan voces instaladas
 * en el equipo (`localService`): las voces en línea mandan el texto a un tercero.
 */
export interface VoiceLike {
  name: string;
  lang: string;
  localService: boolean;
  default?: boolean;
}

const normalize = (lang: string) => lang.toLowerCase().replace('_', '-');

/** La mejor voz local para el idioma, o `null` si no hay ninguna. */
export function pickVoice<T extends VoiceLike>(
  voices: readonly T[],
  language: string,
  browserLanguages: readonly string[] = [],
): T | null {
  const wanted = normalize(language);
  const regions = browserLanguages.map(normalize);
  const score = (v: T) =>
    (regions.includes(normalize(v.lang)) ? 4 : 0) +
    (v.default ? 2 : 0) +
    (/natural|premium|enhanced|neural/i.test(v.name) ? 1 : 0);
  const local = voices.filter((v) => v.localService && normalize(v.lang).split('-')[0] === wanted);
  return local.sort((a, b) => score(b) - score(a))[0] ?? null;
}

/** Caracteres por segundo de una voz a velocidad 1 (estimación media). */
const CHARS_PER_SECOND = 14;
export const MIN_RATE = 0.85;
export const MAX_RATE = 1.4;

/** Velocidad de voz para que un texto quepa en `seconds`, dentro de lo natural. */
export function fitRate(text: string, seconds: number): number {
  const needed = text.length / CHARS_PER_SECOND;
  return Math.min(MAX_RATE, Math.max(MIN_RATE, needed / Math.max(1, seconds)));
}

/** Segundos del paso (a velocidad del reproductor 1×) hasta empezar a hablar. */
export const SPEECH_START = 0.3;
/** Colchón al final del paso. */
const SPEECH_TAIL = 0.6;

/** Segundos reales disponibles para narrar un paso a la velocidad del reproductor. */
export function speechWindow(stepDuration: number, speed: number): number {
  return Math.max(1, (stepDuration - SPEECH_START - SPEECH_TAIL) / speed);
}

interface Synth<U> {
  speak: (utterance: U) => void;
  cancel: () => void;
}

export interface UtteranceLike {
  voice: unknown;
  lang: string;
  rate: number;
  onend: ((event: SpeechSynthesisEvent) => unknown) | null;
  onerror: ((event: SpeechSynthesisErrorEvent) => unknown) | null;
  onboundary: ((event: SpeechSynthesisEvent) => unknown) | null;
}

export interface Job<V> {
  step: number;
  text: string;
  voice: V;
  rate: number;
}

/**
 * Locutor de un paso cada vez. Recuerda hasta dónde llegó para retomar tras una
 * pausa sin repetir la frase entera cuando el navegador informa de las palabras.
 */
export function createNarrator<U extends UtteranceLike, V extends { lang: string }>(
  synth: Synth<U> | null,
  create: (text: string) => U,
) {
  let current: { step: number; text: string; offset: number; done: boolean } | null = null;
  let speaking = false;
  let token = 0;

  return {
    speak(job: Job<V>) {
      if (!synth) return;
      const sameStep = current?.step === job.step && current.text === job.text;
      const base = sameStep ? current!.offset : 0;
      current = { step: job.step, text: job.text, offset: base, done: false };
      const mine = ++token;
      synth.cancel();
      const utterance = create(job.text.slice(base));
      utterance.voice = job.voice;
      utterance.lang = job.voice.lang;
      utterance.rate = job.rate;
      const finish = () => {
        if (mine !== token || !current) return;
        speaking = false;
        current.done = true;
      };
      utterance.onend = finish;
      utterance.onerror = finish;
      utterance.onboundary = (event) => {
        if (mine === token && current) current.offset = base + event.charIndex;
      };
      speaking = true;
      synth.speak(utterance);
    },
    /** Corta la voz y conserva el punto por el que iba. */
    stop() {
      token++;
      speaking = false;
      synth?.cancel();
    },
    /** Corta la voz y olvida el paso (tras buscar otro punto). */
    forget() {
      this.stop();
      current = null;
    },
    isSpeaking: () => speaking,
    /** ¿Falta por decir algo de este paso? */
    pending: (step: number) => current?.step === step && !current.done,
    finished: (step: number) => current?.step === step && current.done,
  };
}

export type Narrator = ReturnType<typeof createNarrator>;

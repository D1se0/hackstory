/**
 * Narración con voz: un audio por paso e idioma, generado con `scripts/generar-voces.mjs`
 * (Piper, voces neuronales locales). `content/voices.json` recoge duración y huella del texto.
 */
import manifest from '../content/voices.json';

export interface Clip {
  /** Duración en segundos. */
  d: number;
  /** Huella de (voz + texto): sirve para detectar audios desfasados del texto. */
  h: string;
}

type Manifest = {
  voices: Record<string, string>;
  clips: Record<string, Record<string, Record<string, Clip>>>;
};
const data = manifest as Manifest;

export function clipFor(cinematicId: string, language: string, stepId: string): Clip | undefined {
  return data.clips[cinematicId]?.[language]?.[stepId];
}

/** ¿Tiene esta cinemática narración con voz en este idioma? */
export function hasVoice(cinematicId: string, language: string): boolean {
  return Object.keys(data.clips[cinematicId]?.[language] ?? {}).length > 0;
}

export function voiceUrl(base: string, cinematicId: string, language: string, stepId: string) {
  return `${base}voces/${cinematicId}/${language}/${stepId}.mp3`;
}

/** Segundos del paso hasta empezar a hablar (como el subtítulo). */
export const SPEECH_START = 0.3;
/** Colchón al final del paso. */
const TAIL = 0.6;
export const MAX_FIT = 1.25;

/**
 * Velocidad de reproducción del audio: 1 si cabe en el paso; algo más rápida si
 * no (hasta `MAX_FIT`), siempre multiplicada por la velocidad del reproductor.
 */
export function clipRate(clipSeconds: number, stepSeconds: number, speed: number): number {
  const window = Math.max(1, stepSeconds - SPEECH_START - TAIL);
  const fit = Math.min(MAX_FIT, Math.max(1, clipSeconds / window));
  return Math.min(4, Math.max(0.25, fit * speed));
}

/** Punto del audio que corresponde al segundo `local` del paso. */
export function audioTimeFor(local: number, rate: number): number {
  return Math.max(0, (local - SPEECH_START) * rate);
}

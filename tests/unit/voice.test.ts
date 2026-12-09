import { describe, expect, it } from 'vitest';
import { createPlayerStore } from '../../src/engine/playerStore';
import {
  createNarrator,
  fitRate,
  MAX_RATE,
  MIN_RATE,
  pickVoice,
  speechWindow,
} from '../../src/engine/voice';
import type { UtteranceLike } from '../../src/engine/voice';

const voice = (name: string, lang: string, localService = true, isDefault = false) => ({
  name,
  lang,
  localService,
  default: isDefault,
});

describe('elección de voz', () => {
  it('solo usa voces locales del idioma', () => {
    const voices = [voice('Online', 'es-ES', false), voice('Local EN', 'en-US')];
    expect(pickVoice(voices, 'es')).toBeNull();
    expect(pickVoice(voices, 'en')?.name).toBe('Local EN');
  });

  it('prefiere la región del navegador y luego la predeterminada', () => {
    const voices = [
      voice('Mexico', 'es_MX'),
      voice('España', 'es-ES'),
      voice('Otra', 'es-AR', true, true),
    ];
    expect(pickVoice(voices, 'es', ['es-ES'])?.name).toBe('España');
    expect(pickVoice(voices, 'es', ['fr-FR'])?.name).toBe('Otra');
  });
});

describe('velocidad de la voz', () => {
  it('se acelera si el texto no cabe y nunca sale de lo natural', () => {
    const text = 'x'.repeat(140); // 10 s a velocidad 1
    expect(fitRate(text, 20)).toBe(MIN_RATE);
    expect(fitRate(text, 8)).toBeCloseTo(1.25, 2);
    expect(fitRate(text, 2)).toBe(MAX_RATE);
  });

  it('la ventana se acorta al subir la velocidad del reproductor', () => {
    expect(speechWindow(12, 2)).toBeLessThan(speechWindow(12, 1));
    expect(speechWindow(1, 1)).toBe(1);
  });
});

class FakeUtterance implements Partial<UtteranceLike> {
  voice: unknown = null;
  lang = '';
  rate = 1;
  onend: UtteranceLike['onend'] = null;
  onerror: UtteranceLike['onerror'] = null;
  onboundary: UtteranceLike['onboundary'] = null;
  constructor(public text: string) {}
}

function setup() {
  const spoken: FakeUtterance[] = [];
  let cancels = 0;
  const synth = {
    speak: (u: FakeUtterance) => spoken.push(u),
    cancel: () => cancels++,
  };
  const narrator = createNarrator(
    synth as never,
    (text) => new FakeUtterance(text) as unknown as UtteranceLike,
  );
  const job = {
    step: 2,
    text: 'Hola mundo, esto es una prueba',
    voice: { lang: 'es-ES' },
    rate: 1.1,
  };
  return { narrator, spoken, cancels: () => cancels, job };
}

describe('locutor', () => {
  it('habla con la voz y velocidad pedidas y avisa al terminar', () => {
    const { narrator, spoken, job } = setup();
    narrator.speak(job);
    expect(spoken[0]).toMatchObject({ text: job.text, lang: 'es-ES', rate: 1.1 });
    expect(narrator.isSpeaking()).toBe(true);
    expect(narrator.pending(2)).toBe(true);
    spoken[0]!.onend!({} as never);
    expect(narrator.isSpeaking()).toBe(false);
    expect(narrator.finished(2)).toBe(true);
    expect(narrator.pending(2)).toBe(false);
  });

  it('tras una pausa retoma desde la última palabra dicha', () => {
    const { narrator, spoken, job } = setup();
    narrator.speak(job);
    spoken[0]!.onboundary!({ charIndex: 5 } as never);
    narrator.stop();
    expect(narrator.pending(2)).toBe(true);
    narrator.speak(job);
    expect(spoken[1]!.text).toBe(job.text.slice(5));
  });

  it('al buscar otro punto lo olvida todo y empieza desde el principio', () => {
    const { narrator, spoken, job } = setup();
    narrator.speak(job);
    spoken[0]!.onboundary!({ charIndex: 5 } as never);
    narrator.forget();
    expect(narrator.pending(2)).toBe(false);
    narrator.speak(job);
    expect(spoken[1]!.text).toBe(job.text);
  });

  it('ignora el final de una voz que ya se cortó', () => {
    const { narrator, spoken, job } = setup();
    narrator.speak(job);
    narrator.stop();
    spoken[0]!.onend!({} as never);
    expect(narrator.pending(2)).toBe(true);
  });
});

describe('reloj con la voz', () => {
  it('espera al final del paso mientras la voz siga hablando', () => {
    const store = createPlayerStore([10, 10]);
    let busy = true;
    store.setHold(() => busy);
    store.getState().play();
    for (let i = 0; i < 50; i++) store.getState().tick(0.25);
    expect(store.getState().holding).toBe(true);
    expect(store.timeline.locate(store.getState().time).index).toBe(0);

    busy = false;
    store.getState().tick(0.25);
    store.getState().tick(0.25);
    expect(store.getState().holding).toBe(false);
    expect(store.timeline.locate(store.getState().time).index).toBe(1);
  });

  it('buscar suelta la espera', () => {
    const store = createPlayerStore([10, 10]);
    store.setHold(() => true);
    store.getState().play();
    for (let i = 0; i < 50; i++) store.getState().tick(0.25);
    store.getState().seek(3);
    expect(store.getState().holding).toBe(false);
  });
});

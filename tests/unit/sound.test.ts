import { afterEach, describe, expect, it, vi } from 'vitest';
import { createSound } from '../../src/engine/sound';

/** Contexto de audio falso: cuenta osciladores en marcha y cierres. */
function fakeAudio() {
  const log = { started: 0, stopped: 0, closed: 0 };
  const param = {
    setValueAtTime() {},
    exponentialRampToValueAtTime() {},
    setTargetAtTime() {},
    cancelScheduledValues() {},
  };
  class FakeContext {
    currentTime = 0;
    destination = {};
    resume = () => Promise.resolve();
    close = () => {
      log.closed++;
      return Promise.resolve();
    };
    createGain = () => ({ gain: param, connect: (to: unknown) => to });
    createOscillator = () => ({
      type: 'sine',
      frequency: param,
      connect: (to: unknown) => to,
      start: () => void log.started++,
      stop: () => void log.stopped++,
    });
  }
  vi.stubGlobal('AudioContext', FakeContext);
  return log;
}

afterEach(() => vi.unstubAllGlobals());

describe('sonido', () => {
  it('no crea el contexto de audio hasta que se pide un sonido', () => {
    const log = fakeAudio();
    createSound().dispose();
    expect(log).toEqual({ started: 0, stopped: 0, closed: 0 });
  });

  it('el ambiente no se duplica, cambia de acorde y se apaga entero', () => {
    const log = fakeAudio();
    const sound = createSound();
    sound.ambient('tension');
    sound.ambient('tension');
    expect(log.started).toBe(3);
    sound.ambient('calm');
    expect(log).toMatchObject({ started: 6, stopped: 3 });
    sound.ambient(null);
    expect(log.stopped).toBe(6);
    sound.dispose();
    expect(log.closed).toBe(1);
  });

  it('sin soporte de audio no falla', () => {
    vi.stubGlobal('AudioContext', undefined);
    const sound = createSound();
    expect(() => {
      sound.play('alert');
      sound.ambient('calm');
      sound.dispose();
    }).not.toThrow();
  });
});

/** Efectos sintetizados con Web Audio: sin archivos y solo si el usuario los activa. */
export type Cue = 'key' | 'packet' | 'alert' | 'shield';

const CUES: Record<Cue, { from: number; to: number; seconds: number; type: OscillatorType }> = {
  key: { from: 1400, to: 900, seconds: 0.04, type: 'square' },
  packet: { from: 420, to: 760, seconds: 0.12, type: 'sine' },
  alert: { from: 220, to: 110, seconds: 0.35, type: 'sawtooth' },
  shield: { from: 520, to: 1040, seconds: 0.25, type: 'triangle' },
};

export function createSound() {
  let context: AudioContext | null = null;
  return {
    play(cue: Cue) {
      if (typeof AudioContext === 'undefined') return;
      context ??= new AudioContext();
      void context.resume();
      const { from, to, seconds, type } = CUES[cue];
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(from, now);
      oscillator.frequency.exponentialRampToValueAtTime(to, now + seconds);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + seconds);
    },
    dispose() {
      void context?.close();
      context = null;
    },
  };
}

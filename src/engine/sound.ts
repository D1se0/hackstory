/** Efectos sintetizados con Web Audio: sin archivos y solo si el usuario los activa. */
export type Cue = 'key' | 'packet' | 'alert' | 'shield';

const CUES: Record<Cue, { from: number; to: number; seconds: number; type: OscillatorType }> = {
  key: { from: 1400, to: 900, seconds: 0.04, type: 'square' },
  packet: { from: 420, to: 760, seconds: 0.12, type: 'sine' },
  alert: { from: 220, to: 110, seconds: 0.35, type: 'sawtooth' },
  shield: { from: 520, to: 1040, seconds: 0.25, type: 'triangle' },
};

export type Mood = 'tension' | 'calm';

/** Acordes del fondo: grave y disonante durante el ataque, abierto en la defensa. */
const CHORDS: Record<Mood, readonly number[]> = {
  tension: [55, 82.5, 116.5],
  calm: [110, 165, 220],
};

export function createSound() {
  let context: AudioContext | null = null;
  let ambient: { mood: Mood; stop: () => void } | null = null;

  const open = () => {
    if (typeof AudioContext === 'undefined') return null;
    context ??= new AudioContext();
    void context.resume();
    return context;
  };

  const silence = () => {
    ambient?.stop();
    ambient = null;
  };

  return {
    /** Fondo continuo mientras se reproduce; `null` lo apaga. */
    ambient(mood: Mood | null) {
      if (mood === (ambient?.mood ?? null)) return;
      silence();
      const audio = mood && open();
      if (!mood || !audio) return;
      const now = audio.currentTime;
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.018, now + 1.5);
      gain.connect(audio.destination);
      const voices = CHORDS[mood].map((frequency) => {
        const oscillator = audio.createOscillator();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, now);
        oscillator.connect(gain);
        oscillator.start(now);
        return oscillator;
      });
      ambient = {
        mood,
        stop() {
          const end = audio.currentTime + 0.25;
          gain.gain.cancelScheduledValues(audio.currentTime);
          gain.gain.setTargetAtTime(0.0001, audio.currentTime, 0.06);
          for (const voice of voices) voice.stop(end);
        },
      };
    },
    play(cue: Cue) {
      if (!open() || !context) return;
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
      silence();
      void context?.close();
      context = null;
    },
  };
}

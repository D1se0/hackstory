import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';

export type Tone = 'accent' | 'alt' | 'amber' | 'red' | 'green' | 'muted';

const tones: Record<Tone, string> = {
  accent: 'text-accent border-accent/40 bg-accent/10',
  alt: 'text-alt border-alt/40 bg-alt/10',
  amber: 'text-amber border-amber/40 bg-amber/10',
  red: 'text-red border-red/40 bg-red/10',
  green: 'text-green border-green/40 bg-green/10',
  muted: 'text-muted border-line bg-surface/60',
};

export function Badge({ tone = 'accent', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[0.68rem] tracking-[0.18em] uppercase',
        tones[tone],
      )}
    >
      <span className="status-dot size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

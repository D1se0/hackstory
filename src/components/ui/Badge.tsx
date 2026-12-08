import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';

export type Tone = 'cyan' | 'magenta' | 'amber' | 'red' | 'green' | 'muted';

const tones: Record<Tone, string> = {
  cyan: 'text-cyan border-cyan/40 bg-cyan/10',
  magenta: 'text-magenta border-magenta/40 bg-magenta/10',
  amber: 'text-amber border-amber/40 bg-amber/10',
  red: 'text-red border-red/40 bg-red/10',
  green: 'text-green border-green/40 bg-green/10',
  muted: 'text-muted border-line bg-surface/60',
};

export function Badge({ tone = 'cyan', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs tracking-widest uppercase',
        tones[tone],
      )}
    >
      <span className="status-dot size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

import { cx } from '../../utils/cx';

export type ButtonVariant = 'primary' | 'ghost';

const base =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border px-5 py-2.5 font-mono text-sm font-semibold tracking-wide uppercase transition duration-300 ease-out-expo disabled:cursor-not-allowed disabled:opacity-40';

const variants: Record<ButtonVariant, string> = {
  primary:
    'border-cyan bg-cyan text-bg enabled:hover:-translate-y-0.5 enabled:hover:shadow-glow-cyan [a&]:hover:-translate-y-0.5 [a&]:hover:shadow-glow-cyan',
  ghost:
    'border-line bg-surface/60 text-text enabled:hover:border-magenta enabled:hover:shadow-glow-magenta [a&]:hover:border-magenta [a&]:hover:shadow-glow-magenta',
};

/** Compartido por botones y enlaces con aspecto de botón. */
export function buttonStyles(variant: ButtonVariant = 'primary', className?: string): string {
  return cx(base, variants[variant], className);
}

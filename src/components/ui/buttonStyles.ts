import { cx } from '../../utils/cx';

export type ButtonVariant = 'primary' | 'ghost';

const base =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium tracking-tight transition duration-500 ease-out-expo disabled:cursor-not-allowed disabled:opacity-40';

const variants: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-accent text-bg enabled:hover:-translate-y-0.5 enabled:hover:shadow-lift [a&]:hover:-translate-y-0.5 [a&]:hover:shadow-lift',
  ghost:
    'border-line bg-white/5 text-text backdrop-blur-md enabled:hover:border-white/40 enabled:hover:bg-white/10 [a&]:hover:border-white/40 [a&]:hover:bg-white/10',
};

/** Compartido por botones y enlaces con aspecto de botón. */
export function buttonStyles(variant: ButtonVariant = 'primary', className?: string): string {
  return cx(base, variants[variant], className);
}

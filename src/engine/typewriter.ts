/**
 * Tecleo como función pura del tiempo. El avance es una fracción del texto, no un
 * número de caracteres: al cambiar de idioma a mitad, se conserva la posición.
 */
export interface TypeSlot {
  start: number;
  duration: number;
}

export function typingProgress(elapsed: number, { start, duration }: TypeSlot): number {
  const p = Math.min(1, Math.max(0, (elapsed - start) / duration));
  if (p === 0 || p === 1) return p;
  // Ritmo irregular pero siempre creciente (la derivada de esta curva es positiva).
  return p + 0.035 * Math.sin(p * Math.PI * 8);
}

export function typedText(text: string, progress: number): string {
  const chars = Array.from(text);
  return chars.slice(0, Math.round(progress * chars.length)).join('');
}

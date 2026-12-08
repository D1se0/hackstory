import { useSyncExternalStore } from 'react';

const QUERY = '(max-width: 639px) and (orientation: portrait)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia?.(QUERY);
  media?.addEventListener('change', onChange);
  return () => media?.removeEventListener('change', onChange);
}

/** Móvil en vertical: la red local se dibuja girada, de arriba abajo. */
export function useNarrow(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia?.(QUERY).matches ?? false);
}

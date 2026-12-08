import { readStorage, writeStorage } from '../utils/storage';

export const LANGUAGES = ['es', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'es';
export const STORAGE_KEY = 'cac.language';

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.includes(value as Language);
}

/** Orden: preferencia guardada → idiomas del navegador → español. */
export function detectLanguage(
  stored: string | null,
  browserLanguages: readonly string[],
): Language {
  if (isLanguage(stored)) return stored;
  for (const tag of browserLanguages) {
    const primary = tag.toLowerCase().split('-')[0];
    if (isLanguage(primary)) return primary;
  }
  return DEFAULT_LANGUAGE;
}

export function readStoredLanguage(): string | null {
  return readStorage(STORAGE_KEY);
}

export function storeLanguage(language: Language): void {
  writeStorage(STORAGE_KEY, language);
}

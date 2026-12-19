import i18n from 'i18next';
import { flushSync } from 'react-dom';
import { initReactI18next } from 'react-i18next';
import { prefersReducedMotion } from '../utils/motion';
import { DEFAULT_LANGUAGE, detectLanguage, readStoredLanguage, storeLanguage } from './language';
import type { Language } from './language';
import { en } from './locales/en';
import { es } from './locales/es';

function setMeta(selector: string, content: string): void {
  document.querySelector(selector)?.setAttribute('content', content);
}

function applyDocumentMetadata(language: string): void {
  document.documentElement.lang = language;
  document.title = i18n.t('meta.title');
  setMeta('meta[name="description"]', i18n.t('meta.description'));
  setMeta('meta[property="og:title"]', i18n.t('meta.title'));
  setMeta('meta[property="og:description"]', i18n.t('meta.description'));
  setMeta('meta[property="og:locale"]', i18n.t('meta.ogLocale'));
}

i18n.on('languageChanged', applyDocumentMetadata);

void i18n.use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  lng: detectLanguage(readStoredLanguage(), window.navigator.languages),
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false },
  initAsync: false,
});

/** Separador de millar también en cifras de cuatro dígitos (en español, «5.500»). */
i18n.services.formatter?.add('number', (value, lng, options) =>
  new Intl.NumberFormat(lng, { ...options, useGrouping: 'always' }).format(Number(value)),
);

/**
 * Cambia el idioma en caliente. No remonta ningún componente (el estado se conserva);
 * la suavidad la aporta la View Transitions API cuando el navegador la soporta.
 */
export function setLanguage(language: Language): void {
  storeLanguage(language);
  const apply = () => void i18n.changeLanguage(language);
  if (!document.startViewTransition || prefersReducedMotion()) {
    apply();
    return;
  }
  document.startViewTransition(() => flushSync(apply));
}

export default i18n;

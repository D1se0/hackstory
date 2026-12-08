import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

interface FixedT {
  getFixedT: (lng: string, ns: string) => (key: string, options?: object) => string;
}

/** Traductor del namespace de un contenido cargado bajo demanda. */
export function useContentText(namespace: string) {
  const { i18n } = useTranslation();
  const { language } = i18n;
  return useCallback(
    // `language` en las dependencias: al cambiar de idioma se vuelve a traducir.
    (key: string, values?: Record<string, number>) =>
      (i18n as unknown as FixedT).getFixedT(language, namespace)(key, values),
    [i18n, language, namespace],
  );
}

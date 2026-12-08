import { useTranslation } from 'react-i18next';
import { setLanguage } from '../../i18n';
import { LANGUAGES } from '../../i18n/language';
import { cx } from '../../utils/cx';

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className="flex rounded-full border border-line bg-surface/70 p-1"
    >
      {LANGUAGES.map((language) => {
        const active = i18n.resolvedLanguage === language;
        return (
          <button
            key={language}
            type="button"
            lang={language}
            aria-pressed={active}
            // El nombre accesible empieza por el texto visible (WCAG 2.5.3).
            aria-label={`${language.toUpperCase()} — ${t(`language.${language}`)}`}
            onClick={() => setLanguage(language)}
            className={cx(
              'min-h-9 min-w-11 cursor-pointer rounded-full px-3 font-mono text-xs font-bold uppercase transition duration-300',
              active ? 'bg-cyan text-bg shadow-glow-cyan' : 'text-muted hover:text-text',
            )}
          >
            {language}
          </button>
        );
      })}
    </div>
  );
}

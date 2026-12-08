import { describe, expect, it, vi } from 'vitest';
import i18n, { setLanguage } from '../../src/i18n';
import { detectLanguage, STORAGE_KEY } from '../../src/i18n/language';
import { en } from '../../src/i18n/locales/en';
import { es } from '../../src/i18n/locales/es';

function flatten(node: object, prefix = ''): Map<string, unknown> {
  const out = new Map<string, unknown>();
  for (const [key, value] of Object.entries(node)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object') {
      for (const [k, v] of flatten(value, path)) out.set(k, v);
    } else {
      out.set(path, value);
    }
  }
  return out;
}

const placeholders = (text: unknown) =>
  String(text)
    .match(/{{[^}]+}}/g)
    ?.sort() ?? [];

/** Claves cuyo texto es legítimamente idéntico en ambos idiomas. */
const SAME_IN_BOTH = new Set(['common.brand', 'design.states.vulnerable']);

describe('paridad ES/EN', () => {
  const spanish = flatten(es);
  const english = flatten(en);

  it('tienen exactamente las mismas claves', () => {
    expect([...english.keys()].sort()).toEqual([...spanish.keys()].sort());
  });

  it('no hay textos vacíos', () => {
    for (const [key, value] of [...spanish, ...english]) {
      expect(String(value).trim(), key).not.toBe('');
    }
  });

  it('no quedan textos sin traducir', () => {
    const untranslated = [...spanish.keys()].filter(
      (key) => !SAME_IN_BOTH.has(key) && spanish.get(key) === english.get(key),
    );
    expect(untranslated).toEqual([]);
  });

  it('usan los mismos marcadores de interpolación', () => {
    for (const [key, value] of spanish) {
      expect(placeholders(english.get(key)), key).toEqual(placeholders(value));
    }
  });
});

describe('detección de idioma', () => {
  it('prioriza la preferencia guardada', () => {
    expect(detectLanguage('en', ['es-ES'])).toBe('en');
  });

  it('usa el primer idioma del navegador que esté soportado', () => {
    expect(detectLanguage(null, ['fr-FR', 'en-GB', 'es'])).toBe('en');
    expect(detectLanguage(null, ['es-AR'])).toBe('es');
  });

  it('cae en español si no hay coincidencias o el valor guardado es inválido', () => {
    expect(detectLanguage(null, ['de-DE'])).toBe('es');
    expect(detectLanguage('xx', [])).toBe('es');
  });
});

describe('cambio de idioma', () => {
  it('persiste la elección y actualiza el documento', () => {
    document.head.innerHTML =
      '<meta name="description" content=""><meta property="og:locale" content="">';
    setLanguage('en');

    expect(i18n.language).toBe('en');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(en.meta.title);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      en.meta.description,
    );
    expect(document.querySelector('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      'en_US',
    );
  });

  it('sigue funcionando si localStorage está bloqueado', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(() => setLanguage('en')).not.toThrow();
    expect(i18n.language).toBe('en');
  });
});

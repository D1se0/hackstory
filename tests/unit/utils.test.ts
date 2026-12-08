import { describe, expect, it } from 'vitest';
import { resolveBase } from '../../scripts/resolveBase';
import { formatDate, formatNumber } from '../../src/utils/format';

describe('formato según idioma', () => {
  it('formatea números', () => {
    expect(formatNumber(200000, 'es')).toBe('200.000');
    expect(formatNumber(200000, 'en')).toBe('200,000');
  });

  it('formatea fechas sin desplazarlas por zona horaria', () => {
    expect(formatDate('2017-05-12', 'es')).toBe('12 de mayo de 2017');
    expect(formatDate('2017-05-12', 'en')).toBe('May 12, 2017');
  });
});

describe('base para GitHub Pages', () => {
  it('usa la raíz en local', () => {
    expect(resolveBase({})).toBe('/');
  });

  it('usa el nombre del repositorio en Actions', () => {
    expect(resolveBase({ GITHUB_REPOSITORY: 'usuario/mi-repo' })).toBe('/mi-repo/');
  });

  it('permite forzarlo con REPO_NAME', () => {
    expect(resolveBase({ REPO_NAME: 'otro', GITHUB_REPOSITORY: 'u/mi-repo' })).toBe('/otro/');
  });

  it('usa la raíz en un sitio de usuario', () => {
    expect(resolveBase({ GITHUB_REPOSITORY: 'u/u.github.io' })).toBe('/');
  });
});

/**
 * Calcula el `base` de Vite para GitHub Pages.
 * REPO_NAME (local) tiene prioridad sobre GITHUB_REPOSITORY (Actions, "usuario/repo").
 */
export function resolveBase(env: Record<string, string | undefined>): string {
  const repo = env.REPO_NAME || env.GITHUB_REPOSITORY?.split('/')[1];
  // Un repo "usuario.github.io" se publica en la raíz del dominio.
  if (!repo || repo.toLowerCase().endsWith('.github.io')) return '/';
  return `/${repo}/`;
}

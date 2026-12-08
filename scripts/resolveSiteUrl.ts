/** URL pública, necesaria para las vistas previas al compartir (exigen rutas absolutas). */
export function resolveSiteUrl(env: Record<string, string | undefined>, base: string): string {
  if (env.SITE_URL) return env.SITE_URL.replace(/\/?$/, '/');
  const owner = env.GITHUB_REPOSITORY?.split('/')[0];
  return owner ? `https://${owner.toLowerCase()}.github.io${base}` : base;
}

# Cyber Attack Chronicles

Web educativa e interactiva (español / inglés) que explica los ciberataques más famosos de la historia
paso a paso, como una cinemática sobre un mapa del mundo.

> Contenido exclusivamente divulgativo: sin código de explotación ni instrucciones para reproducir ataques.

**Web:** https://d1se0.github.io/hackstory/

**Estado:** Fase 2 (motor de cinemáticas), con una [demostración ficticia](https://d1se0.github.io/hackstory/#/cinematica/demo). La cinemática de WannaCry llega en la Fase 3.

## Desarrollo

Requiere Node 22.12 o superior.

```bash
npm ci
npm run dev
```

## Comprobaciones

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium   # solo la primera vez
npm run e2e
```

## Probar como en GitHub Pages

El `base` de Vite sale de `REPO_NAME` (local) o de `GITHUB_REPOSITORY` (Actions):

```bash
REPO_NAME=mi-repo npm run build
REPO_NAME=mi-repo npm run preview   # http://localhost:4173/mi-repo/
```

## Publicar en GitHub Pages

1. Crea un repositorio vacío en GitHub.
2. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Sube el código:

   ```bash
   git remote add origin git@github.com:D1se0/hackstory.git
   git push -u origin main
   ```

4. El workflow `.github/workflows/deploy.yml` ejecuta lint, typecheck, tests y build, y solo
   despliega si todo pasa. La web queda en `https://USUARIO.github.io/REPO/`.

## Estructura

```
src/app          shell, rutas y páginas
src/components   ui, map, cinematic, scenes
src/engine       motor de cinemáticas (Fase 2)
src/content      un directorio por ataque
src/i18n         traducciones es / en
src/styles       tokens y efectos
tests            unit y e2e
docs             decisiones y capturas
```

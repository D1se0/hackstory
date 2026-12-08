# Cyber Attack Chronicles

Web educativa que explica ciberataques históricos como cinemáticas sobre un mapa del mundo.
Especificación completa: `PROMPT_CLAUDE_CODE_CIBERATAQUES.md` (el "PROMPT_MAESTRO"). Léela antes de empezar una fase.

## Reglas de trabajo (resumen de la sección 1)

- Una fase cada vez. **No empezar la siguiente sin confirmación del usuario.**
- Antes de programar, proponer brevemente el plan de la fase.
- Al cerrar fase: protocolo de la sección 8, resumen corto y esperar.
- Decisiones ambiguas: la opción más espectacular que sea mantenible, y anotarla en `docs/DECISIONES.md`.
- Commits pequeños (Conventional Commits).
- Contenido 100 % educativo: sin exploits, payloads ni comandos reales de ataque.

## Stack

Vite 8 · React 18 · TypeScript 6 (strict) · Tailwind 4 · react-router (HashRouter) · i18next ·
Framer Motion (`LazyMotion` + `m`) · Zustand · d3-geo + d3-interpolate + topojson-client + world-atlas · Vitest + Testing Library · Playwright · ESLint 9 + Prettier · npm · Node 22.

Pendientes de instalar cuando se usen: GSAP + `@gsap/react`, Howler.

## Comandos

| Comando             | Qué hace                                                               |
| ------------------- | ---------------------------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                                                 |
| `npm run lint`      | ESLint (sin warnings) + comprobación de Prettier                       |
| `npm run format`    | Aplica Prettier                                                        |
| `npm run typecheck` | `tsc -b`                                                               |
| `npm test`          | Tests unitarios y de componentes                                       |
| `npm run build`     | Typecheck + build de producción                                        |
| `npm run e2e`       | Playwright sobre el build bajo `/hackstory/`                           |
| `npm run capturas`  | Genera capturas en `docs/capturas/<fase>/` (ajustar `FASE` en el spec) |

## Convenciones

- Ningún texto visible en componentes: todo por `t('clave')`. ESLint lo exige en `src/**/*.tsx`.
- Claves en `src/i18n/locales/es.ts` (define el tipo) y `en.ts`. Test de paridad en `tests/unit/i18n.test.ts`; los textos idénticos legítimos van en `SAME_IN_BOTH`.
- Cambiar idioma solo con `setLanguage()`; nunca remontar el árbol con `key={language}`.
- Colores, fuentes, radios y sombras: tokens en `src/styles/tokens.css`.
- Animar solo `transform`/`opacity`; respetar `prefers-reduced-motion`.
- E2E importa `test` de `tests/e2e/fixtures.ts` (falla ante errores de consola o recursos rotos).

## Mapa del código (Fase 1)

- `src/content/attacks/`: `catalog.ts` (lo mínimo para el mapa; sin `load` = "Próximamente"), `types.ts`, un directorio por ataque con detalle e i18n propios (carga diferida), `_template/`.
- `src/engine/`: `camera.ts` (`CameraController`, vuela fuera del ciclo de React) y `typewriter.ts` (función pura del tiempo). Reutilizables en la Fase 2.
- `src/components/map/`: `MapView` (interacción, marcadores, arcos), `WorldMap` (SVG), `views.ts` (encuadres).
- `src/components/hub/`: intro, ficha, filtros, línea de tiempo, lista.
- `src/store/hubStore.ts`: filtros e intro.

## Estado de las fases

- [x] Fase 0 — Cimientos
- [x] **Fase 1 — Mapa interactivo** (hecha; pendiente de confirmación del usuario)
- [ ] Fase 2 — Motor de cinemáticas
- [ ] Fase 3 — WannaCry + EternalBlue
- [ ] Fase 4 — Pulido y lanzamiento

## Publicación

- Repo: `D1se0/hackstory`, remoto `git@github-hackstory:D1se0/hackstory.git` (alias SSH con deploy key en `~/.ssh/hackstory_deploy`).
- Web: https://d1se0.github.io/hackstory/ (cada push a `main` despliega).

## Para la Fase 2

- `app/CinematicPage.tsx` es provisional: ahí va el reproductor (`#/cinematica/:id`).
- Añadir `steps` a `AttackDetail` y a `_template/`.
- El E2E completo de la sección 8 (reproducir → pausar → información → saltar → terminar) queda por escribir.
- Los resúmenes de los casos "Próximamente" son de conocimiento general: verificarlos con fuentes al construir cada uno.

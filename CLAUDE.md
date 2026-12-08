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
Framer Motion (`LazyMotion` + `m`) · Vitest + Testing Library · Playwright · ESLint 9 + Prettier · npm · Node 22.

Pendientes de instalar cuando se usen: Zustand, GSAP + `@gsap/react`, d3-geo, topojson-client, world-atlas, Howler.

## Comandos

| Comando             | Qué hace                                                               |
| ------------------- | ---------------------------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                                                 |
| `npm run lint`      | ESLint (sin warnings) + comprobación de Prettier                       |
| `npm run format`    | Aplica Prettier                                                        |
| `npm run typecheck` | `tsc -b`                                                               |
| `npm test`          | Tests unitarios y de componentes                                       |
| `npm run build`     | Typecheck + build de producción                                        |
| `npm run e2e`       | Playwright sobre el build bajo `/cyber-attack-chronicles/`             |
| `npm run capturas`  | Genera capturas en `docs/capturas/<fase>/` (ajustar `FASE` en el spec) |

## Convenciones

- Ningún texto visible en componentes: todo por `t('clave')`. ESLint lo exige en `src/**/*.tsx`.
- Claves en `src/i18n/locales/es.ts` (define el tipo) y `en.ts`. Test de paridad en `tests/unit/i18n.test.ts`; los textos idénticos legítimos van en `SAME_IN_BOTH`.
- Cambiar idioma solo con `setLanguage()`; nunca remontar el árbol con `key={language}`.
- Colores, fuentes, radios y sombras: tokens en `src/styles/tokens.css`.
- Animar solo `transform`/`opacity`; respetar `prefers-reduced-motion`.
- E2E importa `test` de `tests/e2e/fixtures.ts` (falla ante errores de consola o recursos rotos).

## Estado de las fases

- [x] **Fase 0 — Cimientos** (hecha; pendiente de confirmación del usuario)
- [ ] Fase 1 — Mapa interactivo (hub)
- [ ] Fase 2 — Motor de cinemáticas
- [ ] Fase 3 — WannaCry + EternalBlue
- [ ] Fase 4 — Pulido y lanzamiento

### Pendiente fuera del código

- El despliegue a Pages **no se ha ejecutado**: falta crear el repositorio en GitHub y hacer push (ver README).

### Para la Fase 1

- La portada actual (`src/app/HomePage.tsx`, con `RadarOrnament`) es provisional: la sustituyen la intro y el mapa.
- El E2E completo de la sección 8 (elegir ataque → reproducir → …) se construye con las Fases 1 y 2.
- Si el contenido de los ataques lleva su propio i18n, incluirlo en el test de paridad.

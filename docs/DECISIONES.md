# Decisiones

## Fase 0

| Decisión                                                           | Motivo                                                                                                                                                                   |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| TypeScript 6.0 y no 7                                              | `typescript-eslint` solo admite `<6.1`.                                                                                                                                  |
| ESLint 9 y no 10                                                   | `eslint-plugin-jsx-a11y` no admite la 10. npm avisa de que la 9 ya no tiene soporte: revisar cuando el plugin se actualice.                                              |
| jsdom 27                                                           | La última versión exige un Node más nuevo que el 22.21 local.                                                                                                            |
| Tailwind 4 con `@theme`                                            | Los tokens son a la vez variables CSS y utilidades.                                                                                                                      |
| Fontsource (Orbitron, Space Grotesk, JetBrains Mono)               | Fuentes autoalojadas, sin CDN en runtime.                                                                                                                                |
| Cambio de idioma con View Transitions API                          | Fundido suave sin remontar componentes, así no se pierde estado (imprescindible a mitad de cinemática). Sin soporte o con movimiento reducido, el cambio es instantáneo. |
| El idioma solo se guarda cuando el usuario lo elige                | Si no ha elegido, se sigue el idioma del navegador.                                                                                                                      |
| Sin Zustand para el idioma                                         | i18next ya es la fuente de verdad; Zustand entra con el reproductor.                                                                                                     |
| Regla ESLint `no-restricted-syntax` contra textos literales en JSX | Hace cumplir la regla de i18n sin añadir plugins.                                                                                                                        |
| `404.html` generado en el build con `meta refresh`                 | Conoce el `base` y no necesita JavaScript.                                                                                                                               |
| Tooltip y modal propios (modal sobre `<dialog>`)                   | Accesibles sin librería de componentes.                                                                                                                                  |
| Portada provisional con radar en SVG                               | Página publicable y vistosa sin adelantar el mapa de la Fase 1.                                                                                                          |
| Página `#/diseno`                                                  | Muestrario vivo del sistema de diseño; se puede retirar en la Fase 4.                                                                                                    |
| E2E fuera del workflow de deploy                                   | El flujo sigue la sección 3 de la especificación; se pueden añadir si se quiere.                                                                                         |

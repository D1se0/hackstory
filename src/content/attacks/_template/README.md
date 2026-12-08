# Plantilla de ataque

1. Copia esta carpeta con el id del ataque (`stuxnet/`, ...).
2. Rellena `index.ts` y `i18n/es.ts` + `i18n/en.ts` (mismas claves).
3. En `../catalog.ts` añade `load: () => import('./<id>')` a su entrada.
4. Los textos del mapa (nombre, lugar, resumen) van en `src/i18n/locales/`, bajo `attacks.<id>`.

Ningún string visible en los datos: solo claves. Verifica cada dato y enlaza sus fuentes.

## Cinemática

1. Rellena `cinematic.ts`; su `id` debe coincidir con el del ataque. El ejemplo completo es `../demo/`.
2. Exporta `cinematic` desde el `index.ts` del ataque.
3. Regístrala en `src/content/cinematics.ts`: `<id>: () => import('./attacks/<id>')`.
4. Añade el ataque a la lista de cinemáticas de `tests/unit/i18n.test.ts` (comprueba que no falte ningún texto).

El motor no se toca. Si una escena no basta, créala en `src/components/scenes/`.

# Plantilla de ataque

1. Copia esta carpeta con el id del ataque (`stuxnet/`, ...).
2. Rellena `index.ts` y `i18n/es.ts` + `i18n/en.ts` (mismas claves).
3. En `../catalog.ts` añade `load: () => import('./<id>')` a su entrada.
4. Los textos del mapa (nombre, lugar, resumen) van en `src/i18n/locales/`, bajo `attacks.<id>`.

Ningún string visible en los datos: solo claves. Verifica cada dato y enlaza sus fuentes.
La cinemática (`steps`) se añadirá a esta plantilla en la Fase 2.

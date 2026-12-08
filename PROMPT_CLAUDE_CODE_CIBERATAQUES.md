# PROMPT PARA CLAUDE CODE — "CYBER ATTACK CHRONICLES"

Guarda este archivo como `PROMPT_MAESTRO.md` en la raíz de una carpeta vacía y arranca Claude Code con el prompt de inicio corto que lo referencia.

---

## 0. ROL Y OBJETIVO

Actúa como un equipo senior formado por: **creative developer front-end** (animación y motion design), **ingeniero React/TypeScript**, **diseñador UI/UX** y **divulgador de ciberseguridad**. Vas a construir desde cero **"Cyber Attack Chronicles"**: una web educativa e interactiva donde los ciberataques más famosos de la historia se explican **paso a paso como una cinemática**, sobre un **mapa interactivo del mundo**.

La experiencia debe sentirse como una mezcla entre una intro de película de hackers, un mapa de operaciones tipo centro de mando y un documental interactivo. **El atractivo visual y la calidad de las animaciones son la prioridad nº 1**, seguido de la precisión técnica de lo que se explica y de la robustez del código.

Es **contenido 100 % educativo y divulgativo**. Explica los ataques a nivel conceptual (qué ocurre, por qué funciona, cómo se defendió). **No incluyas código de exploit funcional, payloads, shellcode ni instrucciones para reproducir los ataques.** Los fragmentos de "terminal" que se muestren en pantalla son **simulaciones ficticias y estilizadas** (salida inventada pero verosímil), nunca comandos reales utilizables para atacar.

---

## 1. REGLAS DE TRABAJO (MUY IMPORTANTE)

1. **Trabaja por fases.** Hay un plan de fases en la sección 9. Implementa **solo una fase cada vez**.
2. Al terminar cada fase: ejecuta lint, typecheck, tests y build; haz capturas y revisión visual (sección 8); resume lo hecho en un mensaje corto y **detente a esperar mi confirmación** antes de pasar a la siguiente.
3. **No des nada por hecho sin comprobarlo.** Si dices que algo funciona, que sea porque lo has ejecutado y verificado.
4. Antes de escribir código, **propón brevemente el plan de la fase** (archivos y decisiones clave) y después ejecútalo sin pedir permiso para cada detalle menor.
5. Si hay una decisión de diseño ambigua, elige la opción más espectacular que siga siendo mantenible y anótala en `docs/DECISIONES.md`.
6. Mantén un archivo `CLAUDE.md` en la raíz con: stack, comandos, convenciones y estado actual de las fases, para no perder contexto entre sesiones.
7. Commits pequeños y descriptivos (Conventional Commits) al final de cada bloque lógico.
8. La web es **bilingüe: español por defecto e inglés seleccionable** desde la primera fase (ver sección 7). Ningún texto visible puede estar escrito a fuego en los componentes: todo pasa por i18n.

---

## 2. STACK TECNOLÓGICO

- **Vite + React 18 + TypeScript (strict)**. Gestor: npm.
- **Zustand** para estado global (reproductor, selección de ataque, ajustes).
- **Framer Motion** para transiciones de UI y **GSAP** (con `@gsap/react`) para el timeline principal de la cinemática. Justifica en `DECISIONES.md` si prefieres otra combinación.
- **Mapa:** `d3-geo` + `topojson-client` + `world-atlas` renderizado en **SVG para el mapa base y Canvas/WebGL (o SVG optimizado) para partículas, arcos y paquetes**. Proyección con transición suave entre vista global y vista de región (zoom/pan animado).
- **Tailwind CSS** + variables CSS para el sistema de diseño.
- **Fuentes:** una display futurista (p. ej. Orbitron/Rajdhani/Space Grotesk) y una mono (JetBrains Mono / Fira Code), autoalojadas (no depender de CDN en runtime).
- **Testing:** Vitest + React Testing Library (lógica y componentes), **Playwright** (E2E + capturas visuales). ESLint + Prettier.
- **i18n:** `i18next` + `react-i18next`, con archivos de traducción `es` (idioma por defecto y de respaldo) y `en`. Detección inicial por preferencia guardada, luego idioma del navegador, y si no, español.
- **Audio (opcional, desactivado por defecto):** Howler.js con efectos sutiles (tecleo, alertas, pulsos). Debe haber botón de silencio y respetar que el navegador exige interacción previa.

---

## 3. DESPLIEGUE EN GITHUB PAGES (MODO ACTIONS)

- Configura `vite.config.ts` con `base` leyendo el nombre del repo (variable de entorno) para que funcione en `https://usuario.github.io/<repo>/`.
- Usa **HashRouter** (o equivalente) para evitar problemas de rutas en Pages; añade además `404.html` de respaldo si hace falta.
- Crea `.github/workflows/deploy.yml` con el flujo oficial: `actions/checkout` → `actions/setup-node` (con caché de npm) → `npm ci` → `npm run lint` → `npm run typecheck` → `npm test` → `npm run build` → `actions/upload-pages-artifact` → `actions/deploy-pages`. Permisos `pages: write` e `id-token: write`, y bloque `concurrency`.
- El deploy debe **fallar si fallan los tests/lint/build**.
- Documenta en el README los pasos para activar *Settings → Pages → Source: GitHub Actions*.
- Verifica en local con `vite preview` usando el mismo `base` que producción y comprueba que los assets (fuentes, topojson, audio) cargan bien con esa ruta base.

---

## 4. ARQUITECTURA (DATA-DRIVEN)

El corazón del proyecto es un **motor de cinemáticas genérico** y **cada ataque es solo datos**. Añadir un ataque nuevo en el futuro debe ser crear un archivo de contenido, sin tocar el motor.

```
src/
  app/                  # shell, rutas, layout
  components/
    map/                # WorldMap, AttackMarkers, ArcLayer, RegionZoom
    cinematic/          # Stage, Player, Timeline, SceneRenderer, InfoPanel
    scenes/             # escenas reutilizables (ver sección 6)
    ui/                 # botones, paneles, HUD, tooltips, modales
  engine/
    timeline.ts         # construcción de timeline GSAP desde datos
    camera.ts           # sistema de cámara (zoom, pan, shake, focus)
    typewriter.ts       # animación de escritura
    playerStore.ts      # estado: play, pause, seek, speed, stepIndex
  content/
    attacks/
      wannacry/
        index.ts        # metadatos + lista de pasos
        steps.ts
        i18n/es.ts + en.ts   # textos en español (por defecto) e inglés
      _template/        # plantilla para nuevos ataques
  styles/
  utils/
tests/
docs/
```

### Esquema de datos de un ataque (TypeScript, tipado estricto)

```ts
interface Attack {
  id: string;
  name: string;
  year: number;
  category: 'ransomware' | 'worm' | 'sabotage' | 'espionage' | 'botnet' | ...;
  originPoint: GeoPoint;            // dónde se considera el origen / primer impacto
  affected: GeoPoint[];             // ubicaciones para pintar en el mapa
  mapView: { center: [number, number]; zoom: number };
  summary: string;
  stats: { label: string; value: string }[];
  steps: Step[];                    // la cinemática
  sources: { title: string; url: string }[];
}

interface Step {
  id: string;
  title: string;
  duration: number;                 // segundos a velocidad 1x
  scene: SceneType;                 // qué escena se renderiza
  camera: CameraKeyframe[];         // zoom/pan/rotación/shake con easing
  actions: Action[];                // typewriter, paquete viaja, nodo infectado, glitch, etc.
  info: {                           // panel "ver información de este punto"
    heading: string;
    body: string;                   // explicación clara
    technicalNote?: string;         // nivel avanzado, plegable
    defense?: string;               // cómo se mitiga
  };
}
```

**Todos los textos del contenido (nombres, resúmenes, títulos de paso, narración, paneles de información, estadísticas, líneas de terminal simuladas y fuentes) se referencian por clave de i18n y viven en `es.ts` y `en.ts`; nunca como strings sueltos en los datos.**

El motor convierte `steps` en **un único timeline maestro** controlable con `play()`, `pause()`, `seek(t)`, `setSpeed(x)`, `next()`, `prev()` y `goToStep(i)`.

---

## 5. EXPERIENCIA DE USUARIO Y DISEÑO VISUAL

### 5.1 Identidad visual
- Estética **cyberpunk/centro de operaciones** sofisticada, no cutre: fondo casi negro azulado, acentos neón (cian, magenta, ámbar de alerta, rojo para infección), glassmorphism sutil, rejilla/scanlines muy ligeras, viñeteado, ruido de grano fino, glow en bordes y tipografías.
- Sistema de diseño con tokens (colores, radios, sombras, espaciados) en variables CSS. Coherencia total entre pantallas.
- Animaciones con **easing cuidado** (nada lineal salvo en barras de progreso), micro-interacciones en hover/focus, y transiciones entre pantallas que parezcan cine (fundidos, zoom-through, glitch breve).

### 5.2 Pantalla de inicio / intro
- Intro corta y espectacular: logo con animación de "boot" y texto tecleándose, mapa que se enciende por regiones. Botón **"Saltar intro"** siempre visible y que recuerde la preferencia. **Selector de idioma ES / EN** visible en la intro y en el HUD de todas las pantallas, con transición suave al cambiar.

### 5.3 Mapa interactivo del mundo (hub principal)
- Mapa estilizado (puntos/hexágonos o líneas finas brillantes), con **marcadores pulsantes** por cada ataque disponible y **marcadores bloqueados "Próximamente"** para los futuros (Stuxnet, BlueKeep, etc.).
- Hover → tarjeta flotante con nombre, año, categoría y mini-resumen. Click → **zoom animado de cámara** a la región y apertura del panel del ataque (historia, estadísticas, mapa de impacto, botón **"▶ Ver cinemática"**).
- **Línea de tiempo inferior (1988 → hoy)** para filtrar/seleccionar ataques por año, y **filtros por categoría**.
- Arcos animados de ejemplo entre puntos (ambientación), con rendimiento cuidado.
- Teclado y accesibilidad: todo seleccionable con Tab/Enter, `aria-label` en marcadores, lista alternativa accesible de ataques.

### 5.4 Reproductor de cinemática
- **Escenario (Stage)** a pantalla completa con capas: fondo, mapa/red, entidades (equipos, servidores, hospitales, routers), efectos y HUD.
- **Cámara cinematográfica:** zoom in/out, travelling, enfoque en un nodo, leve movimiento de respiración, **screen shake** en impactos, transiciones de escena tipo "zoom-through".
- **Animaciones de escritura:** terminales simuladas con cursor parpadeante, texto que se teclea con ritmo irregular realista, líneas de log que aparecen, barras de progreso.
- **Animaciones de ataque:** paquetes de datos viajando por arcos y por la red local, nodos que cambian de estado (sano → escaneado → vulnerable → comprometido → cifrado) con ondas expansivas, propagación en cadena (efecto "contagio"), glitch, pantallas de rescate, contadores en tiempo real.
- **Controles (barra inferior estilo reproductor de vídeo):**
  - Play / Pausa (barra espaciadora), paso anterior / siguiente (flechas), **barra de progreso con marcadores por paso** (clic para saltar, arrastre para buscar), velocidad (0.5x / 1x / 1.5x / 2x), silenciar, pantalla completa, salir al mapa.
  - Al **pausar**, la cinemática se congela por completo (animaciones, partículas, tecleo) y puede **reanudarse exactamente desde ese punto** sin desincronizarse.
  - Botón **"ℹ Información de este punto"**: abre un panel lateral deslizante con la explicación del paso actual (qué pasa, por qué, nota técnica plegable, cómo se mitiga). Debe poder abrirse **con la cinemática pausada o en marcha** (si está en marcha, ofrecer pausar automáticamente).
  - Modo **"Narrada paso a paso"** (pausa automática al final de cada paso, esperando "Continuar") frente a modo **"Cinemática continua"**.
  - Subtítulos/narración en texto con efecto de aparición, sincronizados con la acción.
- Al terminar: pantalla final con **resumen de impacto, lecciones aprendidas, cómo protegerse** y botón de rejugar / volver al mapa / ver fuentes.

### 5.5 Responsive y rendimiento
- Diseño pensado para **desktop primero**, pero usable en tablet y móvil (controles táctiles, paneles como bottom-sheet).
- Objetivo de **60 fps** en un portátil medio: usa `will-change`/transform/opacity, evita reflows, limita partículas, usa `requestAnimationFrame` coordinado, carga diferida (lazy) del contenido de cada ataque y reduce calidad automáticamente si los FPS bajan.
- Respeta **`prefers-reduced-motion`**: versión con menos movimiento (sin shake, sin parpadeos, transiciones suaves) pero igualmente informativa.
- Evita destellos rápidos intermitentes (riesgo de fotosensibilidad); los glitches deben ser breves y suaves.

---

## 6. ESCENAS REUTILIZABLES (Biblioteca del motor)

Crea componentes de escena configurables por datos para poder reutilizarlos en todos los ataques:

- **`GlobalMapScene`**: vista del mundo con arcos y focos de infección.
- **`NetworkScene`**: red local con nodos (PCs, servidores, routers, hospitales) y conexiones, propagación animada.
- **`TerminalScene`**: terminal simulada con tecleo, logs, barras de progreso.
- **`MachineScene`**: un equipo individual con zoom a "dentro" (procesos, archivos que se cifran uno a uno, iconos que cambian de extensión).
- **`RansomScreenScene`**: pantalla de rescate con cuenta atrás.
- **`TimelineScene`**: línea temporal histórica con hitos.
- **`DefenseScene`**: cómo se detuvo / parcheó / mitigó (en verde/cian, contraste emocional con la fase de ataque).

---

## 7. INTERNACIONALIZACIÓN Y CONTENIDO

- **Bilingüe desde el primer día:** español por defecto e inglés seleccionable. Toda la copy en archivos de i18n (`es.ts` y `en.ts`) con las mismas claves en ambos.
- Selector de idioma ES / EN persistente (localStorage), que actualiza `<html lang>`, el `<title>` y los metadatos al cambiar.
- **El cambio de idioma funciona en caliente, incluso a mitad de una cinemática**: no la reinicia ni desincroniza los textos (los tecleos en curso se re-renderizan en el nuevo idioma sin perder la posición del timeline).
- Traducción natural y revisada, no literal: terminología técnica correcta en ambos idiomas. Formatea fechas y números según el idioma.
- Un test automático comprueba que `es` y `en` tienen exactamente las mismas claves y que no quedan claves vacías o sin traducir.
- Cada ataque incluye una sección **"Fuentes"** con enlaces fiables (informes de Microsoft, CISA, NCSC, Kaspersky, Symantec, MalwareTech, etc.). **Verifica los datos antes de escribirlos** y, si algún dato es incierto o discutido, indícalo en lugar de afirmarlo con seguridad.
- Tono: claro, atractivo, riguroso. Para cada paso: una explicación **para público general** y una **nota técnica** opcional para nivel avanzado.

---

## 8. PROTOCOLO DE PRUEBAS Y CALIDAD (OBLIGATORIO EN CADA FASE)

**Técnico**
- `npm run lint`, `npm run typecheck`, `npm test` y `npm run build` deben pasar sin errores ni warnings relevantes.
- Tests unitarios del motor: `play/pause/seek/speed/next/prev/goToStep`, que `pause` congela de verdad el timeline, que `seek` deja el estado visual correcto en cualquier punto y que no hay fugas de memoria (limpieza de timelines, listeners y `requestAnimationFrame` al desmontar).
- Tests de componentes clave (selección en el mapa, panel de información, controles).
- Tests de i18n: paridad de claves ES/EN, cambio de idioma en caliente durante la reproducción y persistencia de la preferencia.
- Test E2E con Playwright: abrir la web → elegir ataque en el mapa → reproducir → pausar → abrir información → reanudar → saltar a un paso desde la barra → terminar → volver al mapa. Sin errores en consola.
- Auditoría con Lighthouse (rendimiento, accesibilidad, buenas prácticas) y reporte de los resultados; corrige lo que baje de 90 cuando sea razonable.
- Comprobación de que el build de producción funciona bajo la ruta base de GitHub Pages.

**Visual (haz capturas con Playwright y revísalas tú mismo)**
- Capturas **en español y en inglés**, en 1920×1080, 1366×768, tablet y móvil de: intro, mapa, panel de ataque, cada paso clave de la cinemática, panel de información y pantalla final.
- Revisa: solapamientos, texto cortado, contraste, desbordes, estados hover/focus, coherencia de la estética y que las animaciones no tengan saltos, parpadeos ni desincronización. Si algo no queda espectacular, **itera hasta que lo esté**.
- Guarda las capturas en `docs/capturas/faseN/` y describe en el resumen de la fase qué has revisado y qué has corregido.

**Criterio de "hecho"**: una fase no está terminada hasta que pasa todo lo anterior **y** el resultado visual es claramente llamativo, fluido y pulido.

---

## 9. PLAN POR FASES

### FASE 0 — Cimientos
- Scaffold Vite + React + TS, ESLint/Prettier, Tailwind, estructura de carpetas, `CLAUDE.md`, `README.md`, `docs/DECISIONES.md`.
- Sistema de diseño (tokens, tipografías autoalojadas, componentes UI base).
- Infraestructura i18n completa (ES por defecto + EN) con el selector de idioma funcionando y el test de paridad de claves.
- Workflow de GitHub Actions + despliegue funcional a Pages con una página mínima ya publicable.
- Configuración de Vitest y Playwright con un test de humo.

### FASE 1 — Mapa interactivo (hub)
- Intro animada, mapa mundial estilizado, zoom/pan animados, marcadores (WannaCry activo; el resto "Próximamente" como placeholders), tarjetas hover, panel de ataque, línea de tiempo y filtros.
- Accesibilidad por teclado y lista alternativa.
- Todos los textos del hub traducidos a ES y EN.

### FASE 2 — Motor de cinemáticas
- Stage, sistema de cámara, timeline maestro, typewriter, controles completos (play/pausa/seek/velocidad/paso a paso), panel de información, modos continuo y narrado, `prefers-reduced-motion`.
- Pruébalo con una **cinemática de demostración corta** antes de meter contenido real, y demuestra con tests que pausa/seek son fiables.

### FASE 3 — Contenido: WANNACRY + ETERNALBLUE
Cinemática completa, rigurosa y espectacular. Estructura sugerida de pasos (verifica y ajusta con fuentes fiables):

1. **Contexto:** el mundo en 2017, la dependencia de sistemas Windows sin parchear.
2. **El origen de la vulnerabilidad:** EternalBlue (CVE-2017-0144), un fallo en el protocolo SMBv1 de Windows, desarrollado según se reportó por la NSA (grupo Equation) y **filtrado por The Shadow Brokers** en abril de 2017.
3. **El parche ignorado:** Microsoft publica MS17-010 en marzo de 2017; muchas organizaciones no lo aplican.
4. **12 de mayo de 2017 — el inicio:** primeras infecciones detectadas; el gusano comienza a escanear internet buscando equipos con el puerto SMB expuesto.
5. **Cómo funciona EternalBlue (conceptual):** explicación visual del fallo y de cómo permite ejecutar código remoto sin interacción del usuario. **Sin detalles explotables.**
6. **DoublePulsar:** la puerta trasera que se instala para cargar el malware.
7. **Zoom a una máquina infectada:** el ransomware WannaCry se ejecuta, archivos cifrándose uno a uno (concepto de cifrado híbrido simétrico + asimétrico explicado de forma visual).
8. **Propagación en gusano:** del equipo a toda la red local y a internet, efecto contagio por el mapa mundial con contador en vivo.
9. **La pantalla de rescate:** cuenta atrás, petición en bitcoin, idiomas.
10. **Impacto global:** hospitales del NHS (Reino Unido), empresas como Telefónica, FedEx, Renault y otras; cientos de miles de equipos en unos 150 países (cifras verificadas con fuentes).
11. **El kill switch:** el dominio descubierto y registrado por el investigador **Marcus Hutchins (MalwareTech)** que frena la expansión; explicación clara de por qué funcionó.
12. **Respuesta y parches:** Microsoft publica parches de emergencia incluso para sistemas sin soporte.
13. **Atribución:** señalada por gobiernos occidentales al grupo Lazarus (indicar que es atribución oficial, no certeza absoluta).
14. **Lecciones y cómo protegerse:** parcheo, segmentación de red, desactivar SMBv1, copias de seguridad offline, EDR. Cierre con `DefenseScene`.

- Cada paso con cámara, acciones, animaciones y su panel de información (general + nota técnica + defensa), **con todos los textos completos en español e inglés**.
- Pantalla final con resumen y fuentes.
- Aplica todo el protocolo de la sección 8, con especial atención a que la cinemática sea **visualmente impresionante**.

### FASE 4 — Pulido global y lanzamiento
- Optimización de rendimiento, auditoría de accesibilidad, audio opcional, SEO/Open Graph (imagen de previsualización), favicon/manifest, README con capturas y GIF, página "Acerca de / Aviso educativo".
- Despliegue final en GitHub Pages y verificación en la URL real.

### FASES FUTURAS (una por ataque, siguiendo la plantilla `_template`)
Stuxnet · BlueKeep · NotPetya · Mirai · SolarWinds · Heartbleed · Morris Worm · Colonial Pipeline · Log4Shell · y otros. Para cada uno: investigar fuentes, definir pasos, crear contenido, escenas específicas si hacen falta, tests y capturas.

---

## 10. PRIMERA INSTRUCCIÓN

Empieza ahora **solo por la FASE 0**. Antes de escribir código:
1. Resume en pocas líneas cómo vas a abordarla y qué decisiones técnicas tomas.
2. Ejecútala completa.
3. Pasa el protocolo de pruebas (sección 8).
4. Entrégame un resumen breve (qué hay hecho, cómo ejecutarlo, qué has verificado) y **espera mi confirmación para empezar la Fase 1**.

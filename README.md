# Cyber Attack Chronicles

Web educativa e interactiva (español / inglés) que explica los ciberataques más famosos de la historia
paso a paso, como un documental animado sobre un globo en blanco y negro.

**Web:** https://d1se0.github.io/hackstory/ · **Cinemática:** [WannaCry y EternalBlue](https://d1se0.github.io/hackstory/#/cinematica/wannacry)

![Cinemática de WannaCry: el parche, el desbordamiento de EternalBlue, el contagio mundial y la nota de rescate](docs/media/wannacry.gif)

> Contenido exclusivamente divulgativo: sin código de explotación ni instrucciones para reproducir ataques.
> Las consolas y pantallas que aparecen son simulaciones.

## Qué incluye

- Globo interactivo con los casos en orden cronológico (1988 → hoy), filtros y fichas.
- Diseño de atlas editorial: serifa, cristal esmerilado y un color propio para cada caso.
- Motor de cinemáticas: pausa, búsqueda, velocidad, modo narrado, información por paso y pantalla final.
- 26 cinemáticas con sus fuentes: [ILOVEYOU](https://d1se0.github.io/hackstory/#/cinematica/iloveyou), [Log4Shell](https://d1se0.github.io/hackstory/#/cinematica/log4shell), [Colonial Pipeline](https://d1se0.github.io/hackstory/#/cinematica/colonial), [Gusano Morris](https://d1se0.github.io/hackstory/#/cinematica/morris), [Heartbleed](https://d1se0.github.io/hackstory/#/cinematica/heartbleed), [SolarWinds](https://d1se0.github.io/hackstory/#/cinematica/solarwinds), [BlueKeep](https://d1se0.github.io/hackstory/#/cinematica/bluekeep), [Mirai](https://d1se0.github.io/hackstory/#/cinematica/mirai), [WannaCry y EternalBlue](https://d1se0.github.io/hackstory/#/cinematica/wannacry), [Stuxnet](https://d1se0.github.io/hackstory/#/cinematica/stuxnet) [SQL Slammer](https://d1se0.github.io/hackstory/#/cinematica/slammer) [Estonia 2007](https://d1se0.github.io/hackstory/#/cinematica/estonia) [Operación Aurora](https://d1se0.github.io/hackstory/#/cinematica/aurora) [Shamoon](https://d1se0.github.io/hackstory/#/cinematica/shamoon) [Target 2013](https://d1se0.github.io/hackstory/#/cinematica/target) [Sony Pictures 2014](https://d1se0.github.io/hackstory/#/cinematica/sony) [Mt. Gox](https://d1se0.github.io/hackstory/#/cinematica/mtgox) [Red eléctrica de Ucrania 2015](https://d1se0.github.io/hackstory/#/cinematica/ukrainegrid) [Banco de Bangladés 2016](https://d1se0.github.io/hackstory/#/cinematica/bangladeshbank) [Pegasus](https://d1se0.github.io/hackstory/#/cinematica/pegasus) [Triton 2017](https://d1se0.github.io/hackstory/#/cinematica/triton) [Capital One 2019](https://d1se0.github.io/hackstory/#/cinematica/capitalone) [Spectre y Meltdown 2018](https://d1se0.github.io/hackstory/#/cinematica/spectre) [Kaseya 2021](https://d1se0.github.io/hackstory/#/cinematica/kaseya) [XZ Utils 2024](https://d1se0.github.io/hackstory/#/cinematica/xz) y [NotPetya](https://d1se0.github.io/hackstory/#/cinematica/notpetya). Los demás casos aparecen como «Próximamente».
- Formato extendido (piloto): [Stuxnet, a fondo](https://d1se0.github.io/hackstory/#/cinematica/stuxnet-extended), 32 pasos y casi 17 minutos con voz.
- Español e inglés, uso con teclado, movimiento reducido, sonido opcional (apagado por defecto) y voz narradora con voces neuronales ya generadas (no hay que instalar nada; ver `docs/VOCES.md`).
- Sin cookies, sin analítica y sin peticiones a terceros.

| Atlas                        | EternalBlue                                      | Rescate                                    |
| ---------------------------- | ------------------------------------------------ | ------------------------------------------ |
| ![Mapa](docs/media/mapa.jpg) | ![Escena de memoria](docs/media/eternalblue.jpg) | ![Nota de rescate](docs/media/rescate.jpg) |

## Añadir un ataque

Es contenido: datos y textos, sin tocar el motor. Guía en
[`src/content/attacks/_template/README.md`](src/content/attacks/_template/README.md).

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
npm run e2e                       # incluye la auditoría de accesibilidad (axe)
```

Firefox y WebKit: `npx playwright test --project=firefox` (o `webkit`). GitHub los ejecuta en cada
push con el workflow **Navegadores**.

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
src/components   ui, globe, hub, cinematic, scenes
src/engine       motor de cinemáticas
src/content      un directorio por ataque
src/i18n         traducciones es / en
src/styles       tokens y efectos
tests            unit y e2e
docs             decisiones y capturas
```

Imágenes generadas con `node scripts/generar-imagenes.mjs` (iconos y vista previa) y
`node scripts/generar-readme.mjs` (capturas y GIF).

## Licencia

[MIT](LICENSE). Los datos del mapa y las tipografías conservan sus propias licencias, y las fuentes
enlazadas pertenecen a sus autores.

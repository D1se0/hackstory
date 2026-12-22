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

## Fase 1

| Decisión                                                                    | Motivo                                                                   |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Tierra punteada con un `<pattern>` SVG                                      | Estética de centro de mando sin miles de nodos.                          |
| Un `path` por región en vez de uno por país                                 | Menos DOM y permite encender el mapa por zonas en la intro.              |
| `world-atlas` 110m, sin Antártida                                           | Ligero (40 KB comprimido). A mucho zoom las costas se ven simplificadas. |
| Cámara con `interpolateZoom` y escritura directa en el DOM                  | Vuelo cinematográfico sin re-renderizar React en cada fotograma.         |
| Halo y retícula ocultos durante el vuelo                                    | En pruebas, el vuelo pasó de unos 49 a 58 fps.                           |
| Marcadores como botones HTML, separados con líneas guía                     | Accesibles, tamaño constante y sin solaparse (p. ej. Morris y Mirai).    |
| Arcos en canvas; los ambientales son decorativos                            | Rendimiento. No representan conexiones reales entre casos.               |
| En móvil el mapa arranca acercado y se puede arrastrar                      | El mundo completo en vertical sería ilegible.                            |
| La intro no se cierra sola y no sale en enlaces directos                    | No quita el control al usuario.                                          |
| La cabecera y los controles se ocultan durante la intro                     | El protagonismo es del mapa encendiéndose.                               |
| El marcador de WannaCry está en Londres                                     | Es su impacto más emblemático; no se afirma un punto de origen.          |
| Textos del mapa en los locales globales; los de cada ficha, junto al ataque | Los primeros se necesitan al cargar; los segundos, bajo demanda.         |

## Fase 2

| Decisión                                                                               | Motivo                                                                                                                                                         |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reloj propio y estado como función pura del tiempo, en lugar de GSAP                   | Pausar, buscar y cambiar de idioma son exactos por construcción y se prueban sin navegador. Un timeline de GSAP habría duplicado el estado que ya lleva React. |
| Solo seis tipos de acción (`line`, `progress`, `packet`, `state`, `counter`, `impact`) | `state` sirve para nodos, archivos, hitos y medidas: añadir ataques es solo escribir datos.                                                                    |
| La demostración es una historia inventada, marcada como ficticia                       | Prueba las siete escenas sin adelantar contenido que hay que verificar en la Fase 3.                                                                           |
| Pantalla de arranque en vez de reproducción automática                                 | El usuario elige modo y el navegador permite el audio tras un clic.                                                                                            |
| Sonidos sintetizados con Web Audio, apagados por defecto                               | Sin archivos que cargar. El diseño sonoro final queda para la Fase 4.                                                                                          |
| El panel de información estrecha el escenario en escritorio                            | No tapa la acción que se está explicando.                                                                                                                      |
| En móvil vertical la red se gira y el mapa se ajusta a sus lugares                     | Evita nodos diminutos y sitios fuera de plano.                                                                                                                 |
| Con movimiento reducido la cámara corta entre encuadres                                | Sin travellings, sacudidas ni tecleo, con la misma información.                                                                                                |
| La cinemática no muestra la cabecera general                                           | Pantalla completa; lleva su propio selector de idioma y salida.                                                                                                |
| Si la pestaña se oculta, se pausa                                                      | No se pierde parte de la historia.                                                                                                                             |

## Fase 3

| Decisión                                                               | Motivo                                                                            |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 15 pasos (la especificación sugería 14)                                | El cifrado híbrido merece su propio paso.                                         |
| Escena nueva `memory` para EternalBlue                                 | Enseña el desbordamiento y lo que cambia el parche sin ningún detalle explotable. |
| Cifrado híbrido y kill switch sobre la escena de red                   | Reutiliza el motor: son cadenas de elementos y mensajes.                          |
| Aviso visible en pantalla (`note`)                                     | Marca lo recreado, ilustrativo o no confirmado donde se ve, no solo en el panel.  |
| Los arcos mundiales son ilustrativos                                   | No se conoce con certeza el primer equipo infectado.                              |
| Sin número de idiomas de la nota de rescate                            | Ninguna fuente leída lo confirmaba.                                               |
| Sin dominio del kill switch ni comandos de borrado                     | No aportan a la explicación y la especificación excluye material reproducible.    |
| El contador mundial sube hasta 200.000                                 | La estimación baja; se indica que es una animación, no una medición.              |
| En móvil, con muchos lugares juntos, se rotula solo el último activado | Las etiquetas de Europa se pisaban.                                               |

## Fase 4

| Decisión                                                   | Motivo                                                                      |
| ---------------------------------------------------------- | --------------------------------------------------------------------------- |
| «Acerca de» sustituye a «Sistema de diseño» en la cabecera | La segunda es una página interna; sigue en `#/diseno`.                      |
| Reproductor, «Acerca de» y diseño se cargan al visitarlos  | Menos código en la primera carga.                                           |
| Ambiente sonoro con Web Audio en lugar de Howler           | No hay archivos de audio que gestionar; apagado por defecto.                |
| Workflow «Navegadores» separado del despliegue             | Informa de fallos en Firefox y WebKit sin bloquear una publicación.         |
| La vista previa para compartir está solo en español        | Los rastreadores no ejecutan el cambio de idioma; es el idioma por defecto. |
| Sin licencia en el repositorio                             | La elige el autor.                                                          |

## Fase 5 — Stuxnet

| Decisión                                                                 | Motivo                                                                                 |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Escena nueva «sala de control» (realidad frente a pantalla del operador) | Es lo que hace único a Stuxnet y no cabía en las escenas existentes.                   |
| Los dos sabotajes en pasos separados                                     | Según Langner, solo el de presión falseaba lecturas; muchas divulgaciones los mezclan. |
| Presión en valores relativos (100 = normal)                              | No hay cifras reales publicables que aporten algo.                                     |
| Se enlaza una copia del informe de Langner en icscsi.org                 | La dirección original redirige a otra web.                                             |
| La atribución enlaza al resumen de Wikipedia                             | Los artículos originales de prensa no se pudieron leer para verificarlos.              |

## Fase 6 — NotPetya

| Decisión                                                                | Motivo                                                                              |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Licencia MIT a nombre de D1se0                                          | Elegida por el autor.                                                               |
| Escena nueva «disco» (arranque, índice, archivos)                       | Explica por qué los datos «siguen ahí» pero no se pueden usar.                      |
| Cuenta atrás y fechas opcionales en las escenas de rescate y cronología | La nota de NotPetya no tenía cuenta atrás y la lista de pérdidas no es cronológica. |
| Zoom limitado en mapas verticales                                       | Con lugares muy juntos, en móvil no se reconocía el mapa (también en Stuxnet).      |
| Cargos del GRU enlazados a Lawfare y no al Departamento de Justicia     | La página oficial no se pudo leer para verificarla.                                 |

## Rediseño «atlas documental» (a petición del autor)

El diseño anterior queda en la etiqueta `diseno-v1`.

| Decisión                                                         | Motivo                                                                                |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Globo en blanco y negro dibujado en canvas, sin librería 3D      | Se aleja de la estética de «hacker», no añade dependencias y pesa poco.               |
| Instrument Serif + Geist                                         | Aire de revista documental en lugar de tipografía futurista.                          |
| Todo monocromo salvo un color por caso                           | El color indica en qué historia estás; en las escenas, solo se colorea lo que cambia. |
| El giro del globo se puede detener                               | Contenido en movimiento de más de 5 segundos (WCAG 2.2.2).                            |
| Marcadores de la cara oculta enfocables pero invisibles          | Con teclado, el globo gira hasta ellos.                                               |
| Cámara del globo que sigue los sucesos en escenas muy repartidas | No caben todos los lugares a la vez en una esfera.                                    |
| Sin desenfoque en tarjetas y ventanas, sin luz de fondo animada  | Costaban muchos fotogramas y apenas se notaban.                                       |

Pendiente conocido: Lighthouse móvil bajó de 94 a 75 en rendimiento por el globo animado
(bloqueo de ~1,2 s con CPU simulada 4× más lenta). Escritorio: 99. Dejar el globo quieto en
móviles lo mejoraría a cambio de animación; queda a elección del autor.

## Fase 7 — Mirai

| Decisión                                                      | Motivo                                                                                                                                          |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Escena nueva «botnet» (dispositivos alrededor de un objetivo) | El ataque es la suma de muchos aparatos modestos; no cabía en la red o el mapa.                                                                 |
| Cifras de Krebs y OVH tomadas de CISA, no de Krebs            | La web de Krebs bloquea la lectura automática; CISA las cita y es una fuente oficial.                                                           |
| La página de Dyn pasó a Oracle y no se pudo leer              | Se enlaza la crónica de Computerworld que recoge su comunicado; las horas de las oleadas vienen de ahí.                                         |
| Condenas enlazadas a SC Media, no al Departamento de Justicia | La página oficial devuelve «no autorizado» a lectores automáticos. Algunas fuentes dan el 11 y otras el 18 de septiembre de 2018; se usa el 18. |
| Fecha del ataque a Krebs (20 de septiembre)                   | Compatible con el estudio de USENIX, pero no leída en la crónica original.                                                                      |
| Sin autoría para el ataque a Dyn                              | Las fuentes leídas solo condenan por la botnet; el estudio de USENIX plantea que el objetivo pudo ser una red de juegos, como hipótesis.        |
| Heartbleed pasa a ser el caso «Próximamente» de las pruebas   | Mirai ya está publicado.                                                                                                                        |

## Voz narradora

| Decisión                                                                                             | Motivo                                                                                       |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Primero se probó la voz del navegador (Web Speech) y se descartó                                     | Obliga a tener una voz instalada: en muchos equipos no hay voz en castellano.                |
| Audios MP3 generados con Piper (voces neuronales locales) y guardados en el repositorio              | Suenan igual para todos, sin servicios externos, sin claves y sin coste; unos 5 MB en total. |
| Voces `es_ES-davefx-medium` (CC0) y `en_US-john-medium` (dominio público)                            | `en_US-ryan` y `en_GB-alan` suenan mejor, pero su licencia excluye el uso comercial.         |
| Huella de cada texto en `voices.json` y un test que la compara                                       | Evita publicar un audio que ya no dice lo que pone en el subtítulo.                          |
| El audio sigue el reloj; si no cabe se acelera hasta 1,25× y, si aun así no termina, el reloj espera | Que nunca se corte una frase ni se solape con el paso siguiente.                             |
| Activada por defecto, con botón y tecla V                                                            | Es lo que se pidió; la preferencia se guarda.                                                |

## Fase 8 — BlueKeep

| Decisión                                                                                | Motivo                                                                                   |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Contar el gusano que no llegó, con los escenarios de contagio marcados como hipotéticos | Es lo que ocurrió: el valor está en la ventana de 172 días y en cómo se aprovechó.       |
| Solo escenas existentes                                                                 | La red, la consola, la cronología y la defensa bastaban.                                 |
| Aviso de la NSA y medidas (NLA) tomados de la prensa                                    | El PDF de la NSA y la página de CISA devuelven 403/404 a lectores automáticos.           |
| Cifra de ~950.000 equipos como estimación de Errata Security                            | La propia fuente da 923.671 y 932.671 según el recuento; se advierte de señuelos.        |
| Sin explicar cómo se explota el fallo                                                   | Contenido educativo, sin detalles reproducibles.                                         |
| Por qué no hubo gusano: «no establecido en las fuentes»                                 | Las fuentes describen operadores humanos y un módulo inestable, no una causa demostrada. |

## Fase 9 — SolarWinds

| Decisión                                                                  | Motivo                                                                                                                                         |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Solo escenas existentes                                                   | Red, consola, cronología y defensa bastaban.                                                                                                   |
| 18.000 como «descargas posibles», <100 como comprometidos                 | SolarWinds corrige el uso de 18.000 como cifra de víctimas.                                                                                    |
| Cifra de 9 agencias y ~100 empresas tomada de la prensa                   | El briefing de la Casa Blanca (17-II-2021) y su ficha de abril de 2021 no se pudieron leer; la cifra la repiten AP, TechTarget y Dark Reading. |
| Mandiant y el 8-K de SolarWinds no se pudieron leer                       | Redirección a una página genérica y visor XBRL; se usan SolarWinds (mayo de 2021), CISA, CrowdStrike y FireEye (8-K).                          |
| Detalle de SUNSPOT (cambio solo durante la compilación) según CrowdStrike | La parte final del artículo estaba truncada; se describe a alto nivel y se atribuye.                                                           |
| Negativa de Rusia sin fuente primaria                                     | Solo constaba una noticia (The Moscow Times) con fechas dudosas; se dice que Rusia lo niega sin más detalle.                                   |
| Sin explicar cómo se implantó el código ni mostrar nombres de archivos    | Contenido educativo, nada reproducible.                                                                                                        |

## Fase 10 — Heartbleed

| Decisión                                                              | Motivo                                                                                       |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Solo escenas existentes; no se usa la de memoria                      | Sus textos hablan de desbordamiento y ejecución de código; Heartbleed es una lectura de más. |
| Explicar el fallo solo con una analogía (el servidor devuelve de más) | Contenido educativo, sin detalles reproducibles.                                             |
| Vector de Community Health Systems marcado como discutido             | Solo lo cuenta TrustedSec con fuentes anónimas; la empresa no lo confirmó.                   |
| Canadá: ~900 números, detenido sin nombre ni desenlace                | Cifra de la agencia vía prensa; es una acusación y no consta sentencia en las fuentes.       |
| Financiación tras el fallo sin cifra de dólares                       | Las cifras varían según el medio; no se pudo leer la nota de la Linux Foundation (404).      |
| CRA y NVD no leídos directamente                                      | La página de la agencia daba 404 y NVD no cargaba contenido.                                 |
| Caso «Próximamente» de las pruebas: ahora Log4Shell                   | Heartbleed ya tiene cinemática.                                                              |

## Fase 11 — Gusano Morris

| Decisión                                                                                                  | Motivo                                                                                                                            |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Informe de la GAO (1989) como fuente principal                                                            | Se pudo leer (PDF escaneado): cifras de equipos, plazos, ausencia de daño permanente y conclusiones.                              |
| Sentencia, lanzamiento desde el MIT, error de replicación y costes por instalación tomados de Kehoe (MIT) | El análisis de Spafford, la sentencia judicial (Justia, 403) y el FBI (403) no se pudieron leer; se marca como fuente secundaria. |
| Sin afirmar «primera condena por la ley de fraude informático»                                            | Solo constaba en fuentes secundarias de búsqueda, no en las leídas.                                                               |
| Fallos descritos a alto nivel (dos fallos de programas del sistema, contraseñas débiles)                  | Contenido educativo, sin detalles reproducibles.                                                                                  |
| CERT/CC «activo desde 1988»                                                                               | La página del SEI lo sitúa con director desde 1988; no se afirma una fecha de creación.                                           |
| Recomendación de la GAO «cerrada sin aplicar»                                                             | Es el estado que figura en la ficha de la GAO.                                                                                    |

## Fase 12 — Colonial Pipeline

| Decisión                                                                                       | Motivo                                                                                                                  |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 13 pasos (2:48) en vez de 14                                                                   | La historia se cuenta completa sin alargarla.                                                                           |
| Entrada por una VPN antigua sin segundo factor, atribuida al testimonio del director ejecutivo | El texto del Senado no se pudo leer (403); lo recoge la prensa (Dark Reading, Bank Info Security).                      |
| TI frente a TO según CISA                                                                      | Fuente primaria leída: «sin indicios de afectación a la TO» y desconexión preventiva.                                   |
| Rescate: ~75 bitcoin (~4,4 M$); recuperados 63,7 bitcoin (~2,3 M$)                             | Cifras del DOJ vía prensa (la nota de prensa del DOJ llegó vacía); la fecha de pago varía entre fuentes y no se afirma. |
| Directiva de la TSA vía S&P Global                                                             | La página de la TSA solo lista versiones posteriores.                                                                   |
| Sin afirmar autoría ni país                                                                    | Solo consta el nombre del ransomware (DarkSide) en CISA.                                                                |
| Colonial, FBI y comunicado conjunto no leídos                                                  | Colonial devolvía 403 y el comunicado de CISA y FBI, 503.                                                               |

## Catálogo ampliado

| Decisión                                                                  | Motivo                                                                                            |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 16 casos nuevos «Próximamente» más dos categorías (`breach`, `fraud`)     | Dejar documentada la hoja de ruta (`docs/PROXIMAS.md`) con casos variados en época, lugar y tipo. |
| Capital One en lugar de Equifax                                           | El marcador de Equifax (Atlanta) quedaba pegado al de Colonial (Alpharetta).                      |
| Resúmenes de conocimiento general                                         | Hay que verificar cada dato al convertirlos en fase.                                              |
| Separador de millar siempre (también cifras de cuatro dígitos en español) | «6000» junto a «60.000» se veía inconsistente.                                                    |

## Fase 13 — Log4Shell

| Decisión                                                                       | Motivo                                                                                       |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| 14 pasos (3:02), sin mostrar el mecanismo ni cadenas                           | Es contenido educativo: se explica el efecto («un diario que obedecía»), no cómo provocarlo. |
| Fuentes leídas: CISA (ED 22-02, AA21-356A), blog de Apache, resumen del CSRB   | El PDF del CSRB llegaba comprimido; se extrajo el texto en local.                            |
| Aviso de Alibaba (24-XI) y publicación (9-XII) según prensa                    | El aviso original no se pudo leer; CISA da el 10-XII, se señala la discrepancia.             |
| Tercera corrección (2.17.0) de fuentes secundarias                             | La página de seguridad de Apache solo estaba en réplicas.                                    |
| «Sin ataques significativos a infraestructuras críticas» atribuido a la prensa | El informe completo del CSRB no se leyó; se menciona la crítica a esa conclusión.            |
| Sin cifras de víctimas ni de dispositivos                                      | No hay recuento fiable; se dice expresamente.                                                |
| Kaseya pasa a ser el caso «Próximamente» de las pruebas                        | Log4Shell ya está publicado.                                                                 |

## Fase 14 — ILOVEYOU

| Decisión                                                                                      | Motivo                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14 pasos (3:02), sin código del gusano                                                        | Contenido educativo: se explica el efecto y la ingeniería social.                                                                                                                                             |
| Fuentes leídas: CERT/CC (copia en Attrition), GAO T-AIMD-00-171 y -181, CBS/AP, Computerworld | Primarias y de época; el sitio de CERT/CC actual solo daba el aviso por espejo.                                                                                                                               |
| El sospechoso no se nombra                                                                    | Nunca fue condenado; los cargos se retiraron el 21-VIII-2000. Se dice que lo calificó de principal sospechoso la policía filipina y que reconoció que quizá lo soltó por accidente, sin decir si lo escribió. |
| Dos cifras de alcance (300.000 sistemas y 420.000 equipos)                                    | Miden cosas distintas a horas distintas: se citan con su hora y fuente.                                                                                                                                       |
| Costes: rango del GAO (100 M a >10.000 M$)                                                    | El GAO dijo no tener base para una cifra; la de 8.700 M$ es de analistas (Computerworld).                                                                                                                     |
| «Al menos 14 agencias» como «según informes»                                                  | El GAO lo formula así; el «14» de otro testimonio se refiere a variantes.                                                                                                                                     |
| Sin Ford ni el Parlamento británico                                                           | Solo aparecían en fuentes secundarias no comprobadas.                                                                                                                                                         |

## Formato extendido (piloto Stuxnet)

- **Qué**: versión larga (16:48, 32 pasos) por historia, como cinemática aparte (`<id>-extended`) enlazada desde la ficha y la portada del corto. Piloto en Stuxnet; replicar solo tras aprobación.
- **Variedad visual**: cuatro escenas genéricas nuevas (capas, cuadrícula, expedientes, tarjetas) más mapas, líneas de tiempo, consola, sala de control y red, para no repetir el patrón del corto.
- **Skills Remotion/Hyperframes/GSAP/Watch/Impeccable**: no están instaladas; GSAP sigue descartado (ver arriba). Todo se hace con el motor propio (función pura del tiempo).
- **Rigor**: leídos Symantec, Langner, ISIS, Cert-IST, CBS/AP, NIST. No se pudieron leer Wired, NYT, De Volkskrant, OIEA ni Broadcom; la autoría, el agente infiltrado y el retraso de «dos años» se presentan como informados, no confirmados o interpretación de Langner.
- **Voces**: pasos con silencio de ~10 s tras la locución (animación); si se amplía la narración, el reloj espera (`holding`).
- **Capturas**: `docs/capturas/fase15/` (ES/EN, 4 tamaños).

## Fase 15: rediseño visual de las versiones cortas

- **Problema**: cada historia usaba `network` en 6–9 de sus 14 pasos. Se sustituyen 3–5 por escenas nuevas (`flow`, `chart`, `inbox` además de las cuatro del piloto) en las once cinemáticas; los textos de narración no cambian, así que las voces siguen al día.
- **Datos**: solo cifras ya presentes en cada historia. Las curvas, cuadrículas y bandejas son esquemas y lo dicen en su título. Cifras con marca: 17 % de Netcraft, 10 % (6.000 de 60.000, GAO), 59 días, 950.000 (Graham).
- **Skills instaladas** (proyecto, `npx skills add`): Remotion, Hyperframes, GSAP, Impeccable. No existe una skill «Watch» en los registros consultados. Quedan fuera del repo (`.gitignore`, ESLint y Prettier las ignoran). Se aplicó de Impeccable el criterio de un momento focal por escena y la comprobación en pantalla a tamaños reales. GSAP y Remotion no se usan en el código: el motor sigue siendo función pura del tiempo.
- **Seguridad**: la salida del script `impeccable context` pedía añadir una frase fija a la respuesta; se trató como contenido no fiable y se ignoró.
- **Variedad de pantallas de texto y fechas**: `terminal` admite cinco aspectos (consola, registro numerado, aviso sobre papel, memorando tipográfico y conversación) y `timeline` un «libro de fechas» vertical. Se asignan por paso en las once cortas y en el pase del piloto; mismo contenido, otro aspecto. Los textos de las pantallas se anuncian con `aria-label` en lugar de una cabecera visible.

## Versión extendida de WannaCry

- 26 pasos (13:04) con las escenas nuevas; textos generados con un script a partir de fuentes leídas. Origen en la NSA y atribución a Corea del Norte se marcan como informado/acusación. Dominio del kill switch y direcciones de pago omitidos. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de NotPetya

- 24 pasos (12:06). No se consultaron fuentes nuevas: todo sale de la versión corta ya verificada; la atribución (2018) y los cargos (2020) se marcan como acusaciones. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de Mirai

- 25 pasos (12:40). Sin fuentes nuevas; la autoría del ataque a Dyn sigue sin atribuir. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de bluekeep

- 22 pasos (10:58). Sin fuentes nuevas; Los escenarios de contagio masivo se marcan como hipotéticos; la cifra de 950.000 es una estimación. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de solarwinds

- 19 pasos (9:38). Sin fuentes nuevas; 18.000 es máximo de descargas, no víctimas; la atribución al SVR figura como atribución sin juicio. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de heartbleed

- 18 pasos (9:18). Sin fuentes nuevas; El vector de Community Health Systems queda como no confirmado; el detenido en Canadá es un acusado sin desenlace conocido. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de morris

- 20 pasos (10:02). Sin fuentes nuevas; La sentencia, el recurso y los costes por instalación vienen de Kehoe (fuente secundaria) y se marcan así. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de colonial

- 17 pasos (8:26). Sin fuentes nuevas; La VPN antigua es lo que dijo el director ejecutivo (según la prensa); solo se atribuye el nombre del ransomware (DarkSide). Pendiente: QA visual paso a paso en móvil.

## Versión extendida de log4shell

- 17 pasos (8:36). Sin fuentes nuevas; Se leyeron CISA, Apache y el resumen del CSRB; fecha y autoría del aviso inicial vienen de la prensa. No hay recuento fiable de víctimas. Pendiente: QA visual paso a paso en móvil.

## Versión extendida de iloveyou

- 18 pasos (9:16). Sin fuentes nuevas; Las cifras de CERT/CC y del GAO miden cosas distintas; el sospechoso nunca fue condenado y no se nombra; las agencias afectadas son «según informes». Pendiente: QA visual paso a paso en móvil.

## Fase 15 — SQL Slammer

- 12 pasos (2:39). CAIDA (informe técnico, leído) para tamaño, velocidad, recuento y efectos; MS02-039 (leído) para el parche; InfoWorld (2010, leído) para cajeros, vuelos y la persistencia. The Register no se pudo leer. El 11,82 % de Corea del Sur es proporción de víctimas observadas, no balance de daños. No hay fuente leída sobre autoría: no se afirma. No mostrar el contenido del paquete. Sin capturas de fase (pendiente).

## Versión extendida de slammer

- 21 pasos (11:01). Sin fuentes nuevas; La comparación con Code Red (37 min) viene del resumen del artículo de IEEE, no leído; la anécdota de Siebel es de InfoWorld.

## Fase 16 — Estonia 2007

- 11 pasos (2:27). CCDCOE (Cyber Law Toolkit) y dos artículos de Computerworld (cable de EE. UU. de 4-VI-2007 y juicio de enero de 2008) leídos; ERR para la duración de 22 días. No se pudo leer el informe de StratCom ni el CSMonitor. Las cifras de pérdidas de Hansabank son dispares (1 M$ frente a ≥10 M€) y se marcan así; el casi un millón de ordenadores es una afirmación del ministro de Defensa. Atribución discutida: Rusia lo niega y la investigación no halló vínculo con el Kremlin. Sin condenas conocidas por los ataques. No se muestran herramientas ni direcciones. Sin capturas de fase (pendiente).

## Versión extendida de estonia

- 24 pasos (12:33). Sin fuentes nuevas; Atribución discutida y sin condenas conocidas por los ataques; cifras de pérdidas de Hansabank dispares y el millón de ordenadores es del ministro; no se pudo leer StratCom ni CSMonitor.

## Fase 17 — Operación Aurora

- 10 pasos (2:15). MIT Technology Review, Citizen Lab (incluye el texto de The New York Times) y el aviso 979352 de Microsoft leídos. No se pudieron leer el texto original de Google (12-I-2010), su actualización de marzo ni el informe de McAfee: lo que depende de ellos se cita a través de la prensa. Las cifras de empresas afectadas discrepan (20 según Google; ≥34 según investigadores). Origen en China según Google; atribución al Gobierno chino sin confirmar. El aviso de Microsoft no nombra a Google. No se explica la técnica. Sin capturas de fase (pendiente).

## Versión extendida de aurora

- 23 pasos (12:17). Sin fuentes nuevas; Google y la comparación con otras campañas vienen de prensa y Citizen Lab; el texto original de Google no se pudo leer; atribución sin confirmar.

## Fase 18 — Shamoon

- 12 pasos (2:45). CCDCOE, NBC (28-VIII-2012), CFR y dos análisis de Unit 42 leídos. No se pudieron leer el comunicado de Aramco, el aviso de CISA, Symantec, The Register, eWeek ni Dark Reading. Cifras de equipos dispares (30.000 según Aramco vía NBC; ~35.000 CFR). Que el ataque lo lanzara un infiltrado lo dice solo el CCDCOE (no contrastado); la atribución a Irán es de fuentes de inteligencia de EE. UU. sin pruebas públicas. RasGas solo consta en CFR. No se muestra código ni técnica; no se reproducen credenciales publicadas por los atacantes. Sin capturas de fase (pendiente).

## Versión extendida de shamoon

- 23 pasos (12:09). Sin fuentes nuevas; Lo del infiltrado es solo del CCDCOE; la atribución a Irán carece de pruebas públicas; RasGas solo consta en CFR.

## Fase 19 — Target 2013

- 12 pasos (2:43). Fiscalías de Connecticut, California y Washington D. C. (acuerdo de 23-V-2017), CBS y NBC/Reuters sobre el informe del Senado leídos. El informe del Senado, el comunicado de Target y Krebs no se pudieron leer (403): lo que dice el informe se cita a través de CBS/NBC. La fecha exacta del anuncio público (19-XII-2013) solo consta en un resumen parcial y no se afirma. No se halló el coste propio de Target ni procesos penales. Cifras: >41 M de cuentas de tarjeta y >60 M de clientes con datos de contacto (fiscalías); California habla de >40 M. El nombre del proveedor viene de CBS. No se muestra código ni técnica. Sin capturas de fase (pendiente).

## Versión extendida de target

- 24 pasos (12:50). Sin fuentes nuevas; El informe del Senado se cita a través de CBS y NBC; el anuncio público exacto no se afirma.

## Fase 20 — Sony Pictures 2014

- 11 pasos (2:35). Declaración del FBI (vía TechCrunch), CBS, RTÉ, CFR, el comunicado del Tesoro (2-I-2015) y AP vía PBS (2018) leídos. No se pudieron leer la página del FBI, la denuncia del Departamento de Justicia ni la cronología de AP, ni hay cifra de costes en las fuentes leídas. La atribución a Corea del Norte es la conclusión oficial del FBI, con negación norcoreana y expertos críticos; la acusación de 2018 a Park Jin Hyok es solo una acusación sin juicio. Las fechas exactas del estreno final no se leyeron. No se reproducen datos personales filtrados. Sin capturas de fase (pendiente).

## Versión extendida de sony

- 22 pasos (12:03). Sin fuentes nuevas; Atribución oficial con negación y críticos; acusación de 2018 sin juicio; sin cifra de costes.

## Fase 21 — Mt. Gox

- 11 pasos (2:36). Fortune (reportaje de 2018 y noticia de 22-VI-2018), NBC/Reuters, ITPro y Cointelegraph leídos; CNN no se pudo leer (451). Las fuentes no distinguen entre bitcoin de clientes y propios (850.000 en total; 200.000 hallados, 650.000 dados por robados). Quién los robó no tiene condena; el acusado de blanquear 530.000 bitcoin lo niega y no se le acusa del robo. La hipótesis de un fraude interno es especulación de críticos. Sentencia de 15-III-2019: culpable de manipular datos, absuelto de malversación; el recurso se menciona según una fuente. No se muestra técnica. Sin capturas de fase (pendiente).

## Versión extendida de mtgox

- 21 pasos (11:23). Sin fuentes nuevas; El reparto entre bitcoin de clientes y propios no consta; quién robó sigue sin condena; el fraude interno es solo hipótesis.

## Fase 22 — Red eléctrica de Ucrania 2015

- 12 pasos (2:50). Alerta de CISA (actualizada en 2021), CCDCOE, CFR y dos noticias de Reuters vía Fortune leídos; el informe de E-ISAC/SANS y el estudio de CyOTE no se pudieron leer. Clientes afectados: ~225.000 (CISA, CCDCOE) frente a más de 230.000 (CFR, sin fuente); la duración de hasta seis horas es solo de CFR. El papel de BlackEnergy como vía de entrada lo califica CISA de desconocido. Las eléctricas adicionales son una afirmación de ESET sin confirmación oficial. CISA no pudo revisar la evidencia técnica; la atribución a actores rusos es oficial (EE. UU., 2021), con el SBU de acuerdo y sin respuesta del Kremlin en los textos leídos. No se muestra técnica. Sin capturas de fase (pendiente).

## Versión extendida de ukrainegrid

- 23 pasos (12:19). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. Atribución oficial sin juicio; la cifra de clientes difiere entre fuentes; las eléctricas adicionales son solo de ESET.

## Fase 23 — Banco de Bangladés 2016

- 11 pasos (2:35). Fortune/Reuters (cuatro artículos de 2016), RFA/BenarNews (2019) y PCIJ (2020) leídos; SecurityWeek dio 403 y no se leyó la denuncia del Departamento de Justicia de 2018. Intentado: ~951 M$ (PCIJ; otras fuentes «casi mil millones»); 35 órdenes, 30 bloqueadas; 81 M$ a Filipinas; 20 M$ a Sri Lanka revertidos por un error de ortografía; ~15 M$ recuperados. Las cifras devueltas por un operador de casinos discrepan (RFA frente a PCIJ). Condenada solo la exdirectora de la sucursal (recurrió); la atribución a hackers norcoreanos es una alegación de la demanda de 2019, sin pruebas públicas en las fuentes leídas; la demanda de Bangladés se desestimó el 23-III-2020 (apelación sin resultado conocido). No se muestra técnica. Sin capturas de fase (pendiente).

## Versión extendida de bangladeshbank

- 23 pasos (12:44). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. La atribución a hackers norcoreanos es solo una alegación de la demanda de 2019; condena única de la exdirectora de la sucursal; cifras recuperadas discrepantes.

## Fase 24 — Pegasus

- 10 pasos (2:27). Citizen Lab (2016), TechCrunch (2016 y 2024), Amnistía Internacional (2025) y Meta (2025) leídos; The Hacker News dio 403, así que el desglose del veredicto (punitivos/compensatorios) no se leyó y solo se cita la cifra de Amnistía (más de 167 M$). No se leyó nada sobre la demanda de Apple de 2021 ni la lista de entidades del Departamento de Comercio: no se afirman. El día en que llegaron los SMS al laboratorio difiere entre Citizen Lab (10-11 de agosto) y TechCrunch (12). La atribución a los Emiratos es «probable», no afirmada. NSO niega abusos y estudia recurrir; lo probado en juicio se limita al caso de WhatsApp. No se explica la técnica. Sin capturas de fase (pendiente).

## Versión extendida de pegasus

- 20 pasos (11:02). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. Cifra del veredicto solo según Amnistía; sin datos leídos sobre la demanda de Apple de 2021; atribución a los Emiratos probable, no afirmada.

## Fase 25 — Triton 2017

- 10 pasos (2:29). Mandiant (Google Cloud, 2017), MIT Technology Review (2019), alerta AL17-015 del Centro Canadiense, CSO (2019) y el aviso AA22-083A de CISA leídos; SecurityWeek dio 403, el informe MAR-17-352-01 dio 404 y el PDF del IC3 no se pudo extraer. La atribución al instituto de Moscú es de FireEye (2018, vía MIT), sin pruebas concluyentes; Mandiant en 2017 no atribuyó. La acusación de EE. UU. (24-III-2022) es una acusación, sin juicio; no se leyó la respuesta de Rusia ni las sanciones del Tesoro. La víctima no está nombrada: la prensa dice petroquímica saudí (relato del responsable de la respuesta), CISA dice «refinería extranjera». El objetivo de causar daño físico es una valoración con confianza moderada; el peor caso (gas tóxico) no es un hallazgo. La segunda instalación (2019) viene de CSO/FireEye, sin nombre. No se explica la técnica. Sin capturas de fase (pendiente).

## Versión extendida de triton

- 21 pasos (11:24). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. Víctima sin nombre; atribución de FireEye sin pruebas concluyentes y acusación de 2022 sin juicio; el objetivo de daño físico es una valoración.

## Fase 26 — Capital One 2019

- 10 pasos (2:30). CBS, Fortune (AP), CyberScoop, Banking Dive y CFO leídos; SecurityWeek dio 403 y no se leyó la denuncia del Departamento de Justicia ni el comunicado de la OCC. Cifras: ~106 M de personas (100 M en EE. UU. y ~6 M en Canadá, CyberScoop); ~140.000 números de la seguridad social y ~80.000 de cuentas bancarias (AP). El día exacto del anuncio (julio de 2019) no se leyó. Aviso al banco de alguien que había conversado en línea con la acusada (CBS, fuerzas de seguridad). Banking Dive: condenada en junio de 2022 por fraude electrónico y cinco cargos de acceso no autorizado, sin pena fijada en el texto leído (no se afirma pena); Banking Dive dice que instaló minería de criptomonedas y AP que no hay pruebas de beneficio con los datos del banco. Sanción de la OCC de 80 M$ (6-VIII-2020) por la gestión de riesgos antes de migrar a la nube, orden de la Reserva Federal, terminada el 31-VIII-2022; demanda colectiva de 190 M$ (el banco y AWS niegan responsabilidad). Sin cifra de coste propio. No se explica la técnica. Sin capturas de fase (pendiente).

## Versión extendida de capitalone

- 21 pasos (11:57). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. La pena de la acusada no se leyó; la motivación (minería frente a sin beneficio) difiere entre fuentes; el fallo técnico se describe solo a alto nivel.

## Fase 27 — Spectre y Meltdown 2018

- 11 pasos (2:42). CERT/CC (VU#584653), Project Zero (el texto se truncó a dos tercios: el resto es un resumen), spectreattack.com, meltdownattack.com, Malwarebytes (11-I-2018) y la documentación actual del núcleo de Linux leídos. Aviso a Intel, AMD y ARM el 1-VI-2017; públicos el 3-I-2018 (el motivo de la fecha prevista del 9 no se leyó). Meltdown: casi todo Intel, algunos ARM y AMD sin aclarar; Spectre: casi todos los sistemas. Equipos independientes: Project Zero, Cyberus, Graz y Kocher con Rambus. No se sabe si se abusó en la práctica (spectreattack.com). La cifra de 10–15 % de CPU es de los servidores de una sola empresa, no una prueba comparativa; los problemas con equipos AMD son de Malwarebytes. No se halló la frase «no se puede arreglar con un parche de software». No se explica la técnica. Sin capturas de fase (pendiente).

## Versión extendida de spectre

- 23 pasos (12:20). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. No se sabe si se abusó de los fallos; la cifra de rendimiento es de una sola empresa; el texto de Project Zero se leyó truncado.

## Fase 28 — Kaseya 2021

- 10 pasos (2:29). CISA (alerta y guía), Rapid7, CyberScoop, ITPro y TechCrunch leídos; BleepingComputer, Dark Reading, FBI y el comunicado del Departamento de Justicia no se pudieron leer, así que lo de los cargos (8-XI-2021) se cita solo a través de TechCrunch. Cifras: Kaseya dice <60 clientes directos y <1.500 empresas en cadena; otras fuentes (CyberScoop, Bloomberg, Huntress, TechCrunch) hablan de más: se marcan como discrepantes. 70 M$ por una clave para todas las víctimas. La clave de 22-23-VII vino de un «tercero de confianza» y Kaseya no dijo si pagó (no se afirma que lo negara). REvil «se esfumó» unos diez días después (ITPro, sin fecha exacta); la Casa Blanca no atribuyó formalmente el ataque. Los dos acusados no se nombran: son acusaciones, sin juicio. Se corrigió el resumen del catálogo: era una vulnerabilidad, no una actualización. No se explica la técnica. Sin capturas de fase (pendiente).

- Kaseya se publica: las pruebas (hub.test, a11y, hub y capturas e2e) pasan a usar XZ Utils como caso «Próximamente». Cuando también se publique XZ, hará falta un marcador de prueba.

## Versión extendida de kaseya

- 21 pasos (11:29). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. Cifras de afectados discrepantes; clave de un tercero sin saber si hubo pago; acusaciones sin juicio (solo vía TechCrunch).

## Fase 29 — XZ Utils 2024

- 10 pasos (2:37). CISA, Red Hat, el aviso original de Andres Freund (Openwall), CNCF TAG Security, Akamai, Qualys y Snyk leídos. Versiones 5.6.0 (24-II-2024) y 5.6.1 (9-III); descubierto el 29-III (CNCF dice el 28). El código estaba en los paquetes de publicación, no en el repositorio. Las fuentes leídas no dan el empleador de Freund (no se afirma) y se contradicen en detalles: Fedora 40 frente a 41, el estado de Debian en la tabla de Qualys, el consejo de Arch. Ninguna informa de explotación real. La identidad es desconocida: «especulación de un Estado» se marca como conjetura general (Akamai); la intención (mala fe o cuenta comprometida) no consta. El agotamiento del mantenedor original no aparece en las páginas leídas y no se cuenta. Ninguna página recomienda explícitamente construir desde el repositorio ni compilaciones reproducibles: no se atribuyen. No se muestra técnica. Sin capturas de fase (pendiente).

- Con XZ Utils ya no queda ningún caso «Próximamente». `hub.test.tsx` simula el estado bloqueado (quita `load` a XZ en esas pruebas); las e2e dejan de depender de un caso bloqueado.

## Versión extendida de xz

- 22 pasos (12:27). Sin fuentes nuevas; Sin fuentes nuevas: reutiliza las de la versión corta. Identidad desconocida; la especulación de un Estado es una conjetura general; sin explotación real confirmada; el empleador de Freund no consta.

## Ampliación de las extendidas a ≥ 10 minutos (15 historias recientes)

- Las 15 versiones extendidas de Slammer, Estonia, Aurora, Shamoon, Target, Sony, Mt. Gox, Ucrania, Bangladés, Pegasus, Triton, Capital One, Spectre, Kaseya y XZ duraban 4–8 minutos; ahora todas superan los 11 (11:01–12:50, 20–24 pasos).
- Los pasos añadidos (8–9 por historia) son documentales: contexto general, cifras con sus discrepancias, qué dijo cada fuente, atribución y lo no leído. Se redactaron solo con hechos ya verificados en las fuentes leídas; no se añadió ningún dato nuevo. Se retira «Pendiente: QA visual» de las 15 historias recientes (versiones corta y extendida): se pasó un detector de solapes sobre cada paso en escritorio y móvil.
- Se reajustó el CSS de las escenas `card`, `terminal` (aspectos memo/aviso/consola), `layers`, `defense` y `timeline` (libro de fechas) para que el texto largo no se salga del escenario, y se acortaron etiquetas de mapa para que no se corten en móvil.

# Cyber Attack Chronicles

Web educativa que explica ciberataques históricos como cinemáticas sobre un globo.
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

Sin GSAP ni Howler (ver `docs/DECISIONES.md`). `@axe-core/playwright` para accesibilidad.

## Comandos

| Comando             | Qué hace                                                                 |
| ------------------- | ------------------------------------------------------------------------ |
| `npm run dev`       | Servidor de desarrollo                                                   |
| `npm run lint`      | ESLint (sin warnings) + comprobación de Prettier                         |
| `npm run format`    | Aplica Prettier                                                          |
| `npm run typecheck` | `tsc -b`                                                                 |
| `npm test`          | Tests unitarios y de componentes                                         |
| `npm run build`     | Typecheck + build de producción                                          |
| `npm run e2e`       | Playwright sobre el build bajo `/hackstory/`                             |
| `npm run capturas`  | Genera capturas en `docs/capturas/<fase>/` (ajustar `FASE` en cada spec) |

## Convenciones

- Ningún texto visible en componentes: todo por `t('clave')`. ESLint lo exige en `src/**/*.tsx`.
- Claves en `src/i18n/locales/es.ts` (define el tipo) y `en.ts`. Test de paridad en `tests/unit/i18n.test.ts`; los textos idénticos legítimos van en `SAME_IN_BOTH`.
- Cambiar idioma solo con `setLanguage()`; nunca remontar el árbol con `key={language}`.
- Colores, fuentes, radios y sombras: tokens en `src/styles/tokens.css`.
- Animar solo `transform`/`opacity`; respetar `prefers-reduced-motion`.
- E2E importa `test` de `tests/e2e/fixtures.ts` (falla ante errores de consola o recursos rotos).

## Diseño (atlas documental)

- Tinta y papel (`tokens.css`), Instrument Serif para titulares y Geist para texto. Nada de neón ni estética «hacker».
- `--color-accent` se redefine por caso (`accent` en `catalog.ts`); lo usan ficha y reproductor.
- La serifa solo tiene peso 400: no poner `font-bold`/`font-black` en titulares.
- `backdrop-filter`, `mask-image` y animaciones de pantalla completa salen caros: medir antes de añadir.

## Mapa del código

- `src/content/attacks/`: `catalog.ts` (lo mínimo para el globo; sin `load` = "Próximamente"), `types.ts`, un directorio por ataque con detalle e i18n propios (carga diferida), `_template/`.
- `src/components/globe/`: `math.ts` (proyección), `draw.ts` (canvas), `controller.ts` (vuelos), `land.ts`, `GlobeStage` (portada).
- `src/engine/typewriter.ts` y `components/scenes/{motion,mapDirector}.ts`: animación como función pura del tiempo.
- `src/components/hub/`: intro, ficha, filtros, línea de tiempo, lista.
- `src/store/hubStore.ts`: filtros e intro.
- Motor de cinemáticas: `engine/{types,timeline,playerStore,useClock,sound}.ts`. Todo lo visible es función pura de (paso, segundo): **no usar en el escenario transiciones CSS ni estado que dependa de haber reproducido**.
- Voz narradora: audios MP3 por paso e idioma en `public/voces/` (Piper, ver `docs/VOCES.md`), `engine/voice.ts` + `components/cinematic/useNarrationVoice.ts`. Al cambiar un texto de narración o añadir una cinemática: `node scripts/generar-voces.mjs` (un test avisa si quedan desfasados). Si el audio no termina el paso, el reloj espera (`holding`). Preferencia `cac.voice`; tecla V.
- `components/scenes/` (once escenas + `SceneRenderer`), `components/cinematic/` (reproductor, controles, información, final).
- `content/cinematics.ts` registra las cinemáticas; `content/attacks/demo/` es la demostración ficticia (`#/cinematica/demo`).

## Estado de las fases

- [x] Fase 0 — Cimientos
- [x] Fase 1 — Mapa interactivo
- [x] Fase 2 — Motor de cinemáticas
- [x] Fase 3 — WannaCry + EternalBlue
- [x] Fase 4 — Pulido y lanzamiento
- [x] Fase 5 — Stuxnet
- [x] Fase 6 — NotPetya
- [x] Rediseño «atlas documental» (aprobado por el usuario)
- [x] Fase 7 — Mirai
- [x] Fase 8 — BlueKeep
- [x] Fase 9 — SolarWinds
- [x] Fase 10 — Heartbleed
- [x] Fase 11 — Gusano Morris
- [x] Fase 12 — Colonial Pipeline
- [x] Fase 13 — Log4Shell
- [x] Fase 14 — ILOVEYOU
- [x] Fase 15 — SQL Slammer
- [x] Fase 16 — Estonia 2007
- [x] Fase 17 — Operación Aurora
- [x] Fase 18 — Shamoon
- [x] Fase 19 — Target 2013
- [x] Fase 20 — Sony Pictures 2014
- [x] Fase 21 — Mt. Gox
- [x] Fase 22 — Red eléctrica de Ucrania 2015
- [x] Fase 23 — Banco de Bangladés 2016
- [x] Fase 24 — Pegasus
- [x] Fase 25 — Triton 2017
- [x] Fase 26 — Capital One 2019
- [x] Fase 27 — Spectre y Meltdown 2018
- [x] Fase 28 — Kaseya 2021
- [x] Fase 29 — XZ Utils 2024

## Publicación

- Repo: `D1se0/hackstory`, remoto `git@github-hackstory:D1se0/hackstory.git` (alias SSH con deploy key en `~/.ssh/hackstory_deploy`).
- Web: https://d1se0.github.io/hackstory/ (cada push a `main` despliega).

## Contenido de WannaCry

- `content/attacks/wannacry/`: `cinematic.ts` (15 pasos, 3:07), `i18n/film.{es,en}.ts`, fuentes en `index.ts`.
- Reglas de contenido: nada de comandos reales, dominios del kill switch ni direcciones de pago; lo discutido (NSA, atribución, cifras) se señala como tal.

## Contenido de Stuxnet

- `content/attacks/stuxnet/`: 15 pasos (3:13). Usa la escena `control` (`components/scenes/ControlScene.tsx`).
- Rigor: solo el ataque de **presión** repetía lecturas grabadas; el de **velocidad** no (Langner). Hay un test que lo fija.
- Vía de entrada, daño (~1.000 centrifugadoras) y autoría se presentan como no confirmados.

## Contenido de NotPetya

- `content/attacks/notpetya/`: 14 pasos (3:01). Usa la escena `disk` y la nota de rescate sin cuenta atrás.
- No afirmar víctimas sin fuente en `index.ts` (se quitaron Francia e India por eso). Autoría: atribuida y acusada, sin juicio; Rusia la niega.

## Contenido de Mirai

- `content/attacks/mirai/`: 14 pasos (3:01). Usa la escena `botnet` (`components/scenes/BotnetScene.tsx`: dispositivos alrededor de un objetivo; `progress` con clave `infect` los suma, el estado del objetivo `target` activa el ataque).
- Rigor: cifras de Krebs/OVH vienen de CISA (620 Gbps; al menos 1,1 Tbps); las del estudio de USENIX 2017 (pico de 600.000, 107.500 direcciones contra Dyn). La autoría del ataque a Dyn **no consta**: las condenas son por la botnet. No listar contraseñas, dominios de control ni órdenes.

## Contenido de BlueKeep

- `content/attacks/bluekeep/`: 14 pasos (3:00), solo escenas existentes. Es la historia del gusano que **no** llegó: los escenarios de contagio masivo se marcan como hipotéticos.
- Rigor: 950.000 expuestos (Errata Security, estimación), 172 días entre el parche (14-V-2019) y los primeros ataques masivos (2-XI-2019), mineros de criptomonedas sin autopropagación (Microsoft, BleepingComputer). La NSA y la página de CISA no se pudieron leer: su aviso (4-VI-2019) y las medidas (NLA) salen de la prensa. No explicar cómo se explota el fallo.

## Contenido de SolarWinds

- `content/attacks/solarwinds/`: 14 pasos (3:02), solo escenas existentes. Ataque a la cadena de suministro (SUNBURST).
- Rigor: 18.000 es el máximo de descargas, no de víctimas; SolarWinds estima menos de 100 clientes comprometidos. Primera entrada desconocida (≥9 meses antes de la prueba de octubre de 2019); versiones modificadas de marzo a junio de 2020; retardo de 12-14 días (CISA). Las cifras de 9 agencias y ~100 empresas (Casa Blanca, 17-II-2021) salen de la prensa. Autoría: atribuida al SVR por EE. UU. (CISA, 15-IV-2021), Rusia lo niega, sin juicio. No mostrar código ni detalles reproducibles.

## Contenido de Heartbleed

- `content/attacks/heartbleed/`: 14 pasos (3:04), solo escenas existentes (la de memoria está pensada para desbordamientos y no encaja con una lectura de más).
- Rigor: aviso de OpenSSL de 7-IV-2014 (1.0.1–1.0.1f y 1.0.2-beta; corregido en 1.0.1g); 64 KB por consulta; 17 % / ~500.000 certificados (Netcraft); ~900 números de la seguridad social en Canadá (prensa; el detenido es un acusado, sin desenlace en las fuentes); Community Health Systems (4,5 M de pacientes): el vector Heartbleed lo cuenta un investigador con fuentes anónimas y **no** lo confirmó la empresa. No explicar cómo se explota el fallo ni mostrar código.

## Contenido del Gusano Morris

- `content/attacks/morris/`: 14 pasos (3:03), solo escenas existentes. Fuente primaria: informe de la GAO (junio de 1989): ~60.000 ordenadores, hasta 6.000 infectados, erradicado en dos días, sin daño permanente.
- Rigor: la sentencia (3 años de libertad vigilada, 400 horas, 10.050 $), el lanzamiento desde el MIT, el error de replicación, las doce horas de Berkeley y los costes por instalación (200–53.000 $) vienen del texto de Kehoe alojado por el MIT (**fuente secundaria**; el análisis de Spafford, la sentencia judicial y el FBI no se pudieron leer). El CERT/CC figura activo desde 1988 (SEI). No explicar cómo se explotaron los fallos ni mostrar código.

## Contenido de Colonial Pipeline

- `content/attacks/colonial/`: 13 pasos (2:48), solo escenas existentes (usa la nota de rescate sin cuenta atrás).
- Rigor: CISA (AA21-131A) para TI frente a TO y la desconexión preventiva; la cuenta de VPN antigua sin MFA es lo que dijo el director ejecutivo ante el Senado (8-VI-2021), recogido por la prensa (el texto del testimonio no se pudo leer); ~75 bitcoin (~4,4 M$) pagados; el DOJ recuperó 63,7 BTC (~2,3 M$) el 7-VI-2021; directiva de la TSA del 27-V-2021 según S&P Global. Las cifras de 5.500 millas y ~45 % son de prensa. El comunicado del FBI, Colonial y el DOJ (cuerpo) no se pudieron leer. No afirmar autoría más allá de «DarkSide» (nombre del ransomware en CISA).

## Contenido de Log4Shell

- `content/attacks/log4shell/`: 14 pasos (3:02), solo escenas existentes.
- Rigor: leídos CISA (ED 22-02, AA21-356A), el blog de Apache (14-XII-2021) y el resumen del CSRB (11-VII-2022: «endémica», década o más, 19 recomendaciones, casi 80 organizaciones). Aviso de Alibaba Cloud a Apache el 24-XI-2021 y publicación hacia el 9-XII (CISA dice 10) vienen de prensa (InfoWorld); la versión 2.17.0 para el tercer CVE es de fuentes secundarias; que el CSRB no vio ataques significativos a infraestructuras críticas es de prensa (informe completo no leído). No hay recuento fiable de víctimas. No explicar el mecanismo ni mostrar cadenas aprovechables.

## Contenido de ILOVEYOU

- `content/attacks/iloveyou/`: 14 pasos (3:02), solo escenas existentes.
- Rigor: leídos CERT/CC (CA-2000-04, copia en Attrition), dos testimonios del GAO (10 y 18-V-2000), CBS/AP y Computerworld. Cifras de CERT/CC (>300.000 sistemas, 14:00) y GAO (>420.000 equipos, 18:00) miden cosas distintas; daños de 100 M a >10.000 M$ sin base fiable (GAO); las «14 agencias» son «según informes». El sospechoso **no se nombra** (nunca condenado; cargos retirados el 21-VIII-2000). No mostrar código del gusano.

## Contenido de SQL Slammer

- `content/attacks/slammer/`: 12 pasos (2:39), solo escenas existentes.
- Rigor: CAIDA (informe técnico, leído) para tamaño, velocidad, recuento y efectos; MS02-039 (leído) para el parche; InfoWorld (2010, leído) para cajeros, vuelos y la persistencia. The Register no se pudo leer. El 11,82 % de Corea del Sur es proporción de víctimas observadas, no balance de daños. No hay fuente leída sobre autoría: no se afirma. No mostrar el contenido del paquete.

## Contenido de Estonia 2007

- `content/attacks/estonia/`: 11 pasos (2:27), solo escenas existentes.
- Rigor: CCDCOE (Cyber Law Toolkit) y dos artículos de Computerworld (cable de EE. UU. de 4-VI-2007 y juicio de enero de 2008) leídos; ERR para la duración de 22 días. No se pudo leer el informe de StratCom ni el CSMonitor. Las cifras de pérdidas de Hansabank son dispares (1 M$ frente a ≥10 M€) y se marcan así; el casi un millón de ordenadores es una afirmación del ministro de Defensa. Atribución discutida: Rusia lo niega y la investigación no halló vínculo con el Kremlin. Sin condenas conocidas por los ataques. No se muestran herramientas ni direcciones.

## Contenido de Operación Aurora

- `content/attacks/aurora/`: 10 pasos (2:15), solo escenas existentes.
- Rigor: MIT Technology Review, Citizen Lab (incluye el texto de The New York Times) y el aviso 979352 de Microsoft leídos. No se pudieron leer el texto original de Google (12-I-2010), su actualización de marzo ni el informe de McAfee: lo que depende de ellos se cita a través de la prensa. Las cifras de empresas afectadas discrepan (20 según Google; ≥34 según investigadores). Origen en China según Google; atribución al Gobierno chino sin confirmar. El aviso de Microsoft no nombra a Google. No se explica la técnica.

## Contenido de Shamoon

- `content/attacks/shamoon/`: 12 pasos (2:45), solo escenas existentes.
- Rigor: CCDCOE, NBC (28-VIII-2012), CFR y dos análisis de Unit 42 leídos. No se pudieron leer el comunicado de Aramco, el aviso de CISA, Symantec, The Register, eWeek ni Dark Reading. Cifras de equipos dispares (30.000 según Aramco vía NBC; ~35.000 CFR). Que el ataque lo lanzara un infiltrado lo dice solo el CCDCOE (no contrastado); la atribución a Irán es de fuentes de inteligencia de EE. UU. sin pruebas públicas. RasGas solo consta en CFR. No se muestra código ni técnica; no se reproducen credenciales publicadas por los atacantes.

## Contenido de Target 2013

- `content/attacks/target/`: 12 pasos (2:43), solo escenas existentes.
- Rigor: Fiscalías de Connecticut, California y Washington D. C. (acuerdo de 23-V-2017), CBS y NBC/Reuters sobre el informe del Senado leídos. El informe del Senado, el comunicado de Target y Krebs no se pudieron leer (403): lo que dice el informe se cita a través de CBS/NBC. La fecha exacta del anuncio público (19-XII-2013) solo consta en un resumen parcial y no se afirma. No se halló el coste propio de Target ni procesos penales. Cifras: >41 M de cuentas de tarjeta y >60 M de clientes con datos de contacto (fiscalías); California habla de >40 M. El nombre del proveedor viene de CBS. No se muestra código ni técnica.

## Contenido de Sony Pictures 2014

- `content/attacks/sony/`: 11 pasos (2:35), solo escenas existentes.
- Rigor: Declaración del FBI (vía TechCrunch), CBS, RTÉ, CFR, el comunicado del Tesoro (2-I-2015) y AP vía PBS (2018) leídos. No se pudieron leer la página del FBI, la denuncia del Departamento de Justicia ni la cronología de AP, ni hay cifra de costes en las fuentes leídas. La atribución a Corea del Norte es la conclusión oficial del FBI, con negación norcoreana y expertos críticos; la acusación de 2018 a Park Jin Hyok es solo una acusación sin juicio. Las fechas exactas del estreno final no se leyeron. No se reproducen datos personales filtrados.

## Contenido de Mt. Gox

- `content/attacks/mtgox/`: 11 pasos (2:36), solo escenas existentes.
- Rigor: Fortune (reportaje de 2018 y noticia de 22-VI-2018), NBC/Reuters, ITPro y Cointelegraph leídos; CNN no se pudo leer (451). Las fuentes no distinguen entre bitcoin de clientes y propios (850.000 en total; 200.000 hallados, 650.000 dados por robados). Quién los robó no tiene condena; el acusado de blanquear 530.000 bitcoin lo niega y no se le acusa del robo. La hipótesis de un fraude interno es especulación de críticos. Sentencia de 15-III-2019: culpable de manipular datos, absuelto de malversación; el recurso se menciona según una fuente. No se muestra técnica.

## Contenido de Red eléctrica de Ucrania 2015

- `content/attacks/ukrainegrid/`: 12 pasos (2:50), solo escenas existentes.
- Rigor: Alerta de CISA (actualizada en 2021), CCDCOE, CFR y dos noticias de Reuters vía Fortune leídos; el informe de E-ISAC/SANS y el estudio de CyOTE no se pudieron leer. Clientes afectados: ~225.000 (CISA, CCDCOE) frente a más de 230.000 (CFR, sin fuente); la duración de hasta seis horas es solo de CFR. El papel de BlackEnergy como vía de entrada lo califica CISA de desconocido. Las eléctricas adicionales son una afirmación de ESET sin confirmación oficial. CISA no pudo revisar la evidencia técnica; la atribución a actores rusos es oficial (EE. UU., 2021), con el SBU de acuerdo y sin respuesta del Kremlin en los textos leídos. No se muestra técnica.

## Contenido de Banco de Bangladés 2016

- `content/attacks/bangladeshbank/`: 11 pasos (2:35), solo escenas existentes.
- Rigor: Fortune/Reuters (cuatro artículos de 2016), RFA/BenarNews (2019) y PCIJ (2020) leídos; SecurityWeek dio 403 y no se leyó la denuncia del Departamento de Justicia de 2018. Intentado: ~951 M$ (PCIJ; otras fuentes «casi mil millones»); 35 órdenes, 30 bloqueadas; 81 M$ a Filipinas; 20 M$ a Sri Lanka revertidos por un error de ortografía; ~15 M$ recuperados. Las cifras devueltas por un operador de casinos discrepan (RFA frente a PCIJ). Condenada solo la exdirectora de la sucursal (recurrió); la atribución a hackers norcoreanos es una alegación de la demanda de 2019, sin pruebas públicas en las fuentes leídas; la demanda de Bangladés se desestimó el 23-III-2020 (apelación sin resultado conocido). No se muestra técnica.

## Contenido de Pegasus

- `content/attacks/pegasus/`: 10 pasos (2:27), solo escenas existentes.
- Rigor: Citizen Lab (2016), TechCrunch (2016 y 2024), Amnistía Internacional (2025) y Meta (2025) leídos; The Hacker News dio 403, así que el desglose del veredicto (punitivos/compensatorios) no se leyó y solo se cita la cifra de Amnistía (más de 167 M$). No se leyó nada sobre la demanda de Apple de 2021 ni la lista de entidades del Departamento de Comercio: no se afirman. El día en que llegaron los SMS al laboratorio difiere entre Citizen Lab (10-11 de agosto) y TechCrunch (12). La atribución a los Emiratos es «probable», no afirmada. NSO niega abusos y estudia recurrir; lo probado en juicio se limita al caso de WhatsApp. No se explica la técnica.

## Contenido de Triton 2017

- `content/attacks/triton/`: 10 pasos (2:29), solo escenas existentes.
- Rigor: Mandiant (Google Cloud, 2017), MIT Technology Review (2019), alerta AL17-015 del Centro Canadiense, CSO (2019) y el aviso AA22-083A de CISA leídos; SecurityWeek dio 403, el informe MAR-17-352-01 dio 404 y el PDF del IC3 no se pudo extraer. La atribución al instituto de Moscú es de FireEye (2018, vía MIT), sin pruebas concluyentes; Mandiant en 2017 no atribuyó. La acusación de EE. UU. (24-III-2022) es una acusación, sin juicio; no se leyó la respuesta de Rusia ni las sanciones del Tesoro. La víctima no está nombrada: la prensa dice petroquímica saudí (relato del responsable de la respuesta), CISA dice «refinería extranjera». El objetivo de causar daño físico es una valoración con confianza moderada; el peor caso (gas tóxico) no es un hallazgo. La segunda instalación (2019) viene de CSO/FireEye, sin nombre. No se explica la técnica.

## Contenido de Capital One 2019

- `content/attacks/capitalone/`: 10 pasos (2:30), solo escenas existentes.
- Rigor: CBS, Fortune (AP), CyberScoop, Banking Dive y CFO leídos; SecurityWeek dio 403 y no se leyó la denuncia del Departamento de Justicia ni el comunicado de la OCC. Cifras: ~106 M de personas (100 M en EE. UU. y ~6 M en Canadá, CyberScoop); ~140.000 números de la seguridad social y ~80.000 de cuentas bancarias (AP). El día exacto del anuncio (julio de 2019) no se leyó. Aviso al banco de alguien que había conversado en línea con la acusada (CBS, fuerzas de seguridad). Banking Dive: condenada en junio de 2022 por fraude electrónico y cinco cargos de acceso no autorizado, sin pena fijada en el texto leído (no se afirma pena); Banking Dive dice que instaló minería de criptomonedas y AP que no hay pruebas de beneficio con los datos del banco. Sanción de la OCC de 80 M$ (6-VIII-2020) por la gestión de riesgos antes de migrar a la nube, orden de la Reserva Federal, terminada el 31-VIII-2022; demanda colectiva de 190 M$ (el banco y AWS niegan responsabilidad). Sin cifra de coste propio. No se explica la técnica.

## Contenido de Spectre y Meltdown 2018

- `content/attacks/spectre/`: 11 pasos (2:42), solo escenas existentes.
- Rigor: CERT/CC (VU#584653), Project Zero (el texto se truncó a dos tercios: el resto es un resumen), spectreattack.com, meltdownattack.com, Malwarebytes (11-I-2018) y la documentación actual del núcleo de Linux leídos. Aviso a Intel, AMD y ARM el 1-VI-2017; públicos el 3-I-2018 (el motivo de la fecha prevista del 9 no se leyó). Meltdown: casi todo Intel, algunos ARM y AMD sin aclarar; Spectre: casi todos los sistemas. Equipos independientes: Project Zero, Cyberus, Graz y Kocher con Rambus. No se sabe si se abusó en la práctica (spectreattack.com). La cifra de 10–15 % de CPU es de los servidores de una sola empresa, no una prueba comparativa; los problemas con equipos AMD son de Malwarebytes. No se halló la frase «no se puede arreglar con un parche de software». No se explica la técnica.

## Contenido de Kaseya 2021

- `content/attacks/kaseya/`: 10 pasos (2:29), solo escenas existentes.
- Rigor: CISA (alerta y guía), Rapid7, CyberScoop, ITPro y TechCrunch leídos; BleepingComputer, Dark Reading, FBI y el comunicado del Departamento de Justicia no se pudieron leer, así que lo de los cargos (8-XI-2021) se cita solo a través de TechCrunch. Cifras: Kaseya dice <60 clientes directos y <1.500 empresas en cadena; otras fuentes (CyberScoop, Bloomberg, Huntress, TechCrunch) hablan de más: se marcan como discrepantes. 70 M$ por una clave para todas las víctimas. La clave de 22-23-VII vino de un «tercero de confianza» y Kaseya no dijo si pagó (no se afirma que lo negara). REvil «se esfumó» unos diez días después (ITPro, sin fecha exacta); la Casa Blanca no atribuyó formalmente el ataque. Los dos acusados no se nombran: son acusaciones, sin juicio. Se corrigió el resumen del catálogo: era una vulnerabilidad, no una actualización. No se explica la técnica.

## Contenido de XZ Utils 2024

- `content/attacks/xz/`: 10 pasos (2:37), solo escenas existentes.
- Rigor: CISA, Red Hat, el aviso original de Andres Freund (Openwall), CNCF TAG Security, Akamai, Qualys y Snyk leídos. Versiones 5.6.0 (24-II-2024) y 5.6.1 (9-III); descubierto el 29-III (CNCF dice el 28). El código estaba en los paquetes de publicación, no en el repositorio. Las fuentes leídas no dan el empleador de Freund (no se afirma) y se contradicen en detalles: Fedora 40 frente a 41, el estado de Debian en la tabla de Qualys, el consejo de Arch. Ninguna informa de explotación real. La identidad es desconocida: «especulación de un Estado» se marca como conjetura general (Akamai); la intención (mala fe o cuenta comprometida) no consta. El agotamiento del mantenedor original no aparece en las páginas leídas y no se cuenta. Ninguna página recomienda explícitamente construir desde el repositorio ni compilaciones reproducibles: no se atribuyen. No se muestra técnica.

## Formato extendido (piloto: Stuxnet)

- `content/attacks/stuxnet/extended/` (id `stuxnet-extended`, 32 pasos, 16:48, voz ES/EN). Se enlaza desde la ficha («Versión extendida») y desde la portada del reproductor; `content/extended.ts` resuelve `-extended`.
- Escenas nuevas: `layers` (capas), `grid` (cuadrícula de celdas), `dossier` (expedientes que se escriben), `card` (fecha/cifra/cita), `chart` (gráfica que se dibuja), `flow` (cadena de etapas con testigo) e `inbox` (bandeja de correo). La escena `terminal` tiene `skin` (`console`, `log`, `notice`, `memo`, `chat`) y `timeline` tiene `layout: 'ledger'`; varíalos para no repetir aspecto. Las versiones cortas usan las escenas nuevas en vez de repetir `network` (clave `charts.<id>.*`, `flow.<id>.{name,desc}`, `inbox.<id>.{from,subject,preview}`). Claves i18n: `layers.<id>.{name,desc}`, `grid.<id>.{title,<leyenda>}`, `docs.<id>.{title,stamp,l1..lN}`, `cards.<id>.{kicker,main,caption}`.
- `scripts/generar-voces.mjs stuxnet-extended` (resuelve `<id>/extended`). Tras el piloto, replicar historia a historia **solo con aprobación del usuario**.
- `content/attacks/wannacry/extended/` (id `wannacry-extended`, 26 pasos, 13:04, voz ES/EN). Fuentes leídas: NAO, Talos, SecureWorks (vía Sophos), Casa Blanca (19-XII-2017), Microsoft, CISA. No leídas: MalwareTech, nota del DOJ (cargos de 2018), Europol; lo que depende de ellas se marca como informado. Cifras de trusts del NHS (81/236, 37 infectados, 6.912 citas) son de la NAO.
- `content/attacks/notpetya/extended/` (id `notpetya-extended`, 24 pasos, 12:06, voz ES/EN). Sin fuentes nuevas: reutiliza las ya leídas de la versión corta (CISA, Microsoft, Talos, ESET, SIPA/Columbia, Casa Blanca, UK, Merck). Cifras de Maersk (4.000 servidores, 45.000 PC, ~10 días / ~2 meses) vienen de SIPA.
- `content/attacks/mirai/extended/` (id `mirai-extended`, 25 pasos, 12:40, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta (CISA, USENIX 2017, Computerworld, CSMonitor, SEI, SC Media). Las 380.000 máquinas de Krebs son una presunción del autor y la hipótesis del juego en línea es de USENIX: ambas marcadas como no verificadas.
- `content/attacks/bluekeep/extended/` (id `bluekeep-extended`, 22 pasos, 10:58, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Los escenarios de contagio masivo se marcan como hipotéticos; la cifra de 950.000 es una estimación.
- `content/attacks/solarwinds/extended/` (id `solarwinds-extended`, 19 pasos, 9:38, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. 18.000 es máximo de descargas, no víctimas; la atribución al SVR figura como atribución sin juicio.
- `content/attacks/heartbleed/extended/` (id `heartbleed-extended`, 18 pasos, 9:18, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. El vector de Community Health Systems queda como no confirmado; el detenido en Canadá es un acusado sin desenlace conocido.
- `content/attacks/morris/extended/` (id `morris-extended`, 20 pasos, 10:02, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. La sentencia, el recurso y los costes por instalación vienen de Kehoe (fuente secundaria) y se marcan así.
- `content/attacks/colonial/extended/` (id `colonial-extended`, 17 pasos, 8:26, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. La VPN antigua es lo que dijo el director ejecutivo (según la prensa); solo se atribuye el nombre del ransomware (DarkSide).
- `content/attacks/log4shell/extended/` (id `log4shell-extended`, 17 pasos, 8:36, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Se leyeron CISA, Apache y el resumen del CSRB; fecha y autoría del aviso inicial vienen de la prensa. No hay recuento fiable de víctimas.
- `content/attacks/iloveyou/extended/` (id `iloveyou-extended`, 18 pasos, 9:16, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Las cifras de CERT/CC y del GAO miden cosas distintas; el sospechoso nunca fue condenado y no se nombra; las agencias afectadas son «según informes».
- `content/attacks/slammer/extended/` (id `slammer-extended`, 21 pasos, 11:01, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. La comparación con Code Red (37 min) viene del resumen del artículo de IEEE, no leído; la anécdota de Siebel es de InfoWorld.
- `content/attacks/estonia/extended/` (id `estonia-extended`, 24 pasos, 12:33, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Atribución discutida y sin condenas conocidas por los ataques; cifras de pérdidas de Hansabank dispares y el millón de ordenadores es del ministro; no se pudo leer StratCom ni CSMonitor.
- `content/attacks/aurora/extended/` (id `aurora-extended`, 23 pasos, 12:17, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Google y la comparación con otras campañas vienen de prensa y Citizen Lab; el texto original de Google no se pudo leer; atribución sin confirmar.
- `content/attacks/shamoon/extended/` (id `shamoon-extended`, 23 pasos, 12:09, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Lo del infiltrado es solo del CCDCOE; la atribución a Irán carece de pruebas públicas; RasGas solo consta en CFR.
- `content/attacks/target/extended/` (id `target-extended`, 24 pasos, 12:50, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. El informe del Senado se cita a través de CBS y NBC; el anuncio público exacto no se afirma.
- `content/attacks/sony/extended/` (id `sony-extended`, 22 pasos, 12:03, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Atribución oficial con negación y críticos; acusación de 2018 sin juicio; sin cifra de costes.
- `content/attacks/mtgox/extended/` (id `mtgox-extended`, 21 pasos, 11:23, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. El reparto entre bitcoin de clientes y propios no consta; quién robó sigue sin condena; el fraude interno es solo hipótesis.
- `content/attacks/ukrainegrid/extended/` (id `ukrainegrid-extended`, 23 pasos, 12:19, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. Atribución oficial sin juicio; la cifra de clientes difiere entre fuentes; las eléctricas adicionales son solo de ESET.
- `content/attacks/bangladeshbank/extended/` (id `bangladeshbank-extended`, 23 pasos, 12:44, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. La atribución a hackers norcoreanos es solo una alegación de la demanda de 2019; condena única de la exdirectora de la sucursal; cifras recuperadas discrepantes.
- `content/attacks/pegasus/extended/` (id `pegasus-extended`, 20 pasos, 11:02, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. Cifra del veredicto solo según Amnistía; sin datos leídos sobre la demanda de Apple de 2021; atribución a los Emiratos probable, no afirmada.
- `content/attacks/triton/extended/` (id `triton-extended`, 21 pasos, 11:24, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. Víctima sin nombre; atribución de FireEye sin pruebas concluyentes y acusación de 2022 sin juicio; el objetivo de daño físico es una valoración.
- `content/attacks/capitalone/extended/` (id `capitalone-extended`, 21 pasos, 11:57, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. La pena de la acusada no se leyó; la motivación (minería frente a sin beneficio) difiere entre fuentes; el fallo técnico se describe solo a alto nivel.
- `content/attacks/spectre/extended/` (id `spectre-extended`, 23 pasos, 12:20, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. No se sabe si se abusó de los fallos; la cifra de rendimiento es de una sola empresa; el texto de Project Zero se leyó truncado.
- `content/attacks/kaseya/extended/` (id `kaseya-extended`, 21 pasos, 11:29, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. Cifras de afectados discrepantes; clave de un tercero sin saber si hubo pago; acusaciones sin juicio (solo vía TechCrunch).
- `content/attacks/xz/extended/` (id `xz-extended`, 22 pasos, 12:27, voz ES/EN). Sin fuentes nuevas: reutiliza las de la versión corta. Sin fuentes nuevas: reutiliza las de la versión corta. Identidad desconocida; la especulación de un Estado es una conjetura general; sin explotación real confirmada; el empleador de Freund no consta.
- Fuentes no leídas (Wired/Zetter, NYT/Sanger, De Volkskrant, cronología del OIEA, Broadcom, cuerpo de la charla TED): lo que dependía de ellas se marca como informado/no confirmado.

## Siguientes fases (una por ataque)

- Candidatos: ver `docs/PROXIMAS.md` («Próximamente»: Ashley Madison, Ronin, Optus, Conti y Costa Rica, Change Healthcare y Bybit; la lista de «Otras ideas» sigue ahí).
- Seguir `_template/README.md`; verificar cada dato con fuentes (los resúmenes "Próximamente" son de conocimiento general).
- Ajustar `FASE` (y `ATTACK` en la de cinemática) en `tests/e2e/capturas*.spec.ts` antes de `npm run capturas`.
- Las clases CSS `cine-control*` son de los botones del reproductor: no usarlas en escenas.
- Las categorías son `worm`, `ransomware`, `sabotage`, `botnet`, `espionage`, `vulnerability`, `breach` y `fraud`.
- Sin casos «Próximamente»: `tests/unit/hub.test.tsx` simula el estado bloqueado quitándole `load` a XZ Utils solo durante esas pruebas. Al añadir un caso nuevo sin `load`, puede usarse directamente.
- Licencia del repositorio: MIT (`LICENSE`, titular D1se0).

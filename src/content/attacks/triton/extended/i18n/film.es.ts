/** Textos de la versión extendida de Triton 2017. */
export const filmEs = {
  title: 'Triton 2017, a fondo',
  subtitle: 'La historia completa del ataque a los sistemas de seguridad de una planta',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo evaluado y lo alegado se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: '2017',
      narration:
        'Dos mil diecisiete. En una planta industrial hay sistemas pensados para una sola cosa: impedir una catástrofe cuando todo lo demás falla. Esta es la historia de un ataque que apuntó justo a ellos.',
      heading: 'Atacar a quien protege',
      body: 'Pocas veces un ataque ha buscado desactivar la última barrera.',
    },
    plant: {
      title: 'Cómo funciona una planta industrial',
      narration:
        'Una planta química o una refinería funciona con procesos continuos: temperatura, presión y caudales que deben mantenerse dentro de límites. Un sistema de control los ajusta en tiempo real. Los ingenieros lo programan desde estaciones de ingeniería. Si ese sistema falla, entra en juego otra capa pensada para proteger a las personas y al entorno. Entender estas dos capas, control y seguridad, es la clave para entender por qué este caso preocupó tanto a los especialistas.',
      heading: 'Dos capas, dos funciones',
      body: 'Una explicación general de la arquitectura industrial.',
    },
    sis: {
      title: 'La última barrera',
      narration:
        'En una planta industrial, el sistema de control lleva el proceso. Por encima, un sistema instrumentado de seguridad vigila de forma independiente y, si algo sale de los límites, lleva la planta a un estado seguro o la apaga. Es la capa que evita que un fallo se convierta en un accidente.',
      note: 'Google/Mandiant (2017). Esquema simplificado.',
      heading: 'Un sistema para cuando todo falla',
      body: 'Es la capa que evita que un fallo se convierta en un accidente.',
      technical:
        'Mandiant: un sistema de seguridad es «un sistema de control autónomo que supervisa de forma independiente el estado del proceso». Si el proceso sale de límites seguros, intenta devolverlo a un estado seguro o hace una parada segura.',
    },
    whosafe: {
      title: 'Quién vigila a quién',
      narration:
        'Mandiant define el sistema de seguridad como un sistema de control autónomo que supervisa de forma independiente el estado del proceso. La palabra clave es independiente: no obedece al sistema de control normal, y por eso puede actuar aunque este falle. Si el proceso sale de límites seguros, intenta devolverlo a un estado seguro o hace una parada segura. Su manipulación es especialmente delicada, porque es lo último que queda entre un fallo y un accidente.',
      heading: 'La última barrera',
      body: 'Que sea independiente es lo que lo hace valioso, y un blanco.',
    },
    shutdown: {
      title: 'Junio de 2017',
      narration:
        'En junio de dos mil diecisiete, el sistema de seguridad de una planta de Oriente Medio detuvo la instalación. Parecía una parada más. Las investigaciones posteriores encontraron algo muy distinto. En agosto hubo otra, y más sistemas saltaron.',
      note: 'MIT Technology Review y CISA (2022).',
      heading: 'Una parada que no era normal',
      body: 'En agosto hubo otra, y más sistemas saltaron.',
      technical:
        'MIT Technology Review: la actividad «provocó una respuesta de un sistema de seguridad en junio de 2017, que paró la planta», y en agosto saltaron más sistemas. Mandiant: el sistema inició una parada segura cuando el código entre unidades redundantes falló una validación.',
    },
    victim: {
      title: '¿Qué planta?',
      narration:
        'Ninguna fuente identifica con seguridad a la víctima. La prensa habla de una petroquímica en Arabia Saudí; las autoridades de Estados Unidos hablan de una refinería extranjera en Oriente Medio. Los expertos no la nombraron para proteger el intercambio de información.',
      note: 'MIT Technology Review, CSO y CISA (2022). La localización es aproximada.',
      heading: 'Una víctima sin nombre',
      body: 'Los expertos no la nombraron para proteger el intercambio de información.',
      technical:
        'MIT Technology Review y CSO: una petroquímica en Arabia Saudí, según el responsable de la respuesta; ninguna fuente nombra a la empresa. Mandiant (2017): «una organización de infraestructura crítica», sin lugar. CISA (2022): «una refinería extranjera».',
    },
    victim2: {
      title: 'La víctima sin nombre',
      narration:
        'Un detalle llamativo: la víctima nunca ha sido identificada oficialmente. La prensa habla de una petroquímica saudí, según el relato del responsable de la respuesta; CISA solo dice una refinería extranjera. Esta discrepancia se mantiene tal cual.',
      heading: 'Sin nombre propio',
      body: 'Prensa y CISA no dicen lo mismo, y se señala.',
    },
    access: {
      title: 'Meses de paciencia',
      narration:
        'Según las fuentes, los atacantes llevaban tiempo dentro de la red corporativa. Hasta casi un año antes de llegar a la estación desde la que se programa el sistema de seguridad. La red de oficina y la de seguridad no deberían ser la misma. En la práctica: separa la red de seguridad de la de control y de la corporativa.',
      note: 'Esquema ilustrativo. MIT Technology Review y CSO (FireEye, 2019). No se explica cómo.',
      heading: 'De la oficina a la planta',
      body: 'La red de oficina y la de seguridad no deberían ser la misma.',
      technical:
        'MIT Technology Review: los intrusos parecían estar dentro de la red corporativa desde 2014. CSO (FireEye): casi un año en la red antes de llegar a la estación de ingeniería del sistema de seguridad.',
      defense: 'Separa la red de seguridad de la de control y de la corporativa.',
    },
    framework: {
      title: 'Una herramienta para los sistemas de seguridad',
      narration:
        'El programa, conocido como Triton, Trisis o HatMan, estaba diseñado para interactuar con controladores de seguridad de una marca concreta. Era la primera vez que se veía algo así. Atacar la última barrera es distinto de atacar el proceso. En la práctica: trata los sistemas de seguridad como objetivo, no solo los de producción.',
      note: 'Mandiant y Canadá (alerta AL17-015). La afirmación de que era la primera vez es de los analistas.',
      heading: 'Apuntar a lo que protege',
      body: 'Atacar la última barrera es distinto de atacar el proceso.',
      technical:
        'Mandiant: «un marco de ataque diseñado para interactuar con controladores de seguridad Triconex». Canadá (AL17-015): código «diseñado específicamente para comprometer el funcionamiento de controladores de seguridad Triconex de Schneider Electric», también llamado TRITON, TRISIS y HatMan.',
      defense: 'Trata los sistemas de seguridad como objetivo, no solo los de producción.',
    },
    names: {
      title: 'Un programa con tres nombres',
      narration:
        'El programa tiene varios nombres según quien lo cuente. Mandiant lo describe como un marco de ataque diseñado para interactuar con controladores de seguridad Triconex. El aviso de Canadá lo llama TRITON, TRISIS y HatMan, y dice que estaba diseñado específicamente para comprometer el funcionamiento de controladores de Schneider Electric. Son varios nombres para lo mismo, y conviene saberlo para no creer que son casos distintos al leer informes de distintas empresas.',
      heading: 'Un caso, varios nombres',
      body: 'Cada empresa de seguridad bautiza a su manera.',
    },
    mistake: {
      title: 'Un error que los delató',
      narration:
        'Los analistas creen que un error de los atacantes hizo que el sistema de seguridad parara la planta, y que así fueron descubiertos. Su objetivo a largo plazo podría haber sido causar daño físico. El fallo del atacante activó justo la protección que quería burlar. En la práctica: una parada inesperada merece investigarse a fondo, no solo reiniciarse.',
      note: 'Mandiant, MIT Technology Review y CSO. Consola explicativa.',
      heading: 'La barrera funcionó',
      body: 'El fallo del atacante activó justo la protección que quería burlar.',
      technical:
        'Mandiant (confianza moderada): el atacante «cerró las operaciones sin querer mientras desarrollaba la capacidad de causar daño físico». CSO: el ataque «falló porque un error de los atacantes provocó una parada de emergencia». MIT: el peor escenario, escape de ácido sulfhídrico o explosiones, no es un hallazgo.',
      defense: 'Una parada inesperada merece investigarse a fondo, no solo reiniciarse.',
    },
    moderate: {
      title: 'Qué significa confianza moderada',
      narration:
        'Mandiant dice, con confianza moderada, que el atacante cerró las operaciones sin querer mientras desarrollaba la capacidad de causar daño físico. Esa expresión importa: es una valoración, no un hecho probado. El objetivo de causar daño es una conclusión de analistas. Y el peor escenario posible, un escape de gas tóxico o explosiones, que cita MIT, no es un hallazgo: nadie dice que estuviera cerca de ocurrir. Separar lo evaluado de lo comprobado es parte del rigor.',
      heading: 'Valoración frente a hecho',
      body: 'El peor escenario no es un hallazgo.',
    },
    alert: {
      title: 'De la parada al aviso',
      narration:
        'Entre las paradas y la publicación del análisis pasaron seis meses. En dos mil diecinueve, FireEye informó de una segunda instalación no nombrada. Otro objetivo no nombrado, sin más detalle público. En la práctica: comparte lo que descubras con otros operadores: lo que te pasó puede pasarles.',
      note: 'MIT Technology Review, Mandiant, CSO. Las fechas de junio y agosto se simplifican al primer día del mes.',
      heading: 'Cronología',
      body: 'Otro objetivo no nombrado, sin más detalle público.',
      technical:
        'Junio y agosto de 2017: paradas (MIT). 14-XII-2017: análisis de Mandiant. 21-XII-2017: alerta de Canadá. 10-IV-2019: CSO recoge que FireEye halló «una segunda instalación de infraestructura crítica» sin nombre.',
      defense: 'Comparte lo que descubras con otros operadores: lo que te pasó puede pasarles.',
    },
    second: {
      title: 'Una segunda instalación',
      narration:
        'En abril de dos mil diecinueve, CSO recogió que FireEye halló una segunda instalación de infraestructura crítica, sin nombre, que había sido atacada con las mismas herramientas. Eso cambia la lectura del caso: no era un incidente aislado, sino una capacidad usada más de una vez. Pero hay límites: la fuente es una sola, no se identifica la instalación y no hay detalles sobre su desenlace. Se cuenta con esa cautela.',
      heading: 'No fue un caso aislado',
      body: 'Una fuente, sin nombre de la instalación.',
    },
    attrib: {
      title: '¿Quién?',
      narration:
        'En dos mil diecisiete nadie atribuyó el ataque. En dos mil dieciocho, FireEye vinculó un instituto científico de Moscú. En dos mil veintidós, Estados Unidos acusó a un empleado de ese instituto. Son acusaciones, sin juicio. Los analistas matizaron que no hallaron pruebas definitivas de que el instituto desarrollara el programa. En la práctica: cuando una atribución es oficial, aun así distingue acusación de condena.',
      note: 'Mandiant, MIT Technology Review y CISA (2022). Consola explicativa.',
      heading: 'Una atribución oficial, sin condena',
      body: 'Los analistas matizaron que no hallaron pruebas definitivas de que el instituto desarrollara el programa.',
      technical:
        'Mandiant (2017): «no hemos atribuido el incidente a un actor». MIT: FireEye (2018) halló una dirección IP registrada al instituto de Moscú, pero «no halló pruebas concluyentes». CISA (AA22-083A): acusación de EE. UU. (24-III-2022) a un empleado del instituto de «intento de acceder a redes protegidas de EE. UU. y causar daño a una instalación energética». No consta respuesta de Rusia en los textos leídos.',
      defense: 'Cuando una atribución es oficial, aun así distingue acusación de condena.',
    },
    indict: {
      title: 'Una acusación no es una sentencia',
      narration:
        'CISA recoge que, el veinticuatro de marzo de dos mil veintidós, Estados Unidos acusó a un empleado del instituto de Moscú de intento de acceder a redes protegidas de EE. UU. y causar daño a una instalación energética. Es una acusación: no hay juicio. De la atribución previa de FireEye, basada en una dirección IP registrada al instituto, MIT dice que no halló pruebas concluyentes. En los textos leídos no consta respuesta de Rusia. Y la empresa Mandiant, en dos mil diecisiete, no atribuyó el incidente.',
      heading: 'Tres niveles de certeza',
      body: 'Atribución de la empresa, acusación y sin juicio.',
    },
    keyswitch: {
      title: 'Una llave física',
      narration:
        'Los controladores tienen un interruptor físico. Los fabricantes recomiendan no dejarlo en modo programa salvo durante tareas programadas, y que la red de seguridad esté aislada. Un interruptor físico no se cambia desde internet. En la práctica: comprueba hoy en qué posición están las llaves de tus controladores de seguridad.',
      note: 'Mandiant y Canadá (guía de Schneider).',
      heading: 'La barrera que no es de software',
      body: 'Un interruptor físico no se cambia desde internet.',
      technical:
        'Mandiant: «en los controladores Triconex, las llaves no deben dejarse en modo PROGRAMA salvo en tareas programadas». Canadá (guía de Schneider): redes de seguridad aisladas por zonas y conductos según IEC 62443; los controladores no deben quedar en modo «Program»; alarma en el puesto de operador si lo están.',
      defense: 'Comprueba hoy en qué posición están las llaves de tus controladores de seguridad.',
    },
    keys: {
      title: 'La llave física',
      narration:
        'Una medida sorprendentemente simple es la llave física. Mandiant dice que en los controladores Triconex las llaves no deben dejarse en modo programa salvo en tareas programadas. La guía de Schneider citada por Canadá añade que debe sonar una alarma en el puesto de operador si lo están. Es una barrera que no depende de software: alguien tiene que girar algo con la mano. Esa es la idea de fondo: algunas defensas deben ser físicas.',
      heading: 'Una defensa que no es código',
      body: 'Algunas barreras deben depender de una persona.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Aislar la red de seguridad, vigilar la posición de la llave, proteger las estaciones de ingeniería, monitorizar el tráfico industrial, exigir autenticación fuerte y compartir lo aprendido. La mayoría es de Mandiant, Schneider y CISA. En la práctica: pregunta quién puede alcanzar la red de seguridad de tu planta desde la oficina.',
      heading: 'Recomendaciones de las fuentes',
      body: 'La mayoría es de Mandiant, Schneider y CISA.',
      technical:
        'Mandiant: separar las redes de seguridad, estaciones de ingeniería sin doble conexión, llaves físicas, listas blancas de aplicaciones y monitorización de tráfico. CISA (2022): segmentar TI de sistemas industriales, autenticación multifactor en el acceso remoto y detección de intrusiones.',
      defense: 'Pregunta quién puede alcanzar la red de seguridad de tu planta desde la oficina.',
    },
    measures: {
      title: 'Medidas de Mandiant y de CISA',
      narration:
        'Mandiant recomienda separar las redes de seguridad de las demás, evitar estaciones de ingeniería con doble conexión, usar llaves físicas, listas blancas de aplicaciones y monitorizar el tráfico. CISA, en dos mil veintidós, añade segmentar los sistemas de tecnología de la información de los industriales, autenticación multifactor en el acceso remoto y detección de intrusiones. Ninguna es sofisticada. Lo difícil es aplicarlas bien y mantenerlas durante décadas en plantas que no se pueden detener.',
      heading: 'Lo básico, mantenido',
      body: 'Aplicar bien lo sencillo evita la mayoría de los problemas.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El caso dejó cuatro lecciones. Atacar el sistema de seguridad es atacar la última barrera. Un error del atacante activó la protección y lo delató. Ni la víctima ni el origen están confirmados por las fuentes. Y la acusación de dos mil veintidós es solo eso: una acusación, sin juicio.',
      heading: 'Defensa en capas',
      body: 'Aislar la red de seguridad, vigilar las llaves físicas y compartir lo descubierto.',
      defense: 'Revisa quién puede llegar a tu red de seguridad industrial desde la oficina.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    err1: 'Un error del atacante activa la protección',
    err2: 'El sistema de seguridad para la planta',
    err3: 'Así se descubre la intrusión',
    none: '2017: nadie atribuye el ataque (Mandiant)',
    inst: '2018: FireEye vincula un instituto científico de Moscú',
    indict: '24 de marzo de 2022: EE. UU. acusa a un empleado del instituto',
    unproven: 'Acusación, sin juicio; sin respuesta de Rusia en los textos leídos',
    x_whosafe_1: 'Mandiant: sistema autónomo que supervisa de forma independiente',
    x_whosafe_2: 'Si el proceso sale de límites: lo devuelve a un estado seguro',
    x_whosafe_3: 'O hace una parada segura',
    x_whosafe_4: 'Es lo último entre un fallo y un accidente',
    x_names_1: 'Mandiant: marco de ataque para controladores Triconex',
    x_names_2: 'Canadá (AL17-015): TRITON, TRISIS y HatMan',
    x_names_3: 'Diseñado para controladores de Schneider Electric',
    x_names_4: 'Mismo caso: distintos nombres según la empresa',
    x_moderate_1: 'Confianza moderada: es una valoración',
    x_moderate_2: 'Objetivo de causar daño físico: conclusión de analistas',
    x_moderate_3: 'Peor escenario (MIT): no es un hallazgo',
    x_moderate_4: 'Separar lo evaluado de lo comprobado',
    x_second_1: 'Junio y agosto de 2017: paradas (MIT)',
    x_second_2: '14 de diciembre de 2017: análisis de Mandiant',
    x_second_3: '21 de diciembre de 2017: alerta de Canadá',
    x_second_4: '10 de abril de 2019: CSO, una segunda instalación sin nombre',
    x_victim2_1: 'Prensa: petroquímica saudí (relato del responsable de la respuesta)',
    x_victim2_2: 'CISA: «refinería extranjera»',
    x_victim2_3: 'Sin nombre oficial de la víctima',
    x_victim2_4: 'Se mantiene la discrepancia sin resolverla',
    x_indict_1: '2017, Mandiant: no atribuyó el incidente',
    x_indict_2: '2018, FireEye: una IP del instituto, sin pruebas concluyentes (MIT)',
    x_indict_3: '24 de marzo de 2022: acusación de EE. UU. a un empleado',
    x_indict_4: 'Sin juicio; sin respuesta de Rusia en los textos leídos',
    x_keys_1: 'Llaves fuera del modo programa, salvo tareas programadas',
    x_keys_2: 'Alarma en el puesto de operador si lo están',
    x_keys_3: 'Barrera física: alguien debe girarla',
    x_keys_4: 'No depende del software',
    x_measures_1: 'Redes de seguridad separadas de las demás',
    x_measures_2: 'Estaciones de ingeniería sin doble conexión',
    x_measures_3: 'Listas blancas y monitorización del tráfico',
    x_measures_4: 'CISA: segmentar TI/industrial, multifactor, detección',
  },
  layers: {
    process: {
      name: 'El proceso',
      desc: 'Lo que produce la planta.',
    },
    control: {
      name: 'Sistema de control',
      desc: 'Lo opera día a día.',
    },
    safety: {
      name: 'Sistema de seguridad',
      desc: 'Independiente: lleva la planta a un estado seguro.',
    },
    physical: {
      name: 'Protecciones físicas',
      desc: 'Válvulas y barreras que no dependen del software.',
    },
    barrierit: {
      name: 'Aislamiento',
      desc: 'Red de seguridad separada.',
    },
    mistakeit: {
      name: 'Llave física',
      desc: 'Fuera de modo programa.',
    },
    unnamedit: {
      name: 'Vigilancia',
      desc: 'Del tráfico industrial.',
    },
    chargeit: {
      name: 'Intercambio',
      desc: 'Compartir lo descubierto.',
    },
  },
  flow: {
    corp: {
      name: 'Red corporativa',
      desc: 'Con intrusos durante mucho tiempo.',
    },
    workstation: {
      name: 'Estación de ingeniería',
      desc: 'Desde donde se programa el sistema de seguridad.',
    },
    sis: {
      name: 'Sistema de seguridad',
      desc: 'El objetivo final.',
    },
  },
  places: {
    gulf: 'Oriente Medio',
  },
  cards: {
    shutdown: {
      kicker: 'Planta de Oriente Medio',
      main: 'Junio de 2017',
      caption: 'Una parada que parecía una más.',
    },
    plant: {
      kicker: 'Dos capas',
      main: 'Una controla el proceso; la otra lo detiene si es peligroso',
      caption: 'Explicación general de la arquitectura industrial.',
    },
    intro: {
      kicker: 'Triton',
      main: '2017',
      caption: 'Un ataque contra la última barrera de seguridad.',
    },
  },
  docs: {
    tool: {
      title: 'La herramienta',
      stamp: 'Mandiant',
      l1: 'Marco de ataque para controladores de seguridad.',
      l2: 'Llamado Triton, Trisis o HatMan.',
      l3: 'De una marca concreta.',
    },
    goal: {
      title: 'El objetivo',
      stamp: 'Mandiant · MIT',
      l1: 'Capacidad de causar daño físico (confianza moderada).',
      l2: 'Peor caso: escape de gas tóxico o explosión.',
      l3: 'No es un hallazgo.',
    },
    keys: {
      title: 'La llave',
      stamp: 'Mandiant',
      l1: 'Un interruptor físico en cada controlador.',
      l2: 'No dejarlo en modo programa.',
      l3: 'Alarma si lo está.',
    },
    segment: {
      title: 'Segmentación',
      stamp: 'Schneider',
      l1: 'Redes de seguridad aisladas.',
      l2: 'Zonas y conductos (IEC 62443).',
      l3: 'Sin acceso desde la oficina.',
    },
  },
  milestones: {
    june: 'Junio de 2017: la primera parada',
    august: 'Agosto de 2017: otra parada',
    dec: '14 de diciembre de 2017: análisis de Mandiant',
    second: '10 de abril de 2019: una segunda instalación, sin nombre',
  },
  measures: {
    segregate: 'Aislar la red de seguridad',
    key: 'Vigilar la llave física',
    workstation: 'Proteger las estaciones de ingeniería',
    monitor: 'Monitorizar el tráfico industrial',
    mfa: 'Autenticación fuerte',
    share: 'Compartir lo aprendido',
  },
  ending: {
    stats: {
      months: {
        value: '{{n, number}}',
        label: 'paradas en 2017 (junio y agosto)',
      },
      since: {
        value: '{{n}}',
        label: 'año desde el que, según MIT, estaban en la red corporativa',
      },
      second: {
        value: '{{n, number}}',
        label: 'instalaciones afectadas conocidas (la segunda, sin nombre)',
      },
      rewards: {
        value: '{{n, number}} M$',
        label: 'de recompensa de EE. UU. (CISA, 2022)',
      },
    },
    lessons: {
      barrier: 'Atacar el sistema de seguridad es atacar la última barrera.',
      mistake: 'Un error del atacante activó la protección y lo delató.',
      unnamed: 'Ni la víctima ni el origen están confirmados por las fuentes.',
      charge: 'La acusación de 2022 es solo eso: una acusación, sin juicio.',
    },
    protections: {
      segregate: 'Aísla la red de seguridad de la de control y la corporativa.',
      key: 'Mantén los controladores fuera de modo programa.',
      workstation: 'Protege las estaciones de ingeniería.',
      monitor: 'Monitoriza el tráfico industrial.',
      mfa: 'Exige autenticación fuerte en el acceso remoto.',
      share: 'Comparte lo que descubras con otros operadores.',
    },
  },
};

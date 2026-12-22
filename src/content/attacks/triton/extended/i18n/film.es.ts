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
    access: {
      title: 'Meses de paciencia',
      narration:
        'Según las fuentes, los atacantes llevaban tiempo dentro de la red corporativa. Hasta casi un año antes de llegar a la estación desde la que se programa el sistema de seguridad. La red de oficina y la de seguridad no deberían ser la misma.',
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
        'El programa, conocido como Triton, Trisis o HatMan, estaba diseñado para interactuar con controladores de seguridad de una marca concreta. Era la primera vez que se veía algo así. Atacar la última barrera es distinto de atacar el proceso.',
      note: 'Mandiant y Canadá (alerta AL17-015). La afirmación de que era la primera vez es de los analistas.',
      heading: 'Apuntar a lo que protege',
      body: 'Atacar la última barrera es distinto de atacar el proceso.',
      technical:
        'Mandiant: «un marco de ataque diseñado para interactuar con controladores de seguridad Triconex». Canadá (AL17-015): código «diseñado específicamente para comprometer el funcionamiento de controladores de seguridad Triconex de Schneider Electric», también llamado TRITON, TRISIS y HatMan.',
      defense: 'Trata los sistemas de seguridad como objetivo, no solo los de producción.',
    },
    mistake: {
      title: 'Un error que los delató',
      narration:
        'Los analistas creen que un error de los atacantes hizo que el sistema de seguridad parara la planta, y que así fueron descubiertos. Su objetivo a largo plazo podría haber sido causar daño físico. El fallo del atacante activó justo la protección que quería burlar.',
      note: 'Mandiant, MIT Technology Review y CSO. Consola explicativa.',
      heading: 'La barrera funcionó',
      body: 'El fallo del atacante activó justo la protección que quería burlar.',
      technical:
        'Mandiant (confianza moderada): el atacante «cerró las operaciones sin querer mientras desarrollaba la capacidad de causar daño físico». CSO: el ataque «falló porque un error de los atacantes provocó una parada de emergencia». MIT: el peor escenario, escape de ácido sulfhídrico o explosiones, no es un hallazgo.',
      defense: 'Una parada inesperada merece investigarse a fondo, no solo reiniciarse.',
    },
    alert: {
      title: 'De la parada al aviso',
      narration:
        'Entre las paradas y la publicación del análisis pasaron seis meses. En dos mil diecinueve, FireEye informó de una segunda instalación no nombrada. Otro objetivo no nombrado, sin más detalle público.',
      note: 'MIT Technology Review, Mandiant, CSO. Las fechas de junio y agosto se simplifican al primer día del mes.',
      heading: 'Cronología',
      body: 'Otro objetivo no nombrado, sin más detalle público.',
      technical:
        'Junio y agosto de 2017: paradas (MIT). 14-XII-2017: análisis de Mandiant. 21-XII-2017: alerta de Canadá. 10-IV-2019: CSO recoge que FireEye halló «una segunda instalación de infraestructura crítica» sin nombre.',
      defense: 'Comparte lo que descubras con otros operadores: lo que te pasó puede pasarles.',
    },
    attrib: {
      title: '¿Quién?',
      narration:
        'En dos mil diecisiete nadie atribuyó el ataque. En dos mil dieciocho, FireEye vinculó un instituto científico de Moscú. En dos mil veintidós, Estados Unidos acusó a un empleado de ese instituto. Son acusaciones, sin juicio. Los analistas matizaron que no hallaron pruebas definitivas de que el instituto desarrollara el programa.',
      note: 'Mandiant, MIT Technology Review y CISA (2022). Consola explicativa.',
      heading: 'Una atribución oficial, sin condena',
      body: 'Los analistas matizaron que no hallaron pruebas definitivas de que el instituto desarrollara el programa.',
      technical:
        'Mandiant (2017): «no hemos atribuido el incidente a un actor». MIT: FireEye (2018) halló una dirección IP registrada al instituto de Moscú, pero «no halló pruebas concluyentes». CISA (AA22-083A): acusación de EE. UU. (24-III-2022) a un empleado del instituto de «intento de acceder a redes protegidas de EE. UU. y causar daño a una instalación energética». No consta respuesta de Rusia en los textos leídos.',
      defense: 'Cuando una atribución es oficial, aun así distingue acusación de condena.',
    },
    keyswitch: {
      title: 'Una llave física',
      narration:
        'Los controladores tienen un interruptor físico. Los fabricantes recomiendan no dejarlo en modo programa salvo durante tareas programadas, y que la red de seguridad esté aislada. Un interruptor físico no se cambia desde internet.',
      note: 'Mandiant y Canadá (guía de Schneider).',
      heading: 'La barrera que no es de software',
      body: 'Un interruptor físico no se cambia desde internet.',
      technical:
        'Mandiant: «en los controladores Triconex, las llaves no deben dejarse en modo PROGRAMA salvo en tareas programadas». Canadá (guía de Schneider): redes de seguridad aisladas por zonas y conductos según IEC 62443; los controladores no deben quedar en modo «Program»; alarma en el puesto de operador si lo están.',
      defense: 'Comprueba hoy en qué posición están las llaves de tus controladores de seguridad.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Aislar la red de seguridad, vigilar la posición de la llave, proteger las estaciones de ingeniería, monitorizar el tráfico industrial, exigir autenticación fuerte y compartir lo aprendido. La mayoría es de Mandiant, Schneider y CISA.',
      heading: 'Recomendaciones de las fuentes',
      body: 'La mayoría es de Mandiant, Schneider y CISA.',
      technical:
        'Mandiant: separar las redes de seguridad, estaciones de ingeniería sin doble conexión, llaves físicas, listas blancas de aplicaciones y monitorización de tráfico. CISA (2022): segmentar TI de sistemas industriales, autenticación multifactor en el acceso remoto y detección de intrusiones.',
      defense: 'Pregunta quién puede alcanzar la red de seguridad de tu planta desde la oficina.',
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

/** Textos de la cinemática de Log4Shell. */
export const filmEs = {
  title: 'Log4Shell',
  subtitle: 'El fallo que estaba dentro de todo',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y no se muestra cómo se explota el fallo ni código alguno.',
  steps: {
    library: {
      title: 'Una pieza que nadie veía',
      narration:
        'Casi todo programa guarda un diario de lo que hace. Log4j era una de las bibliotecas que lo escribían, y estaba dentro de miles de productos.',
      note: 'Esquema ilustrativo. Descripción según el informe del CSRB.',
      heading: 'El diario de los programas',
      body: 'Cuando algo falla, alguien tiene que poder leer qué pasó. Por eso casi todas las aplicaciones registran sus eventos, y muchas lo hacían con la misma pieza.',
      technical:
        'El CSRB define Log4j como un marco de registro de código abierto, basado en Java, incorporado en miles de otros paquetes de software.',
      defense:
        'Lo que no sabes que usas, no lo puedes vigilar: conviene saber de qué piezas se compone tu software.',
    },
    volunteers: {
      title: 'Mantenido por voluntarios',
      narration:
        'Detrás de una pieza que usaban gigantes de la industria había un equipo pequeño que trabajaba, en gran parte, por convicción.',
      note: 'El CSRB habla del software de código abierto «con pocos recursos y dirigido por voluntarios».',
      heading: 'Un equipo pequeño, un uso enorme',
      body: 'El código abierto lo mantiene gente que, a menudo, no cobra por ello. Empresas de todo el mundo dependían de ese trabajo sin saberlo.',
      technical:
        'Log4j es un proyecto de Apache Logging Services. El CSRB recomienda más recursos para la seguridad del software de código abierto.',
      defense: 'Si tu empresa depende de un proyecto abierto, apoyarlo es parte de tu seguridad.',
    },
    discovery: {
      title: 'El aviso',
      narration:
        'El 24 de noviembre de 2021, un investigador del equipo de seguridad de Alibaba Cloud avisa a la fundación Apache de un fallo grave.',
      note: 'Fecha y autoría según la prensa (InfoWorld); el texto del aviso original no se pudo leer.',
      heading: 'Un aviso discreto',
      body: 'Lo correcto al encontrar un fallo así es avisar en privado para que se pueda arreglar antes de que lo sepa todo el mundo. Así empezó.',
      technical:
        'La prensa atribuye el aviso a Chen Zhaojun, de Alibaba Cloud. El fallo se registró como CVE-2021-44228 y CISA lo describe como una vulnerabilidad de ejecución remota de código.',
      defense:
        'Ten un canal claro para que te avisen de fallos en tu software y respóndelo con rapidez.',
    },
    flaw: {
      title: 'Un diario que obedecía',
      narration:
        'El fallo hacía que un texto recibido de fuera, que solo debía anotarse, pudiera acabar tratándose como una orden.',
      note: 'Esquema ilustrativo: no se muestra cómo se provoca.',
      heading: 'Lo que debía anotar, lo interpretaba',
      body: 'Un programa recibe datos de desconocidos y los anota. Si al anotarlos los interpreta, quien controle esos datos controla algo del programa.',
      technical:
        'Era una ejecución remota de código en un componente que procesaba texto de entrada. No se explica aquí el mecanismo ni se muestra ninguna cadena aprovechable.',
      defense: 'Trata siempre lo que viene de fuera como datos, nunca como instrucciones.',
    },
    public: {
      title: 'El fallo se hace público',
      narration:
        'Hacia el 9 de diciembre el fallo se conoce. En cuestión de horas, quien quiera puede buscar sistemas que lo tengan.',
      note: 'Algunas fuentes dan el 10 de diciembre. Consola explicativa, no son órdenes reales.',
      heading: 'La carrera empieza',
      body: 'Cuando un fallo es público, lo saben los defensores y los atacantes. Quien se mueva más rápido gana: parchear o escanear.',
      technical:
        'CISA indica que actores maliciosos escaneaban redes en busca de sistemas vulnerables y que se esperaba que la explotación aumentara y continuara durante un periodo prolongado.',
      defense:
        'Cuando un fallo se hace público, cada hora cuenta: ten un proceso para actualizar con prisa.',
    },
    where: {
      title: '¿Dónde lo tengo?',
      narration:
        'Muchas empresas no sabían responder a la pregunta más básica: ¿usamos Log4j, y dónde?',
      note: 'Esquema ilustrativo. Hallazgo del CSRB.',
      heading: 'Una pieza dentro de otra',
      body: 'A veces la biblioteca no estaba en tu código, sino dentro de un producto de un proveedor, que a su vez la traía de otro. Encontrarla era un trabajo de detective.',
      technical:
        'El CSRB señala que muchas empresas no podían identificar con rapidez dónde tenían código vulnerable y pide más transparencia sobre los componentes del software.',
      defense: 'Mantén un inventario de aplicaciones y de los componentes que contienen.',
    },
    patches: {
      title: 'Un parche, y otro',
      narration:
        'La primera corrección resultó incompleta en algunos casos. Llegó una segunda, y después otra más para un problema distinto.',
      note: 'Según Apache y CISA. La versión de la tercera corrección es de fuentes secundarias.',
      heading: 'Actualizar no fue cosa de una vez',
      body: 'Los equipos que acababan de parchear tuvieron que volver a hacerlo. Es normal que un fallo grande destape otros alrededor.',
      technical:
        'Apache indica que la corrección de la 2.15.0 era incompleta en algunas configuraciones no predeterminadas; la 2.16.0 salió el 13 de diciembre. CISA cita además CVE-2021-45105, una denegación de servicio corregida en la 2.17.0.',
      defense:
        'Sigue los avisos del proyecto tras el primer parche: puede que haya versiones posteriores.',
    },
    timeline: {
      title: 'De un aviso a una respuesta mundial',
      narration:
        'En menos de un mes pasamos de un correo privado a una directiva de emergencia del gobierno de Estados Unidos.',
      note: 'Fechas de Apache, InfoWorld, CISA y el CSRB.',
      heading: 'Cronología',
      body: 'Del aviso a Apache hasta que se hizo público pasaron unos quince días; cuatro días después había una versión corregida y poco después, una orden oficial.',
      technical:
        'Aviso a Apache el 24-XI-2021; público el 9-XII (otras fuentes, 10); 2.16.0 el 13-XII; Directiva de Emergencia 22-02 de CISA el 17-XII; informe del CSRB el 11-VII-2022.',
      defense: 'Practica cuánto tardas en llegar de un aviso a un sistema parcheado: eso se mide.',
    },
    directive: {
      title: 'Una orden de emergencia',
      narration:
        'El 17 de diciembre, CISA ordena a las agencias federales localizar y arreglar sus sistemas en pocos días, y a asumir que pudieron ser comprometidos.',
      note: 'Directiva de Emergencia 22-02 de CISA. Consola explicativa.',
      heading: 'Plazos de días, no de meses',
      body: 'No es habitual que se pida algo así. Mostró lo serio que era: había que inventariar, corregir y vigilar, todo a la vez.',
      technical:
        'Antes del 23-XII debían enumerar sistemas expuestos a internet, revisarlos y corregirlos, mitigarlos o retirarlos, y vigilar. Antes del 28-XII debían informar. CISA cerró la directiva el 8-IV-2022 y pasó los requisitos a la BOD 22-01.',
      defense: 'Asumir que se ha podido entrar obliga a mirar, no solo a parchear.',
    },
    wide: {
      title: 'Un ataque difícil de medir',
      narration:
        'Se escaneó internet entero buscando sistemas con el fallo. Cuánto daño hizo, nadie lo sabe con certeza.',
      note: 'Esquema ilustrativo. No hay un recuento fiable de víctimas.',
      heading: 'Mucho ruido, pocas cifras',
      body: 'Escanear y explotar no es lo mismo que causar un daño grave. Sin obligación de informar, nadie tiene el panorama completo.',
      technical:
        'Según la prensa, el CSRB no tuvo constancia de ataques significativos a infraestructuras críticas, aunque críticos señalan que la falta de obligación de informar limita esa conclusión. El informe completo no se pudo leer.',
      defense: 'Informa de los incidentes: sin datos, es imposible saber cuánto riesgo hay.',
    },
    review: {
      title: 'El primer informe del CSRB',
      narration:
        'El nuevo Consejo de Revisión de Seguridad Cibernética escoge Log4j para su primer informe: entrevista a casi ochenta organizaciones y personas.',
      note: 'Informe del CSRB, 11 de julio de 2022. Resumen leído; el informe completo no.',
      heading: 'Diecinueve recomendaciones',
      body: 'No busca culpables, sino lecciones para el futuro. Reúne a gobierno y empresas para decir qué hay que cambiar.',
      technical:
        'El CSRB se creó en febrero de 2022 y publicó 19 recomendaciones sobre riesgos continuados, buenas prácticas, el ecosistema del software y inversiones a largo plazo.',
      defense: 'Lee las recomendaciones del CSRB: sirven también a una empresa pequeña.',
    },
    endemic: {
      title: 'Un problema que seguirá',
      narration:
        'El informe lo califica de vulnerabilidad endémica: versiones sin parchear seguirán por ahí durante años, quizá una década o más.',
      note: 'Citas del resumen del CSRB. Consola explicativa.',
      heading: 'El evento no ha terminado',
      body: 'Hay software olvidado, abandonado o dentro de equipos que nadie actualiza. Mientras exista, el fallo sigue siendo posible.',
      technical:
        'El CSRB lo describe como «una de las vulnerabilidades de software más graves de la historia» y advierte de que las versiones sin parchear permanecerán en los sistemas durante años, quizá una década o más.',
      defense: 'Revisa también el software que nadie toca desde hace años.',
    },
    inventory: {
      title: 'Saber de qué está hecho tu software',
      narration:
        'La mejor respuesta es tener una lista de los componentes de cada aplicación, para saber qué actualizar cuando llegue el próximo aviso.',
      note: 'Esquema ilustrativo.',
      heading: 'Una lista de ingredientes',
      body: 'Como la lista de ingredientes de un alimento, un inventario de componentes permite saber enseguida si te afecta un fallo anunciado.',
      technical:
        'El CSRB recomienda invertir en capacidades para identificar sistemas vulnerables, mantener un inventario de aplicaciones y mejorar las herramientas de listas de materiales de software (SBOM).',
      defense: 'Pide a tus proveedores qué componentes llevan sus productos.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Un inventario, actualizar rápido, vigilar el tráfico saliente, pedir cuentas a los proveedores, tener un plan y apoyar el código abierto.',
      heading: 'Prepararse antes del próximo',
      body: 'No sabemos cuál será la siguiente biblioteca, pero sí que habrá otra. Lo que se prepara hoy decide lo rápido que se reacciona.',
      technical:
        'CISA pedía enumerar sistemas expuestos, corregir o mitigar, y vigilar el tráfico saliente inesperado. El CSRB añade planes documentados de respuesta a vulnerabilidades y más apoyo al código abierto.',
      defense: 'Averigua hoy si tu organización sabría responder a la pregunta «¿lo usamos?».',
    },
  },
  nodes: {
    maintainers: 'Equipo voluntario',
    project: 'Proyecto de código abierto',
    products: 'Miles de productos',
    outside: 'Datos de fuera',
    service: 'Servicio',
    logbook: 'Diario del servicio',
    board: 'Consejo (CSRB)',
    report: 'Informe',
    industry: 'Industria',
    government: 'Gobierno',
    list: 'Lista de componentes',
    software: 'Aplicación',
    component: 'Componente afectado',
    alert: 'Aviso al equipo',
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    published: 'El fallo se hace público (alrededor del 9 de diciembre)',
    scanning: 'Se escanea internet en busca de sistemas vulnerables',
    actors: 'Actores maliciosos aprovechan la ventana',
    extended: 'CISA: la explotación continuará durante un periodo prolongado',
    first: 'Versión 2.15.0: primera corrección',
    incomplete: 'Resulta incompleta en algunas configuraciones',
    second: 'Versión 2.16.0 (13 de diciembre)',
    denial: 'Otro fallo, de denegación de servicio, corregido en la 2.17.0',
    ed: '17 de diciembre de 2021: Directiva de Emergencia 22-02',
    list: 'Enumerar los sistemas expuestos a internet',
    monitor: 'Corregir, mitigar o retirar; asumir compromiso y vigilar',
    report: 'Informar de lo afectado antes del 28 de diciembre',
    serious: 'Una de las vulnerabilidades más graves de la historia (CSRB)',
    endemic: 'Vulnerabilidad endémica',
    identify: 'Muchas empresas no sabían dónde la tenían',
    volunteer: 'Software abierto: pocos recursos y dirigido por voluntarios',
  },
  counters: {
    recommendations: 'recomendaciones del CSRB',
  },
  milestones: {
    reported: '24 de noviembre: aviso a Apache',
    disclosed: '9 de diciembre: se hace público',
    fixed: '13 de diciembre: versión 2.16.0',
    directive: '17 de diciembre: directiva de emergencia de CISA',
    review: '11 de julio de 2022: informe del CSRB',
  },
  measures: {
    inventory: 'Inventario de componentes',
    update: 'Actualizar con rapidez',
    egress: 'Vigilar el tráfico saliente',
    vendors: 'Pedir cuentas a proveedores',
    response: 'Plan de respuesta documentado',
    support: 'Apoyar el código abierto',
  },
  ending: {
    stats: {
      days: {
        value: '~{{n, number}}',
        label: 'días entre el aviso a Apache y su publicación',
      },
      recommendations: {
        value: '{{n, number}}',
        label: 'recomendaciones del CSRB',
      },
      organizations: {
        value: '~{{n, number}}',
        label: 'organizaciones y personas entrevistadas por el CSRB',
      },
      years: {
        value: '{{n, number}}+',
        label: 'años de riesgo previstos por el CSRB',
      },
    },
    lessons: {
      inventory: 'Muchas empresas no sabían dónde usaban la biblioteca.',
      volunteers: 'Una pieza crítica la mantenía un equipo pequeño y voluntario.',
      patches: 'El primer parche no fue el último: hubo que volver a actualizar.',
      endemic: 'Los fallos así no desaparecen de golpe: perduran durante años.',
    },
    protections: {
      inventory: 'Mantén un inventario de aplicaciones y componentes.',
      update: 'Ten un proceso para actualizar con rapidez.',
      egress: 'Vigila el tráfico saliente inesperado.',
      vendors: 'Pregunta a tus proveedores qué llevan dentro.',
      response: 'Documenta cómo se responde a una vulnerabilidad.',
      support: 'Apoya los proyectos abiertos de los que dependes.',
    },
  },
  docs: {
    csrb: {
      title: 'El diario de los programas',
      stamp: 'Según el CSRB',
      l1: 'Log4j es un marco de registro de código abierto.',
      l2: 'Está basado en Java.',
      l3: 'Venía incorporado en miles de otros paquetes de software.',
    },
  },
  cards: {
    notice: {
      kicker: 'Un aviso en privado',
      main: '24 nov 2021',
      caption:
        'Según la prensa, un investigador de Alibaba Cloud avisa a la fundación Apache. El fallo se registró como CVE-2021-44228.',
    },
  },
  layers: {
    app: {
      name: 'Tu aplicación',
      desc: 'Lo que crees que usas.',
    },
    vendor: {
      name: 'Un producto de un proveedor',
      desc: 'Que a su vez trae piezas de otros.',
    },
    logger: {
      name: 'Log4j',
      desc: 'Escondida dentro, escribiendo el diario.',
    },
  },
  grid: {
    probes: {
      title: 'Sondeos frente a daño confirmado (esquema ilustrativo; no hay un recuento fiable)',
      ok: 'Sin sondear',
      isolated: 'Sondeado',
    },
  },
};

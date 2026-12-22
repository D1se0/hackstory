/** Textos de la versión extendida de Log4Shell. */
export const filmEs = {
  title: 'Log4Shell, a fondo',
  subtitle: 'La historia completa del fallo que estaba dentro de todo',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo leído y lo informado por la prensa se distinguen en pantalla. Las imágenes son esquemas; no se explica el mecanismo ni se muestra ninguna cadena aprovechable.',
  steps: {
    december: {
      title: 'Diciembre de 2021',
      narration:
        'Diciembre de dos mil veintiuno. Un fallo en una biblioteca de la que casi nadie había oído hablar obliga a medio mundo a hacerse una pregunta que parece sencilla y no lo es: ¿usamos esto, y dónde? Durante semanas, equipos de seguridad trabajan sin descanso. Esta es la historia de Log4Shell, el fallo que estaba dentro de todo.',
      heading: 'Una pregunta incómoda',
      body: 'La parte difícil no fue arreglar el fallo, sino encontrar dónde estaba.',
    },
    library: {
      title: 'Una pieza que nadie veía',
      narration:
        'Casi todo programa guarda un diario de lo que hace. Log4j era una de las bibliotecas que lo escribían, y estaba dentro de miles de productos. Cuando algo falla, alguien tiene que poder leer qué pasó. Por eso casi todas las aplicaciones registran sus eventos, y muchas lo hacían con la misma pieza.',
      note: 'Esquema ilustrativo. Descripción según el informe del CSRB.',
      heading: 'El diario de los programas',
      body: 'Una función discreta, repetida en incontables aplicaciones, y por eso mismo, crítica.',
      technical:
        'El CSRB define Log4j como un marco de registro de código abierto, basado en Java, incorporado en miles de otros paquetes de software.',
      defense:
        'Lo que no sabes que usas, no lo puedes vigilar: conviene saber de qué piezas se compone tu software.',
    },
    where: {
      title: 'Una pieza dentro de otra',
      narration:
        'A veces la biblioteca no estaba en tu código, sino dentro de un producto de un proveedor, que a su vez la traía de otro. Encontrarla era un trabajo de detective. Muchas empresas no podían identificar con rapidez dónde tenían código vulnerable, y eso, más que el propio fallo, fue lo que hizo tan lenta la respuesta.',
      note: 'Esquema ilustrativo. Hallazgo del CSRB.',
      heading: 'Dependencias dentro de dependencias',
      body: 'El software moderno se construye con piezas ajenas, que a su vez usan piezas ajenas.',
      technical:
        'El CSRB señala que muchas empresas no podían identificar con rapidez dónde tenían código vulnerable y pide más transparencia sobre los componentes del software.',
      defense: 'Mantén un inventario de aplicaciones y de los componentes que contienen.',
    },
    volunteers: {
      title: 'Mantenido por voluntarios',
      narration:
        'Detrás de una pieza que usaban gigantes de la industria había un equipo pequeño que trabajaba, en gran parte, por convicción. El código abierto lo mantiene gente que, a menudo, no cobra por ello. Empresas de todo el mundo dependían de ese trabajo sin saberlo. El informe del CSRB habla de software de código abierto con pocos recursos y dirigido por voluntarios.',
      note: 'El CSRB habla del software de código abierto «con pocos recursos y dirigido por voluntarios».',
      heading: 'Un equipo pequeño, un uso enorme',
      body: 'La infraestructura digital descansa, en parte, en el tiempo libre de personas concretas.',
      technical:
        'Log4j es un proyecto de Apache Logging Services. El CSRB recomienda más recursos para la seguridad del software de código abierto.',
      defense: 'Si tu empresa depende de un proyecto abierto, apoyarlo es parte de tu seguridad.',
    },
    notice: {
      title: 'El aviso',
      narration:
        'El veinticuatro de noviembre de dos mil veintiuno, un investigador del equipo de seguridad de Alibaba Cloud avisa a la fundación Apache de un fallo grave. Lo correcto al encontrar un fallo así es avisar en privado para que se pueda arreglar antes de que lo sepa todo el mundo. Así empezó.',
      note: 'Fecha y autoría según la prensa (InfoWorld); el texto del aviso original no se pudo leer.',
      heading: 'Un aviso discreto',
      body: 'La divulgación responsable da tiempo al proyecto para preparar un arreglo.',
      technical:
        'La prensa atribuye el aviso a Chen Zhaojun, de Alibaba Cloud. El fallo se registró como CVE-2021-44228 y CISA lo describe como una vulnerabilidad de ejecución remota de código.',
      defense:
        'Ten un canal claro para que te avisen de fallos en tu software y respóndelo con rapidez.',
    },
    flaw: {
      title: 'Un diario que obedecía',
      narration:
        'El fallo hacía que un texto recibido de fuera, que solo debía anotarse, pudiera acabar tratándose como una orden. Un programa recibe datos de desconocidos y los anota. Si al anotarlos los interpreta, quien controle esos datos controla algo del programa. No se explica aquí el mecanismo ni se muestra ninguna cadena aprovechable.',
      note: 'Esquema ilustrativo: no se muestra cómo se provoca.',
      heading: 'Lo que debía anotar, lo interpretaba',
      body: 'Confundir datos con instrucciones es una de las familias de fallos más antiguas.',
      technical:
        'Era una ejecución remota de código en un componente que procesaba texto de entrada.',
      defense: 'Trata siempre lo que viene de fuera como datos, nunca como instrucciones.',
    },
    public: {
      title: 'El fallo se hace público',
      narration:
        'Hacia el nueve de diciembre el fallo se conoce. En cuestión de horas, quien quiera puede buscar sistemas que lo tengan. Cuando un fallo es público, lo saben los defensores y los atacantes. Quien se mueva más rápido gana: parchear o escanear. CISA señaló que se esperaba que la explotación continuara durante un periodo prolongado.',
      note: 'Algunas fuentes dan el 10 de diciembre. Consola explicativa, no son órdenes reales.',
      heading: 'La carrera empieza',
      body: 'En esa carrera, los defensores empiezan sin saber siquiera dónde tienen el problema.',
      technical:
        'CISA indica que actores maliciosos escaneaban redes en busca de sistemas vulnerables y que se esperaba que la explotación aumentara y continuara durante un periodo prolongado.',
      defense:
        'Cuando un fallo se hace público, cada hora cuenta: ten un proceso para actualizar con prisa.',
    },
    probes: {
      title: 'Un ataque difícil de medir',
      narration:
        'Se escaneó internet entero buscando sistemas con el fallo. Cuánto daño hizo, nadie lo sabe con certeza. Escanear y explotar no es lo mismo que causar un daño grave. Sin obligación de informar, nadie tiene el panorama completo. Un buen relato de este caso distingue siempre sondeos, explotaciones y daños confirmados.',
      note: 'Esquema ilustrativo. No hay un recuento fiable de víctimas.',
      heading: 'Mucho ruido, pocas cifras',
      body: 'La mayoría de los sondeos no se convierten en daño. Pero tampoco hay forma de saber cuántos sí.',
      technical:
        'Según la prensa, el CSRB no tuvo constancia de ataques significativos a infraestructuras críticas, aunque críticos señalan que la falta de obligación de informar limita esa conclusión. El informe completo no se pudo leer.',
      defense: 'Informa de los incidentes: sin datos, es imposible saber cuánto riesgo hay.',
    },
    question: {
      title: '¿Lo usamos?',
      narration:
        'Muchas empresas no sabían responder a la pregunta más básica: ¿usamos Log4j, y dónde? Hubo que revisar inventarios que no existían, preguntar a proveedores que tampoco sabían y buscar a mano en miles de máquinas. Esa fue la parte más larga del trabajo, y en algunas organizaciones se prolongó durante semanas.',
      note: 'Hallazgo del CSRB.',
      heading: 'La pregunta que no tenía respuesta',
      body: 'Un inventario no previene el fallo, pero decide si tardas horas o semanas en saber si te afecta.',
      defense: 'Si hoy te preguntaran qué componentes usa tu aplicación, ¿podrías responder?',
    },
    patches: {
      title: 'Un parche, y otro',
      narration:
        'La primera corrección resultó incompleta en algunos casos. Llegó una segunda, y después otra más para un problema distinto. Los equipos que acababan de parchear tuvieron que volver a hacerlo. Es normal que un fallo grande destape otros alrededor.',
      note: 'Según Apache y CISA. La versión de la tercera corrección es de fuentes secundarias.',
      heading: 'Actualizar no fue cosa de una vez',
      body: 'Cada versión nueva obligó a repetir el trabajo de localizar y actualizar.',
      technical:
        'Apache indica que la corrección de la 2.15.0 era incompleta en algunas configuraciones no predeterminadas; la 2.16.0 salió el 13 de diciembre. CISA cita además CVE-2021-45105, una denegación de servicio corregida en la 2.17.0.',
      defense:
        'Sigue los avisos del proyecto tras el primer parche: puede que haya versiones posteriores.',
    },
    timeline: {
      title: 'De un aviso a una respuesta mundial',
      narration:
        'En menos de un mes pasamos de un correo privado a una directiva de emergencia del gobierno de Estados Unidos. Del aviso a Apache hasta que se hizo público pasaron unos quince días; cuatro días después había una versión corregida y poco después, una orden oficial. El informe del Consejo de Revisión llegó en julio.',
      note: 'Fechas de Apache, InfoWorld, CISA y el CSRB.',
      heading: 'Cronología',
      body: 'Una crisis que se vivió en semanas y cuyas lecciones se escriben durante años.',
      technical:
        'Aviso a Apache el 24-XI-2021; público el 9-XII (otras fuentes, 10); 2.16.0 el 13-XII; Directiva de Emergencia 22-02 de CISA el 17-XII; informe del CSRB el 11-VII-2022.',
      defense: 'Practica cuánto tardas en llegar de un aviso a un sistema parcheado: eso se mide.',
    },
    directive: {
      title: 'Una orden de emergencia',
      narration:
        'El diecisiete de diciembre, CISA ordena a las agencias federales localizar y arreglar sus sistemas en pocos días, y a asumir que pudieron ser comprometidos. No es habitual que se pida algo así. Mostró lo serio que era: había que inventariar, corregir y vigilar, todo a la vez.',
      note: 'Directiva de Emergencia 22-02 de CISA. Consola explicativa.',
      heading: 'Plazos de días, no de meses',
      body: 'Asumir compromiso es cambiar de pregunta: de «¿me han atacado?» a «¿qué han hecho ya?».',
      technical:
        'Antes del 23-XII debían enumerar sistemas expuestos a internet, revisarlos y corregirlos, mitigarlos o retirarlos, y vigilar. Antes del 28-XII debían informar. CISA cerró la directiva el 8-IV-2022 y pasó los requisitos a la BOD 22-01.',
      defense: 'Asumir que se ha podido entrar obliga a mirar, no solo a parchear.',
    },
    review: {
      title: 'El primer informe del CSRB',
      narration:
        'El nuevo Consejo de Revisión de Seguridad Cibernética escoge Log4j para su primer informe y entrevista a casi ochenta organizaciones y personas. Se creó en febrero de dos mil veintidós y publicó diecinueve recomendaciones. No busca culpables, sino lecciones para el futuro.',
      note: 'Informe del CSRB, 11 de julio de 2022. Resumen leído; el informe completo no.',
      heading: 'Diecinueve recomendaciones',
      body: 'Reúne a gobierno y empresas para decir qué hay que cambiar.',
      technical:
        'El CSRB se creó en febrero de 2022 y publicó 19 recomendaciones sobre riesgos continuados, buenas prácticas, el ecosistema del software y inversiones a largo plazo.',
      defense: 'Lee las recomendaciones del CSRB: sirven también a una empresa pequeña.',
    },
    endemic: {
      title: 'Un problema que seguirá',
      narration:
        'El informe lo califica de vulnerabilidad endémica: versiones sin parchear seguirán por ahí durante años, quizá una década o más. Hay software olvidado, abandonado o dentro de equipos que nadie actualiza. Mientras exista, el fallo sigue siendo posible. El evento, en ese sentido, no ha terminado.',
      note: 'Citas del resumen del CSRB. Consola explicativa.',
      heading: 'El evento no ha terminado',
      body: 'Los fallos así no desaparecen de golpe: se diluyen, pero perduran.',
      technical:
        'El CSRB lo describe como «una de las vulnerabilidades de software más graves de la historia» y advierte de que las versiones sin parchear permanecerán en los sistemas durante años, quizá una década o más.',
      defense: 'Revisa también el software que nadie toca desde hace años.',
    },
    inventory: {
      title: 'Saber de qué está hecho tu software',
      narration:
        'La mejor respuesta es tener una lista de los componentes de cada aplicación, para saber qué actualizar cuando llegue el próximo aviso. Como la lista de ingredientes de un alimento, un inventario de componentes permite saber enseguida si te afecta un fallo anunciado. Las listas de materiales de software, las SBOM, van en esa dirección.',
      note: 'Esquema ilustrativo.',
      heading: 'Una lista de ingredientes',
      body: 'Con la lista, la respuesta a «¿nos afecta?» tarda minutos. Sin ella, semanas.',
      technical:
        'El CSRB recomienda invertir en capacidades para identificar sistemas vulnerables, mantener un inventario de aplicaciones y mejorar las herramientas de listas de materiales de software (SBOM).',
      defense: 'Pide a tus proveedores qué componentes llevan sus productos.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Log4Shell dejó cuatro lecciones. Muchas empresas no sabían dónde usaban la biblioteca. Una pieza crítica la mantenía un equipo pequeño y voluntario. El primer parche no fue el último. Y los fallos así no desaparecen de golpe: perduran durante años.',
      heading: 'Defensa en capas',
      body: 'Saber qué tienes, actualizar rápido, vigilar y sostener lo que usas.',
      defense: 'Empieza por el inventario: es lo que más acorta la próxima respuesta.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Un inventario, actualizar rápido, vigilar el tráfico saliente, pedir cuentas a los proveedores, tener un plan y apoyar el código abierto. No sabemos cuál será la siguiente biblioteca, pero sí que habrá otra. Lo que se prepara hoy decide lo rápido que se reacciona.',
      heading: 'Prepararse antes del próximo',
      body: 'La próxima vez no será Log4j, pero la pregunta será la misma.',
      technical:
        'CISA pedía enumerar sistemas expuestos, corregir o mitigar, y vigilar el tráfico saliente inesperado. El CSRB añade planes documentados de respuesta a vulnerabilidades y más apoyo al código abierto.',
      defense: 'Averigua hoy si tu organización sabría responder a la pregunta «¿lo usamos?».',
    },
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
  grid: {
    probes: {
      title: 'Sondeos frente a daño confirmado (esquema ilustrativo; no hay un recuento fiable)',
      ok: 'Sin sondear',
      isolated: 'Sondeado',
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
    listit: {
      name: 'Saber qué tienes',
      desc: 'Inventario de aplicaciones y componentes.',
    },
    fastit: {
      name: 'Actualizar rápido',
      desc: 'Un proceso para cuando llegue el aviso.',
    },
    watchit: {
      name: 'Vigilar',
      desc: 'Tráfico saliente inesperado.',
    },
    supportit: {
      name: 'Sostener',
      desc: 'Apoyar los proyectos abiertos de los que dependes.',
    },
  },
  flow: {
    text: {
      name: 'Texto de fuera',
      desc: 'Un dato recibido de un desconocido.',
    },
    noted: {
      name: 'El diario lo anota',
      desc: 'Solo debía apuntarlo.',
    },
    obeyed: {
      name: 'Lo interpreta',
      desc: 'El texto acaba tratándose como una orden.',
    },
    components: {
      name: 'Lista de componentes',
      desc: 'Qué lleva cada aplicación por dentro.',
    },
    alert: {
      name: 'Llega un aviso',
      desc: 'Un fallo nuevo en una pieza concreta.',
    },
    update: {
      name: 'Se actualiza lo que toca',
      desc: 'En minutos, no en semanas.',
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
    purpose: {
      title: 'Para qué sirve',
      stamp: 'Registro',
      l1: 'Cuando algo falla, alguien debe poder leer qué pasó.',
      l2: 'Por eso casi todas las aplicaciones registran sus eventos.',
      l3: 'Muchas lo hacían con la misma pieza.',
    },
    team: {
      title: 'El equipo',
      stamp: 'Apache',
      l1: 'Log4j es un proyecto de Apache Logging Services.',
      l2: 'Un equipo pequeño que trabaja, en gran parte, por convicción.',
      l3: 'Muchos no cobran por ello.',
    },
    dependence: {
      title: 'La dependencia',
      stamp: 'CSRB',
      l1: 'Empresas de todo el mundo dependían de ese trabajo.',
      l2: 'El CSRB habla de código abierto con pocos recursos.',
      l3: 'Recomienda más recursos para su seguridad.',
    },
    ask: {
      title: 'La pregunta',
      stamp: '¿Lo usamos?',
      l1: '¿Usamos Log4j?',
      l2: '¿Dónde?',
      l3: '¿Y nuestros proveedores?',
    },
    answers: {
      title: 'Las respuestas',
      stamp: 'CSRB',
      l1: 'Muchas empresas no podían identificar con rapidez dónde tenían código vulnerable.',
      l2: 'Hubo que buscar a mano, equipo por equipo.',
      l3: 'Esa fue la parte más larga del trabajo.',
    },
  },
  cards: {
    december: {
      kicker: 'Se hace público',
      main: '9 de diciembre de 2021',
      caption: 'Algunas fuentes dan el 10 de diciembre.',
    },
    notice: {
      kicker: 'Un aviso en privado',
      main: '24 nov 2021',
      caption:
        'Según la prensa, un investigador de Alibaba Cloud avisa a la fundación Apache. El fallo se registró como CVE-2021-44228.',
    },
    review: {
      kicker: 'CSRB, 11 de julio de 2022',
      main: '19',
      caption:
        'Recomendaciones sobre riesgos continuados, buenas prácticas, el ecosistema del software e inversiones a largo plazo.',
    },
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
};

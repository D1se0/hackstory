/** Textos de la cinemática de SQL Slammer. */
export const filmEs = {
  title: 'SQL Slammer',
  subtitle: 'El gusano que dio la vuelta a internet en diez minutos',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y no se muestra ningún código ni el contenido del paquete.',
  steps: {
    patch: {
      title: 'Un parche de seis meses',
      narration:
        'El veinticuatro de julio de dos mil dos, Microsoft publica una corrección para un fallo grave en SQL Server. Seis meses después, muchos servidores siguen sin ella.',
      note: 'Boletín MS02-039 de Microsoft. Consola explicativa.',
      heading: 'El arreglo ya existía',
      body: 'El problema no era que no hubiera solución, sino que no llegó a todos los servidores a tiempo.',
      technical:
        'MS02-039, publicado el 24-VII-2002, corrige varios desbordamientos de memoria en el servicio de resolución de SQL Server 2000. Más tarde, Microsoft señaló que ese parche protege también frente a Slammer.',
      defense: 'Un parche que no se instala no protege: lleva la cuenta de cuáles faltan.',
    },
    tiny: {
      title: 'Un gusano diminuto',
      narration:
        'El gusano ocupaba trescientos setenta y seis bytes. Cabía entero en un único paquete, menos que un mensaje corto de texto.',
      note: 'Cifras del informe técnico de CAIDA.',
      heading: 'Todo en un paquete',
      body: 'Sin archivos ni correos: un solo paquete bastaba para que un servidor vulnerable se contagiara.',
      technical:
        'CAIDA: 376 bytes, o 404 con las cabeceras, en un único paquete UDP dirigido al puerto 1434.',
      defense:
        'Los servicios de bases de datos no deberían ser alcanzables desde cualquier punto de internet.',
    },
    launch: {
      title: 'Probar al azar',
      narration:
        'Cada servidor infectado se dedicaba a lanzar el mismo paquete contra direcciones al azar. Cada acierto era un nuevo servidor lanzando paquetes.',
      note: 'Esquema ilustrativo: no se muestra el contenido del paquete.',
      heading: 'Una cadena que no necesita a nadie',
      body: 'No dependía de que una persona abriera nada. Bastaba con que el servidor estuviera encendido y fuera alcanzable.',
      defense: 'Lo que no tiene por qué ser accesible desde fuera, que no lo sea.',
    },
    speed: {
      title: 'Cada ocho segundos y medio',
      narration:
        'El número de infectados se duplicaba cada ocho coma cinco segundos. En diez minutos había alcanzado a más del noventa por ciento de los servidores vulnerables.',
      note: 'Cifras de CAIDA; la curva es ilustrativa.',
      heading: 'Más rápido de lo que se puede reaccionar',
      body: 'Ningún equipo humano puede responder en ese margen. Solo las defensas puestas de antemano llegaban a tiempo.',
      technical:
        'CAIDA: el tamaño se duplicaba cada 8,5 ± 1 segundos y más del 90 % de los equipos vulnerables se infectó en 10 minutos. Comenzó poco antes de las 05:30 UTC del sábado 25-I-2003.',
      defense: 'Con un gusano así, la defensa tiene que estar montada antes de que empiece.',
    },
    limit: {
      title: 'La red, saturada',
      narration:
        'Los servidores infectados enviaban tantos paquetes que llenaban las conexiones. La red se ahogaba con el propio tráfico del gusano.',
      note: 'Esquema ilustrativo.',
      heading: 'El daño, por exceso de tráfico',
      body: 'No hacía falta borrar nada: con saturar los enlaces, el resto de servicios dejaba de funcionar.',
      technical:
        'CAIDA: muchos sitios perdieron conectividad al saturarse su ancho de banda; hubo informes de interrupciones en la red troncal, aunque la mayoría de los proveedores se mantuvo estable.',
      defense: 'Limita el tráfico saliente anómalo y segmenta la red para contener el exceso.',
    },
    nopayload: {
      title: 'Sin carga destructiva',
      narration:
        'El gusano no borraba ni robaba nada. Su único trabajo era propagarse, y con eso bastó para causar el daño.',
      note: 'Según CAIDA. Consola explicativa.',
      heading: 'El daño fue el ruido',
      body: 'Un programa sin intención de destruir puede paralizar servicios solo por la cantidad de tráfico que genera.',
      technical:
        'CAIDA subraya que no contenía una carga destructiva; más allá de buscar nuevos equipos que infectar, no hacía nada más.',
      defense:
        'Planifica también los fallos que no son un robo ni un borrado: la saturación es un daño real.',
    },
    outages: {
      title: 'Cajeros, vuelos y elecciones',
      narration:
        'Cayeron muchos cajeros de Bank of America, Continental Airlines canceló vuelos y el informe de CAIDA cita incluso interferencias en unas elecciones.',
      note: 'Bank of America, Continental y Microsoft: InfoWorld. Elecciones: CAIDA, sin más detalle. Consola explicativa.',
      heading: 'Sistemas de todos los días, afectados',
      body: 'Quien no usaba SQL Server también lo notó, porque dependía de servicios que sí lo usaban.',
      technical:
        'InfoWorld cita una parte importante de los cajeros de Bank of America, la imposibilidad de activar productos de Microsoft y vuelos cancelados por Continental. CAIDA menciona vuelos cancelados, interferencia con elecciones y fallos de cajeros, sin detalle.',
      defense: 'Conoce de qué servicios ajenos depende tu servicio y qué ocurre si caen.',
    },
    korea: {
      title: 'Una distribución desigual',
      narration:
        'De las víctimas que pudo observar CAIDA, el once coma ocho por ciento estaba en Corea del Sur, uno de los países más conectados.',
      note: 'Tabla 1 del informe de CAIDA: proporción de víctimas observadas, no de infraestructura afectada.',
      heading: 'Donde había más servidores vulnerables',
      body: 'El alcance dependía de cuántos servidores sin parchear había en cada lugar, no de quién fuera el objetivo.',
      technical:
        'CAIDA: Corea del Sur concentraba el 11,82 % de las víctimas observadas. El informe no valora el impacto sobre su infraestructura.',
      defense: 'Un servidor sin parche expuesto es un objetivo, esté donde esté.',
    },
    count: {
      title: 'Un recuento imposible',
      narration:
        'Se contaron al menos setenta y cinco mil servidores, quizá bastantes más. En su punto álgido, el gusano lanzó más de cincuenta y cinco millones de sondeos por segundo.',
      note: 'Cifras de CAIDA.',
      heading: 'Mínimos, no totales',
      body: 'Muchos equipos infectados no se veían desde fuera. Los números son un suelo, no un techo.',
      technical:
        'CAIDA: al menos 75.000 equipos, «quizá considerablemente más»; 74.856 direcciones distintas observadas en 30 minutos; más de 55 millones de sondeos por segundo en menos de 3 minutos.',
    },
    ghost: {
      title: 'El fantasma de Slammer',
      narration:
        'Siete años después, aún se detectaban unos doscientos equipos infectados al día. Servidores olvidados siguen lanzando el mismo paquete.',
      note: 'InfoWorld (2010), citando al SANS Internet Storm Center. Consola explicativa.',
      heading: 'Un rastro que no se apaga',
      body: 'Algunas máquinas infectadas quedaron conectadas y sin nadie que las mirase.',
      technical:
        'InfoWorld (21-X-2010): el SANS Internet Storm Center detectaba unos 200 equipos infectados al día y el tráfico del gusano solía figurar entre los diez primeros de su lista diaria.',
      defense:
        'Los servidores olvidados son los que permanecen infectados: inventáriales y retíralos.',
    },
    timeline: {
      title: 'Seis meses y diez minutos',
      narration:
        'Seis meses separaron el parche del gusano, y diez minutos bastaron para que alcanzara a casi todo lo vulnerable.',
      note: 'Fechas de Microsoft, CAIDA e InfoWorld.',
      heading: 'Cronología',
      body: 'El tiempo que se tardó en parchear fue lo que decidió el desenlace.',
      technical:
        'Parche el 24-VII-2002; brote el 25-I-2003, poco antes de las 05:30 UTC; Microsoft actualizó su boletín el 31-I-2003; InfoWorld aún lo detectaba en 2010.',
      defense: 'Mide cuánto tardas en aplicar un parche crítico y reduce ese plazo.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Parchear a tiempo, no exponer servicios de bases de datos, segmentar la red, tener inventario, vigilar el tráfico anómalo y un plan de respuesta.',
      heading: 'Antes de que empiece',
      body: 'Con un gusano que tarda minutos, lo que no estaba preparado de antemano ya no da tiempo a prepararse.',
      technical:
        'CERT/CC y Microsoft recomendaban aplicar el parche; la aplicación de filtros en el perímetro limita el tráfico no deseado hacia los servicios de bases de datos.',
      defense: 'Revisa hoy qué servidores de bases de datos son alcanzables desde internet.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    bulletin: '24 de julio de 2002: boletín MS02-039 y parche',
    months: 'Pasan seis meses',
    unpatched: 'Muchos servidores siguen sin parchear',
    patchworked: 'El parche protegía también frente a Slammer',
    nopay: 'Sin carga destructiva',
    onlyscan: 'Solo busca nuevos equipos que infectar',
    damage: 'El daño: tráfico que satura las redes',
    atm: 'Cajeros de Bank of America, afectados (InfoWorld)',
    flights: 'Continental Airlines cancela vuelos (InfoWorld)',
    activation: 'Productos de Microsoft no se pueden activar (InfoWorld)',
    elections: 'Interferencia con elecciones (CAIDA, sin detalle)',
    sans: 'SANS: ~200 equipos infectados al día (2010)',
    seven: 'Siete años después, el rastro sigue',
    top10: 'Entre los diez primeros del tráfico diario',
  },
  nodes: {
    s1: 'Servidor infectado',
    s2: 'Servidor infectado',
    s3: 'Servidor infectado',
    edge: 'Router de la red',
    net: 'Internet',
  },
  flow: {
    packet: {
      name: 'Un paquete',
      desc: '376 bytes, un solo envío.',
    },
    random: {
      name: 'Direcciones al azar',
      desc: 'Cada infectado prueba sin parar.',
    },
    newhost: {
      name: 'Un nuevo infectado',
      desc: 'Que empieza a probar también.',
    },
  },
  charts: {
    growth: {
      title: 'Equipos infectados en los primeros minutos (curva ilustrativa)',
      from: '05:30 UTC',
      to: '+10 minutos',
      doubling: 'Se duplica cada 8,5 segundos',
      ten: 'Más del 90 % de los vulnerables',
    },
  },
  cards: {
    size: {
      kicker: 'Tamaño del gusano',
      main: '376 bytes',
      caption: 'Cabía en un solo paquete UDP de 404 bytes con sus cabeceras.',
    },
    korea: {
      kicker: 'Víctimas observadas en Corea del Sur',
      main: '11,82 %',
      caption: 'Proporción de las víctimas que CAIDA pudo observar, no un balance de daños.',
    },
  },
  docs: {
    lower: {
      title: 'El recuento mínimo',
      stamp: 'CAIDA',
      l1: 'Al menos 75.000 equipos.',
      l2: '74.856 direcciones distintas en 30 minutos.',
      l3: '«Quizá considerablemente más».',
    },
    peak: {
      title: 'El punto álgido',
      stamp: 'CAIDA',
      l1: 'Más de 55 millones de sondeos por segundo.',
      l2: 'En menos de 3 minutos.',
      l3: 'Un solo equipo llegó a 26.000 por segundo.',
    },
  },
  milestones: {
    patch: '24 de julio de 2002: parche MS02-039',
    outbreak: '25 de enero de 2003: el brote',
    update: '31 de enero de 2003: boletín actualizado',
    ghost: '21 de octubre de 2010: aún se detecta',
  },
  measures: {
    patch: 'Parchear a tiempo',
    exposure: 'No exponer bases de datos',
    segment: 'Segmentar la red',
    inventory: 'Inventario de servidores',
    watch: 'Vigilar el tráfico anómalo',
    plan: 'Plan de respuesta',
  },
  ending: {
    stats: {
      seconds: {
        value: '{{n, number}} s',
        label: 'en duplicarse el número de infectados (CAIDA)',
      },
      minutes: {
        value: '{{n, number}} min',
        label: 'para infectar a más del 90 % de los servidores vulnerables',
      },
      hosts: {
        value: '≥{{n, number}}',
        label: 'equipos infectados, como mínimo (CAIDA)',
      },
      bytes: {
        value: '{{n, number}}',
        label: 'bytes: lo que medía el gusano',
      },
    },
    lessons: {
      patch: 'El parche existía seis meses antes y no estaba instalado.',
      speed: 'Un gusano así actúa más rápido de lo que pueden reaccionar las personas.',
      payload: 'Sin carga destructiva, el tráfico bastó para causar el daño.',
      ghost: 'Los servidores olvidados siguen infectados años después.',
    },
    protections: {
      patch: 'Aplica los parches críticos con rapidez.',
      exposure: 'No dejes servicios de bases de datos accesibles desde internet.',
      segment: 'Segmenta la red para contener el tráfico.',
      inventory: 'Mantén un inventario y retira lo olvidado.',
      watch: 'Vigila el tráfico anómalo.',
      plan: 'Prepara un plan de respuesta antes del incidente.',
    },
  },
};

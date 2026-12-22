/** Textos de la versión extendida de SQL Slammer. */
export const filmEs = {
  title: 'SQL Slammer, a fondo',
  subtitle: 'La historia completa del gusano que dio la vuelta a internet en diez minutos',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo leído y lo no leído se distinguen en pantalla. Las imágenes son esquemas; no se muestra el contenido del paquete ni ningún código.',
  steps: {
    jan25: {
      title: 'Sábado, 25 de enero de 2003',
      narration:
        'Sábado, veinticinco de enero de dos mil tres. Poco antes de las cinco y media de la mañana, hora universal, un programa de apenas unos centenares de bytes empieza a viajar por internet. En diez minutos habrá alcanzado a casi todos los servidores vulnerables del planeta. Esta es la historia de SQL Slammer.',
      heading: 'Diez minutos',
      body: 'El gusano más rápido de su época apenas dejó margen para reaccionar.',
    },
    whatsql: {
      title: 'Qué es SQL Server',
      narration:
        'SQL Server es un programa de bases de datos de Microsoft: guarda y organiza información para otras aplicaciones, desde tiendas en línea hasta sistemas internos de empresas. Normalmente está detrás de otros servicios, y rara vez es visible para el usuario. Por eso, cuando miles de estos servidores se saturaron a la vez, muchas cosas dejaron de funcionar sin que nadie entendiera por qué. Un servicio que no se ve también es un servicio que cuesta recordar parchear.',
      heading: 'Un componente que casi nadie ve',
      body: 'Explicación general del programa afectado.',
    },
    patch: {
      title: 'Un parche de seis meses',
      narration:
        'El veinticuatro de julio de dos mil dos, Microsoft publica una corrección para un fallo grave en el servicio de resolución de SQL Server. Seis meses después, muchos servidores siguen sin ella. El problema no era que no hubiera solución, sino que no llegó a todos los sitios a tiempo.',
      note: 'Boletín MS02-039 de Microsoft. Consola explicativa.',
      heading: 'El arreglo ya existía',
      body: 'La diferencia entre una semana y seis meses para parchear lo decide la organización, no el fabricante.',
      technical:
        'MS02-039, publicado el 24-VII-2002, corrige varios desbordamientos de memoria en el servicio de resolución de SQL Server 2000. Más tarde, Microsoft señaló que ese parche protege también frente a Slammer.',
      defense: 'Un parche que no se instala no protege: lleva la cuenta de cuáles faltan.',
    },
    size: {
      title: 'Un gusano diminuto',
      narration:
        'El gusano ocupaba trescientos setenta y seis bytes. Con las cabeceras, un único paquete de cuatrocientos cuatro. Cabía entero en menos espacio que un mensaje corto de texto, y eso explica en buena parte su velocidad.',
      note: 'Cifras del informe técnico de CAIDA.',
      heading: 'Todo en un paquete',
      body: 'Sin archivos ni correos: un solo paquete bastaba para contagiar a un servidor vulnerable.',
      technical:
        'CAIDA: 376 bytes, o 404 con las cabeceras, en un único paquete UDP dirigido al puerto 1434.',
      defense:
        'Los servicios de bases de datos no deberían ser alcanzables desde cualquier punto de internet.',
    },
    launch: {
      title: 'Probar al azar',
      narration:
        'Cada servidor infectado se dedicaba a lanzar el mismo paquete contra direcciones al azar. Cada acierto era un nuevo servidor lanzando paquetes. No dependía de que una persona abriera nada: bastaba con que el servidor estuviera encendido y fuera alcanzable desde fuera. No se muestra aquí el contenido del paquete.',
      note: 'Esquema ilustrativo: no se muestra el contenido del paquete.',
      heading: 'Una cadena que no necesita a nadie',
      body: 'La propagación no necesitaba intervención humana, y por eso fue tan rápida.',
      defense: 'Lo que no tiene por qué ser accesible desde fuera, que no lo sea.',
    },
    grid: {
      title: 'Diez minutos',
      narration:
        'En una red cualquiera, el resultado se ve así. Al principio, unas pocas máquinas infectadas. Después, la mayoría. CAIDA calculó que, en diez minutos, más del noventa por ciento de los equipos vulnerables estaba infectado. Quien no estaba expuesto, o ya tenía el parche, quedó fuera.',
      note: 'Esquema ilustrativo: cada celda representa un servidor vulnerable.',
      heading: 'Saturación de lo vulnerable',
      body: 'Cuando casi todo lo vulnerable está infectado, el gusano deja de crecer: ya no tiene a quién llegar.',
      technical: 'CAIDA: más del 90 % de los equipos vulnerables se infectó en 10 minutos.',
    },
    speed: {
      title: 'Cada ocho segundos y medio',
      narration:
        'El número de infectados se duplicaba cada ocho coma cinco segundos, con un margen de un segundo arriba o abajo. Para comparar, el gusano Code Red tardaba casi cuarenta minutos en duplicarse. Ningún equipo humano puede responder en ese margen: solo las defensas puestas de antemano llegaban a tiempo.',
      note: 'Cifras de CAIDA; la curva es ilustrativa. La comparación con Code Red es del artículo de IEEE, citado en las búsquedas pero no leído.',
      heading: 'Más rápido de lo que se puede reaccionar',
      body: 'La curva es exponencial: lo difícil es verla a tiempo.',
      technical:
        'CAIDA: el tamaño se duplicaba cada 8,5 ± 1 segundos. Comenzó poco antes de las 05:30 UTC del sábado 25-I-2003.',
      defense: 'Con un gusano así, la defensa tiene que estar montada antes de que empiece.',
    },
    limit: {
      title: 'La red, saturada',
      narration:
        'Los servidores infectados enviaban tantos paquetes que llenaban las conexiones. La red se ahogaba con el propio tráfico del gusano. Muchos sitios perdieron conectividad al saturarse su ancho de banda, y hubo informes de interrupciones en la red troncal, aunque la mayoría de los proveedores se mantuvo estable.',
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
        'El gusano no borraba ni robaba nada. Su único trabajo era propagarse, y con eso bastó para causar el daño. Un programa sin intención de destruir puede paralizar servicios solo por la cantidad de tráfico que genera. Conviene recordarlo al planificar: no todos los incidentes son un robo o un borrado.',
      note: 'Según CAIDA. Consola explicativa.',
      heading: 'El daño fue el ruido',
      body: 'La disponibilidad también es seguridad.',
      technical:
        'CAIDA subraya que no contenía una carga destructiva; más allá de buscar nuevos equipos que infectar, no hacía nada más.',
      defense:
        'Planifica también los fallos que no son un robo ni un borrado: la saturación es un daño real.',
    },
    count: {
      title: 'Un recuento imposible',
      narration:
        'Se contaron al menos setenta y cinco mil servidores, quizá bastantes más. Muchos equipos infectados no se veían desde fuera, y cada observador veía solo una parte del tráfico. Las cifras son un suelo, no un techo, y así deben leerse.',
      note: 'Cifras de CAIDA.',
      heading: 'Mínimos, no totales',
      body: 'Medir una epidemia mientras ocurre es casi imposible; los recuentos se afinan después.',
      technical:
        'CAIDA: al menos 75.000 equipos, «quizá considerablemente más»; 74.856 direcciones distintas observadas en los primeros 30 minutos, cifra que el informe califica de inferior a la real.',
    },
    peak: {
      title: 'Cincuenta y cinco millones',
      narration:
        'En su punto álgido, el gusano lanzó más de cincuenta y cinco millones de sondeos por segundo en toda internet, en menos de tres minutos. Un solo equipo infectado llegó a veintiséis mil sondeos por segundo.',
      note: 'Cifras del informe de CAIDA.',
      heading: 'Una tormenta de paquetes',
      body: 'Cada infectado multiplicaba el ruido de todos los demás.',
      technical:
        'CAIDA: más de 55 millones de sondeos por segundo en menos de 3 minutos; el máximo observado en un solo equipo fue de 26.000 por segundo.',
    },
    outages: {
      title: 'Cajeros, vuelos y elecciones',
      narration:
        'Cayeron muchos cajeros de Bank of America, Continental Airlines canceló vuelos y no se pudieron activar productos de Microsoft. El informe de CAIDA menciona además interferencias en unas elecciones, sin dar más detalle. Quien no usaba SQL Server también lo notó, porque dependía de servicios que sí lo usaban.',
      note: 'Bank of America, Continental y Microsoft: InfoWorld. Elecciones: CAIDA, sin más detalle. Consola explicativa.',
      heading: 'Sistemas de todos los días, afectados',
      body: 'Los daños llegaron por dependencias que nadie había dibujado en un diagrama.',
      technical:
        'InfoWorld cita una parte importante de los cajeros de Bank of America, la imposibilidad de activar productos de Microsoft y vuelos cancelados por Continental. CAIDA menciona vuelos cancelados, interferencia con elecciones y fallos de cajeros, sin detalle.',
      defense: 'Conoce de qué servicios ajenos depende tu servicio y qué ocurre si caen.',
    },
    monday: {
      title: 'Tres días de ventaja',
      narration:
        'Una empresa, Siebel Systems, consiguió mantener el gusano fuera durante tres días, hasta que entró el lunes siguiente. La anécdota recuerda una idea importante: contener un gusano en la red interna es difícil, y basta una máquina infectada que se conecte para desbaratar la defensa.',
      note: 'Anécdota de InfoWorld (2010).',
      heading: 'Un perímetro que aguanta, hasta que no',
      body: 'El gusano entró cuando alguien conectó a la red un equipo ya infectado.',
      technical:
        'InfoWorld indica que Siebel Systems mantuvo fuera el gusano durante tres días antes de que entrara el lunes siguiente.',
      defense:
        'Vigila lo que se conecta a la red: un portátil infectado salta cualquier perímetro.',
    },
    bulletin: {
      title: 'Un boletín actualizado',
      narration:
        'CAIDA y Microsoft cuentan que Microsoft actualizó su boletín el treinta y uno de enero de dos mil tres, una semana después del brote, y señaló que el parche publicado el veinticuatro de julio de dos mil dos protege también frente a este gusano. Es decir, la solución existía desde hacía meses, pero no se había aplicado en miles de servidores. La palabra clave no es «fallo nuevo», sino «parche no aplicado», y esa es la lección más citada del caso.',
      heading: 'La solución ya existía',
      body: 'El parche del 24-VII-2002 protegía también contra Slammer.',
    },
    korea: {
      title: 'Una distribución desigual',
      narration:
        'De las víctimas que pudo observar CAIDA, el once coma ocho por ciento estaba en Corea del Sur, uno de los países más conectados. El alcance dependía de cuántos servidores sin parchear había en cada lugar, no de quién fuera el objetivo, porque no había ninguno.',
      note: 'Tabla 1 del informe de CAIDA: proporción de víctimas observadas, no de infraestructura afectada.',
      heading: 'Donde había más servidores vulnerables',
      body: 'No hubo objetivo: hubo exposición.',
      technical:
        'CAIDA: Corea del Sur concentraba el 11,82 % de las víctimas observadas. El informe no valora el impacto sobre su infraestructura.',
      defense: 'Un servidor sin parche expuesto es un objetivo, esté donde esté.',
    },
    noauthor: {
      title: 'Quién lo hizo: no consta',
      narration:
        'CAIDA mide la propagación con detalle, pero este caso presenta un vacío que conviene decir. No hay una fuente leída sobre la autoría del gusano, y por eso aquí no se afirma ninguna. Tampoco se atribuye ningún móvil. Y el porcentaje de Corea del Sur, el once coma ochenta y dos por ciento, es la proporción de víctimas observadas, no un balance de daños. Distinguir lo medido de lo supuesto es parte de contar bien una historia.',
      heading: 'Lo medido y lo supuesto',
      body: 'No hay fuente leída sobre la autoría.',
    },
    ghost: {
      title: 'El fantasma de Slammer',
      narration:
        'Siete años después, aún se detectaban unos doscientos equipos infectados al día. Servidores olvidados siguen lanzando el mismo paquete a direcciones al azar, y su tráfico solía aparecer entre los diez primeros del registro diario. Una infección puede sobrevivir a todos los que se olvidaron de ella.',
      note: 'InfoWorld (2010), citando al SANS Internet Storm Center. Consola explicativa.',
      heading: 'Un rastro que no se apaga',
      body: 'Algunas máquinas infectadas quedaron conectadas y sin nadie que las mirase.',
      technical:
        'InfoWorld (21-X-2010): el SANS Internet Storm Center detectaba unos 200 equipos infectados al día y el tráfico del gusano solía figurar entre los diez primeros de su lista diaria.',
      defense:
        'Los servidores olvidados son los que permanecen infectados: inventáriales y retíralos.',
    },
    unreadsl: {
      title: 'Lo que no se pudo leer',
      narration:
        'Hay un límite más. The Register no se pudo leer, y lo que dependía de esa fuente no se afirma. La anécdota de la empresa que logró mantener el gusano fuera durante tres días viene de InfoWorld, de dos mil diez. Y la comparación con otro gusano anterior, Code Red, que tardó treinta y siete minutos en alcanzar su pico, viene del resumen de un artículo del IEEE, no leído. Marcar estos límites mantiene honesta la historia.',
      heading: 'Cada dato, con su fuente',
      body: 'Code Red (37 min) viene de un resumen de IEEE, no leído.',
    },
    timeline: {
      title: 'Seis meses y diez minutos',
      narration:
        'Seis meses separaron el parche del gusano, y diez minutos bastaron para que alcanzara a casi todo lo vulnerable. Seis días después Microsoft actualizó su boletín, y siete años más tarde el rastro todavía se detectaba. El tiempo que se tardó en parchear fue lo que decidió el desenlace.',
      note: 'Fechas de Microsoft, CAIDA e InfoWorld.',
      heading: 'Cronología',
      body: 'Del parche al brote, seis meses; del brote a la saturación, minutos.',
      technical:
        'Parche el 24-VII-2002; brote el 25-I-2003, poco antes de las 05:30 UTC; Microsoft actualizó su boletín el 31-I-2003; InfoWorld aún lo detectaba en 2010.',
      defense: 'Mide cuánto tardas en aplicar un parche crítico y reduce ese plazo.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Slammer dejó cuatro lecciones. El parche existía seis meses antes y no estaba instalado. Un gusano así actúa más rápido de lo que pueden reaccionar las personas. Sin carga destructiva, el tráfico bastó para causar el daño. Y los servidores olvidados siguen infectados años después.',
      heading: 'Defensa en capas',
      body: 'Parchear, no exponer, segmentar y no olvidar nada.',
      defense: 'Empieza por saber qué servidores de bases de datos son alcanzables desde internet.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Parchear a tiempo, no exponer servicios de bases de datos, segmentar la red, tener un inventario, vigilar el tráfico anómalo y un plan de respuesta. Con un gusano que tarda minutos, lo que no estaba preparado de antemano ya no da tiempo a prepararse.',
      heading: 'Antes de que empiece',
      body: 'La mejor respuesta a un gusano rápido es la que se decidió antes de que existiera.',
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
    x_bulletin_1: '24-VII-2002: Microsoft publica el parche (MS02-039)',
    x_bulletin_2: '25-I-2003: el brote',
    x_bulletin_3: '31-I-2003: Microsoft actualiza su boletín',
    x_bulletin_4: 'El parche también protegía contra Slammer',
    x_noauthor_1: 'Autoría: ninguna fuente leída, no se afirma',
    x_noauthor_2: 'Móvil: no se atribuye',
    x_noauthor_3: 'Corea del Sur: 11,82 % de las víctimas observadas',
    x_noauthor_4: 'No es un balance de daños',
    x_unreadsl_1: 'The Register: no se pudo leer',
    x_unreadsl_2: 'Anécdota de la empresa que lo frenó tres días: InfoWorld (2010)',
    x_unreadsl_3: 'Code Red (37 min): resumen de IEEE, no leído',
    x_unreadsl_4: 'Cada dato, con su fuente',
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
    jan25: {
      kicker: 'Sábado',
      main: '25 de enero de 2003',
      caption: 'Poco antes de las 05:30 UTC empieza a propagarse.',
    },
    size: {
      kicker: 'Tamaño del gusano',
      main: '376 bytes',
      caption: 'Cabía en un solo paquete UDP de 404 bytes con sus cabeceras.',
    },
    peak: {
      kicker: 'Punto álgido',
      main: '55 millones',
      caption: 'Sondeos por segundo en toda internet, en menos de tres minutos (CAIDA).',
    },
    korea: {
      kicker: 'Víctimas observadas en Corea del Sur',
      main: '11,82 %',
      caption: 'Proporción de las víctimas que CAIDA pudo observar, no un balance de daños.',
    },
    whatsql: {
      kicker: 'Una idea clave',
      main: 'Un servicio que no se ve también es un servicio que se olvida',
      caption: 'Explicación general; el parche llevaba seis meses disponible.',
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
    caveat: {
      title: 'Por qué es un suelo',
      stamp: 'CAIDA',
      l1: 'Muchos infectados no se veían desde fuera.',
      l2: 'Cada observador veía solo una parte del tráfico.',
      l3: 'El propio informe dice que la cifra real es mayor.',
    },
    siebel: {
      title: 'Una empresa que aguantó',
      stamp: 'InfoWorld',
      l1: 'Siebel Systems mantuvo el gusano fuera tres días.',
      l2: 'Entró el lunes siguiente.',
      l3: 'Se detalla poco más.',
    },
    lesson: {
      title: 'La lección',
      stamp: 'Perímetro',
      l1: 'Un equipo infectado que se conecta salta cualquier defensa.',
      l2: 'Vigila lo que entra en la red, no solo lo que llega de fuera.',
      l3: 'Segmenta para que un fallo no se extienda.',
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
  grid: {
    hosts: {
      title: 'Servidores vulnerables de una red (esquema ilustrativo)',
      ok: 'Sin infectar',
      infected: 'Infectado',
    },
  },
  layers: {
    patchit: {
      name: 'Parchear',
      desc: 'Aplicar a tiempo lo que ya está corregido.',
    },
    exposeit: {
      name: 'No exponer',
      desc: 'Las bases de datos no son para internet.',
    },
    segmentit: {
      name: 'Segmentar',
      desc: 'Que un fallo no se extienda.',
    },
    forgotit: {
      name: 'No olvidar',
      desc: 'Inventariar y retirar lo viejo.',
    },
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

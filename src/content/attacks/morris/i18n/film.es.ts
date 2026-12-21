/** Textos de la cinemática del Gusano Morris. */
export const filmEs = {
  title: 'Gusano Morris',
  subtitle: 'El primer gusano que se propagó solo por internet',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y no se muestra ningún detalle técnico reproducible.',
  steps: {
    network: {
      title: 'Internet en 1988',
      narration:
        'En 1988 internet era una red de unos sesenta mil ordenadores de universidades, laboratorios y agencias. Funcionaba sobre todo con confianza mutua.',
      heading: 'Una red pequeña y confiada',
      body: 'Quienes la usaban se conocían, y los equipos se fiaban unos de otros. Nadie la diseñó pensando que pudiera ser atacada desde dentro.',
      technical:
        'Según la GAO, internet conectaba más de 60.000 ordenadores y más de 500 redes. Ningún organismo era responsable de su gestión global: la seguridad dependía de cada centro.',
      defense:
        'Un sistema construido sobre la confianza necesita límites claros para cuando esa confianza falla.',
    },
    student: {
      title: 'Un experimento',
      narration:
        'Robert Morris, estudiante de posgrado de Cornell, escribe un programa que se copia a sí mismo de un ordenador a otro.',
      note: 'Descrito como un programa experimental, autorreplicante y autopropagable (Kehoe).',
      heading: 'Una idea con un descuido',
      body: 'Se trataba de un programa que, una vez suelto, avanzaría por la red sin ayuda de nadie. Pensado como experimento, se salió de control.',
      technical:
        'La GAO subraya que fue el primero en usar las redes para propagarse por sí mismo a sistemas vulnerables, a diferencia de los virus de entonces, que atacaban a ordenadores personales.',
      defense:
        'Un programa que se copia solo no necesita mala intención para causar un daño enorme: basta un error.',
    },
    release: {
      title: 'Soltarlo desde otro sitio',
      narration:
        'El 2 de noviembre de 1988 lo lanza desde un ordenador del MIT, para que no se supiera que venía de Cornell.',
      note: 'Según el texto de Kehoe alojado por el MIT; fuente secundaria.',
      heading: 'Esconder el origen',
      body: 'Lanzarlo desde otra universidad dificultaba saber de dónde venía. Aun así, acabaron identificándolo.',
      technical:
        'La fuente señala que se soltó desde el MIT «para disimular que el gusano venía de Cornell». Desde ahí empezó a copiarse por la red.',
      defense:
        'Ocultar el origen no evita las consecuencias: los registros y los investigadores acaban encontrándolo.',
    },
    doors: {
      title: 'Tres puertas',
      narration:
        'Entraba por dos fallos de programas muy extendidos y por contraseñas débiles, tres puertas que muchas máquinas dejaban abiertas.',
      note: 'Esquema ilustrativo a alto nivel, sin detalles de cómo se aprovechaban.',
      heading: 'Lo que ya estaba mal',
      body: 'No necesitaba inventar nada: aprovechó errores ya existentes y hábitos descuidados en el uso de contraseñas.',
      technical:
        'La GAO habla de dos fallos en software del sistema y de debilidades de política de seguridad, como una gestión laxa de contraseñas. Una fuente secundaria cita el correo y un servicio de consulta de usuarios.',
      defense:
        'Cierra los servicios que no usas y mantén buenas contraseñas: son las puertas más fáciles.',
    },
    spread: {
      title: 'De máquina en máquina',
      narration:
        'Una vez dentro de un ordenador, buscaba otros para copiarse. En pocas horas, hasta seis mil estaban infectados.',
      note: 'Cifra de la GAO: hasta 6.000 de unos 60.000 ordenadores.',
      heading: 'La primera epidemia de internet',
      body: 'Cada equipo infectado se convertía en un punto de partida. Los grandes centros de investigación del país quedaron entre los afectados.',
      technical:
        'Según la GAO, en cuestión de horas había infectado, según se informó, hasta 6.000 ordenadores; a primera hora del 3 de noviembre estaban infectados miles, entre ellos Lawrence Livermore, Ames, el MIT, Purdue y Cornell.',
      defense:
        'En una red muy conectada, un fallo local se convierte en global muy rápido: segmenta.',
    },
    bug: {
      title: 'Un error del autor',
      narration:
        'Un fallo en el propio gusano hacía que se copiara más de la cuenta, incluso en máquinas ya infectadas. Muchas se bloquearon.',
      note: 'Consola explicativa: según el texto de Kehoe; no son órdenes reales.',
      heading: 'Se volvió demasiado bueno',
      body: 'Si se hubiera copiado con más prudencia, quizá habría pasado desapercibido. Al repetirse sin freno, saturó las máquinas hasta dejarlas inútiles.',
      technical:
        'La fuente cuenta que el gusano «se replicaba y reinfectaba máquinas más rápido de lo esperado»; muchas se cayeron o quedaron «catatónicas».',
      defense:
        'Un exceso de uso de recursos es una señal de alarma: monitoriza carga y procesos extraños.',
    },
    timeline: {
      title: 'Dos días',
      narration:
        'En pocas horas ya era una emergencia. A los dos días estaba erradicado en la mayoría de los sitios, gracias a expertos de universidades.',
      note: 'Fechas: GAO (informe de junio de 1989).',
      heading: 'Del lanzamiento a la erradicación',
      body: 'Nadie estaba preparado para una emergencia así: no existía un procedimiento común ni un lugar donde coordinar la respuesta.',
      technical:
        'La GAO señala que la aparición fue extremadamente rápida: en una hora ya se informaba en muchos sitios. Tras dos días, el gusano estaba erradicado en la mayoría de los lugares, sobre todo por el trabajo de expertos universitarios.',
      defense: 'Ensaya la respuesta antes de que ocurra: quién avisa, a quién y cómo.',
    },
    clogged: {
      title: 'Avisar era imposible',
      narration:
        'Los expertos intentaban avisar a sus colegas, pero las conexiones estaban saturadas. Un mensaje no llegó hasta que ya era tarde.',
      note: 'Esquema ilustrativo; episodio relatado por Kehoe (aviso desde Harvard).',
      heading: 'La red, colapsada por el ataque',
      body: 'El mismo canal que había que usar para avisar estaba ahogado por el gusano. Sin una vía alternativa, la información tardó.',
      technical:
        'La GAO cita problemas para comunicar información sobre el virus, coordinar la respuesta y repartir las soluciones. Un mensaje desde Harvard, según Kehoe, no llegó hasta que fue tarde.',
      defense: 'Ten un canal alternativo, fuera de la red afectada, para coordinar una emergencia.',
    },
    cure: {
      title: 'Expertos de universidades',
      narration:
        'Grupos de Berkeley y de Purdue analizan el programa y publican formas de detenerlo. La primera llega unas doce horas después.',
      note: 'Según Kehoe y la GAO; fuentes que atribuyen la erradicación a expertos universitarios.',
      heading: 'Una respuesta improvisada, pero eficaz',
      body: 'Estudiantes e investigadores trabajaron a contrarreloj para entender el programa. Compartieron sus hallazgos para que cada sitio pudiera defenderse.',
      technical:
        'La fuente señala que las medidas de Berkeley llegaron «tras unas doce horas» y que Purdue publicó un segundo método. La GAO atribuye la erradicación sobre todo a expertos de universidades.',
      defense: 'Compartir pronto lo que se descubre permite que otros protejan sus sistemas.',
    },
    damage: {
      title: 'Daño real, sin destrucción',
      narration:
        'Según la GAO, no se produjo daño permanente: el coste fue tiempo de proceso y de personal. Pero unos pocos cambios podrían haberlo empeorado.',
      note: 'Consola explicativa; cifras de la GAO y de Kehoe.',
      heading: 'Un aviso, no una catástrofe',
      body: 'Ningún dato se destruyó. Aun así, miles de equipos pararon días y mucha gente tuvo que dedicar horas a limpiarlos.',
      technical:
        'La GAO indica que los efectos principales fueron tiempo de proceso y de personal perdido, y que unos pocos cambios habrían podido causar daños generalizados. Kehoe cita costes por instalación de entre 200 y más de 53.000 dólares.',
      defense: 'Que esta vez no se destruyera nada no significa que no pudiera ocurrir.',
    },
    trial: {
      title: 'Un juicio sin precedentes',
      narration:
        'Morris fue condenado por violar la ley federal de fraude y abuso informático: tres años de libertad vigilada, 400 horas de servicio y una multa.',
      note: 'Sentencia según el texto de Kehoe (fuente secundaria); la sentencia judicial no se pudo leer.',
      heading: 'La ley iba por detrás',
      body: 'En 1989 la GAO advertía de que ninguna ley federal trataba específicamente este tipo de incidente, y de que había que aplicar otras.',
      technical:
        'Kehoe indica que fue condenado, con tres años de libertad vigilada, 400 horas de servicio a la comunidad, una multa de 10.050 dólares y los costes de su supervisión. El recurso se presentó en diciembre de 1990 y se rechazó en marzo del año siguiente.',
      defense:
        'Una ley clara ayuda a perseguir estos casos, pero la prevención sigue siendo lo más eficaz.',
    },
    response: {
      title: 'Nace la respuesta a incidentes',
      narration:
        'Tras el incidente se crean centros de respuesta a emergencias informáticas, como el CERT de Carnegie Mellon, para coordinar futuras crisis.',
      note: 'GAO y SEI: el CERT/CC trabaja desde 1988; la GAO propuso un punto de coordinación.',
      heading: 'Un lugar al que llamar',
      body: 'Una de las lecciones fue que alguien tenía que coordinar. Esos centros reciben avisos, analizan y avisan a los demás.',
      technical:
        'La GAO recomendó crear un punto de coordinación de seguridad de internet; la recomendación figura hoy como cerrada sin aplicar. Sí se crearon centros de respuesta, entre ellos el CERT/CC.',
      defense: 'Ten a mano un contacto de respuesta a incidentes antes de necesitarlo.',
    },
    patches: {
      title: 'Parches que no se instalan',
      narration:
        'La GAO observó que a veces los fabricantes tardan en corregir los fallos y que, aun con la corrección, muchos sitios no la instalan.',
      note: 'Esquema ilustrativo de la conclusión de la GAO sobre las intrusiones posteriores.',
      heading: 'El mismo problema, tres décadas después',
      body: 'En intrusiones posteriores, los atacantes entraron por fallos conocidos: en un caso el fabricante no había entregado el arreglo; en otro, nadie lo había instalado.',
      technical:
        'La GAO destaca problemas al desarrollar, distribuir e instalar correcciones. Y que algunos centros prestaban poca atención a la seguridad, por ejemplo con las contraseñas.',
      defense: 'Actualiza con disciplina: un arreglo sin instalar no protege a nadie.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Actualizar, buenas contraseñas, cerrar servicios que no usas y tener un plan y un canal alternativo para emergencias limitan el daño de un gusano.',
      heading: 'Lo que enseñó 1988',
      body: 'Gran parte de lo que enseñó el gusano Morris sigue siendo cierto: lo que no se actualiza, lo que se deja abierto y lo que no se vigila es por donde entra el siguiente.',
      technical:
        'Parches, contraseñas robustas, servicios mínimos, equipo de respuesta, comunicación fuera de banda y monitorización de carga y procesos.',
      defense: 'Revisa hoy qué servicios tienes abiertos que nadie usa.',
    },
  },
  nodes: {
    student: 'Estudiante',
    program: 'Programa experimental',
    goal: 'La red',
    worm: 'Gusano',
    mailservice: 'Servicio de correo',
    userinfo: 'Consulta de usuarios',
    passwords: 'Contraseñas débiles',
    host: 'Equipo infectado',
    berkeley: 'Berkeley',
    purdue: 'Purdue',
    fix: 'Solución',
    sites: 'Centros afectados',
    vendor: 'Fabricante',
    site: 'Centro sin actualizar',
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    plan: 'Pensado para copiarse con cuidado de un ordenador a otro',
    again: 'Pero se copia también en máquinas ya infectadas',
    copies: 'Cada máquina acumula copias hasta saturarse',
    frozen: 'Muchas se bloquean o quedan «catatónicas»',
    nodata: 'Ningún dato fue destruido, según la GAO',
    time: 'Pérdida de tiempo de proceso y de personal',
    cost: 'De 200 a más de 53.000 dólares por instalación',
    worse: 'Unos pocos cambios habrían podido causar mucho más',
    nolaw: '1989: ninguna ley federal trata este caso de forma específica',
    convicted: 'Morris, condenado por la ley de fraude y abuso informático',
    sentence: '3 años de libertad vigilada, 400 horas de servicio y multa',
    appeal: 'Recurso presentado en diciembre de 1990; rechazado en marzo',
  },
  milestones: {
    release: '2 de noviembre: se suelta el gusano',
    thousands: 'A primera hora: miles de equipos infectados',
    eradicated: 'Erradicado en la mayoría de los centros',
  },
  measures: {
    patch: 'Instalar las correcciones',
    passwords: 'Usar contraseñas robustas',
    services: 'Cerrar los servicios que no se usan',
    response: 'Tener un equipo de respuesta',
    channel: 'Tener un canal alternativo de avisos',
    monitor: 'Vigilar carga y procesos extraños',
  },
  ending: {
    stats: {
      computers: {
        value: '~{{n, number}}',
        label: 'ordenadores conectados a internet (GAO)',
      },
      infected: {
        value: 'hasta {{n, number}}',
        label: 'ordenadores infectados en pocas horas (GAO)',
      },
      days: {
        value: '{{n, number}}',
        label: 'días hasta erradicarlo en la mayoría de los sitios',
      },
      hours: {
        value: '{{n, number}}',
        label: 'horas de servicio a la comunidad en la condena',
      },
    },
    lessons: {
      first: 'Un programa que se copia solo puede causar un gran daño sin querer.',
      patches: 'Un arreglo sin instalar no protege a nadie.',
      coordination: 'En una emergencia, hace falta alguien que coordine.',
      law: 'La ley llegó después del incidente, no antes.',
    },
    protections: {
      patch: 'Instala las correcciones de seguridad en cuanto salgan.',
      passwords: 'Usa contraseñas largas y no las reutilices.',
      services: 'Cierra los servicios que nadie necesita.',
      response: 'Define un equipo y un contacto de respuesta a incidentes.',
      channel: 'Ten un canal alternativo para coordinarte.',
      monitor: 'Vigila la carga y los procesos que no reconoces.',
    },
  },
  cards: {
    size: {
      kicker: 'Internet en 1988, según la GAO',
      main: '60.000',
      caption:
        'Ordenadores conectados, en más de 500 redes. Nadie gestionaba el conjunto: la seguridad dependía de cada centro.',
    },
    mit: {
      kicker: '2 de noviembre de 1988',
      main: 'Desde el MIT',
      caption:
        'Según el texto de Kehoe (fuente secundaria), se soltó desde allí «para disimular que el gusano venía de Cornell».',
    },
  },
  grid: {
    infected: {
      title: 'Hasta 6.000 de unos 60.000 ordenadores (10 %, según la GAO)',
      ok: 'Sin infectar',
      infected: 'Infectados',
    },
  },
  inbox: {
    title: 'Correo de la época (esquema ilustrativo)',
    harvard: {
      from: 'Harvard',
      subject: 'Aviso sobre el gusano',
      preview: 'Atascado en una red saturada: no llegó hasta que fue tarde (según Kehoe).',
    },
    berkeley: {
      from: 'Berkeley',
      subject: 'Cómo detenerlo',
      preview: 'Las medidas llegaron tras unas doce horas (según Kehoe).',
    },
  },
  flow: {
    worm: {
      name: 'El incidente de 1988',
      desc: 'Una crisis que nadie sabía cómo coordinar.',
    },
    cert: {
      name: 'Centros de respuesta',
      desc: 'Se crean, como el CERT de Carnegie Mellon.',
    },
    future: {
      name: 'Futuras crisis',
      desc: 'Pasan a tener quién las coordine.',
    },
  },
};

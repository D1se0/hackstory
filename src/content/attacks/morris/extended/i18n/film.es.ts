/** Textos de la versión extendida del Gusano Morris. */
export const filmEs = {
  title: 'Gusano Morris, a fondo',
  subtitle: 'La historia completa del primer gusano que se propagó solo por internet',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: la sentencia y los costes proceden de una fuente secundaria y se marcan como tales. Las imágenes son esquemas; no hay código ni detalles reproducibles.',
  steps: {
    night: {
      title: '2 de noviembre de 1988',
      narration:
        'Dos de noviembre de mil novecientos ochenta y ocho. En una red de universidades y laboratorios, alguien suelta un programa que se copia a sí mismo. En pocas horas, miles de ordenadores dejan de responder. Nadie sabe qué pasa, ni existe un lugar al que llamar. Esta es la historia del gusano Morris, el primero que se propagó solo por internet.',
      heading: 'Una noche sin precedentes',
      body: 'Antes de esa noche, la palabra «gusano» apenas se usaba fuera de los laboratorios.',
    },
    size: {
      title: 'Internet en 1988',
      narration:
        'En mil novecientos ochenta y ocho internet era una red de unos sesenta mil ordenadores de universidades, laboratorios y agencias, repartidos en más de quinientas redes. Funcionaba sobre todo con confianza mutua. Quienes la usaban se conocían, y los equipos se fiaban unos de otros.',
      heading: 'Una red pequeña y confiada',
      body: 'Nadie la diseñó pensando que pudiera ser atacada desde dentro.',
      technical: 'Según la GAO, internet conectaba más de 60.000 ordenadores y más de 500 redes.',
      defense:
        'Un sistema construido sobre la confianza necesita límites claros para cuando esa confianza falla.',
    },
    trust: {
      title: 'Nadie al mando',
      narration:
        'Ningún organismo era responsable de la gestión global de la red. La seguridad dependía de cada centro: de qué servicios dejaba abiertos, de cómo cuidaba sus contraseñas y de lo rápido que instalaba las correcciones. Mientras todo iba bien, esa libertad era una virtud. Cuando llegó el gusano, se convirtió en un problema.',
      heading: 'Libertad sin responsables',
      body: 'Una red sin coordinación funciona hasta que necesita ser coordinada.',
      technical:
        'La GAO subraya que no había un organismo responsable de gestionar internet en conjunto.',
      defense: 'Define quién responde de cada sistema antes de que haga falta.',
    },
    student: {
      title: 'Un experimento',
      narration:
        'Robert Morris, estudiante de posgrado de Cornell, escribe un programa que se copia a sí mismo de un ordenador a otro. Se trataba de un programa que, una vez suelto, avanzaría por la red sin ayuda de nadie. Pensado como experimento, se salió de control. Fue el primero en usar las redes para propagarse por sí mismo a sistemas vulnerables.',
      note: 'Descrito como un programa experimental, autorreplicante y autopropagable (Kehoe).',
      heading: 'Una idea con un descuido',
      body: 'Un programa que se copia solo no necesita mala intención para causar un daño enorme: basta un error.',
      technical:
        'La GAO subraya que fue el primero en usar las redes para propagarse por sí mismo, a diferencia de los virus de entonces, que atacaban a ordenadores personales.',
      defense: 'Prueba siempre lo que se replica en entornos aislados.',
    },
    release: {
      title: 'Soltarlo desde otro sitio',
      narration:
        'El dos de noviembre de mil novecientos ochenta y ocho lo lanza desde un ordenador del MIT, según se cuenta, para que no se supiera que venía de Cornell. Lanzarlo desde otra universidad dificultaba saber de dónde venía. Aun así, acabaron identificándolo.',
      note: 'Según el texto de Kehoe alojado por el MIT; fuente secundaria.',
      heading: 'Esconder el origen',
      body: 'Ocultar el origen no evita las consecuencias: los registros y los investigadores acaban encontrándolo.',
      technical:
        'La fuente señala que se soltó desde el MIT «para disimular que el gusano venía de Cornell».',
      defense: 'Conserva registros: son la principal herramienta para reconstruir quién hizo qué.',
    },
    doors: {
      title: 'Tres puertas',
      narration:
        'Entraba por dos fallos de programas muy extendidos y por contraseñas débiles, tres puertas que muchas máquinas dejaban abiertas. No necesitaba inventar nada: aprovechó errores ya existentes y hábitos descuidados en el uso de contraseñas. No se explica aquí cómo se aprovechaban: lo importante es que ya estaban ahí.',
      note: 'Esquema ilustrativo a alto nivel, sin detalles de cómo se aprovechaban.',
      heading: 'Lo que ya estaba mal',
      body: 'El gusano no creó la vulnerabilidad: la encontró ya hecha.',
      technical:
        'La GAO habla de dos fallos en software del sistema y de debilidades de política de seguridad, como una gestión laxa de contraseñas. Una fuente secundaria cita el correo y un servicio de consulta de usuarios.',
      defense:
        'Cierra los servicios que no usas y mantén buenas contraseñas: son las puertas más fáciles.',
    },
    spread: {
      title: 'De máquina en máquina',
      narration:
        'Una vez dentro de un ordenador, buscaba otros para copiarse. En pocas horas, hasta seis mil estaban infectados, de unos sesenta mil: uno de cada diez. Cada equipo infectado se convertía en un punto de partida. Era la primera epidemia de internet.',
      note: 'Cifra de la GAO: hasta 6.000 de unos 60.000 ordenadores.',
      heading: 'La primera epidemia de internet',
      body: 'Uno de cada diez equipos de la red: una proporción que ningún programa había alcanzado antes.',
      technical:
        'Según la GAO, en cuestión de horas había infectado, según se informó, hasta 6.000 ordenadores.',
      defense:
        'En una red muy conectada, un fallo local se convierte en global muy rápido: segmenta.',
    },
    sites: {
      title: 'Quién cayó',
      narration:
        'A primera hora del tres de noviembre estaban infectados miles de equipos, entre ellos los de Lawrence Livermore, Ames, el MIT, Purdue y la propia Cornell. Los grandes centros de investigación del país quedaron entre los afectados. Era una emergencia, y casi nadie sabía cómo responder.',
      heading: 'Los grandes centros, entre las víctimas',
      body: 'No fue un ataque contra un objetivo, sino contra todo el que estuviera conectado y fuera vulnerable.',
      technical:
        'Según la GAO, a primera hora del 3 de noviembre estaban infectados miles de ordenadores, entre ellos los de Lawrence Livermore, Ames, el MIT, Purdue y Cornell.',
      defense:
        'Tener un plan de crisis escrito evita improvisar cuando ya hay miles de equipos caídos.',
    },
    bug: {
      title: 'Un error del autor',
      narration:
        'Un fallo en el propio gusano hacía que se copiara más de la cuenta, incluso en máquinas ya infectadas. Muchas se bloquearon. Si se hubiera copiado con más prudencia, quizá habría pasado desapercibido. Al repetirse sin freno, saturó las máquinas hasta dejarlas inútiles.',
      note: 'Consola explicativa: según el texto de Kehoe; no son órdenes reales.',
      heading: 'Se volvió demasiado bueno',
      body: 'El error que lo hizo visible fue, paradójicamente, el que limitó su sigilo.',
      technical:
        'La fuente cuenta que el gusano «se replicaba y reinfectaba máquinas más rápido de lo esperado»; muchas se cayeron o quedaron «catatónicas».',
      defense:
        'Un exceso de uso de recursos es una señal de alarma: monitoriza carga y procesos extraños.',
    },
    timeline: {
      title: 'Dos días',
      narration:
        'En pocas horas ya era una emergencia. A los dos días estaba erradicado en la mayoría de los sitios, gracias sobre todo a expertos de universidades. La aparición fue extremadamente rápida: en una hora ya se informaba en muchos sitios. Pero nadie estaba preparado: no existía un procedimiento común ni un lugar donde coordinar la respuesta.',
      note: 'Fechas: GAO (informe de junio de 1989).',
      heading: 'Del lanzamiento a la erradicación',
      body: 'Fue rápido en comparación con lo que podría haber sido. Y lento para quien lo vivió.',
      technical:
        'Tras dos días, el gusano estaba erradicado en la mayoría de los lugares, sobre todo por el trabajo de expertos universitarios.',
      defense: 'Ensaya la respuesta antes de que ocurra: quién avisa, a quién y cómo.',
    },
    clogged: {
      title: 'Avisar era imposible',
      narration:
        'Los expertos intentaban avisar a sus colegas, pero las conexiones estaban saturadas. Un mensaje desde Harvard no llegó hasta que ya era tarde. El mismo canal que había que usar para avisar estaba ahogado por el gusano. Sin una vía alternativa, la información tardó.',
      note: 'Esquema ilustrativo; episodio relatado por Kehoe (aviso desde Harvard).',
      heading: 'La red, colapsada por el ataque',
      body: 'Una red en emergencia no puede ser el único canal para gestionar la emergencia.',
      technical:
        'La GAO cita problemas para comunicar información sobre el virus, coordinar la respuesta y repartir las soluciones.',
      defense: 'Ten un canal alternativo, fuera de la red afectada, para coordinar una emergencia.',
    },
    cure: {
      title: 'Expertos de universidades',
      narration:
        'Grupos de Berkeley y de Purdue analizan el programa y publican formas de detenerlo. La primera llega unas doce horas después. Estudiantes e investigadores trabajaron a contrarreloj para entender el programa y compartieron sus hallazgos para que cada sitio pudiera defenderse. Una respuesta improvisada, pero eficaz.',
      note: 'Según Kehoe y la GAO; fuentes que atribuyen la erradicación a expertos universitarios.',
      heading: 'Una respuesta improvisada, pero eficaz',
      body: 'Analizar, publicar y aplicar: el ciclo básico de cualquier respuesta, hecho aquí a mano y a toda prisa.',
      technical:
        'La fuente señala que las medidas de Berkeley llegaron «tras unas doce horas» y que Purdue publicó un segundo método.',
      defense: 'Compartir pronto lo que se descubre permite que otros protejan sus sistemas.',
    },
    damage: {
      title: 'Daño real, sin destrucción',
      narration:
        'Según la GAO, no se produjo daño permanente: el coste fue tiempo de proceso y de personal. Ningún dato se destruyó. Aun así, miles de equipos pararon días y mucha gente tuvo que dedicar horas a limpiarlos. Pero unos pocos cambios podrían haberlo empeorado.',
      note: 'Consola explicativa; cifras de la GAO y de Kehoe.',
      heading: 'Un aviso, no una catástrofe',
      body: 'Que esta vez no se destruyera nada no significa que no pudiera ocurrir.',
      technical:
        'La GAO indica que los efectos principales fueron tiempo de proceso y de personal perdido, y que unos pocos cambios habrían podido causar daños generalizados.',
      defense: 'Considera siempre qué habría pasado si el atacante hubiera querido destruir.',
    },
    cost: {
      title: 'Cuánto costó',
      narration:
        'Kehoe cita costes por instalación de entre doscientos y más de cincuenta y tres mil dólares. Es un rango enorme, y refleja que cada centro lo vivió de forma distinta: depende de cuántos equipos tenía, de cuánto tardó en recuperarse y de lo que decidió contar. No hay una cifra total fiable.',
      note: 'Fuente secundaria: texto de Kehoe alojado por el MIT.',
      heading: 'Un rango, no una cifra',
      body: 'Cuando el rango es tan ancho, lo honesto es mostrar el rango.',
      technical:
        'Kehoe cita costes por instalación de entre 200 y más de 53.000 dólares. Fuente secundaria.',
    },
    trial: {
      title: 'Un juicio sin precedentes',
      narration:
        'Morris fue condenado por violar la ley federal de fraude y abuso informático: tres años de libertad vigilada, cuatrocientas horas de servicio y una multa. En mil novecientos ochenta y nueve la GAO advertía de que ninguna ley federal trataba específicamente este tipo de incidente, y de que había que aplicar otras.',
      note: 'Sentencia según el texto de Kehoe (fuente secundaria); la sentencia judicial no se pudo leer.',
      heading: 'La ley iba por detrás',
      body: 'Era un caso nuevo y el derecho tuvo que adaptarse sobre la marcha.',
      technical:
        'Kehoe indica que fue condenado, con tres años de libertad vigilada, 400 horas de servicio a la comunidad, una multa de 10.050 dólares y los costes de su supervisión.',
      defense:
        'Una ley clara ayuda a perseguir estos casos, pero la prevención sigue siendo lo más eficaz.',
    },
    sentence: {
      title: 'La sentencia y el recurso',
      narration:
        'La condena fue de tres años de libertad vigilada, cuatrocientas horas de servicio a la comunidad, una multa de diez mil cincuenta dólares y los costes de su supervisión. El recurso se presentó en diciembre de mil novecientos noventa y se rechazó en marzo del año siguiente. Todo esto procede de una fuente secundaria: no se pudo leer la sentencia.',
      note: 'Fuente secundaria: texto de Kehoe alojado por el MIT.',
      heading: 'Lo que consta y lo que no',
      body: 'Un dato de segunda mano merece ser tratado como tal, aunque sea plausible.',
      technical:
        'La sentencia judicial, el análisis de Spafford y los archivos del FBI no se pudieron leer.',
    },
    response: {
      title: 'Nace la respuesta a incidentes',
      narration:
        'Tras el incidente se crean centros de respuesta a emergencias informáticas, como el CERT de Carnegie Mellon, para coordinar futuras crisis. Una de las lecciones fue que alguien tenía que coordinar. Esos centros reciben avisos, analizan y avisan a los demás. La GAO recomendó además crear un punto de coordinación de seguridad de internet; esa recomendación figura hoy como cerrada sin aplicar.',
      note: 'GAO y SEI: el CERT/CC trabaja desde 1988; la GAO propuso un punto de coordinación.',
      heading: 'Un lugar al que llamar',
      body: 'La coordinación pasó de improvisarse a institucionalizarse.',
      technical:
        'La GAO recomendó crear un punto de coordinación de seguridad de internet; la recomendación figura hoy como cerrada sin aplicar. Sí se crearon centros de respuesta, entre ellos el CERT/CC.',
      defense: 'Ten a mano un contacto de respuesta a incidentes antes de necesitarlo.',
    },
    patches: {
      title: 'Parches que no se instalan',
      narration:
        'La GAO observó que a veces los fabricantes tardan en corregir los fallos y que, aun con la corrección, muchos sitios no la instalan. En intrusiones posteriores, los atacantes entraron por fallos conocidos: en un caso el fabricante no había entregado el arreglo; en otro, nadie lo había instalado. El mismo problema, tres décadas antes de que pareciera nuevo.',
      note: 'Esquema ilustrativo de la conclusión de la GAO sobre las intrusiones posteriores.',
      heading: 'El mismo problema, una y otra vez',
      body: 'Arreglar y aplicar el arreglo son dos trabajos distintos, y a menudo el segundo se queda sin hacer.',
      technical:
        'La GAO destaca problemas al desarrollar, distribuir e instalar correcciones. Y que algunos centros prestaban poca atención a la seguridad, por ejemplo con las contraseñas.',
      defense: 'Actualiza con disciplina: un arreglo sin instalar no protege a nadie.',
    },
    lessons: {
      title: 'Lo que enseñó 1988',
      narration:
        'El gusano Morris dejó cuatro lecciones. Un programa que se copia solo puede causar un gran daño sin querer. Un arreglo sin instalar no protege a nadie. En una emergencia, hace falta alguien que coordine. Y la ley llegó después del incidente, no antes. Gran parte de lo que enseñó sigue siendo cierto hoy.',
      heading: 'Defensa en capas',
      body: 'Parchear, cuidar las contraseñas, tener un plan y un canal alternativo: cuatro capas sencillas.',
      defense: 'Empieza por revisar qué servicios tienes abiertos que nadie usa.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Actualizar, buenas contraseñas, cerrar servicios que no usas y tener un plan y un canal alternativo para emergencias limitan el daño de un gusano. Gran parte de lo que enseñó el gusano Morris sigue siendo cierto: lo que no se actualiza, lo que se deja abierto y lo que no se vigila es por donde entra el siguiente.',
      heading: 'Lo que enseñó 1988',
      body: 'La técnica ha cambiado mucho; los hábitos que protegen, apenas.',
      technical:
        'Parches, contraseñas robustas, servicios mínimos, equipo de respuesta, comunicación fuera de banda y monitorización de carga y procesos.',
      defense: 'Revisa hoy qué servicios tienes abiertos que nadie usa.',
    },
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
    purdue: {
      from: 'Purdue',
      subject: 'Un segundo método',
      preview: 'Otro grupo universitario publica una forma alternativa de frenarlo (según Kehoe).',
    },
  },
  layers: {
    mailsvc: {
      name: 'Un servicio de correo',
      desc: 'Una fuente secundaria lo cita como una de las vías.',
    },
    userinfo: {
      name: 'Consulta de usuarios',
      desc: 'Otro servicio muy extendido.',
    },
    weakpw: {
      name: 'Contraseñas débiles',
      desc: 'La GAO señala una gestión laxa de contraseñas.',
    },
    patchit: {
      name: 'Parchear',
      desc: 'Instalar las correcciones cuando salen.',
    },
    passit: {
      name: 'Contraseñas',
      desc: 'Robustas y no reutilizadas.',
    },
    planit: {
      name: 'Un plan',
      desc: 'Quién avisa, a quién y cómo.',
    },
    channelit: {
      name: 'Un canal alternativo',
      desc: 'Fuera de la red afectada.',
    },
  },
  flow: {
    author: {
      name: 'Un estudiante',
      desc: 'Robert Morris, de Cornell.',
    },
    program: {
      name: 'Un programa',
      desc: 'Experimental, autorreplicante y autopropagable.',
    },
    network: {
      name: 'La red',
      desc: 'Unos 60.000 ordenadores, mucha confianza.',
    },
    analyse: {
      name: 'Analizar',
      desc: 'Berkeley y Purdue estudian el programa.',
    },
    publish: {
      name: 'Publicar',
      desc: 'Comparten formas de detenerlo.',
    },
    apply: {
      name: 'Aplicar',
      desc: 'Cada sitio se defiende.',
    },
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
  docs: {
    nobody: {
      title: 'Nadie al mando',
      stamp: 'GAO',
      l1: 'Ningún organismo gestionaba la red en conjunto.',
      l2: 'Más de 60.000 ordenadores en más de 500 redes.',
      l3: 'La seguridad dependía de cada centro.',
    },
    eachsite: {
      title: 'Cada centro, a lo suyo',
      stamp: 'Riesgo',
      l1: 'Qué servicios dejaba abiertos.',
      l2: 'Cómo cuidaba sus contraseñas.',
      l3: 'Lo rápido que instalaba las correcciones.',
    },
    names: {
      title: 'Centros afectados',
      stamp: 'GAO',
      l1: 'Lawrence Livermore.',
      l2: 'Ames y el MIT.',
      l3: 'Purdue y la propia Cornell.',
      l4: 'Miles de equipos a primera hora del 3 de noviembre.',
    },
    morning: {
      title: 'Una emergencia sin plan',
      stamp: '3 de noviembre',
      l1: 'La aparición fue extremadamente rápida.',
      l2: 'En una hora ya se informaba en muchos sitios.',
      l3: 'No había un procedimiento común de respuesta.',
    },
    terms: {
      title: 'La condena',
      stamp: 'Kehoe',
      l1: 'Tres años de libertad vigilada.',
      l2: '400 horas de servicio a la comunidad.',
      l3: 'Multa de 10.050 dólares y costes de supervisión.',
    },
    appeal: {
      title: 'El recurso',
      stamp: 'Fuente secundaria',
      l1: 'Presentado en diciembre de 1990.',
      l2: 'Rechazado en marzo del año siguiente.',
      l3: 'La sentencia judicial no se pudo leer.',
    },
    vendors: {
      title: 'Fabricantes',
      stamp: 'GAO',
      l1: 'A veces tardan en corregir los fallos.',
      l2: 'En un caso posterior, el arreglo no se había entregado.',
      l3: 'Problemas al desarrollar y distribuir correcciones.',
    },
    sitesnotpatch: {
      title: 'Centros',
      stamp: 'GAO',
      l1: 'Aun con arreglo, muchos no lo instalan.',
      l2: 'En otro caso, nadie lo había instalado.',
      l3: 'Algunos descuidaban la seguridad, por ejemplo las contraseñas.',
    },
  },
  cards: {
    night: {
      kicker: 'Noche del 2 al 3 de noviembre',
      main: '1988',
      caption: 'Miles de ordenadores dejan de responder. Nadie sabe a quién llamar.',
    },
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
    cost: {
      kicker: 'Costes por instalación (Kehoe)',
      main: '200–53.000 $',
      caption:
        'Un rango enorme: cada centro lo vivió de forma distinta. No hay una cifra total fiable.',
    },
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
};

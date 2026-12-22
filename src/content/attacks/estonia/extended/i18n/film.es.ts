/** Textos de la versión extendida de Estonia 2007. */
export const filmEs = {
  title: 'Estonia 2007, a fondo',
  subtitle: 'La historia completa del país que se quedó sin internet',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo contrastado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra ninguna herramienta ni dirección de ataque.',
  steps: {
    intro: {
      title: 'Primavera de 2007',
      narration:
        'Primavera de dos mil siete. Estonia, un país pequeño y muy informatizado, ve cómo sus webs oficiales, sus bancos y sus periódicos dejan de responder durante semanas. Es una de las primeras veces que se habla de ciberataques contra un país entero. Esta es la historia de Estonia.',
      heading: 'Un país en línea',
      body: 'Cuanto más digital es un país, más dolorosa es la caída.',
    },
    ddoswhat: {
      title: 'Qué es un ataque de denegación de servicio',
      narration:
        'Un ataque de denegación de servicio distribuida consiste en saturar un servicio con más peticiones de las que puede atender, de modo que los usuarios legítimos no consiguen entrar. No roba ni destruye datos: bloquea la puerta. Para generar tantas peticiones se suelen usar muchos ordenadores controlados a distancia. El efecto depende de cuánto dependa de internet el objetivo, y Estonia dependía mucho: la vida diaria de sus ciudadanos pasaba por la red.',
      heading: 'Bloquear la puerta, no entrar',
      body: 'Explicación general del tipo de ataque.',
    },
    monument: {
      title: 'El detonante',
      narration:
        'En abril de dos mil siete, Tallin decide trasladar un monumento a los soldados soviéticos. Hay disturbios en las calles y, el veintisiete de abril, los ataques llegan también a internet. Un conflicto político y de memoria histórica se trasladó a los servicios en línea del país.',
      note: 'Fecha de inicio según el CCDCOE.',
      heading: 'De la calle a la red',
      body: 'Un conflicto político y de memoria histórica se trasladó a los servicios en línea del país.',
      technical:
        'El CCDCOE sitúa la campaña desde el 27-IV-2007 hasta mayo, tres o cuatro semanas. El cable de EE. UU. dice que, según Estonia, estaba preparada de antemano y se adelantó al 27 de abril tras el anuncio del traslado.',
    },
    prepared: {
      title: '¿Una campaña preparada?',
      narration:
        'El cable de Estados Unidos recoge que, según Estonia, la campaña estaba preparada de antemano y se adelantó al veintisiete de abril tras el anuncio del traslado del monumento. El CCDCOE sitúa la campaña desde esa fecha hasta mayo, unas tres o cuatro semanas. Que estuviera preparada es una afirmación de Estonia, citada por el cable, no un hecho verificado de forma independiente en las fuentes leídas. Y la duración de veintidós días viene de la televisión estonia, ERR.',
      heading: 'Lo que dijo Estonia',
      body: 'La preparación previa es una afirmación de Estonia.',
    },
    ddos: {
      title: 'Una multitud que no deja entrar',
      narration:
        'Una denegación de servicio no roba nada: inunda un sitio con tantas peticiones que los usuarios reales ya no pueden entrar. Es como llenar de gente falsa la puerta de una tienda para que los clientes no puedan pasar. En la práctica: un servicio crítico necesita capacidad de sobra y ayuda de su proveedor para absorber picos.',
      note: 'Esquema ilustrativo.',
      heading: 'Colapso por exceso de visitas',
      body: 'Es como llenar de gente falsa la puerta de una tienda para que los clientes no puedan pasar.',
      defense:
        'Un servicio crítico necesita capacidad de sobra y ayuda de su proveedor para absorber picos.',
    },
    botnet: {
      title: 'Ordenadores usados sin que lo sepan',
      narration:
        'Los ataques se apoyaron en ordenadores de gente corriente, controlados a distancia. El ministro de Defensa estonio habló de casi un millón. Cada ordenador envía poco, pero todos a la vez suman un torrente imposible de distinguir de visitas reales. En la práctica: mantén tu equipo actualizado: puede ser usado contra otros sin que lo notes.',
      note: 'La cifra es del ministro (según el CCDCOE), no una medición.',
      heading: 'Tráfico que parece de usuarios',
      body: 'Cada ordenador envía poco, pero todos a la vez suman un torrente imposible de distinguir de visitas reales.',
      technical:
        'El CCDCOE recoge que Jaak Aaviksoo dijo que los atacantes controlaban «casi un millón de ordenadores zombi».',
      defense: 'Mantén tu equipo actualizado: puede ser usado contra otros sin que lo notes.',
    },
    million: {
      title: 'Casi un millón de ordenadores',
      narration:
        'El CCDCOE recoge que Jaak Aaviksoo, ministro de Defensa, dijo que los atacantes controlaban casi un millón de ordenadores zombi. Es una afirmación de un responsable político, no un recuento técnico contrastado. Un ordenador zombi es uno infectado y controlado a distancia sin que su dueño lo sepa. Muchos propietarios no sabían que su máquina participaba en el ataque, y eso es parte de por qué estos ataques son tan difíciles de frenar.',
      heading: 'Una cifra que viene del ministro',
      body: 'No se contrastó con un recuento técnico.',
    },
    targets: {
      title: 'Un país entero, en línea',
      narration:
        'Los blancos fueron la presidencia, el parlamento, casi todos los ministerios, bancos, operadoras y medios de comunicación. Estonia estaba muy informatizada: eso la hacía eficiente, y también dependiente. En la práctica: cuanto más depende un servicio de internet, más debe planificar su caída.',
      note: 'Según el CCDCOE.',
      heading: 'Lo que se había vuelto digital',
      body: 'Estonia estaba muy informatizada: eso la hacía eficiente, y también dependiente.',
      technical:
        'El CCDCOE cita las webs del primer ministro y del parlamento, casi todos los ministerios, bancos, operadoras y tres de los seis grandes medios; también DNS, correo y routers.',
      defense: 'Cuanto más depende un servicio de internet, más debe planificar su caída.',
    },
    plumbing: {
      title: 'Las cañerías de internet',
      narration:
        'Entre los objetivos, el CCDCOE cita no solo webs de ministerios o bancos, sino también servicios de nombres de dominio, correo y encaminadores. Son las cañerías de internet: si fallan, no basta con que el sitio web funcione, porque nadie puede llegar a él. Esos objetivos, menos visibles que una web, muestran que el ataque no se limitó a la fachada. Aun así, el CCDCOE concluye que no hubo daños físicos.',
      heading: 'Atacar lo que no se ve',
      body: 'Servicios de nombres, correo y routers, según el CCDCOE.',
    },
    scale: {
      title: 'Grande para Estonia, no para el mundo',
      narration:
        'Los picos mayores llegaron a noventa megabits por segundo y duraron hasta diez horas. Para un país pequeño y muy conectado, fue suficiente. Un tráfico moderado puede paralizar una infraestructura pequeña.',
      note: 'Cifra de ASERT (Arbor) recogida por el CCDCOE.',
      heading: 'Una escala que importa según el blanco',
      body: 'Un tráfico moderado puede paralizar una infraestructura pequeña.',
      technical:
        'El CCDCOE, citando a ASERT: los mayores ataques generaron 90 Mbit/s durante hasta 10 horas cada uno. Concluye que no alcanzaron el nivel de una ciberguerra real y que no hubo daños físicos.',
    },
    notwar: {
      title: 'Grande para Estonia, no para el mundo',
      narration:
        'Según el CCDCOE, citando a ASERT, los mayores ataques generaron noventa megabits por segundo durante hasta diez horas cada uno. Para un país pequeño y muy conectado fue enorme; en términos absolutos, es una cifra modesta frente a ataques posteriores. El CCDCOE concluye que no alcanzaron el nivel de una ciberguerra real. Esa distinción importa: llamar guerra a todo ataque informático dificulta entender qué ocurrió realmente.',
      heading: 'Poner las cosas en su sitio',
      body: 'Una conclusión del CCDCOE, no una opinión.',
    },
    bank: {
      title: 'Un banco apaga su servicio',
      narration:
        'El diez de mayo, Hansabank cerró su servicio en línea durante más de una hora y bloqueó unas trescientas direcciones sospechosas. Un banco que no puede dar servicio digital pierde dinero y confianza en horas. En la práctica: prepara una vía alternativa para tus clientes si cae el servicio digital.',
      note: 'Las cifras de pérdidas son dispares: una fuente dice un millón de dólares; el cable, al menos diez millones de euros. Consola explicativa.',
      heading: 'Cuando el banco no abre',
      body: 'Un banco que no puede dar servicio digital pierde dinero y confianza en horas.',
      technical:
        'Según el CCDCOE, perdió unos 1.000.000 de dólares. Según el cable de EE. UU. citado por Computerworld, al menos 10 millones de euros. No se pudo contrastar.',
      defense: 'Prepara una vía alternativa para tus clientes si cae el servicio digital.',
    },
    hansabank: {
      title: 'Cifras que no cuadran',
      narration:
        'Los bancos fueron un objetivo, y su pérdida económica se cuenta de formas distintas. Las fuentes leídas dan cifras dispares para Hansabank: un millón de dólares según una, al menos diez millones de euros según otra. Se marcan así, sin elegir. Que los números no cuadren no es raro cuando se mezclan estimaciones de distintas fechas y criterios. Es un recordatorio de que una cifra sin fuente ni método puede ser tan engañosa como ninguna.',
      heading: 'Cuando las cifras discrepan, se dicen todas',
      body: 'Hansabank: 1 M$ frente a ≥10 M€.',
    },
    block: {
      title: 'Cerrar la puerta al exterior',
      narration:
        'Como defensa, entidades públicas y privadas bloquearon el acceso desde fuera del país, lo que dejó sus sitios inaccesibles desde el extranjero. Funcionó para contener el tráfico, pero aisló a Estonia de quienes querían consultar sus webs. En la práctica: cortar el acceso exterior es una medida de último recurso: tiene un coste para los usuarios legítimos.',
      note: 'Según el CCDCOE. Consola explicativa.',
      heading: 'Una defensa con coste',
      body: 'Funcionó para contener el tráfico, pero aisló a Estonia de quienes querían consultar sus webs.',
      technical:
        'El CCDCOE señala que el bloqueo de fuentes externas hacía inaccesibles esos sitios desde fuera del país.',
      defense:
        'Cortar el acceso exterior es una medida de último recurso: tiene un coste para los usuarios legítimos.',
    },
    attrib: {
      title: '¿Quién estaba detrás?',
      narration:
        'Estonia señaló a Rusia, pero Rusia lo niega y las pesquisas no hallaron un vínculo con el Kremlin. La atribución sigue discutida. Hay indicios, pero no una prueba pública y concluyente que ate a ningún Estado. En la práctica: atribuir un ataque exige pruebas técnicas y políticas: desconfía de las certezas rápidas.',
      note: 'Fuentes leídas: CCDCOE y Computerworld (cable de EE. UU. de 4-VI-2007). Consola explicativa.',
      heading: 'Una atribución discutida',
      body: 'Hay indicios, pero no una prueba pública y concluyente que ate a ningún Estado.',
      technical:
        'El cable cita al presidente Ilves: Estonia creía tener indicios circunstanciales y sin cooperación de las autoridades rusas. El CCDCOE dice que Estonia no culpó directamente a las autoridades rusas, que la investigación no halló vínculo con el Kremlin y que Rusia siempre lo ha negado.',
      defense:
        'Atribuir un ataque exige pruebas técnicas y políticas: desconfía de las certezas rápidas.',
    },
    ilves: {
      title: 'Indicios, no pruebas',
      narration:
        'El cable de Estados Unidos cita al presidente Toomas Ilves: Estonia creía tener indicios circunstanciales, y no contó con la cooperación de las autoridades rusas. El CCDCOE precisa que Estonia no culpó directamente a las autoridades rusas, que la investigación no halló vínculo con el Kremlin y que Rusia siempre lo ha negado. Entre una sospecha y una prueba hay un trecho largo, y los textos leídos se quedan en la sospecha. Por eso la atribución se presenta como discutida.',
      heading: 'Una atribución discutida',
      body: 'La investigación no halló vínculo con el Kremlin (CCDCOE).',
    },
    trials: {
      title: 'Justicia, a medias',
      narration:
        'Se juzgó a cuatro personas por los disturbios de las calles, no por los ataques informáticos. Las fuentes leídas no recogen condenas por estos últimos. Un ataque difícil de atribuir lo es también de juzgar.',
      note: 'Computerworld (16-I-2008) habla de un juicio por los disturbios. No se pudo leer ninguna sentencia.',
      heading: 'La calle y la red, por separado',
      body: 'Un ataque difícil de atribuir lo es también de juzgar.',
      technical:
        'Computerworld cita a Dmitri Linter, Maksim Reva, Dmitri Klenski y Mark Sirik, acusados por los disturbios de abril de 2007. No informa de sentencias.',
    },
    riots: {
      title: 'Disturbios y ordenadores',
      narration:
        'Computerworld cita a cuatro personas, Dmitri Linter, Maksim Reva, Dmitri Klenski y Mark Sirik, acusadas por los disturbios de abril de dos mil siete, no por los ataques informáticos. No informa de sentencias. Esa diferencia evita un error común: confundir los disturbios callejeros por el traslado del monumento con la campaña en la red. Las fuentes leídas no recogen condenas por los ataques informáticos, y por eso no se afirma ninguna.',
      heading: 'Dos hechos distintos',
      body: 'Sin condenas conocidas por los ataques.',
    },
    timeline: {
      title: 'Del 27 de abril a los cables',
      narration:
        'La campaña duró unas semanas. Lo que se supo de ella, sobre todo de la atribución, se fue conociendo durante años. La parte técnica fue rápida; la política y la judicial, lenta. En la práctica: documenta y comparte lo aprendido: la primera crisis ayuda a las siguientes.',
      note: 'Fechas del CCDCOE y de Computerworld.',
      heading: 'Cronología',
      body: 'La parte técnica fue rápida; la política y la judicial, lenta.',
      technical:
        'Inicio el 27-IV-2007; Hansabank, el 10-V; cable de la embajada de EE. UU., el 4-VI-2007; juicio por los disturbios (artículo del 16-I-2008); Computerworld publica el cable el 9-XII-2010.',
      defense: 'Documenta y comparte lo aprendido: la primera crisis ayuda a las siguientes.',
    },
    unread: {
      title: 'Lo que no se pudo leer',
      narration:
        'Es honesto señalar lo que falta. No se pudo leer el informe de StratCom ni el artículo del Christian Science Monitor, así que lo que dependía de ellos no se afirma. Tampoco consta una cifra oficial única de pérdidas. Y sobre el responsable, no hay un nombre ni una condena. Con estas limitaciones, lo que queda es una historia clara en lo técnico y abierta en lo político.',
      heading: 'Honestidad sobre los límites',
      body: 'Lo no leído no se afirma.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Capacidad de sobra, ayuda del proveedor, DNS robusto, contactos entre equipos de respuesta, alternativas sin conexión y un plan ensayado. Estonia salió adelante con coordinación entre equipos y operadores, y lo aprendido sirvió después a otros países. En la práctica: prueba con un simulacro qué pasa si tu servicio principal queda inaccesible un día.',
      heading: 'Antes de que llegue el torrente',
      body: 'Estonia salió adelante con coordinación entre equipos y operadores, y lo aprendido sirvió después a otros países.',
      technical:
        'Las fuentes leídas recogen el bloqueo del tráfico exterior y la coordinación entre equipos; las medidas listadas son de buenas prácticas generales.',
      defense:
        'Prueba con un simulacro qué pasa si tu servicio principal queda inaccesible un día.',
    },
    effects: {
      title: 'Qué rompió y qué no',
      narration:
        'Hubo fallos en servidores de correo, sobrecarga de DNS y daños en routers. No hubo daños físicos. El CCDCOE concluye que no alcanzó el nivel de una ciberguerra real, aunque sí mostró hasta qué punto un país puede depender de sus servicios en línea.',
      note: 'Valoración del CCDCOE.',
      heading: 'Una interrupción, no una destrucción',
      body: 'Medir bien el daño evita tanto la minimización como el alarmismo.',
      technical:
        'El CCDCOE cita fallos de servidores de correo, sobrecarga de DNS y daños en routers; sin daño físico; no llegó a ciberguerra real.',
    },
    delfi: {
      title: 'Otro ataque, un año después',
      narration:
        'En enero de dos mil ocho, otro ataque de denegación de servicio, de dos semanas, golpeó el portal Delfi. Fue poco disruptivo, según el responsable del equipo de respuesta estonio. La OTAN dijo que las tensiones debían resolverse por vía diplomática entre los dos países.',
      note: 'Computerworld (16-I-2008). Consola explicativa.',
      heading: 'Menos daño, misma historia',
      body: 'Para entonces, el país ya tenía más práctica y coordinación.',
      technical:
        'Computerworld: DDoS de dos semanas contra Delfi.ee, hasta enero de 2008, «mínimamente disruptivo» según Hillar Aarelaid. Cita a la OTAN: las tensiones deben resolverse por vía diplomática.',
      defense:
        'Lo aprendido en la primera crisis permite respuestas más tranquilas en las siguientes.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Estonia dejó cuatro lecciones. Un país muy digital depende de que sus servicios sigan en pie. La atribución es difícil y discutida. Aislar el tráfico exterior contuvo el daño, pero tuvo coste. Y la coordinación entre equipos fue clave.',
      heading: 'Defensa en capas',
      body: 'Capacidad, coordinación, prudencia al atribuir y planes ensayados.',
      defense: 'Ensaya cómo se coordina tu organización con otros equipos antes de necesitarlo.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    hansa: '10 de mayo: Hansabank cierra su servicio en línea más de una hora',
    blocked: 'Bloquea unas 300 direcciones sospechosas',
    cost1: 'Pérdida: ~1 millón de dólares (CCDCOE)',
    cost2: 'Pérdida: al menos 10 millones de euros (cable de EE. UU.)',
    foreign: 'Se bloquea el acceso desde fuera del país',
    abroad: 'Los sitios dejan de verse desde el extranjero',
    cert: 'Coordinación entre equipos de respuesta',
    cyberriot: 'Primero se vio como «disturbio cibernético»',
    circ: 'Estonia: indicios circunstanciales (cable)',
    denied: 'Rusia siempre lo ha negado',
    nolink: 'La investigación no halló vínculo con el Kremlin (CCDCOE)',
    x_prepared_1: '27 de abril de 2007: empieza la campaña (CCDCOE)',
    x_prepared_2: 'Estonia: estaba preparada y se adelantó tras el anuncio',
    x_prepared_3: 'Duración: tres o cuatro semanas (CCDCOE); 22 días (ERR)',
    x_prepared_4: 'La preparación previa no se verificó de forma independiente',
    x_million_1: 'Aaviksoo (ministro de Defensa): casi un millón de ordenadores zombi',
    x_million_2: 'Afirmación de un responsable político',
    x_million_3: 'Zombi: infectado y controlado sin que el dueño lo sepa',
    x_million_4: 'Sin recuento técnico contrastado en las fuentes',
    x_plumbing_1: 'Webs del primer ministro y del parlamento',
    x_plumbing_2: 'Casi todos los ministerios, bancos y operadoras',
    x_plumbing_3: 'Tres de los seis grandes medios',
    x_plumbing_4: 'También DNS, correo y routers; sin daños físicos',
    x_hansabank_1: 'Una fuente: 1 millón de dólares',
    x_hansabank_2: 'Otra fuente: al menos 10 millones de euros',
    x_hansabank_3: 'Sin elegir: se marcan ambas',
    x_hansabank_4: 'Una cifra sin método engaña',
    x_ilves_1: 'Ilves (vía cable de EE. UU.): indicios circunstanciales',
    x_ilves_2: 'Sin cooperación de las autoridades rusas',
    x_ilves_3: 'CCDCOE: la investigación no halló vínculo con el Kremlin',
    x_ilves_4: 'Rusia lo niega, desde siempre',
    x_riots_1: 'Abril de 2007: disturbios en la calle por el traslado',
    x_riots_2: 'Cuatro acusados por los disturbios (Computerworld)',
    x_riots_3: 'Sin sentencias en la fuente leída',
    x_riots_4: 'Sin condenas conocidas por los ataques informáticos',
    x_unread_1: 'Informe de StratCom: no se pudo leer',
    x_unread_2: 'Christian Science Monitor: no se pudo leer',
    x_unread_3: 'Cifra oficial única de pérdidas: no consta',
    x_unread_4: 'Responsable: sin nombre ni condena',
    delfi1: 'Enero de 2008: DDoS de dos semanas contra Delfi.ee',
    delfi2: 'Mínimamente disruptivo (CERT estonio)',
    nato: 'OTAN: debe resolverse por vía diplomática',
  },
  nodes: {
    b1: 'Ordenador controlado',
    b2: 'Ordenador controlado',
    b3: 'Ordenador controlado',
    edge: 'Red del país',
    site: 'Servicio en línea',
  },
  flow: {
    crowd: {
      name: 'Peticiones masivas',
      desc: 'Muchas más de las que puede atender.',
    },
    server: {
      name: 'El servidor',
      desc: 'Saturado.',
    },
    down: {
      name: 'Usuarios reales fuera',
      desc: 'No pueden entrar.',
    },
  },
  cards: {
    monument: {
      kicker: 'Los ataques empiezan',
      main: '27 de abril de 2007',
      caption: 'Tras el anuncio del traslado de un monumento soviético en Tallin.',
    },
    scale: {
      kicker: 'Pico de tráfico',
      main: '90 Mbit/s',
      caption: 'Hasta 10 horas por ataque (ASERT, según el CCDCOE).',
    },
    ddoswhat: {
      kicker: 'Una idea clave',
      main: 'Saturar un servicio hasta que nadie pueda usarlo',
      caption: 'Explicación general del ataque de denegación de servicio.',
    },
    notwar: {
      kicker: 'Pico de tráfico, hasta 10 horas cada vez',
      main: '90 Mbit/s',
      caption: 'El CCDCOE, citando a ASERT, concluye que no fue una ciberguerra real.',
    },
    intro: {
      kicker: 'Estonia',
      main: 'Primavera de 2007',
      caption: 'Un país pequeño y muy informatizado, bajo ataques durante semanas.',
    },
  },
  docs: {
    state: {
      title: 'El Estado',
      stamp: 'CCDCOE',
      l1: 'Presidencia, parlamento y casi todos los ministerios.',
      l2: 'La web del primer ministro, caída.',
      l3: 'También DNS, correo y routers.',
    },
    private: {
      title: 'Lo privado',
      stamp: 'CCDCOE',
      l1: 'Bancos, operadoras y tres de los seis grandes medios.',
      l2: 'Dos de los mayores bancos del país.',
      l3: 'Sin daños físicos.',
    },
    riot: {
      title: 'Los disturbios',
      stamp: 'Computerworld',
      l1: 'Cuatro personas juzgadas por los disturbios de abril de 2007.',
      l2: 'Linter, Reva, Klenski y Sirik.',
      l3: 'No consta sentencia en el texto leído.',
    },
    nocase: {
      title: 'Los ataques en línea',
      stamp: 'Sin condena conocida',
      l1: 'Las fuentes leídas no recogen condenas.',
      l2: 'Atribuir era difícil; juzgar, más.',
      l3: 'La atribución sigue discutida.',
    },
    infra: {
      title: 'Lo que falló',
      stamp: 'CCDCOE',
      l1: 'Servidores de correo.',
      l2: 'Sobrecarga de DNS.',
      l3: 'Daños en routers.',
    },
    nophys: {
      title: 'Lo que no',
      stamp: 'CCDCOE',
      l1: 'Sin daños físicos.',
      l2: 'Sin llegar al nivel de ciberguerra real.',
      l3: 'Pero con una dependencia muy visible.',
    },
  },
  milestones: {
    start: '27 de abril de 2007: empiezan los ataques',
    bank: '10 de mayo: Hansabank cierra su servicio',
    cable: '4 de junio: cable de la embajada de EE. UU.',
    trial: '16 de enero de 2008: juicio por los disturbios',
    leak: '9 de diciembre de 2010: se publica el cable',
  },
  measures: {
    capacity: 'Capacidad de sobra',
    provider: 'Ayuda del proveedor',
    dns: 'DNS robusto',
    contacts: 'Contactos entre equipos',
    offline: 'Alternativas sin conexión',
    plan: 'Plan ensayado',
  },
  layers: {
    capacityit: {
      name: 'Capacidad',
      desc: 'Margen para absorber picos.',
    },
    coordit: {
      name: 'Coordinación',
      desc: 'Equipos y operadores hablando.',
    },
    attribit: {
      name: 'Prudencia',
      desc: 'No atribuir sin pruebas.',
    },
    planit: {
      name: 'Planes',
      desc: 'Ensayados antes de la crisis.',
    },
  },
  ending: {
    stats: {
      days: {
        value: '{{n, number}}',
        label: 'días de ataques, con intensidad variable (ERR)',
      },
      mbps: {
        value: '{{n, number}}',
        label: 'Mbit/s en los mayores picos (ASERT)',
      },
      hours: {
        value: '≤{{n, number}}',
        label: 'horas de duración de cada gran ataque',
      },
      machines: {
        value: '~{{n, number}}',
        label: 'ordenadores controlados, según el ministro de Defensa',
      },
    },
    lessons: {
      dependence: 'Un país muy digital depende de que sus servicios sigan en pie.',
      attrib: 'La atribución es difícil y discutida: no hay prueba pública que ate a un Estado.',
      block: 'Aislar el tráfico exterior contuvo el daño, pero tuvo coste.',
      plan: 'La coordinación entre equipos fue clave.',
    },
    protections: {
      capacity: 'Deja capacidad de sobra en servicios críticos.',
      provider: 'Acuerda con tu proveedor cómo absorber picos.',
      dns: 'Haz robusto el DNS.',
      contacts: 'Mantén contactos con otros equipos de respuesta.',
      offline: 'Ten alternativas sin conexión para los clientes.',
      plan: 'Ensaya el plan con simulacros.',
    },
  },
};

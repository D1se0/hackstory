/** Textos de la versión extendida de Capital One 2019. */
export const filmEs = {
  title: 'Capital One 2019, a fondo',
  subtitle: 'La historia completa de la filtración desde la nube',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo sancionado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: '2019',
      narration:
        'Dos mil diecinueve. Un gran banco confía sus datos a la nube, con la promesa de más agilidad y menos costes. Esta es la historia de lo que ocurre cuando una configuración equivocada deja la puerta abierta.',
      heading: 'La nube no es magia',
      body: 'Es la infraestructura de otro, configurada por ti.',
    },
    cloudwhat: {
      title: 'Qué es la nube',
      narration:
        'Antes de seguir, una aclaración. Migrar a la nube significa que una empresa deja de tener todos sus servidores en sus propias salas y alquila capacidad a un proveedor, como Amazon Web Services. El proveedor se ocupa de la infraestructura; el cliente sigue siendo responsable de configurar bien lo que pone allí. Esa división de responsabilidades es la clave de este caso, porque la sanción posterior no habló de un fallo del proveedor, sino de la gestión de riesgos del banco.',
      heading: 'Se alquila la infraestructura, no la responsabilidad',
      body: 'Explicación general; no es un detalle técnico del caso.',
    },
    cloud: {
      title: 'Del centro de datos a la nube',
      narration:
        'Capital One, un gran banco de tarjetas de Estados Unidos, estaba trasladando operaciones a la nube. Mover sistemas a un proveedor ajeno cambia quién gestiona qué, pero no quién responde de la seguridad de los datos. ¿Quién configura, quién revisa y quién responde? En la práctica: mover sistemas a la nube exige repensar la gestión de riesgos, no solo el lugar.',
      note: 'CFO y CBS. El esquema es una simplificación.',
      heading: 'Un traslado con una pregunta',
      body: '¿Quién configura, quién revisa y quién responde?',
      technical:
        'CFO: la sanción se basó en que el banco no estableció una gestión de riesgos eficaz antes de migrar sus operaciones de tecnología a la nube.',
      defense: 'Mover sistemas a la nube exige repensar la gestión de riesgos, no solo el lugar.',
    },
    announce: {
      title: 'Julio de 2019',
      narration:
        'En julio de dos mil diecinueve, el banco anunció que alguien había accedido a datos de unos cien millones de clientes y solicitantes de tarjetas en Estados Unidos y a unos seis millones en Canadá. Las cifras varían: unos 106 millones de personas en total, según las fuentes.',
      note: 'CyberScoop y Banking Dive. El día exacto del anuncio no se leyó.',
      heading: 'Una de las mayores filtraciones bancarias',
      body: 'Las cifras varían: unos 106 millones de personas en total, según las fuentes.',
      technical:
        'CyberScoop: unos 106 millones de personas en total (100 millones en EE. UU. y unos 6 millones en Canadá). Banking Dive: «unos 106 millones de cuentas». AP: «106 millones de titulares de tarjetas».',
    },
    numbers: {
      title: 'Las cifras, con matices',
      narration:
        'Las cifras de afectados se cuentan de varias formas. CyberScoop habla de unos ciento seis millones de personas: cien millones en Estados Unidos y unos seis millones en Canadá. Banking Dive dice unos ciento seis millones de cuentas, y AP, ciento seis millones de titulares de tarjetas. No son lo mismo: personas, cuentas y titulares son unidades distintas. Y entre los datos más sensibles, AP menciona unos ciento cuarenta mil números de la seguridad social y unos ochenta mil de cuentas bancarias.',
      heading: 'Personas, cuentas y titulares no son lo mismo',
      body: 'Las fuentes miden unidades distintas.',
    },
    data: {
      title: 'Qué datos',
      narration:
        'Entre los datos había direcciones, ingresos y fechas de nacimiento. También unos ciento cuarenta mil números de la seguridad social y unos ochenta mil números de cuentas bancarias. No se citan, en las fuentes leídas, números completos de tarjeta. En la práctica: guarda solo los datos que necesitas, y cifra los que debas conservar.',
      note: 'CyberScoop y AP. No se reproducen datos.',
      heading: 'Mucho dato personal, poco dato de pago',
      body: 'No se citan, en las fuentes leídas, números completos de tarjeta.',
      technical:
        'CyberScoop: direcciones, ingresos y fechas de nacimiento, y «algunos números de la seguridad social y de cuentas bancarias». AP: unos 140.000 números de la seguridad social y unos 80.000 números de cuentas bancarias.',
      defense: 'Guarda solo los datos que necesitas, y cifra los que debas conservar.',
    },
    who: {
      title: 'Un aviso desde fuera',
      narration:
        'Según CBS, el banco fue avisado por alguien que había mantenido una conversación en línea con la acusada, y se lo comunicó. Eso, citando a las fuerzas de seguridad. Banking Dive añade que el banco dijo haber solucionado el problema al descubrirlo. Cómo lo hizo no se explica aquí, por prudencia.',
      heading: 'Un aviso externo cambió el caso',
      body: 'El aviso lo cuenta CBS, citando a fuerzas de seguridad.',
    },
    tip: {
      title: 'Una pista desde fuera',
      narration:
        'Según las fuerzas de seguridad, al banco le avisó alguien que había conversado en línea con la persona que acabó acusada. El banco dijo que corrigió el problema al descubrirlo. El banco no lo detectó por sí mismo, según estas fuentes. En la práctica: ten un canal claro para recibir avisos de seguridad de terceros.',
      note: 'CBS y Banking Dive. Conversación simulada.',
      heading: 'Descubrir por un aviso',
      body: 'El banco no lo detectó por sí mismo, según estas fuentes.',
      technical:
        'CBS, citando a las fuerzas de seguridad: el banco «fue avisado por alguien que había mantenido una conversación en línea» con la acusada y se lo comunicó. Banking Dive: el banco dijo haber solucionado el problema al descubrirlo.',
      defense: 'Ten un canal claro para recibir avisos de seguridad de terceros.',
    },
    thirty: {
      title: 'Más de treinta entidades',
      narration:
        'Un detalle que se suele olvidar. Según Banking Dive, la acusada usó una herramienta para localizar cuentas mal configuradas en la nube y descargó datos de más de treinta entidades, entre ellas Capital One. Es decir, el banco no fue el único afectado. Eso refuerza la idea de que el problema no era único del banco, sino una configuración equivocada del tipo que puede repetirse en cualquier organización que use servicios en la nube.',
      heading: 'No fue la única víctima',
      body: 'Más de treinta entidades, según Banking Dive.',
    },
    config: {
      title: 'Una configuración equivocada',
      narration:
        'Según Banking Dive, la acusada, antigua empleada de Amazon Web Services, creó una herramienta para buscar cuentas de la nube mal configuradas y la usó para descargar datos de más de treinta entidades, entre ellas Capital One. Las fuentes hablan de un cortafuegos mal configurado. En la práctica: revisa automáticamente la configuración de tus servicios en la nube.',
      note: 'Banking Dive. Esquema ilustrativo. No se explica el procedimiento.',
      heading: 'El fallo estaba en la configuración',
      body: 'Las fuentes hablan de un cortafuegos mal configurado.',
      technical:
        'Banking Dive: la acusada «desarrolló una herramienta» para encontrar cuentas mal configuradas de AWS y la usó para descargar datos de «más de 30 entidades», incluida Capital One; accedió tras «un cortafuegos mal configurado». AWS negó «toda responsabilidad» en la demanda colectiva.',
      defense: 'Revisa automáticamente la configuración de tus servicios en la nube.',
    },
    motive: {
      title: '¿Y el dinero?',
      narration:
        'Las fuentes discrepan sobre la motivación. Una dice que instaló minería de criptomonedas; otra, que no hay pruebas de que buscara un beneficio con los datos del banco. No consta en las fuentes leídas si los datos se publicaron o vendieron. En la práctica: distingue lo que se probó de lo que se supone.',
      note: 'Banking Dive y AP. Consola explicativa.',
      heading: 'Un dato menos claro',
      body: 'No consta en las fuentes leídas si los datos se publicaron o vendieron.',
      technical:
        'Banking Dive: instaló software de minería de criptomonedas en servidores nuevos y dirigió los ingresos a su cartera personal. AP: «no han surgido pruebas de que Thompson buscara beneficiarse económicamente» del ataque al banco.',
      defense: 'Distingue lo que se probó de lo que se supone.',
    },
    verdict: {
      title: 'Lo que dicen las fuentes del móvil',
      narration:
        'Las fuentes discrepan sobre la motivación. Banking Dive dice que la acusada instaló software de minería de criptomonedas en servidores nuevos y dirigió los ingresos a su cartera. AP, en cambio, señala que no han surgido pruebas de que buscara beneficiarse económicamente del ataque al banco. No son afirmaciones incompatibles: una puede referirse a otros servidores y otra al ataque a Capital One. Pero no se resuelve, y por eso aquí no se afirma ningún móvil.',
      heading: 'Un móvil sin resolver',
      body: 'Banking Dive y AP no dicen lo mismo.',
    },
    arrest: {
      title: 'La acusada',
      narration:
        'Paige Thompson, antigua empleada de Amazon Web Services, fue detenida en julio de dos mil diecinueve y se declaró inocente. Según Banking Dive, un jurado la declaró culpable en junio de dos mil veintidós, de fraude electrónico y cinco cargos de acceso no autorizado. Aún no había sentencia de pena cuando se publicó la información leída. En la práctica: los accesos a la nube de antiguos empleados deben revocarse y vigilarse.',
      note: 'CBS, AP y Banking Dive. La condena a pena no se leyó en las fuentes.',
      heading: 'Un caso con condena',
      body: 'Aún no había sentencia de pena cuando se publicó la información leída.',
      technical:
        'Banking Dive (19-IX-2022): condenada en junio por fraude electrónico y cinco cargos de acceso no autorizado y daño a un ordenador protegido; la pena no estaba fijada. CBS, AP y CFO: se declaró inocente en 2019. El fiscal Nick Brown: «usó sus habilidades para robar la información personal de más de 100 millones de personas».',
      defense: 'Los accesos a la nube de antiguos empleados deben revocarse y vigilarse.',
    },
    sentence: {
      title: 'Una condena sin pena conocida',
      narration:
        'Banking Dive informa, el diecinueve de septiembre de dos mil veintidós, de que la acusada fue condenada en junio por fraude electrónico y cinco cargos de acceso no autorizado y daño a un ordenador protegido. En el texto leído no estaba fijada la pena, y por eso no se afirma ninguna. CBS, AP y CFO cuentan que se declaró inocente en dos mil diecinueve. El fiscal Nick Brown dijo que usó sus habilidades para robar información personal de más de cien millones de personas.',
      heading: 'Qué se sabe de la condena',
      body: 'La pena no consta en las fuentes leídas.',
    },
    fine: {
      title: 'Ochenta millones',
      narration:
        'En agosto de dos mil veinte, el regulador bancario multó a Capital One con ochenta millones de dólares por no establecer una gestión de riesgos eficaz antes de pasar a la nube. El regulador dijo que las carencias venían de, al menos, 2015.',
      note: 'CBS, CyberScoop y AP. La Reserva Federal también emitió una orden.',
      heading: 'Una sanción por la gestión, no por el ataque',
      body: 'El regulador dijo que las carencias venían de, al menos, 2015.',
      technical:
        'CBS y CyberScoop: sanción civil de 80 millones el 6-VIII-2020. AP: la auditoría interna pasó por alto «numerosas debilidades». CBS: el consejo «no actuó ni exigió responsabilidades» a la dirección. BD: la Reserva Federal emitió una orden de cese y desistimiento.',
    },
    regulator: {
      title: 'Qué criticó el regulador',
      narration:
        'El regulador sancionó al banco con ochenta millones de dólares el seis de agosto de dos mil veinte. Según AP, la auditoría interna pasó por alto numerosas debilidades, y CBS dice que el consejo no actuó ni exigió responsabilidades a la dirección. Banking Dive añade que la Reserva Federal emitió una orden de cese y desistimiento. Lo notable es qué se sancionó: no un ataque, sino la gestión de riesgos antes de migrar a la nube. La orden se dio por terminada el treinta y uno de agosto de dos mil veintidós.',
      heading: 'Sancionar la prevención, no el robo',
      body: 'La sanción habla de gestión de riesgos.',
    },
    later: {
      title: 'Tres años de consecuencias',
      narration:
        'Hubo una sanción, una condena y una demanda colectiva de ciento noventa millones de dólares. El regulador dio por terminada su orden en agosto de dos mil veintidós. El banco y AWS negaron toda responsabilidad en la demanda. En la práctica: las consecuencias de una filtración duran años.',
      note: 'Banking Dive y CBS. La fecha del anuncio (julio) y la del veredicto (junio) se simplifican.',
      heading: 'Cronología',
      body: 'El banco y AWS negaron toda responsabilidad en la demanda.',
      technical:
        'Julio de 2019: anuncio. 6-VIII-2020: sanción de 80 M$. Junio de 2022: veredicto. 31-VIII-2022: el regulador termina la orden. Banking Dive: Capital One acordó pagar 190 M$ en una demanda colectiva; el banco y AWS negaron «toda responsabilidad».',
      defense: 'Las consecuencias de una filtración duran años.',
    },
    classaction: {
      title: 'La demanda colectiva',
      narration:
        'Tras el ataque hubo una demanda colectiva de ciento noventa millones de dólares. Capital One y AWS niegan toda responsabilidad. Las fuentes leídas no dan cifra de coste propio del banco para el incidente, y por eso no se inventa una. Tampoco detallan los fallos técnicos concretos, algo que se respeta: este es un caso para entender la gestión del riesgo, no para aprender a repetir nada. Y el desenlace de la demanda no consta en lo leído.',
      heading: 'Un coste que no se conoce entero',
      body: 'Sin cifra de coste propio en las fuentes leídas.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Evaluar riesgos antes de migrar, revisar la configuración, dar los mínimos permisos, guardar solo los datos necesarios, atender avisos externos y exigir responsabilidades desde el consejo. El regulador señaló la gestión de riesgos y la auditoría interna. En la práctica: pregunta qué se revisó antes de mover un sistema a la nube.',
      heading: 'Lo que sugieren las fuentes',
      body: 'El regulador señaló la gestión de riesgos y la auditoría interna.',
      technical:
        'CBS, AP y CyberScoop: el regulador exigió mejorar la gestión de riesgos y la seguridad de los datos y creó un comité independiente. Las demás medidas son buenas prácticas generales; las fuentes leídas no detallan los fallos técnicos.',
      defense: 'Pregunta qué se revisó antes de mover un sistema a la nube.',
    },
    actions: {
      title: 'Qué se exigió y qué hacer',
      narration:
        'CBS, AP y CyberScoop cuentan que el regulador exigió mejorar la gestión de riesgos y la seguridad de los datos, y que se creó un comité independiente. El resto son buenas prácticas generales: revisar quién puede ver qué en la nube, vigilar configuraciones erróneas de forma continua, dar acceso mínimo, registrar y revisar accesos, y atender con rapidez los avisos externos. Las fuentes no detallan los fallos técnicos, así que no se atribuyen.',
      heading: 'Prevención de gestión',
      body: 'Las buenas prácticas son generales, no extraídas del caso.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El caso dejó cuatro lecciones. Mover sistemas a la nube no mueve la responsabilidad. El fallo, según las fuentes, fue de configuración. El banco se enteró por un aviso externo. Y el regulador sancionó la gestión de riesgos y la supervisión interna.',
      heading: 'Defensa en capas',
      body: 'Gestión de riesgos, configuración revisada, canal para avisos y supervisión del consejo.',
      defense:
        'Antes de mover un sistema a la nube, define quién revisa su configuración y cada cuánto.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    tip1: 'Alguien conversa en línea con la persona que luego sería acusada',
    tip2: 'Esa persona avisa al banco',
    tip3: 'El banco corrige el problema y alerta a las autoridades',
    crypto: 'Banking Dive: minería de criptomonedas en servidores nuevos',
    nofin: 'AP: sin pruebas de beneficio económico con los datos del banco',
    notpub: 'En las fuentes leídas no consta si se publicaron o vendieron los datos',
    x_numbers_1: 'CyberScoop: ~106 M de personas (100 M en EE. UU., ~6 M en Canadá)',
    x_numbers_2: 'Banking Dive: ~106 M de cuentas',
    x_numbers_3: 'AP: 106 M de titulares de tarjetas',
    x_numbers_4: 'AP: ~140.000 números de la seguridad social y ~80.000 de cuentas',
    x_who_1: 'Alguien conversó en línea con la acusada (CBS)',
    x_who_2: 'Avisó al banco (fuerzas de seguridad, vía CBS)',
    x_who_3: 'El banco dice haberlo solucionado al descubrirlo',
    x_who_4: 'No se explica la técnica',
    x_thirty_1: 'Banking Dive: herramienta para encontrar cuentas mal configuradas',
    x_thirty_2: 'Datos de más de 30 entidades, entre ellas Capital One',
    x_thirty_3: 'Acceso tras «un cortafuegos mal configurado»',
    x_thirty_4: 'El mismo tipo de error puede darse en cualquier empresa',
    x_verdict_1: 'Banking Dive: minería de criptomonedas en servidores nuevos',
    x_verdict_2: 'AP: sin pruebas de beneficio económico con el ataque al banco',
    x_verdict_3: 'Pueden referirse a hechos distintos',
    x_verdict_4: 'No se afirma ningún móvil',
    x_sentence_1: 'Junio de 2022: condenada por fraude electrónico y cinco cargos más',
    x_sentence_2: 'Pena: no fijada en el texto leído',
    x_sentence_3: '2019: se declaró inocente (CBS, AP, CFO)',
    x_sentence_4: 'Fiscal Nick Brown: robó datos de más de 100 millones de personas',
    x_regulator_1: '6 de agosto de 2020: sanción de 80 millones de dólares',
    x_regulator_2: 'AP: la auditoría interna pasó por alto numerosas debilidades',
    x_regulator_3: 'CBS: el consejo no actuó ni exigió responsabilidades',
    x_regulator_4: 'Orden de la Reserva Federal terminada el 31 de agosto de 2022',
    x_classaction_1: 'Demanda colectiva de 190 millones de dólares',
    x_classaction_2: 'Capital One y AWS niegan toda responsabilidad',
    x_classaction_3: 'Sin cifra de coste propio en las fuentes leídas',
    x_classaction_4: 'Desenlace de la demanda: no consta',
    x_actions_1: 'Mejorar gestión de riesgos y seguridad de los datos (regulador)',
    x_actions_2: 'Comité independiente (CBS, AP, CyberScoop)',
    x_actions_3: 'Revisar quién ve qué en la nube; acceso mínimo',
    x_actions_4: 'Atender con rapidez los avisos externos',
  },
  layers: {
    bank: {
      name: 'El banco',
      desc: 'Responde ante clientes y reguladores.',
    },
    cloud: {
      name: 'El proveedor de nube',
      desc: 'Aporta la infraestructura.',
    },
    config: {
      name: 'La configuración',
      desc: 'Quién la define y quién la revisa.',
    },
    data: {
      name: 'Los datos de clientes',
      desc: 'Lo que hay que proteger.',
    },
    cloudit: {
      name: 'Riesgos',
      desc: 'Evaluados antes de migrar.',
    },
    configit: {
      name: 'Configuración',
      desc: 'Revisada de forma automática.',
    },
    tipit: {
      name: 'Avisos',
      desc: 'Un canal para recibirlos.',
    },
    boardit: {
      name: 'Supervisión',
      desc: 'Del consejo y de la auditoría.',
    },
  },
  flow: {
    tool: {
      name: 'Búsqueda de cuentas expuestas',
      desc: 'Según Banking Dive, con una herramienta propia.',
    },
    misconfig: {
      name: 'Configuración equivocada',
      desc: 'Un cortafuegos mal configurado.',
    },
    data: {
      name: 'Datos de clientes',
      desc: 'Descargados.',
    },
  },
  cards: {
    announce: {
      kicker: 'Personas afectadas',
      main: '~106 M',
      caption: 'Unos 100 millones en EE. UU. y 6 millones en Canadá.',
    },
    fine: {
      kicker: 'Sanción del regulador',
      main: '80 M$',
      caption: '6 de agosto de 2020, por la gestión de riesgos.',
    },
    cloudwhat: {
      kicker: 'Una idea clave',
      main: 'El proveedor cuida la infraestructura; tú, cómo la configuras',
      caption: 'Explicación general de la responsabilidad compartida.',
    },
    intro: {
      kicker: 'Capital One',
      main: '2019',
      caption: 'Un banco, la nube y una configuración equivocada.',
    },
  },
  docs: {
    common: {
      title: 'Datos frecuentes',
      stamp: 'CyberScoop',
      l1: 'Direcciones.',
      l2: 'Ingresos.',
      l3: 'Fechas de nacimiento.',
    },
    sensitive: {
      title: 'Datos sensibles',
      stamp: 'AP',
      l1: '~140.000 números de la seguridad social.',
      l2: '~80.000 números de cuentas bancarias.',
      l3: 'No se reproducen.',
    },
    charged: {
      title: 'Detenida',
      stamp: 'Julio de 2019',
      l1: 'Antigua empleada de AWS.',
      l2: 'Se declaró inocente.',
      l3: 'CBS, AP y CFO.',
    },
    verdict: {
      title: 'Culpable',
      stamp: 'Junio de 2022',
      l1: 'Fraude electrónico.',
      l2: 'Cinco cargos de acceso no autorizado.',
      l3: 'Pena no leída en las fuentes.',
    },
  },
  milestones: {
    july: 'Julio de 2019: el banco anuncia la filtración',
    occ: '6 de agosto de 2020: sanción de 80 M$',
    jury: 'Junio de 2022: veredicto',
    end: '31 de agosto de 2022: el regulador termina la orden',
  },
  measures: {
    risk: 'Evaluar riesgos antes de migrar',
    config: 'Revisar la configuración',
    least: 'Mínimos permisos',
    minimize: 'Guardar solo lo necesario',
    report: 'Atender avisos externos',
    audit: 'Auditoría y consejo',
  },
  ending: {
    stats: {
      people: {
        value: '~{{n, number}} M',
        label: 'personas afectadas (CyberScoop)',
      },
      ssn: {
        value: '~{{n, number}}',
        label: 'números de la seguridad social (AP)',
      },
      fine: {
        value: '{{n, number}} M$',
        label: 'de sanción del regulador (2020)',
      },
      class: {
        value: '{{n, number}} M$',
        label: 'de acuerdo en la demanda colectiva (Banking Dive)',
      },
    },
    lessons: {
      cloud: 'Mover sistemas a la nube no mueve la responsabilidad.',
      config: 'El fallo, según las fuentes, fue de configuración.',
      tip: 'El banco se enteró por un aviso externo.',
      board: 'El regulador sancionó la gestión de riesgos y la supervisión interna.',
    },
    protections: {
      risk: 'Evalúa riesgos antes de migrar.',
      config: 'Revisa la configuración de forma automática.',
      least: 'Da solo los permisos necesarios.',
      minimize: 'Guarda solo los datos que necesites.',
      report: 'Atiende los avisos de terceros.',
      audit: 'Exige auditoría y supervisión del consejo.',
    },
  },
};

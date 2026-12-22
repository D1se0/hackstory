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
    cloud: {
      title: 'Del centro de datos a la nube',
      narration:
        'Capital One, un gran banco de tarjetas de Estados Unidos, estaba trasladando operaciones a la nube. Mover sistemas a un proveedor ajeno cambia quién gestiona qué, pero no quién responde de la seguridad de los datos. ¿Quién configura, quién revisa y quién responde?',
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
    data: {
      title: 'Qué datos',
      narration:
        'Entre los datos había direcciones, ingresos y fechas de nacimiento. También unos ciento cuarenta mil números de la seguridad social y unos ochenta mil números de cuentas bancarias. No se citan, en las fuentes leídas, números completos de tarjeta.',
      note: 'CyberScoop y AP. No se reproducen datos.',
      heading: 'Mucho dato personal, poco dato de pago',
      body: 'No se citan, en las fuentes leídas, números completos de tarjeta.',
      technical:
        'CyberScoop: direcciones, ingresos y fechas de nacimiento, y «algunos números de la seguridad social y de cuentas bancarias». AP: unos 140.000 números de la seguridad social y unos 80.000 números de cuentas bancarias.',
      defense: 'Guarda solo los datos que necesitas, y cifra los que debas conservar.',
    },
    tip: {
      title: 'Una pista desde fuera',
      narration:
        'Según las fuerzas de seguridad, al banco le avisó alguien que había conversado en línea con la persona que acabó acusada. El banco dijo que corrigió el problema al descubrirlo. El banco no lo detectó por sí mismo, según estas fuentes.',
      note: 'CBS y Banking Dive. Conversación simulada.',
      heading: 'Descubrir por un aviso',
      body: 'El banco no lo detectó por sí mismo, según estas fuentes.',
      technical:
        'CBS, citando a las fuerzas de seguridad: el banco «fue avisado por alguien que había mantenido una conversación en línea» con la acusada y se lo comunicó. Banking Dive: el banco dijo haber solucionado el problema al descubrirlo.',
      defense: 'Ten un canal claro para recibir avisos de seguridad de terceros.',
    },
    config: {
      title: 'Una configuración equivocada',
      narration:
        'Según Banking Dive, la acusada, antigua empleada de Amazon Web Services, creó una herramienta para buscar cuentas de la nube mal configuradas y la usó para descargar datos de más de treinta entidades, entre ellas Capital One. Las fuentes hablan de un cortafuegos mal configurado.',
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
        'Las fuentes discrepan sobre la motivación. Una dice que instaló minería de criptomonedas; otra, que no hay pruebas de que buscara un beneficio con los datos del banco. No consta en las fuentes leídas si los datos se publicaron o vendieron.',
      note: 'Banking Dive y AP. Consola explicativa.',
      heading: 'Un dato menos claro',
      body: 'No consta en las fuentes leídas si los datos se publicaron o vendieron.',
      technical:
        'Banking Dive: instaló software de minería de criptomonedas en servidores nuevos y dirigió los ingresos a su cartera personal. AP: «no han surgido pruebas de que Thompson buscara beneficiarse económicamente» del ataque al banco.',
      defense: 'Distingue lo que se probó de lo que se supone.',
    },
    arrest: {
      title: 'La acusada',
      narration:
        'Paige Thompson, antigua empleada de Amazon Web Services, fue detenida en julio de dos mil diecinueve y se declaró inocente. Según Banking Dive, un jurado la declaró culpable en junio de dos mil veintidós, de fraude electrónico y cinco cargos de acceso no autorizado. Aún no había sentencia de pena cuando se publicó la información leída.',
      note: 'CBS, AP y Banking Dive. La condena a pena no se leyó en las fuentes.',
      heading: 'Un caso con condena',
      body: 'Aún no había sentencia de pena cuando se publicó la información leída.',
      technical:
        'Banking Dive (19-IX-2022): condenada en junio por fraude electrónico y cinco cargos de acceso no autorizado y daño a un ordenador protegido; la pena no estaba fijada. CBS, AP y CFO: se declaró inocente en 2019. El fiscal Nick Brown: «usó sus habilidades para robar la información personal de más de 100 millones de personas».',
      defense: 'Los accesos a la nube de antiguos empleados deben revocarse y vigilarse.',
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
    later: {
      title: 'Tres años de consecuencias',
      narration:
        'Hubo una sanción, una condena y una demanda colectiva de ciento noventa millones de dólares. El regulador dio por terminada su orden en agosto de dos mil veintidós. El banco y AWS negaron toda responsabilidad en la demanda.',
      note: 'Banking Dive y CBS. La fecha del anuncio (julio) y la del veredicto (junio) se simplifican.',
      heading: 'Cronología',
      body: 'El banco y AWS negaron toda responsabilidad en la demanda.',
      technical:
        'Julio de 2019: anuncio. 6-VIII-2020: sanción de 80 M$. Junio de 2022: veredicto. 31-VIII-2022: el regulador termina la orden. Banking Dive: Capital One acordó pagar 190 M$ en una demanda colectiva; el banco y AWS negaron «toda responsabilidad».',
      defense: 'Las consecuencias de una filtración duran años.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Evaluar riesgos antes de migrar, revisar la configuración, dar los mínimos permisos, guardar solo los datos necesarios, atender avisos externos y exigir responsabilidades desde el consejo. El regulador señaló la gestión de riesgos y la auditoría interna.',
      heading: 'Lo que sugieren las fuentes',
      body: 'El regulador señaló la gestión de riesgos y la auditoría interna.',
      technical:
        'CBS, AP y CyberScoop: el regulador exigió mejorar la gestión de riesgos y la seguridad de los datos y creó un comité independiente. Las demás medidas son buenas prácticas generales; las fuentes leídas no detallan los fallos técnicos.',
      defense: 'Pregunta qué se revisó antes de mover un sistema a la nube.',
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

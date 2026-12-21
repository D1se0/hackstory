/** Textos de la versión extendida de Colonial Pipeline. */
export const filmEs = {
  title: 'Colonial Pipeline, a fondo',
  subtitle: 'La historia completa del ransomware que dejó sin gasolina a la costa este',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo confirmado y lo informado por la prensa se distinguen en pantalla. No se afirma autoría más allá del nombre del ransomware. Las imágenes son esquemas; no hay código ni importes reales.',
  steps: {
    friday: {
      title: '7 de mayo de 2021',
      narration:
        'Siete de mayo de dos mil veintiuno. Una empresa que casi nadie conoce detiene su oleoducto. En los días siguientes, las gasolineras de varios estados de la costa este de Estados Unidos se quedarán sin existencias, y el director ejecutivo tendrá que decidir si paga a los delincuentes. Esta es la historia de Colonial Pipeline.',
      heading: 'Una empresa invisible',
      body: 'La mayoría de la gente nunca había oído hablar de Colonial. Hasta que dejó de llegar el combustible.',
    },
    artery: {
      title: 'Una arteria de combustible',
      narration:
        'Colonial Pipeline mueve gasolina, diésel y combustible de aviación desde la costa del Golfo hasta el este de Estados Unidos. Según la prensa, es un sistema de más de cinco mil quinientas millas, unos ocho mil ochocientos cincuenta kilómetros. Abastece a estaciones de servicio, depósitos y aeropuertos, y funciona sin parar.',
      note: 'Cifras de la prensa; el 45 % es una estimación.',
      heading: 'Más de 8.800 kilómetros de tubería',
      body: 'Es una de las mayores redes de oleoductos del país.',
      technical:
        'La prensa la describe como un sistema de más de 5.500 millas que entrega más de cien millones de galones al día, con alrededor del 45 % del combustible de la costa este.',
      defense:
        'Cuando una empresa es una pieza de la que dependen millones de personas, su seguridad deja de ser solo suya.',
    },
    depends: {
      title: 'De qué depende tanta gente',
      narration:
        'Gasolineras, flotas de reparto, aeropuertos y servicios de emergencia dependen de ese combustible. No hay muchas alternativas rápidas: los camiones cisterna no pueden sustituir a una tubería de esa escala. Por eso un problema en una sola empresa se convierte en un problema regional.',
      note: 'Esquema ilustrativo basado en lo descrito por la prensa.',
      heading: 'Un punto único',
      body: 'La eficiencia que da una gran tubería es también su fragilidad: todo pasa por el mismo sitio.',
      defense: 'Identifica qué servicios tuyos son un punto único de fallo y cuál es el plan B.',
    },
    itot: {
      title: 'Dos mundos en una empresa',
      narration:
        'Como casi toda empresa industrial, tiene dos redes: la de oficina y facturación, y la que controla bombas y válvulas. Una es la informática de siempre: correo, facturación, ordenadores. La otra gobierna equipos físicos. Deben estar separadas, aunque se necesitan entre sí.',
      note: 'Esquema ilustrativo de la separación entre TI y TO.',
      heading: 'TI y TO',
      body: 'Cuanto más separadas estén, menos puede arrastrar un fallo en una a la otra.',
      technical:
        'En el argot, TI es la tecnología de la información y TO la tecnología operativa. CISA recomienda segmentarlas y probar los controles manuales.',
      defense:
        'Separa la red de oficina de la industrial y limita lo que puede cruzar entre ellas.',
    },
    vpn: {
      title: 'Una cuenta olvidada',
      narration:
        'Los atacantes entran con las credenciales de una antigua conexión remota que ya no debía usarse y que no pedía un segundo factor. No hizo falta romper nada sofisticado: bastó una cuenta con una contraseña válida en un acceso que, al parecer, el equipo ni siquiera tenía localizado.',
      note: 'Según el director ejecutivo ante el Senado (8-VI-2021), recogido por la prensa.',
      heading: 'Una puerta que nadie vigilaba',
      body: 'Una contraseña válida es, para un sistema, indistinguible de su dueño.',
      technical:
        'El director ejecutivo habló de un perfil VPN antiguo, sin autenticación multifactor. La empresa lo cerró después. El texto del testimonio no se pudo leer: se cita según la prensa.',
      defense:
        'Exige un segundo factor en todo acceso remoto y revisa qué accesos antiguos siguen vivos.',
    },
    forgotten: {
      title: 'Lo que no estaba en el inventario',
      narration:
        'El acceso por el que entraron no estaba en los análisis del equipo. La empresa vigilaba sus accesos conocidos, y el atacante usó el que no lo era. Un inventario incompleto es un punto ciego. Lo que no se conoce no se puede proteger.',
      note: 'Según Bank Info Security, el equipo de TI desconocía esa VPN.',
      heading: 'La puerta sin inventario',
      body: 'La seguridad empieza por saber qué se tiene. Sin eso, todo lo demás se apoya en suposiciones.',
      technical:
        'Según la prensa, el equipo de TI no sabía de la existencia de la VPN que los atacantes aprovecharon. El director ejecutivo declaró que ya se había cerrado.',
      defense: 'Inventaría y revisa todos los accesos remotos, también los antiguos.',
    },
    darkside: {
      title: 'DarkSide entra en la red',
      narration:
        'Dentro de la red, los atacantes lanzan un ransomware llamado DarkSide contra los sistemas informáticos de la empresa. El ataque afectó a la red informática, la que se usa para gestionar el negocio. Los sistemas que controlan el combustible no estaban, según CISA, directamente afectados.',
      note: 'Consola explicativa basada en el aviso de CISA; no son órdenes reales.',
      heading: 'Un ransomware en la oficina',
      body: '«DarkSide» es el nombre del programa que consta en CISA. No se afirma aquí nada más sobre quién estaba detrás.',
      technical:
        'CISA indica que se desplegó DarkSide contra la red de TI y que no había indicios de que el actor se hubiera movido a los sistemas de TO.',
      defense:
        'Tener copias de seguridad aisladas y probadas es lo que permite no depender del rescate.',
    },
    ransom: {
      title: 'La nota de rescate',
      narration:
        'Aparece la exigencia: un pago en bitcoin a cambio de recuperar los sistemas. Es el mensaje que ve la víctima: o paga, o sigue sin sistemas. Las notas son parecidas en casi todos los casos. Esta es una recreación: no incluye importes, direcciones ni datos reales de contacto.',
      note: 'Recreación simplificada: no incluye importes, direcciones ni datos reales de contacto.',
      heading: 'Una exigencia de dinero',
      body: 'La presión del reloj forma parte del método: cuanto más tiempo sin sistemas, más cuesta decir que no.',
      technical:
        'La empresa comunicó al FBI que había recibido y pagado una exigencia de unos 75 bitcoin, que equivalían a unos 4,4 millones de dólares.',
      defense:
        'Antes de pagar, consulta a las autoridades: CISA y el FBI no recomiendan pagar a los delincuentes.',
    },
    shutdown: {
      title: 'Cerrar para no propagar',
      narration:
        'Aunque los sistemas de control no estaban afectados, la empresa decide parar el oleoducto por seguridad. Parar era la opción segura, pero supuso detener la entrega de combustible. Una empresa con su red informática comprometida no sabe hasta dónde llegó el ataque. Si no puedes separar con confianza lo comprometido de lo crítico, la única salida es parar.',
      note: 'Según CISA: desconectó de forma preventiva algunos sistemas de TO.',
      heading: 'Una decisión prudente, con coste',
      body: 'La incertidumbre tiene un precio. Aquí se pagó en días de parada.',
      technical:
        'CISA indica que la empresa desconectó de forma proactiva ciertos sistemas de TO para garantizar su seguridad, y que no había indicios de movimiento lateral hacia ellos.',
      defense: 'Decide de antemano qué umbral de duda justifica parar un servicio esencial.',
    },
    shortages: {
      title: 'Gasolineras vacías',
      narration:
        'Con el oleoducto parado y el miedo al desabastecimiento, la gente compra combustible a la desesperada. Algunas gasolineras se quedan sin existencias. La prensa informó de desabastecimiento en Alabama, Florida, Georgia, Carolina del Norte y Carolina del Sur, cuando el cierre cumplía cuatro días.',
      note: 'Esquema ilustrativo. Falta de combustible en varios estados, según la prensa.',
      heading: 'El efecto dominó',
      body: 'Para la mayoría de la gente, el ataque llegó en forma de colas y surtidores vacíos. Parte del problema vino del pánico de compra.',
      technical:
        'La prensa informó de desabastecimiento en Alabama, Florida, Georgia, Carolina del Norte y Carolina del Sur.',
      defense: 'La información clara y a tiempo reduce el pánico y sus efectos.',
    },
    pay: {
      title: 'Pagar o no pagar',
      narration:
        'El director ejecutivo autoriza el pago de unos setenta y cinco bitcoin. Para él, era una decisión difícil, pero la consideraba necesaria para el país. Pagar alimenta a los delincuentes y no garantiza nada, pero con el servicio parado la presión era enorme. Las autoridades siguen desaconsejándolo.',
      note: 'Según el director ejecutivo, recogido por Axios y la prensa.',
      heading: 'Una decisión incómoda',
      body: 'No hay una respuesta fácil: las dos opciones tienen un coste real.',
      technical:
        'La exigencia fue de unos 75 bitcoin, hacia 4,4 millones de dólares al cambio de entonces. CISA y el FBI no animan a pagar un rescate a delincuentes.',
      defense:
        'Define de antemano, con asesoría legal y de seguridad, cómo se decidirá un pago, antes de estar bajo presión.',
    },
    timeline: {
      title: 'Cinco días de parada',
      narration:
        'El oleoducto se detiene el siete de mayo y se reactiva el doce, aunque la normalidad completa tarda unos días más. El reinicio llegó cinco días después, y varios más hicieron falta para que la cadena de suministro se normalizara. El siete de junio, el Departamento de Justicia anunció la incautación de parte del rescate.',
      note: 'Fechas según la prensa y el Departamento de Justicia.',
      heading: 'Del ataque al regreso',
      body: 'Parar es rápido. Volver a arrancar con garantías, no.',
      technical:
        'El reinicio fue hacia las 17:00 (hora del este) del 12 de mayo. El 15 de mayo todos los sistemas habían vuelto a funcionar con normalidad, según la prensa.',
      defense:
        'Calcula cuánto tarda en volver tu servicio tras un ataque, no solo cuánto tarda en pararse.',
    },
    days: {
      title: 'Cinco días',
      narration:
        'Cinco días. Es el tiempo que pasó entre que se detuvo el oleoducto y se reactivó. Para una infraestructura de este tamaño, es poco; para quien buscaba combustible en la cola de una gasolinera, fue una eternidad. La diferencia entre ambas percepciones es parte de lo que hace tan difícil gestionar estas crisis.',
      heading: 'Lo corto y lo largo',
      body: 'La percepción del daño depende de dónde estés en la cadena.',
    },
    seized: {
      title: 'Seguir el dinero',
      narration:
        'El siete de junio el Departamento de Justicia anuncia que ha recuperado más de sesenta bitcoin del rescate, siguiendo sus movimientos. Los bitcoin se pueden rastrear en un registro público. Las autoridades siguieron los movimientos hasta una cartera cuya clave tenían. Fue la primera gran operación de su grupo de trabajo contra el ransomware.',
      note: 'Cifras del Departamento de Justicia (63,7 bitcoin, unos 2,3 millones de dólares). No se pudo leer el cuerpo del comunicado.',
      heading: 'El dinero deja huella',
      body: 'Que el dinero se pueda seguir no significa que siempre se recupere. Aquí se recuperó una parte.',
      technical:
        'El DOJ incautó 63,7 bitcoin, unos 2,3 millones de dólares, de aproximadamente 75 pagados.',
      defense: 'Avisar pronto a las autoridades aumenta las posibilidades de recuperar algo.',
    },
    directive: {
      title: 'Obligar a avisar',
      narration:
        'El veintisiete de mayo, la TSA obliga a las empresas de oleoductos a notificar los ciberataques y a revisar sus defensas. Hasta entonces, el sector solo tenía recomendaciones voluntarias. Tras el ataque, algunas medidas pasaron a ser obligatorias: notificar a CISA, designar un coordinador disponible las veinticuatro horas e informar de carencias en treinta días.',
      note: 'Directiva de seguridad de la TSA, según S&P Global y la prensa.',
      heading: 'La respuesta del gobierno',
      body: 'Cuando lo voluntario no basta, lo obligatorio entra. El incidente aceleró ese paso.',
      technical:
        'Las empresas tenían que notificar incidentes a CISA, designar un coordinador de ciberseguridad disponible las 24 horas y revisar sus prácticas, informando de carencias en 30 días.',
      defense:
        'Notificar un incidente a las autoridades ayuda a proteger también a otras empresas.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Colonial dejó cuatro lecciones. Una cuenta antigua sin segundo factor bastó para entrar. Separar TI y TO permitió que el control del oleoducto no cayera. Pagar es una decisión terrible: conviene prepararla antes de la crisis. Y una empresa puede ser un punto de fallo para millones de personas.',
      heading: 'Defensa en capas',
      body: 'Segundo factor, inventario, separación y práctica: cuatro capas sencillas.',
      defense: 'Empieza por saber quién puede entrar desde fuera y con qué.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Segundo factor en los accesos remotos, un inventario completo, redes separadas y copias aisladas reducen el riesgo de un ataque así. Practicar los controles manuales y avisar pronto a las autoridades completan el cuadro. Ninguna medida es magia: es la suma de todas.',
      heading: 'Lo básico, bien hecho',
      body: 'Ninguna medida es magia: es la suma de segundo factor, segmentación, inventario, copias y práctica de respuesta.',
      technical:
        'CISA recomienda exigir MFA, segmentar TI y TO, mantener copias aisladas y probadas, restringir el acceso remoto y probar con regularidad los controles manuales.',
      defense: 'Revisa hoy quién puede entrar desde fuera y con qué.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    inside: 'Los atacantes están dentro de la red de oficina',
    deploy: 'Lanzan el ransomware DarkSide',
    it: 'Los sistemas informáticos quedan afectados',
    ot: 'Control del oleoducto: sin indicios de afectación directa',
    decide: 'El director ejecutivo autoriza el pago',
    amount: 'Unos 75 bitcoin, hacia 4,4 millones de dólares',
    advice: 'CISA y el FBI no recomiendan pagar a los delincuentes',
    fbi: 'La empresa lo comunica al FBI',
    tsa: '27 de mayo de 2021: directiva de seguridad de la TSA',
    report: 'Notificar los incidentes a CISA',
    coordinator: 'Designar un coordinador disponible las 24 horas',
    review: 'Revisar prácticas e informar de carencias en 30 días',
  },
  ransom: {
    title: '¡Sus sistemas están cifrados!',
    body: 'Si quiere recuperarlos, debe pagar en bitcoin. (Recreación: esta pantalla no hace nada y no incluye importes ni direcciones reales).',
    pay: 'Pago en bitcoin (recreación)',
  },
  milestones: {
    attack: '7 de mayo: el ataque',
    restart: '12 de mayo: se reanuda el servicio',
    seized: '7 de junio: el DOJ recupera parte del rescate',
  },
  measures: {
    mfa: 'Segundo factor en accesos remotos',
    inventory: 'Inventariar todos los accesos',
    segment: 'Separar TI y TO',
    backups: 'Copias aisladas y probadas',
    manual: 'Practicar los controles manuales',
    report: 'Avisar pronto a las autoridades',
  },
  grid: {
    stations: {
      title: 'Gasolineras (esquema ilustrativo)',
      ok: 'Con combustible',
      damaged: 'Sin existencias',
    },
  },
  layers: {
    it: {
      name: 'Tecnología de la información (TI)',
      desc: 'Correo, facturación y ordenadores de oficina.',
    },
    ot: {
      name: 'Tecnología operativa (TO)',
      desc: 'Equipos que gobiernan bombas y válvulas. Debe estar separada de la anterior.',
    },
    mfaon: {
      name: 'Segundo factor',
      desc: 'En todo acceso remoto, también los antiguos.',
    },
    knowit: {
      name: 'Inventario',
      desc: 'Saber qué accesos existen.',
    },
    splitit: {
      name: 'Redes separadas',
      desc: 'TI y TO, con poco cruce entre ellas.',
    },
    rehearse: {
      name: 'Practicar',
      desc: 'Controles manuales y plan de respuesta.',
    },
  },
  flow: {
    oldvpn: {
      name: 'Un acceso antiguo',
      desc: 'Un perfil VPN sin segundo factor y que nadie tenía localizado.',
    },
    login: {
      name: 'Contraseña válida',
      desc: 'Para el sistema, el atacante es su dueño.',
    },
    itnet: {
      name: 'La red de TI',
      desc: 'Entran con una contraseña válida.',
    },
    itdown: {
      name: 'TI comprometida',
      desc: 'La red de oficina, afectada.',
    },
    scope: {
      name: '¿Hasta dónde llegó?',
      desc: 'La empresa no puede estar segura.',
    },
    stop: {
      name: 'El oleoducto, parado',
      desc: 'Los sistemas de control no estaban afectados; se cierra por precaución.',
    },
  },
  docs: {
    carries: {
      title: 'Lo que transporta',
      stamp: 'Prensa',
      l1: 'Gasolina, diésel y combustible de aviación.',
      l2: 'De la costa del Golfo al este de EE. UU.',
      l3: 'Alrededor del 45 % del combustible de la costa este (estimación).',
    },
    relies: {
      title: 'Quién depende',
      stamp: 'Riesgo',
      l1: 'Gasolineras, flotas de reparto y aeropuertos.',
      l2: 'Pocas alternativas rápidas.',
      l3: 'Un solo punto de fallo para una región entera.',
    },
    known: {
      title: 'Accesos conocidos',
      stamp: 'Vigilados',
      l1: 'Los que figuraban en los análisis del equipo.',
      l2: 'Con controles y segundo factor.',
      l3: 'La empresa los revisaba.',
    },
    unknown: {
      title: 'El acceso olvidado',
      stamp: 'Sin inventario',
      l1: 'Un perfil VPN antiguo, sin autenticación multifactor.',
      l2: 'Según la prensa, el equipo de TI no sabía que existía.',
      l3: 'La empresa lo cerró después.',
    },
    follow: {
      title: 'El rastro',
      stamp: 'DOJ',
      l1: 'Los bitcoin se mueven en un registro público.',
      l2: 'Las autoridades siguieron los movimientos.',
      l3: 'Hasta una cartera cuya clave tenían.',
    },
    recovered: {
      title: 'Lo recuperado',
      stamp: '7 de junio',
      l1: '63,7 bitcoin, unos 2,3 millones de dólares.',
      l2: 'De aproximadamente 75 pagados.',
      l3: 'Primera gran operación de su grupo de trabajo contra el ransomware.',
    },
  },
  cards: {
    friday: {
      kicker: 'Viernes',
      main: '7 de mayo de 2021',
      caption: 'Una empresa que casi nadie conocía detiene su oleoducto.',
    },
    artery: {
      kicker: 'Una de las mayores redes de oleoductos',
      main: '8.850 km',
      caption:
        'Más de 5.500 millas según la prensa, con cerca del 45 % del combustible de la costa este (estimación).',
    },
    days: {
      kicker: 'De la parada al reinicio',
      main: '5 días',
      caption: 'Del 7 al 12 de mayo de 2021; la normalidad completa tardó unos días más.',
    },
  },
  ending: {
    stats: {
      miles: {
        value: '~{{n, number}}',
        label: 'millas de oleoducto (prensa)',
      },
      days: {
        value: '{{n, number}}',
        label: 'días hasta reanudar el servicio',
      },
      btc: {
        value: '~{{n, number}}',
        label: 'bitcoin pagados (unos 4,4 millones de dólares)',
      },
      recovered: {
        value: '{{n, number}}',
        label: 'bitcoin recuperados por el DOJ (unos 2,3 millones)',
      },
    },
    lessons: {
      oldaccess: 'Una cuenta antigua sin segundo factor bastó para entrar.',
      segment: 'Separar TI y TO permitió que el control del oleoducto no cayera.',
      pay: 'Pagar es una decisión terrible: prepárala antes de la crisis.',
      dependency: 'Una empresa puede ser un punto de fallo para millones de personas.',
    },
    protections: {
      mfa: 'Exige un segundo factor en todo acceso remoto.',
      inventory: 'Inventaría y cierra los accesos que ya no se usan.',
      segment: 'Segmenta la red informática de la industrial.',
      backups: 'Haz copias aisladas y pruébalas.',
      manual: 'Practica operar sin los sistemas informáticos.',
      report: 'Notifica pronto a las autoridades.',
    },
  },
};

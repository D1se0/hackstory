/** Textos de la versión extendida del Banco de Bangladés 2016. */
export const filmEs = {
  title: 'Banco de Bangladés 2016, a fondo',
  subtitle: 'La historia completa del robo de 81 millones de dólares por la red SWIFT',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo alegado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: 'Febrero de 2016',
      narration:
        'Febrero de dos mil dieciséis. Un banco central, el de Bangladés, tiene una cuenta en la Reserva Federal de Nueva York, y una red mundial, SWIFT, para dar órdenes sobre ella. Esta es la historia de cómo esas órdenes dejaron de venir de quien debían.',
      heading: 'La confianza en un mensaje',
      body: 'En el sistema financiero, una orden con el formato correcto se obedece.',
    },
    night: {
      title: 'Noche del 4 de febrero de 2016',
      narration:
        'La noche del cuatro de febrero de dos mil dieciséis, el banco central de Bangladés empieza a enviar órdenes de pago por la red interbancaria SWIFT hacia su cuenta en la Reserva Federal de Nueva York. Nadie en el banco las había autorizado. En Bangladés el fin de semana es viernes y sábado; en Manila era el Año Nuevo chino.',
      note: 'Fechas según RFA y PCIJ.',
      heading: 'Un fin de semana elegido',
      body: 'En Bangladés el fin de semana es viernes y sábado; en Manila era el Año Nuevo chino.',
      technical:
        'RFA/PCIJ: 35 órdenes de pago enviadas el jueves por la noche (hora de Bangladés). PCIJ: el banco estaba cerrado por el fin de semana y en Manila era Año Nuevo chino.',
    },
    orders: {
      title: 'Casi mil millones',
      narration:
        'Las órdenes sumaban unos novecientos cincuenta y un millones de dólares, casi mil millones. Treinta de las treinta y cinco fueron bloqueadas. La mayor parte de la operación fracasó; lo que pasó fue aun así enorme.',
      note: 'Fortune/Reuters, RFA y PCIJ. Las fuentes dicen «casi mil millones» o 951 millones.',
      heading: 'Lo que se intentó y lo que se paró',
      body: 'La mayor parte de la operación fracasó; lo que pasó fue aun así enorme.',
      technical:
        'Fortune/Reuters: 35 órdenes, 30 bloqueadas. PCIJ: unos 951 millones intentados. Otras fuentes hablan de «casi mil millones».',
    },
    network: {
      title: 'El punto débil: el propio banco',
      narration:
        'SWIFT dijo que su red no se vio afectada. El punto débil estaba en el entorno local del banco, que la policía bangladesí calificó de seriamente deficiente. El mensaje llegó por un canal legítimo, enviado desde un sistema comprometido.',
      note: 'Esquema ilustrativo. Fortune/Reuters. Sin detalles técnicos.',
      heading: 'Seguridad local',
      body: 'El mensaje llegó por un canal legítimo, enviado desde un sistema comprometido.',
      technical:
        'SWIFT (Reuters): el software malicioso «no afecta a la red de SWIFT ni a sus servicios centrales»; «la defensa clave es que los usuarios apliquen medidas de seguridad adecuadas en su entorno local». La policía de Bangladés calificó la seguridad del banco de «seriamente deficiente».',
      defense:
        'La seguridad de un sistema compartido es tan fuerte como la de su participante más débil.',
    },
    printer: {
      title: 'Que nadie lo viera',
      narration:
        'Según BAE Systems, el programa malicioso manipuló una impresora que producía copias en papel de las órdenes de pago, para que el banco no detectara el ataque. La revisión en papel era un control; atacarlo retrasó que alguien se diera cuenta.',
      note: 'Fortune/Reuters (BAE). Consola explicativa.',
      heading: 'Ocultar el rastro',
      body: 'La revisión en papel era un control; atacarlo retrasó que alguien se diera cuenta.',
      technical:
        'Reuters (BAE): el programa «manipuló una impresora que producía copias en papel de las solicitudes de transferencia», para que el banco no viera el ataque.',
      defense: 'Concilia los registros de pagos con la base de datos del sistema de mensajería.',
    },
    map: {
      title: 'El dinero cruza el mundo',
      narration:
        'Ochenta y un millones de dólares terminaron en cuatro cuentas de un banco de Manila, abiertas meses antes con identidades falsas. Otros veinte millones, enviados a Sri Lanka, se devolvieron. Una cuenta falsa que lleva meses dormida es una señal que nadie miró.',
      note: 'Fortune/Reuters, RFA y PCIJ. Localización aproximada.',
      heading: 'Del banco central a Manila',
      body: 'Una cuenta falsa que lleva meses dormida es una señal que nadie miró.',
      technical:
        'Reuters: 81 millones a Filipinas. PCIJ: cuatro cuentas ficticias en RCBC, abiertas en mayo de 2015 y dormidas. Los 20 millones a Sri Lanka se revirtieron por un error de ortografía (Reuters/RFA).',
      defense: 'Revisa cuentas dormidas que reciben grandes importes de golpe.',
    },
    casinos: {
      title: 'Casinos y retiradas',
      narration:
        'En cuestión de horas, el dinero se retiró y pasó a casinos y sus agentes, donde se pierde el rastro. Cuando se congelaron las cuentas, ya había salido. Cada hora cuenta cuando el dinero cruza fronteras.',
      note: 'Fortune/Reuters y PCIJ.',
      heading: 'La carrera contra el reloj',
      body: 'Cada hora cuenta cuando el dinero cruza fronteras.',
      technical:
        'Reuters: fondos «desviados a casinos». PCIJ: el AMLC avisó a RCBC el 8 de febrero y esta congeló las cuentas el 9, cuando ya se habían hecho retiradas en ventanilla.',
      defense: 'Los canales de congelación rápida entre bancos y reguladores son decisivos.',
    },
    recovery: {
      title: 'Unos quince millones',
      narration:
        'Solo se recuperaron unos quince millones de dólares de los ochenta y uno. La mayor parte del dinero nunca volvió.',
      note: 'Fortune/Reuters (2016) y PCIJ (2020).',
      heading: 'Una recuperación mínima',
      body: 'La mayor parte del dinero nunca volvió.',
      technical:
        'Reuters (dic. 2016): «solo unos 15 millones»; PCIJ (2020): «solo 15 millones recuperados». Las fuentes discrepan sobre cuánto devolvió un operador de casinos (RFA: algo menos de 10 millones; PCIJ: 4,6 millones y 450 millones de pesos).',
    },
    who: {
      title: '¿Quién respondió?',
      narration:
        'La única persona condenada fue la directora de una sucursal del banco filipino, por blanqueo. Se habla de hackers norcoreanos, pero en las fuentes leídas es una alegación de una demanda, no un hecho probado. Quien movió el dinero pagó; quien lo robó sigue sin identificar en estas fuentes.',
      note: 'RFA y PCIJ. Consola explicativa.',
      heading: 'Una condena y muchas preguntas',
      body: 'Quien movió el dinero pagó; quien lo robó sigue sin identificar en estas fuentes.',
      technical:
        'PCIJ/RFA: Maia Deguito, exdirectora de la sucursal, condenada en enero de 2019 por ocho cargos de blanqueo; recurrió. Otros acusados en 2019: directivos y dueños de una empresa de remesas. RFA: la demanda de 2019 alega que «los conspiradores incluían hackers norcoreanos», sin nombrarlos.',
      defense: 'Un robo en red necesita seguimiento financiero y cooperación entre países.',
    },
    blame: {
      title: 'Cada parte, su versión',
      narration:
        'El banco filipino dice que no tuvo nada que ver. Bangladés dice que ignoró señales de alarma y lo demandó. Un tribunal de Nueva York desestimó esa demanda en dos mil veinte. Compartir una red también es compartir culpas.',
      note: 'Fortune/Reuters, RFA y PCIJ. Consola explicativa.',
      heading: 'Responsabilidades discutidas',
      body: 'Compartir una red también es compartir culpas.',
      technical:
        'RFA: RCBC afirma que «no tuvo nada que ver». Bangladesh Bank: las cuentas «montaron un espectáculo de señales de alarma». PCIJ: demanda de 2019 desestimada el 23-III-2020; apelación presentada en abril de 2020, sin resultado en las fuentes leídas.',
      defense: 'Define de antemano quién responde de qué en un sistema de pagos compartido.',
    },
    swiftfix: {
      title: 'Cuatro años después',
      narration:
        'Del robo a la desestimación de la demanda pasaron más de cuatro años. SWIFT publicó una actualización y avisó a los bancos poco después.',
      note: 'Fechas de Fortune/Reuters, RFA y PCIJ.',
      heading: 'Cronología',
      body: 'SWIFT publicó una actualización y avisó a los bancos poco después.',
      technical:
        '4-II-2016: órdenes de pago; 29-II: se conoce el robo; abril: SWIFT publica una actualización; 10-I-2019: condena de Deguito; 23-III-2020: se desestima la demanda de Bangladés.',
      defense: 'Un aviso rápido a todos los participantes limita el daño del siguiente intento.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Seguridad del entorno local, conciliar registros, vigilar cuentas nuevas y dormidas, congelar rápido, cooperar entre países y separar los sistemas de pago. SWIFT insistió en la seguridad local; los reportajes, en las señales de alarma ignoradas.',
      heading: 'Lo que recomiendan las fuentes',
      body: 'SWIFT insistió en la seguridad local; los reportajes, en las señales de alarma ignoradas.',
      technical:
        'SWIFT: «la defensa clave es que los usuarios apliquen medidas de seguridad adecuadas en su entorno local». Reuters: conciliar los registros con la base de datos. RFA y PCIJ: se ignoraron señales de alarma en las cuentas receptoras.',
      defense: 'Prueba cómo reaccionaría tu banco a una orden de pago urgente en un fin de semana.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El robo dejó cuatro lecciones. La red compartida no se vio afectada: el punto débil fue el entorno local del banco. Cuentas dormidas que recibían millones eran señales de alarma. Los fines de semana y los festivos retrasan la reacción. Y la responsabilidad sigue discutida entre las partes.',
      heading: 'Defensa en capas',
      body: 'Seguridad local, vigilancia de cuentas, reacción rápida y reparto claro de responsabilidades.',
      defense:
        'Pregunta cómo se enteraría tu organización de una orden de pago que nadie ha autorizado.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    print1: 'La impresora de las órdenes de pago',
    print2: 'Manipulada para no dejar copias en papel (BAE)',
    print3: 'Retrasa que el banco lo note',
    deguito: 'Enero de 2019: condenada la directora de la sucursal',
    others: 'Otros acusados en 2019: directivos y una empresa de remesas',
    nk: 'Una demanda alega hackers norcoreanos',
    nkproof: 'Sin nombres ni pruebas en las fuentes leídas',
    rcbc: 'El banco filipino: «no tuvo nada que ver»',
    bb: 'Bangladés: ignoraron señales de alarma',
    nyfed: 'La Reserva Federal de Nueva York: sin comentarios',
    suit: 'La demanda de 2019 se desestimó en marzo de 2020',
  },
  flow: {
    bank: {
      name: 'Sistema del banco comprometido',
      desc: 'Entorno local con seguridad deficiente.',
    },
    swift: {
      name: 'Red SWIFT',
      desc: 'Según SWIFT, sin afectar a sus servicios centrales.',
    },
    fed: {
      name: 'Reserva Federal de Nueva York',
      desc: 'Ejecuta o bloquea las órdenes.',
    },
  },
  places: {
    dhaka: 'Daca',
    newyork: 'Nueva York',
    manila: 'Manila',
    colombo: 'Colombo',
  },
  cards: {
    night: {
      kicker: 'Banco central de Bangladés',
      main: '4 de febrero de 2016',
      caption: 'Órdenes de pago que nadie había autorizado.',
    },
    orders: {
      kicker: 'Dólares intentados',
      main: '~951 M',
      caption: 'Treinta de las 35 órdenes fueron bloqueadas.',
    },
    recovery: {
      kicker: 'Recuperados',
      main: '~15 M',
      caption: 'De los 81 millones que llegaron a Filipinas.',
    },
    intro: {
      kicker: 'Banco de Bangladés',
      main: 'Febrero de 2016',
      caption: 'Una orden con el formato correcto se obedece.',
    },
  },
  docs: {
    withdraw: {
      title: 'Las retiradas',
      stamp: 'PCIJ',
      l1: 'Cuatro cuentas, abiertas en 2015.',
      l2: 'Dormidas hasta febrero de 2016.',
      l3: 'Retiradas en ventanilla.',
    },
    casinos: {
      title: 'Los casinos',
      stamp: 'Reuters',
      l1: 'Fondos desviados a casinos.',
      l2: 'Pasaron por agentes.',
      l3: 'El rastro se pierde.',
    },
  },
  milestones: {
    heist: '4 de febrero de 2016: las órdenes de pago',
    news: '29 de febrero: se conoce el robo',
    swift: 'Abril: SWIFT publica una actualización',
    verdict: '10 de enero de 2019: condena de la directora de la sucursal',
    dismiss: '23 de marzo de 2020: se desestima la demanda de Bangladés',
  },
  measures: {
    local: 'Seguridad del entorno local',
    reconcile: 'Conciliar registros',
    accounts: 'Vigilar cuentas nuevas y dormidas',
    freeze: 'Congelar rápido',
    cooperate: 'Cooperación internacional',
    segregate: 'Separar sistemas de pago',
  },
  layers: {
    localit: {
      name: 'Entorno local',
      desc: 'Reforzado y vigilado.',
    },
    flagsit: {
      name: 'Alertas',
      desc: 'Cuentas nuevas y dormidas.',
    },
    speedit: {
      name: 'Reacción',
      desc: 'También en fin de semana.',
    },
    blameit: {
      name: 'Responsabilidades',
      desc: 'Definidas de antemano.',
    },
  },
  ending: {
    stats: {
      orders: {
        value: '{{n, number}}',
        label: 'órdenes de pago enviadas',
      },
      attempted: {
        value: '~{{n, number}} M$',
        label: 'dólares intentados (PCIJ)',
      },
      stolen: {
        value: '{{n, number}} M$',
        label: 'llegaron a Filipinas',
      },
      recovered: {
        value: '~{{n, number}} M$',
        label: 'recuperados',
      },
    },
    lessons: {
      local: 'La red compartida no se vio afectada: el punto débil fue el entorno local del banco.',
      flags: 'Cuentas dormidas que recibían millones eran señales de alarma.',
      speed: 'Los fines de semana y los festivos retrasan la reacción.',
      blame: 'La responsabilidad sigue discutida entre las partes.',
    },
    protections: {
      local: 'Refuerza la seguridad del entorno local.',
      reconcile: 'Concilia los registros con el sistema de pagos.',
      accounts: 'Vigila cuentas nuevas y dormidas.',
      freeze: 'Ten un canal de congelación rápida.',
      cooperate: 'Coopera entre bancos y países.',
      segregate: 'Separa los sistemas de pago de la red general.',
    },
  },
};

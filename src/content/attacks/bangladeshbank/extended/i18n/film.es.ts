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
    swift: {
      title: 'Qué es SWIFT',
      narration:
        'Conviene aclarar un concepto. SWIFT es la red de mensajería que usan los bancos de todo el mundo para enviarse instrucciones de pago. No mueve el dinero por sí misma: transmite mensajes que otras instituciones ejecutan. Un banco central como el de Bangladés guarda parte de sus reservas en una cuenta en la Reserva Federal de Nueva York, y da órdenes sobre ella por esta red. Si la orden parece auténtica y tiene el formato correcto, se tramita.',
      heading: 'Un mensaje que parece auténtico',
      body: 'Una orden bien formada se obedece: ese es el punto de partida del ataque.',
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
    timing: {
      title: 'Un momento bien elegido',
      narration:
        'El momento no fue casual. En Bangladés el fin de semana es viernes y sábado, y las órdenes salieron la noche del jueves. En Manila era la fiesta del Año Nuevo chino y los bancos estaban cerrados. El ocho de febrero, el regulador antiblanqueo filipino avisó al banco receptor, que congeló las cuentas el nueve, cuando ya se habían hecho retiradas. El mundo se enteró del robo el veintinueve de febrero, por un periódico filipino.',
      heading: 'Días sin nadie mirando',
      body: 'La fecha elegida redujo las posibilidades de reaccionar a tiempo.',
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
    srilanka: {
      title: 'Lo que salió mal a los ladrones',
      narration:
        'Casi todo se frenó. Treinta de las treinta y cinco órdenes fueron bloqueadas. Veinte millones de dólares enviados a Sri Lanka se devolvieron, según las fuentes, por un error de ortografía en el nombre del destinatario. Reuters y RFA coinciden en ese detalle, aunque ninguna página dice cuál fue exactamente. Además, RFA cuenta que una quinta cuenta iba a recibir ciento setenta millones más, pero esas órdenes no llegaron a tramitarse.',
      heading: 'Un detalle, y una diferencia enorme',
      body: 'Un error de ortografía evitó una pérdida de veinte millones.',
    },
    network: {
      title: 'El punto débil: el propio banco',
      narration:
        'SWIFT dijo que su red no se vio afectada. El punto débil estaba en el entorno local del banco, que la policía bangladesí calificó de seriamente deficiente. El mensaje llegó por un canal legítimo, enviado desde un sistema comprometido. En la práctica: la seguridad de un sistema compartido es tan fuerte como la de su participante más débil.',
      note: 'Esquema ilustrativo. Fortune/Reuters. Sin detalles técnicos.',
      heading: 'Seguridad local',
      body: 'El mensaje llegó por un canal legítimo, enviado desde un sistema comprometido.',
      technical:
        'SWIFT (Reuters): el software malicioso «no afecta a la red de SWIFT ni a sus servicios centrales»; «la defensa clave es que los usuarios apliquen medidas de seguridad adecuadas en su entorno local». La policía de Bangladés calificó la seguridad del banco de «seriamente deficiente».',
      defense:
        'La seguridad de un sistema compartido es tan fuerte como la de su participante más débil.',
    },
    swiftrole: {
      title: 'El papel de SWIFT',
      narration:
        'SWIFT dijo que el programa malicioso no afectaba a su red ni a sus servicios centrales, y que la defensa clave es que los usuarios apliquen medidas de seguridad adecuadas en su entorno local. En marzo envió un aviso por escrito y llamó a los bancos, y en abril publicó una actualización de software. La policía de Bangladés replicó que SWIFT nunca les advirtió antes del robo. La empresa de seguridad BAE advirtió de que las técnicas empleadas podían permitir al grupo volver a atacar.',
      heading: 'Responsabilidad compartida, versión compartida',
      body: 'Cada parte señala a otra.',
    },
    printer: {
      title: 'Que nadie lo viera',
      narration:
        'Según BAE Systems, el programa malicioso manipuló una impresora que producía copias en papel de las órdenes de pago, para que el banco no detectara el ataque. La revisión en papel era un control; atacarlo retrasó que alguien se diera cuenta. En la práctica: concilia los registros de pagos con la base de datos del sistema de mensajería.',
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
        'Ochenta y un millones de dólares terminaron en cuatro cuentas de un banco de Manila, abiertas meses antes con identidades falsas. Otros veinte millones, enviados a Sri Lanka, se devolvieron. Una cuenta falsa que lleva meses dormida es una señal que nadie miró. En la práctica: revisa cuentas dormidas que reciben grandes importes de golpe.',
      note: 'Fortune/Reuters, RFA y PCIJ. Localización aproximada.',
      heading: 'Del banco central a Manila',
      body: 'Una cuenta falsa que lleva meses dormida es una señal que nadie miró.',
      technical:
        'Reuters: 81 millones a Filipinas. PCIJ: cuatro cuentas ficticias en RCBC, abiertas en mayo de 2015 y dormidas. Los 20 millones a Sri Lanka se revirtieron por un error de ortografía (Reuters/RFA).',
      defense: 'Revisa cuentas dormidas que reciben grandes importes de golpe.',
    },
    accounts: {
      title: 'Cuentas dormidas',
      narration:
        'Las cuentas receptoras en Manila se abrieron en mayo de dos mil quince con identidades ficticias y estuvieron dormidas hasta febrero de dos mil dieciséis. PCIJ da cuatro importes que suman unos ochenta y un millones; RFA da otros, lo que muestra que las cifras por cuenta difieren. Una empresa de remesas convirtió el dinero a pesos. Una cronología del regulador antiblanqueo, citada por PCIJ, señala dos casinos como destinatarios de cerca de cincuenta millones.',
      heading: 'Una señal que nadie miró',
      body: 'Cuentas sin uso que reciben millones de golpe son una alerta clásica.',
    },
    casinos: {
      title: 'Casinos y retiradas',
      narration:
        'En cuestión de horas, el dinero se retiró y pasó a casinos y sus agentes, donde se pierde el rastro. Cuando se congelaron las cuentas, ya había salido. Cada hora cuenta cuando el dinero cruza fronteras. En la práctica: los canales de congelación rápida entre bancos y reguladores son decisivos.',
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
    junket: {
      title: 'Los que devolvieron algo',
      narration:
        'De los ochenta y un millones se recuperaron unos quince. Un operador de casinos devolvió una parte al regulador filipino en dos mil dieciséis, pero las fuentes discrepan: RFA dice algo menos de diez millones; PCIJ, cuatro coma seis millones y cuatrocientos cincuenta millones de pesos. Y según PCIJ, el Departamento de Justicia filipino archivó los casos contra dos personas por falta de pruebas. Recuperar dinero que cruza fronteras y casinos es muy difícil.',
      heading: 'Recuperar es más difícil que robar',
      body: 'Las cifras de lo devuelto no coinciden entre fuentes.',
    },
    who: {
      title: '¿Quién respondió?',
      narration:
        'La única persona condenada fue la directora de una sucursal del banco filipino, por blanqueo. Se habla de hackers norcoreanos, pero en las fuentes leídas es una alegación de una demanda, no un hecho probado. Quien movió el dinero pagó; quien lo robó sigue sin identificar en estas fuentes. En la práctica: un robo en red necesita seguimiento financiero y cooperación entre países.',
      note: 'RFA y PCIJ. Consola explicativa.',
      heading: 'Una condena y muchas preguntas',
      body: 'Quien movió el dinero pagó; quien lo robó sigue sin identificar en estas fuentes.',
      technical:
        'PCIJ/RFA: Maia Deguito, exdirectora de la sucursal, condenada en enero de 2019 por ocho cargos de blanqueo; recurrió. Otros acusados en 2019: directivos y dueños de una empresa de remesas. RFA: la demanda de 2019 alega que «los conspiradores incluían hackers norcoreanos», sin nombrarlos.',
      defense: 'Un robo en red necesita seguimiento financiero y cooperación entre países.',
    },
    charges: {
      title: 'Quién fue acusado',
      narration:
        'La exdirectora de la sucursal, Maia Deguito, fue condenada el diez de enero de dos mil diecinueve por ocho cargos de blanqueo. RFA habla de una pena de hasta cincuenta y seis años y una multa de ciento nueve millones de dólares; PCIJ dice que cada cargo implica de cuatro a siete años. Recurrió, y su abogado dijo que la usan de chivo expiatorio. En dos mil diecinueve se acusó a directivos del banco y a dueños de una empresa de remesas. Son acusaciones.',
      heading: 'Condenas y acusaciones, distintas cosas',
      body: 'Solo una persona había sido condenada.',
    },
    blame: {
      title: 'Cada parte, su versión',
      narration:
        'El banco filipino dice que no tuvo nada que ver. Bangladés dice que ignoró señales de alarma y lo demandó. Un tribunal de Nueva York desestimó esa demanda en dos mil veinte. Compartir una red también es compartir culpas. En la práctica: define de antemano quién responde de qué en un sistema de pagos compartido.',
      note: 'Fortune/Reuters, RFA y PCIJ. Consola explicativa.',
      heading: 'Responsabilidades discutidas',
      body: 'Compartir una red también es compartir culpas.',
      technical:
        'RFA: RCBC afirma que «no tuvo nada que ver». Bangladesh Bank: las cuentas «montaron un espectáculo de señales de alarma». PCIJ: demanda de 2019 desestimada el 23-III-2020; apelación presentada en abril de 2020, sin resultado en las fuentes leídas.',
      defense: 'Define de antemano quién responde de qué en un sistema de pagos compartido.',
    },
    lawsuit: {
      title: 'Los tribunales de Nueva York',
      narration:
        'Bangladés demandó al banco filipino en Nueva York el treinta y uno de enero de dos mil diecinueve. La demanda, de ciento tres páginas, decía que las cuentas habían montado un espectáculo de señales de alarma. El banco filipino lo negó y la calificó de maniobra política. El veintitrés de marzo de dos mil veinte el tribunal la desestimó; Bangladés recurrió. Aparte, la Reserva Federal de Nueva York firmó con Bangladés un acuerdo de ayuda técnica en litigios.',
      heading: 'Un pleito que no prosperó',
      body: 'El resultado de la apelación no consta en las fuentes leídas.',
    },
    swiftfix: {
      title: 'Cuatro años después',
      narration:
        'Del robo a la desestimación de la demanda pasaron más de cuatro años. SWIFT publicó una actualización y avisó a los bancos poco después. En la práctica: un aviso rápido a todos los participantes limita el daño del siguiente intento.',
      note: 'Fechas de Fortune/Reuters, RFA y PCIJ.',
      heading: 'Cronología',
      body: 'SWIFT publicó una actualización y avisó a los bancos poco después.',
      technical:
        '4-II-2016: órdenes de pago; 29-II: se conoce el robo; abril: SWIFT publica una actualización; 10-I-2019: condena de Deguito; 23-III-2020: se desestima la demanda de Bangladés.',
      defense: 'Un aviso rápido a todos los participantes limita el daño del siguiente intento.',
    },
    gaps: {
      title: 'Lo que no sabemos',
      narration:
        'Hay huecos que conviene decir. La denuncia del Departamento de Justicia de Estados Unidos de dos mil dieciocho no se pudo leer, ni tampoco la página de SecurityWeek, que dio un error de acceso. No hay en las fuentes leídas pruebas públicas de quién fueron los hackers: lo de Corea del Norte es una alegación de una demanda. Tampoco consta el resultado de la apelación de Bangladés ni cuál fue el error de ortografía del destinatario.',
      heading: 'Qué se sabe y qué se supone',
      body: 'Las alegaciones se marcan como tales.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Seguridad del entorno local, conciliar registros, vigilar cuentas nuevas y dormidas, congelar rápido, cooperar entre países y separar los sistemas de pago. SWIFT insistió en la seguridad local; los reportajes, en las señales de alarma ignoradas. En la práctica: prueba cómo reaccionaría tu banco a una orden de pago urgente en un fin de semana.',
      heading: 'Lo que recomiendan las fuentes',
      body: 'SWIFT insistió en la seguridad local; los reportajes, en las señales de alarma ignoradas.',
      technical:
        'SWIFT: «la defensa clave es que los usuarios apliquen medidas de seguridad adecuadas en su entorno local». Reuters: conciliar los registros con la base de datos. RFA y PCIJ: se ignoraron señales de alarma en las cuentas receptoras.',
      defense: 'Prueba cómo reaccionaría tu banco a una orden de pago urgente en un fin de semana.',
    },
    checklist: {
      title: 'Qué se puede hacer',
      narration:
        'Las fuentes sugieren varias medidas. Reforzar la seguridad del entorno local: cortafuegos, conmutadores y redes bien configurados, algo que la policía criticó en el banco. Conciliar los registros de las órdenes con la base de datos de mensajería. Vigilar las cuentas nuevas y dormidas que reciben importes grandes. Disponer de canales para congelar fondos rápido, incluso en fines de semana y festivos. Y cooperar con otros países, porque el dinero cruza fronteras en horas.',
      heading: 'Medidas sencillas, aplicadas tarde',
      body: 'Algunas medidas son simples; fallaron en la práctica.',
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
    x_timing_1: 'Jueves por la noche: salen las órdenes (hora de Bangladés)',
    x_timing_2: 'Viernes y sábado: fin de semana en Bangladés',
    x_timing_3: 'Año Nuevo chino en Manila: bancos cerrados (PCIJ)',
    x_timing_4: '29 de febrero: la prensa filipina da la noticia (RFA)',
    x_srilanka_1: '30 de las 35 órdenes, bloqueadas (Reuters)',
    x_srilanka_2: '20 millones a Sri Lanka: devueltos por un error de ortografía',
    x_srilanka_3: 'El error concreto no consta en las páginas leídas',
    x_srilanka_4: 'Una quinta cuenta debía recibir 170 millones: no se tramitó (RFA)',
    x_swiftrole_1: 'SWIFT: el programa no afecta a su red central',
    x_swiftrole_2: 'Marzo: aviso por escrito; abril: actualización de software',
    x_swiftrole_3: 'Policía de Bangladés: SWIFT nunca avisó antes',
    x_swiftrole_4: 'BAE: podrían volver a atacar con las mismas técnicas',
    x_accounts_1: 'Cuentas abiertas en mayo de 2015, con identidades ficticias',
    x_accounts_2: 'Dormidas hasta febrero de 2016',
    x_accounts_3: 'Cifras por cuenta: PCIJ y RFA no coinciden',
    x_accounts_4: 'Casinos receptores según el regulador (PCIJ): ~50 M$',
    x_junket_1: 'Recuperado: unos 15 millones de 81',
    x_junket_2: 'Un operador de casinos devolvió una parte en 2016',
    x_junket_3: 'RFA: algo menos de 10 M$; PCIJ: 4,6 M$ y 450 M de pesos',
    x_junket_4: 'Dos casos archivados por falta de pruebas (PCIJ)',
    x_charges_1: '10 de enero de 2019: condenada la exdirectora, por 8 cargos de blanqueo',
    x_charges_2: 'RFA: hasta 56 años; PCIJ: de 4 a 7 años por cargo',
    x_charges_3: 'Recurrió; su abogado habla de chivo expiatorio',
    x_charges_4: '2019: acusados directivos y dueños de una empresa de remesas',
    x_lawsuit_1: '31 de enero de 2019: demanda en Nueva York (103 páginas)',
    x_lawsuit_2: '«Un espectáculo de señales de alarma» (la demanda)',
    x_lawsuit_3: '23 de marzo de 2020: desestimada; Bangladés recurre',
    x_lawsuit_4: 'Resultado de la apelación: no consta',
    x_gaps_1: 'Denuncia del Departamento de Justicia (2018): no se pudo leer',
    x_gaps_2: 'Autoría: Corea del Norte es una alegación de la demanda',
    x_gaps_3: 'Apelación de Bangladés: sin resultado en las fuentes',
    x_gaps_4: 'El error de ortografía concreto: no consta',
    x_checklist_1: 'Refuerza la seguridad local: cortafuegos, conmutadores, redes',
    x_checklist_2: 'Concilia registros con la base de datos de mensajería',
    x_checklist_3: 'Vigila cuentas nuevas y dormidas con importes grandes',
    x_checklist_4: 'Congela rápido, también en fines de semana',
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
    swift: {
      kicker: 'Una idea clave',
      main: 'Una orden con el formato correcto se obedece',
      caption: 'Descripción general de la mensajería interbancaria.',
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

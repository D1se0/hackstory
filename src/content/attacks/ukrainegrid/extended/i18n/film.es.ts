/** Textos de la versión extendida de la red eléctrica de Ucrania 2015. */
export const filmEs = {
  title: 'Red eléctrica de Ucrania 2015, a fondo',
  subtitle: 'La historia completa del primer apagón causado por un ciberataque',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo oficial, lo informado y lo no confirmado se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: 'Invierno de 2015',
      narration:
        'Invierno de dos mil quince, en el oeste de Ucrania. En pleno frío, cientos de miles de personas se quedan sin electricidad, y los propios operadores ven cómo alguien mueve los mandos desde fuera. Esta es la historia del apagón de la red eléctrica de Ucrania.',
      heading: 'Un apagón con manos ajenas',
      body: 'Fue un momento en que un ciberataque tuvo efectos físicos inmediatos.',
    },
    grid: {
      title: 'Cómo llega la luz a casa',
      narration:
        'Para entender el ataque, conviene saber cómo llega la electricidad. Las centrales generan, las líneas de alta tensión la transportan y las empresas de distribución la reparten a hogares y negocios a través de subestaciones. En cada subestación hay interruptores que se abren y se cierran. Los operadores los manejan desde centros de control, con pantallas y sistemas informáticos. En Ucrania, las empresas regionales de distribución se llaman oblenergos. Fueron ellas el blanco.',
      heading: 'Un sistema físico con cerebro informático',
      body: 'Los interruptores se manejan desde pantallas: ahí estaba la vía.',
    },
    dec23: {
      title: '23 de diciembre de 2015',
      narration:
        'El veintitrés de diciembre de dos mil quince, en el oeste de Ucrania, se va la luz en cientos de miles de hogares. Esta vez la causa no es una avería ni una tormenta. Es considerado uno de los primeros apagones causados por un ciberataque.',
      note: 'Fecha según CISA y el CCDCOE.',
      heading: 'Un apagón en pleno invierno',
      body: 'Es considerado uno de los primeros apagones causados por un ciberataque.',
      technical:
        'CISA: las interrupciones del 23-XII-2015 fueron causadas por atacantes externos, según entrevistas con el personal de las empresas.',
    },
    first: {
      title: '¿La primera vez?',
      narration:
        'Los expertos reaccionaron con cautela y asombro. Un investigador de la empresa iSight habló de un consenso bastante fuerte en que hubo un apagón causado por un ataque a la red informática. Otro, de Trend Micro, dijo que era la primera vez que había pruebas y se podía vincular un programa malicioso con un apagón concreto. Mientras, el servicio de seguridad ucraniano afirmó haber frenado el programa, algo que choca con el corte que sí ocurrió.',
      heading: 'Un hito discutido en los foros técnicos',
      body: 'Las citas son de expertos citados por Reuters.',
    },
    map: {
      title: 'El oeste de Ucrania',
      narration:
        'La mayor parte del apagón afectó a la región de Ivano-Frankivsk. Fueron tres empresas regionales de distribución eléctrica. Las empresas ucranianas las llaman «oblenergos»: eléctricas regionales.',
      note: 'CFR y CISA. Localización aproximada.',
      heading: 'Tres distribuidoras',
      body: 'Las empresas ucranianas las llaman «oblenergos»: eléctricas regionales.',
      technical:
        'CISA: tres empresas regionales de distribución eléctrica (oblenergos) sufrieron cortes. Los ataques en cada una ocurrieron con menos de 30 minutos de diferencia, según el personal.',
    },
    entry: {
      title: 'La llave, antes del ataque',
      narration:
        'Los operadores creen que los atacantes habían conseguido credenciales legítimas antes, y que el primer paso pudo ser un correo con un adjunto malicioso. El papel exacto del programa que se sospecha aún se evaluaba. Un ataque coordinado exige tiempo de reconocimiento previo. En la práctica: protege las credenciales con doble factor y detecta usos inusuales.',
      note: 'Esquema ilustrativo. Según CISA; la vía exacta no se conoce.',
      heading: 'Meses de preparación',
      body: 'Un ataque coordinado exige tiempo de reconocimiento previo.',
      technical:
        'CISA: cada empresa tenía BlackEnergy, supuestamente enviado por correo con adjuntos de Office; «se sospecha» que fue vía de entrada, pero su papel «sigue siendo desconocido». Las empresas creen que los atacantes habían obtenido credenciales legítimas antes.',
      defense: 'Protege las credenciales con doble factor y detecta usos inusuales.',
    },
    blackenergy: {
      title: 'BlackEnergy, un papel por aclarar',
      narration:
        'Las tres empresas tenían un programa llamado BlackEnergy, que según los informes llegó por correos con adjuntos de Office. CISA dice que se sospecha que fue una vía de entrada, pero que su papel sigue siendo desconocido. El Centro de Cooperación para la Ciberdefensa de la OTAN cree que la primera fase usó una versión actualizada, enviada a personas concretas para conseguir credenciales de administrador. Y CISA añade que el ataque fue sincronizado y coordinado, probablemente tras un extenso reconocimiento.',
      heading: 'Una pieza que no encaja del todo',
      body: 'Qué hizo exactamente BlackEnergy sigue sin aclararse.',
    },
    breakers: {
      title: 'Manos humanas, a distancia',
      narration:
        'Según CISA, personas externas abrieron los interruptores de las subestaciones a distancia, usando las propias herramientas de control. Los operadores vieron cómo se movía el cursor sin que ellos lo tocaran. No hacía falta un programa que cortara la luz: bastaba usar el panel de mando legítimo. En la práctica: limita y vigila el acceso remoto a sistemas de control: con control del operador y caducidad.',
      note: 'Esquema ilustrativo. CISA habla de operación remota por «múltiples humanos externos».',
      heading: 'Usar el sistema contra sí mismo',
      body: 'No hacía falta un programa que cortara la luz: bastaba usar el panel de mando legítimo.',
      technical:
        'CISA: «operación remota maliciosa de los interruptores por múltiples humanos externos», mediante herramientas de administración remota del sistema operativo o el software cliente del sistema de control, a través de redes privadas.',
      defense:
        'Limita y vigila el acceso remoto a sistemas de control: con control del operador y caducidad.',
    },
    remote: {
      title: 'Tres empresas en media hora',
      narration:
        'Según CISA, los ataques a las tres empresas ocurrieron con menos de treinta minutos de diferencia. Las propias compañías contaron que los atacantes usaron herramientas de administración remota del sistema operativo o el software cliente del sistema de control, a través de redes privadas virtuales. Creen que habían obtenido credenciales legítimas antes. Hubo varias personas externas actuando a la vez. No fue un programa que cortara la luz, sino manos humanas con acceso legítimo prestado.',
      heading: 'Acceso legítimo, usos ilegítimos',
      body: 'Lo que cuentan las empresas a CISA; no se pudo revisar la evidencia técnica.',
    },
    dark: {
      title: 'Unos doscientos veinticinco mil clientes',
      narration:
        'Unos doscientos veinticinco mil clientes se quedaron sin luz. El corte duró hasta seis horas en algunas zonas. Las cifras difieren según quién cuente y qué cuente.',
      note: 'CISA y CCDCOE (≈225.000); CFR dice más de 230.000. La duración, solo de CFR.',
      heading: 'Una cifra, varias fuentes',
      body: 'Las cifras difieren según quién cuente y qué cuente.',
      technical:
        'CISA: unos 225.000 clientes, según las seis organizaciones afectadas que entrevistó. CFR: más de 230.000 residentes y hasta seis horas en algunas zonas.',
    },
    phones: {
      title: 'Teléfonos saturados',
      narration:
        'Mientras se iba la luz, los teléfonos de atención al cliente se llenaron de llamadas falsas. Así, los clientes no podían avisar de la avería. Una empresa a ciegas tarda más en saber qué ocurre. En la práctica: ten canales alternativos para avisos de clientes y entre equipos.',
      note: 'CFR y CCDCOE. Consola explicativa.',
      heading: 'Cortar también la comunicación',
      body: 'Una empresa a ciegas tarda más en saber qué ocurre.',
      technical:
        'CFR: los atacantes saturaron las líneas de atención «para impedir que los clientes informaran del incidente»; el CCDCOE lo describe como una denegación de servicio telefónica.',
      defense: 'Ten canales alternativos para avisos de clientes y entre equipos.',
    },
    devices: {
      title: 'Obstaculizar la recuperación',
      narration:
        'Los atacantes dejaron inservibles dispositivos de las subestaciones, desconectaron sistemas de alimentación de respaldo y borraron datos en equipos. Todo apuntaba a dificultar la vuelta a la normalidad. Además de cortar la luz, se hizo más difícil volver a encenderla. En la práctica: prepara una restauración que no dependa de los sistemas atacados.',
      note: 'CISA. Consola explicativa. Sin detalles técnicos.',
      heading: 'Dañar la recuperación',
      body: 'Además de cortar la luz, se hizo más difícil volver a encenderla.',
      technical:
        'CISA: dispositivos de conversión serie a Ethernet de subestaciones quedaron inoperantes al corromperse su firmware; se programaron desconexiones de los sistemas de alimentación de respaldo de los servidores, «para interferir con la restauración»; las tres empresas informaron del programa borrador KillDisk al final del ataque.',
      defense: 'Prepara una restauración que no dependa de los sistemas atacados.',
    },
    killdisk: {
      title: 'El programa borrador',
      narration:
        'Las tres empresas informaron del programa KillDisk al final del ataque. CISA explica que corrompe el registro de arranque de los equipos y que, al menos en un caso, se sobrescribieron las pantallas de control de unidades remotas. Además, dispositivos que convierten comunicaciones de serie a Ethernet en las subestaciones quedaron inservibles al corromperse su firmware. En enero de dos mil dieciséis, según Reuters, los investigadores aún no habían determinado si el borrado servía para cortar la luz o solo para ocultar el ataque.',
      heading: 'Borrar para dificultar y para esconder',
      body: 'Su propósito exacto sigue sin determinarse.',
    },
    manual: {
      title: 'Restaurar a mano',
      narration:
        'Los operadores recuperaron el servicio pasando los controles a modo manual y enviando personal a las subestaciones. Aun así, siguieron funcionando con limitaciones. Saber operar sin automatismos permitió recuperar la luz. En la práctica: mantén la capacidad de operar de forma manual y ensáyala.',
      note: 'CCDCOE y CISA.',
      heading: 'Lo que salvó el día fue lo manual',
      body: 'Saber operar sin automatismos permitió recuperar la luz.',
      technical:
        'CCDCOE: la restauración exigió intervención manual de operadores sobre el terreno y pasar el centro de control de modo automático a manual. CISA: el servicio se restableció pero las empresas siguieron con operaciones limitadas.',
      defense: 'Mantén la capacidad de operar de forma manual y ensáyala.',
    },
    constrained: {
      title: 'Volver a empezar a mano',
      narration:
        'El corte se resolvió, pero no sin coste. El CCDCOE explica que fue necesaria la intervención manual de operadores sobre el terreno, que pasaron el centro de control de modo automático a manual, porque los atacantes habían dañado el firmware del fabricante del sistema de control. Y CISA añade que, después de restaurar el servicio, todas las empresas afectadas siguieron funcionando con operaciones limitadas. La luz volvió, pero la normalidad tardó más.',
      heading: 'La recuperación no es un interruptor',
      body: 'Operar a mano se ensaya; los automatismos, a veces, se vuelven un riesgo.',
    },
    wider: {
      title: 'Un alcance discutido',
      narration:
        'CISA dijo que además de las tres empresas afectadas, hubo intrusiones en otras tres organizaciones sin impacto operativo. ESET habló de al menos dos eléctricas más con programas parecidos. No hay confirmación oficial de que el ataque fuera más amplio que lo descrito.',
      note: 'CISA (oficial) y ESET (vía Reuters, no confirmado).',
      heading: 'Qué consta y qué se afirma',
      body: 'No hay confirmación oficial de que el ataque fuera más amplio que lo descrito.',
      technical:
        'CISA: tres empresas afectadas y otras tres organizaciones con intrusión sin impacto operativo. Fortune/Reuters: ESET dijo que halló programas parecidos en al menos otras dos eléctricas, sin nombrarlas; sin confirmación oficial.',
    },
    attrib: {
      title: '¿Quién?',
      narration:
        'El servicio de seguridad ucraniano culpó a Rusia. En dos mil veintiuno, Estados Unidos atribuyó oficialmente la actividad a actores rusos de nivel estatal. La falta de pruebas públicas completas sigue siendo una advertencia. CISA reconoció que no pudo revisar de forma independiente toda la evidencia técnica. En la práctica: distingue entre una atribución oficial y una prueba pública completa.',
      note: 'Reuters (vía Fortune), CCDCOE y CISA. El Kremlin no respondió en los textos leídos.',
      heading: 'Una atribución oficial, sin juicio',
      body: 'CISA reconoció que no pudo revisar de forma independiente toda la evidencia técnica.',
      technical:
        'Reuters: el SBU culpó a Rusia. CCDCOE: actor sospechoso, Sandworm. CISA (actualización de 20-VII-2021): el Gobierno de EE. UU. atribuye la actividad a actores rusos. CISA (2016): «no pudo revisar de forma independiente la evidencia técnica». En los textos leídos no consta una respuesta del Kremlin.',
      defense: 'Distingue entre una atribución oficial y una prueba pública completa.',
    },
    sbu: {
      title: 'Qué dijo cada parte',
      narration:
        'El servicio de seguridad ucraniano culpó a Rusia y habló de servicios de seguridad rusos, pero dijo también haber frenado el programa, lo que no cuadra con el apagón. El Kremlin no respondió a las consultas de Reuters; en los textos leídos no consta una negación expresa. El CCDCOE sospecha del grupo Sandworm y dice que el propósito pudo ser probar capacidades. Estados Unidos lo atribuyó en dos mil veintiuno a actores rusos, aunque en dos mil dieciséis CISA admitió que no pudo revisar la evidencia técnica por sí misma.',
      heading: 'Atribuir es una conclusión razonada',
      body: 'Ninguna de las partes aportó prueba pública completa.',
    },
    timeline: {
      title: 'De la oscuridad a la atribución',
      narration:
        'Del apagón a la atribución oficial de Estados Unidos pasaron más de cinco años. La luz volvió en horas; la verdad, a ratos. En la práctica: documenta tus incidentes: las conclusiones llegan años después.',
      note: 'Fechas de CISA, Fortune/Reuters.',
      heading: 'Cronología',
      body: 'La luz volvió en horas; la verdad, a ratos.',
      technical:
        '23-XII-2015: ataque; 31-XII: Reuters recoge la acusación del SBU a Rusia; 5-I-2016: ESET habla de más eléctricas; 20-VII-2021: CISA actualiza su aviso y atribuye la actividad a actores rusos.',
      defense: 'Documenta tus incidentes: las conclusiones llegan años después.',
    },
    gaps: {
      title: 'Lo que falta por saber',
      narration:
        'Es útil señalar lo que no se sabe. No pude leer el informe de E-ISAC y SANS ni el estudio de CyOTE, así que no hay detalles de ellos. Las fuentes no dan la hora del ataque ni el número de subestaciones. La cifra de clientes varía: unos doscientos veinticinco mil según CISA y más de doscientos treinta mil según el CFR, sin fuente. Y que hubiera más eléctricas afectadas es solo una afirmación de ESET.',
      heading: 'Honestidad sobre los límites',
      body: 'Cada hueco se marca; nada se rellena de memoria.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Inventario de activos, aislar las redes de control, limitar el acceso remoto, autenticación fuerte, listas de aplicaciones permitidas y un plan de operación manual. Casi todas son clásicas; lo difícil es aplicarlas a sistemas que deben funcionar siempre. En la práctica: comprueba si tus sistemas de control son alcanzables desde redes corporativas o desde internet.',
      heading: 'Recomendaciones de CISA',
      body: 'Casi todas son clásicas; lo difícil es aplicarlas a sistemas que deben funcionar siempre.',
      technical:
        'CISA recomienda aislar las redes de control de redes no confiables, limitar el acceso remoto (controlado por el operador y con tiempo limitado), autenticación multifactor fuerte, listas blancas de aplicaciones y planes de contingencia para operar o apagar con seguridad.',
      defense:
        'Comprueba si tus sistemas de control son alcanzables desde redes corporativas o desde internet.',
    },
    checklist: {
      title: 'La lista de CISA, punto por punto',
      narration:
        'CISA propone medidas concretas. Un inventario de activos y un plan de contingencia que asuma que el sistema de control puede trabajar en contra de la seguridad del proceso. Listas blancas de aplicaciones en las pantallas de operación y en los servidores. Aislar las redes industriales de las no confiables, con diodos de datos cuando se pueda. Un acceso remoto controlado por el operador y con límite de tiempo, sin conexiones permanentes de proveedores. Autenticación multifactor fuerte. Y cuidado con los módems, especialmente inseguros.',
      heading: 'Medidas viejas, pero difíciles de aplicar',
      body: 'Casi todas son básicas; lo difícil es hacerlas en sistemas que no pueden parar.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El apagón dejó cuatro lecciones. Lo que se usó fue el acceso remoto legítimo, con credenciales obtenidas antes. También se atacó la comunicación con los clientes y la recuperación. Saber operar a mano permitió recuperar la luz. Y la atribución oficial llegó años después, sin prueba pública completa.',
      heading: 'Defensa en capas',
      body: 'Acceso remoto controlado, comunicación alternativa, operación manual y prudencia al atribuir.',
      defense: 'Empieza por saber quién puede entrar en tus sistemas de control desde fuera.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    calls1: 'Las líneas de atención al cliente, saturadas',
    calls2: 'Los clientes no pueden avisar de la avería',
    calls3: 'Según CFR y el CCDCOE',
    fw: 'Dispositivos de subestaciones, inoperantes',
    ups: 'Sistemas de alimentación de respaldo, desconectados',
    wiper: 'Datos borrados en equipos del sistema',
    restore: 'Para interferir con la restauración (CISA)',
    sbu: 'El SBU ucraniano culpa a Rusia',
    sandworm: 'CCDCOE: actor sospechoso, Sandworm',
    us: '20 de julio de 2021: EE. UU. lo atribuye a actores rusos',
    nocheck: 'En 2016, CISA no pudo revisar de forma independiente la evidencia',
    x_first_1: 'iSight: «consenso bastante fuerte» en que fue un ataque informático',
    x_first_2: 'Trend Micro: la primera vez con pruebas de un apagón y su malware',
    x_first_3: 'El SBU dijo haber frenado el programa',
    x_first_4: 'Pero el corte ocurrió, como indica la eléctrica',
    x_blackenergy_1: 'Las tres empresas: BlackEnergy, por correo con adjuntos',
    x_blackenergy_2: 'CISA: se sospecha vía de entrada; papel «desconocido»',
    x_blackenergy_3: 'CCDCOE: enviado a personas para conseguir credenciales',
    x_blackenergy_4: 'Ataque sincronizado, tras un extenso reconocimiento',
    x_remote_1: 'Ataques con menos de 30 minutos de diferencia',
    x_remote_2: 'Herramientas de administración remota, por red privada virtual',
    x_remote_3: 'Credenciales legítimas obtenidas antes, según las empresas',
    x_remote_4: 'Varias personas externas a la vez',
    x_killdisk_1: 'KillDisk, al final del ataque, en las tres empresas',
    x_killdisk_2: 'Corrompe el registro de arranque (CISA)',
    x_killdisk_3: 'Dispositivos de subestaciones, inservibles por su firmware',
    x_killdisk_4: 'Propósito: ¿cortar la luz u ocultar el ataque?',
    x_constrained_1: 'Operadores en las subestaciones, sobre el terreno',
    x_constrained_2: 'Centro de control: de automático a manual',
    x_constrained_3: 'Firmware del fabricante, dañado por los atacantes',
    x_constrained_4: 'Después: operaciones limitadas (CISA)',
    x_sbu_1: 'SBU: culpa a Rusia, pero dice haber frenado el programa',
    x_sbu_2: 'Kremlin: sin respuesta en los textos leídos',
    x_sbu_3: 'CCDCOE: grupo Sandworm; propósito, quizá una prueba',
    x_sbu_4: 'EE. UU. (2021): actores rusos; CISA (2016): sin revisar evidencia',
    x_gaps_1: 'Informe E-ISAC/SANS y estudio de CyOTE: no se pudieron leer',
    x_gaps_2: 'Hora del ataque y número de subestaciones: no constan',
    x_gaps_3: 'Clientes: ~225.000 (CISA) frente a >230.000 (CFR, sin fuente)',
    x_gaps_4: 'Más eléctricas afectadas: solo ESET',
    x_checklist_1: 'Inventario de activos y plan de contingencia',
    x_checklist_2: 'Listas blancas en pantallas de operación y servidores',
    x_checklist_3: 'Redes industriales aisladas; diodos de datos si es posible',
    x_checklist_4: 'Acceso remoto limitado y con caducidad; multifactor',
  },
  nodes: {
    remote: 'Operador externo',
    center: 'Centro de control',
    sub1: 'Subestación',
    sub2: 'Subestación',
    sub3: 'Subestación',
  },
  places: {
    ivano: 'Ivano-Frankivsk',
    kyiv: 'Kiev',
  },
  flow: {
    mail: {
      name: 'Un correo con adjunto',
      desc: 'Primer paso sospechado; sin confirmar.',
    },
    credentials: {
      name: 'Credenciales legítimas',
      desc: 'Obtenidas antes, según las empresas.',
    },
    remote: {
      name: 'Acceso remoto',
      desc: 'Desde fuera, con herramientas del propio sistema.',
    },
  },
  cards: {
    dec23: {
      kicker: 'Oeste de Ucrania',
      main: '23 de diciembre de 2015',
      caption: 'Uno de los primeros apagones atribuidos a un ciberataque.',
    },
    dark: {
      kicker: 'Clientes sin luz',
      main: '~225.000',
      caption: 'CISA y CCDCOE; CFR dice más de 230.000. Hasta seis horas en algunas zonas.',
    },
    grid: {
      kicker: 'Una idea sencilla',
      main: 'Si se maneja desde una pantalla, se puede manejar desde otra',
      caption: 'Explicación general del control remoto de una red eléctrica.',
    },
    intro: {
      kicker: 'Ucrania',
      main: 'Invierno de 2015',
      caption: 'Cientos de miles de personas, sin luz.',
    },
  },
  docs: {
    hands: {
      title: 'A mano',
      stamp: 'CCDCOE',
      l1: 'Operadores en las subestaciones.',
      l2: 'Centro de control en modo manual.',
      l3: 'Sin automatismos que lo impidan.',
    },
    after: {
      title: 'Después',
      stamp: 'CISA',
      l1: 'Servicio restablecido.',
      l2: 'Operaciones limitadas durante un tiempo.',
      l3: 'Sin plazo concreto en el aviso.',
    },
    cisa: {
      title: 'Lo oficial',
      stamp: 'CISA',
      l1: 'Tres empresas, con cortes.',
      l2: 'Otras tres organizaciones, con intrusión sin impacto.',
      l3: 'No pudo revisar la evidencia técnica.',
    },
    eset: {
      title: 'Lo afirmado',
      stamp: 'ESET · Reuters',
      l1: 'Programas parecidos en al menos otras dos eléctricas.',
      l2: 'Sin nombrarlas.',
      l3: 'Sin confirmación oficial.',
    },
  },
  milestones: {
    attack: '23 de diciembre de 2015: el apagón',
    reuters: '31 de diciembre: el SBU culpa a Rusia (Reuters)',
    eset: '5 de enero de 2016: ESET habla de más eléctricas',
    us: '20 de julio de 2021: CISA atribuye la actividad a actores rusos',
  },
  measures: {
    inventory: 'Inventario de activos',
    isolate: 'Aislar las redes de control',
    remote: 'Limitar el acceso remoto',
    mfa: 'Autenticación fuerte',
    whitelist: 'Aplicaciones permitidas',
    manual: 'Plan de operación manual',
  },
  layers: {
    remoteit: {
      name: 'Acceso remoto',
      desc: 'Limitado y vigilado.',
    },
    commsit: {
      name: 'Comunicación',
      desc: 'Canales alternativos con clientes.',
    },
    manualit: {
      name: 'Operación manual',
      desc: 'Ensayada y posible.',
    },
    proofit: {
      name: 'Prudencia',
      desc: 'Atribución con pruebas.',
    },
  },
  ending: {
    stats: {
      customers: {
        value: '~{{n, number}}',
        label: 'clientes sin luz (CISA)',
      },
      utilities: {
        value: '{{n, number}}',
        label: 'empresas eléctricas regionales afectadas',
      },
      minutes: {
        value: '<{{n, number}}',
        label: 'minutos entre los ataques a cada empresa',
      },
      hours: {
        value: '≤{{n, number}}',
        label: 'horas de corte en algunas zonas (CFR)',
      },
    },
    lessons: {
      remote: 'Lo que se usó fue el acceso remoto legítimo, con credenciales obtenidas antes.',
      comms: 'También se atacó la comunicación con los clientes y la recuperación.',
      manual: 'Saber operar a mano permitió recuperar la luz.',
      attrib: 'La atribución oficial llegó años después, sin prueba pública completa.',
    },
    protections: {
      inventory: 'Mantén un inventario de activos.',
      isolate: 'Aísla las redes de control de las corporativas y de internet.',
      remote: 'Limita y vigila el acceso remoto, con control del operador y caducidad.',
      mfa: 'Usa autenticación multifactor fuerte.',
      whitelist: 'Permite solo las aplicaciones necesarias.',
      manual: 'Ensaya la operación manual.',
    },
  },
};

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
        'Los operadores creen que los atacantes habían conseguido credenciales legítimas antes, y que el primer paso pudo ser un correo con un adjunto malicioso. El papel exacto del programa que se sospecha aún se evaluaba. Un ataque coordinado exige tiempo de reconocimiento previo.',
      note: 'Esquema ilustrativo. Según CISA; la vía exacta no se conoce.',
      heading: 'Meses de preparación',
      body: 'Un ataque coordinado exige tiempo de reconocimiento previo.',
      technical:
        'CISA: cada empresa tenía BlackEnergy, supuestamente enviado por correo con adjuntos de Office; «se sospecha» que fue vía de entrada, pero su papel «sigue siendo desconocido». Las empresas creen que los atacantes habían obtenido credenciales legítimas antes.',
      defense: 'Protege las credenciales con doble factor y detecta usos inusuales.',
    },
    breakers: {
      title: 'Manos humanas, a distancia',
      narration:
        'Según CISA, personas externas abrieron los interruptores de las subestaciones a distancia, usando las propias herramientas de control. Los operadores vieron cómo se movía el cursor sin que ellos lo tocaran. No hacía falta un programa que cortara la luz: bastaba usar el panel de mando legítimo.',
      note: 'Esquema ilustrativo. CISA habla de operación remota por «múltiples humanos externos».',
      heading: 'Usar el sistema contra sí mismo',
      body: 'No hacía falta un programa que cortara la luz: bastaba usar el panel de mando legítimo.',
      technical:
        'CISA: «operación remota maliciosa de los interruptores por múltiples humanos externos», mediante herramientas de administración remota del sistema operativo o el software cliente del sistema de control, a través de redes privadas.',
      defense:
        'Limita y vigila el acceso remoto a sistemas de control: con control del operador y caducidad.',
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
        'Mientras se iba la luz, los teléfonos de atención al cliente se llenaron de llamadas falsas. Así, los clientes no podían avisar de la avería. Una empresa a ciegas tarda más en saber qué ocurre.',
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
        'Los atacantes dejaron inservibles dispositivos de las subestaciones, desconectaron sistemas de alimentación de respaldo y borraron datos en equipos. Todo apuntaba a dificultar la vuelta a la normalidad. Además de cortar la luz, se hizo más difícil volver a encenderla.',
      note: 'CISA. Consola explicativa. Sin detalles técnicos.',
      heading: 'Dañar la recuperación',
      body: 'Además de cortar la luz, se hizo más difícil volver a encenderla.',
      technical:
        'CISA: dispositivos de conversión serie a Ethernet de subestaciones quedaron inoperantes al corromperse su firmware; se programaron desconexiones de los sistemas de alimentación de respaldo de los servidores, «para interferir con la restauración»; las tres empresas informaron del programa borrador KillDisk al final del ataque.',
      defense: 'Prepara una restauración que no dependa de los sistemas atacados.',
    },
    manual: {
      title: 'Restaurar a mano',
      narration:
        'Los operadores recuperaron el servicio pasando los controles a modo manual y enviando personal a las subestaciones. Aun así, siguieron funcionando con limitaciones. Saber operar sin automatismos permitió recuperar la luz.',
      note: 'CCDCOE y CISA.',
      heading: 'Lo que salvó el día fue lo manual',
      body: 'Saber operar sin automatismos permitió recuperar la luz.',
      technical:
        'CCDCOE: la restauración exigió intervención manual de operadores sobre el terreno y pasar el centro de control de modo automático a manual. CISA: el servicio se restableció pero las empresas siguieron con operaciones limitadas.',
      defense: 'Mantén la capacidad de operar de forma manual y ensáyala.',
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
        'El servicio de seguridad ucraniano culpó a Rusia. En dos mil veintiuno, Estados Unidos atribuyó oficialmente la actividad a actores rusos de nivel estatal. La falta de pruebas públicas completas sigue siendo una advertencia. CISA reconoció que no pudo revisar de forma independiente toda la evidencia técnica.',
      note: 'Reuters (vía Fortune), CCDCOE y CISA. El Kremlin no respondió en los textos leídos.',
      heading: 'Una atribución oficial, sin juicio',
      body: 'CISA reconoció que no pudo revisar de forma independiente toda la evidencia técnica.',
      technical:
        'Reuters: el SBU culpó a Rusia. CCDCOE: actor sospechoso, Sandworm. CISA (actualización de 20-VII-2021): el Gobierno de EE. UU. atribuye la actividad a actores rusos. CISA (2016): «no pudo revisar de forma independiente la evidencia técnica». En los textos leídos no consta una respuesta del Kremlin.',
      defense: 'Distingue entre una atribución oficial y una prueba pública completa.',
    },
    timeline: {
      title: 'De la oscuridad a la atribución',
      narration:
        'Del apagón a la atribución oficial de Estados Unidos pasaron más de cinco años. La luz volvió en horas; la verdad, a ratos.',
      note: 'Fechas de CISA, Fortune/Reuters.',
      heading: 'Cronología',
      body: 'La luz volvió en horas; la verdad, a ratos.',
      technical:
        '23-XII-2015: ataque; 31-XII: Reuters recoge la acusación del SBU a Rusia; 5-I-2016: ESET habla de más eléctricas; 20-VII-2021: CISA actualiza su aviso y atribuye la actividad a actores rusos.',
      defense: 'Documenta tus incidentes: las conclusiones llegan años después.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Inventario de activos, aislar las redes de control, limitar el acceso remoto, autenticación fuerte, listas de aplicaciones permitidas y un plan de operación manual. Casi todas son clásicas; lo difícil es aplicarlas a sistemas que deben funcionar siempre.',
      heading: 'Recomendaciones de CISA',
      body: 'Casi todas son clásicas; lo difícil es aplicarlas a sistemas que deben funcionar siempre.',
      technical:
        'CISA recomienda aislar las redes de control de redes no confiables, limitar el acceso remoto (controlado por el operador y con tiempo limitado), autenticación multifactor fuerte, listas blancas de aplicaciones y planes de contingencia para operar o apagar con seguridad.',
      defense:
        'Comprueba si tus sistemas de control son alcanzables desde redes corporativas o desde internet.',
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

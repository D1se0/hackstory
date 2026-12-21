/** Textos de la cinemática de WannaCry. */
export const filmEs = {
  title: 'WannaCry y EternalBlue',
  subtitle: 'El gusano que secuestró medio mundo en un fin de semana',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas y consolas son simuladas.',
  steps: {
    context: {
      title: 'El mundo en 2017',
      narration:
        'Hospitales, telecos, fábricas y universidades dependen de Windows. Muchos equipos llevan tiempo sin actualizarse.',
      heading: 'Un mundo conectado y sin parchear',
      body: 'En 2017, buena parte de la actividad diaria dependía de ordenadores con Windows. Actualizarlos todos es lento y delicado: hay equipos antiguos, aparatos médicos y programas que nadie se atreve a tocar.',
      technical:
        'Windows XP había dejado de recibir soporte en 2014 y seguía presente en muchas organizaciones.',
      defense:
        'Saber qué equipos tienes, qué versión usan y quién los actualiza es el primer paso de cualquier defensa.',
    },
    leak: {
      title: 'Un arma que se escapa',
      narration:
        'Una herramienta capaz de aprovechar un fallo de Windows acaba publicada en internet por The Shadow Brokers.',
      note: 'El origen en la NSA se ha informado ampliamente, pero no está confirmado oficialmente.',
      heading: 'EternalBlue y The Shadow Brokers',
      body: 'EternalBlue aprovechaba un fallo del servicio de Windows para compartir archivos. Según se ha informado ampliamente, la desarrolló la agencia de inteligencia estadounidense NSA. El 14 de abril de 2017, un grupo llamado The Shadow Brokers la publicó.',
      technical:
        'El fallo se identifica como CVE-2017-0144 y afecta a SMBv1, una versión antigua del protocolo SMB. Los investigadores atribuyen las herramientas filtradas a «Equation Group», que muchos vinculan con la NSA.',
      defense:
        'Guardar en secreto una vulnerabilidad tiene un riesgo: si se filtra, afecta a todo el que no esté protegido. Por eso importa que los fallos se notifiquen al fabricante.',
    },
    patch: {
      title: 'El parche que no se instaló',
      narration:
        'Microsoft ya había publicado la corrección en marzo. Muchos equipos nunca la recibieron.',
      heading: 'MS17-010',
      body: 'El 14 de marzo de 2017, un mes antes de la filtración, Microsoft publicó el boletín MS17-010 con la corrección. Cuando estalló el ataque habían pasado 59 días.',
      technical:
        'Los sistemas sin soporte, como Windows XP o Server 2003, no recibieron entonces esa actualización por los canales habituales.',
      defense:
        'Aplicar pronto las actualizaciones de seguridad, empezando por los equipos accesibles desde la red, habría cerrado la puerta.',
    },
    outbreak: {
      title: '12 de mayo: el inicio',
      narration:
        'El viernes 12 de mayo aparece WannaCry. Busca equipos con el servicio de archivos accesible, dentro y fuera de la red.',
      note: 'Consola recreada: el texto es inventado y no son órdenes reales.',
      heading: 'Un ransomware que se mueve solo',
      body: 'La mayoría del ransomware necesita que alguien abra algo. WannaCry no: buscaba por sí mismo otros equipos vulnerables y saltaba a ellos.',
      technical:
        'Usaba el puerto 445, el de SMB, y exploraba a la vez la red local y direcciones de internet al azar. Las primeras señales se han situado en Asia esa mañana, aunque no se ha identificado con certeza el primer equipo.',
      defense: 'El puerto de compartir archivos no debe estar expuesto a internet.',
    },
    eternalblue: {
      title: 'Cómo funciona EternalBlue',
      narration:
        'Un mensaje más grande de lo previsto desborda su hueco en memoria y acaba decidiendo qué se ejecuta.',
      note: 'Esquema simplificado del concepto; no representa la memoria real.',
      heading: 'Desbordar el hueco',
      body: 'Imagina un buzón con sitio para doce cartas. Si el cartero no cuenta y mete más, las que sobran caen sobre lo que hay al lado. En un programa, «lo de al lado» puede incluir información sobre qué hacer después.',
      technical:
        'Es un fallo de gestión de memoria en el controlador SMBv1 del núcleo de Windows. Permitía ejecutar código a distancia, sin contraseña y sin que el usuario hiciera nada.',
      defense:
        'El parche hace que el programa compruebe bien los tamaños. Desactivar SMBv1 elimina directamente el código vulnerable.',
    },
    doublepulsar: {
      title: 'La puerta trasera',
      narration:
        'Con el fallo abierto, se instala DoublePulsar, una puerta trasera por la que entra el resto del malware.',
      heading: 'DoublePulsar',
      body: 'DoublePulsar no es el ransomware: es la puerta que se deja abierta para meterlo. También procedía de la filtración de The Shadow Brokers.',
      technical:
        'Antes de atacar, el gusano comprobaba si la puerta ya estaba instalada por alguien. Si lo estaba, la usaba directamente sin necesidad de EternalBlue.',
      defense:
        'Las herramientas de detección pueden reconocer esta puerta trasera. Un equipo que la tenga debe aislarse y limpiarse, además de parchearse.',
    },
    encrypt: {
      title: 'Dentro de una máquina',
      narration:
        'En cada equipo, los documentos se cifran uno a uno y cambian su extensión a .WNCRY.',
      note: 'Nombres de archivo y procesos inventados para la recreación.',
      heading: 'Archivos secuestrados',
      body: 'Los archivos no se borran ni se envían a ningún sitio: se transforman de forma que solo se pueden recuperar con la clave adecuada.',
      technical:
        'WannaCry también intentaba eliminar las copias de restauración que guarda el propio Windows, para dificultar la recuperación.',
      defense:
        'Una copia de seguridad desconectada del equipo no se puede cifrar ni borrar desde él.',
    },
    keys: {
      title: 'Tres candados',
      narration:
        'Cada archivo tiene su clave, esa clave se cierra con otra, y la última solo la puede abrir el atacante.',
      heading: 'Cifrado híbrido',
      body: 'Se combinan dos técnicas. El cifrado simétrico es rápido y usa la misma clave para cerrar y abrir. El asimétrico usa dos claves distintas: una pública para cerrar y una privada para abrir.',
      technical:
        'Cada archivo se cifraba con una clave AES-128 aleatoria, protegida con una pareja RSA-2048 creada en cada equipo. La parte privada de esa pareja se cifraba a su vez con una clave pública del atacante incluida en el programa.',
      defense:
        'Bien aplicado, este cifrado no se rompe por fuerza bruta. La defensa está en impedir la infección y en tener copias.',
    },
    spread: {
      title: 'Contagio mundial',
      narration:
        'Cada equipo infectado busca más víctimas. En horas, la infección da la vuelta al planeta.',
      note: 'Las líneas son ilustrativas: no muestran rutas reales ni un origen conocido.',
      heading: 'Efecto gusano',
      body: 'Como cada víctima se convierte en atacante, el número de equipos explorando crece muy deprisa. No hacía falta ninguna persona al mando para que siguiera.',
      technical:
        'Las estimaciones van de unos 200.000 a 300.000 equipos en alrededor de 150 países. El contador es una animación hacia la cifra más baja, no una medición hora a hora.',
      defense: 'Segmentar la red limita hasta dónde puede llegar un equipo infectado.',
    },
    ransom: {
      title: 'La pantalla de rescate',
      narration:
        'Aparece la exigencia: 300 dólares en bitcoin, una cuenta atrás y la amenaza de perderlo todo.',
      heading: 'Presión y prisa',
      body: 'La nota pedía 300 dólares en bitcoin. Pasado un plazo, el precio se duplicaba a 600, y a los siete días amenazaba con que los archivos serían irrecuperables. Estaba disponible en varios idiomas.',
      technical:
        'Pagar no garantizaba nada: según los analistas, el programa no tenía forma fiable de saber qué víctima había pagado.',
      defense:
        'Las autoridades desaconsejan pagar. Aísla el equipo, denuncia y recupera desde copias.',
    },
    impact: {
      title: 'Impacto global',
      narration:
        'Hospitales británicos cancelan citas. Telefónica, Renault, FedEx y muchas otras organizaciones se ven afectadas.',
      heading: 'Mucho más que archivos',
      body: 'En el Reino Unido se vieron afectados al menos 81 de los 236 trusts hospitalarios de Inglaterra, y se estima que se cancelaron más de 19.000 citas. También hubo víctimas en España, Francia, Alemania, Rusia, China, Japón y Estados Unidos, entre otros países.',
      technical:
        'La Oficina Nacional de Auditoría británica concluyó que las organizaciones afectadas podrían haberse protegido con medidas básicas de seguridad informática.',
    },
    killswitch: {
      title: 'El interruptor',
      narration:
        'MalwareTech registra un dominio que el gusano consultaba. Cuando responde, las nuevas copias se detienen.',
      note: 'El nombre del dominio se omite: no aporta nada a la explicación.',
      heading: 'El kill switch',
      body: 'Antes de actuar, el programa intentaba conectar con una dirección web que no existía. Si no respondía, seguía adelante. Al registrarla el investigador Marcus Hutchins, MalwareTech, empezó a responder y las nuevas infecciones se detenían sin hacer daño.',
      technical:
        'Se registró el mismo 12 de mayo. No funcionaba en redes que obligan a salir por un proxy, porque el malware no lo tenía en cuenta. En los días siguientes aparecieron variantes con otras direcciones, que también fueron registradas.',
      defense:
        'Fue un golpe de suerte, no una defensa: no descifraba nada ni protegía contra variantes sin interruptor. Los equipos seguían necesitando el parche.',
    },
    response: {
      title: 'Parches de emergencia',
      narration:
        'Microsoft toma una medida excepcional y publica la corrección también para versiones sin soporte.',
      heading: 'La respuesta',
      body: 'Entre el 12 y el 13 de mayo, Microsoft publicó la actualización para Windows XP, Windows 8 y Windows Server 2003, que ya no tenían soporte ordinario.',
      technical: 'Según se informó entonces, Windows 10 no se vio afectado por este ataque.',
      defense:
        'No se puede contar con parches excepcionales. Los sistemas sin soporte deben sustituirse o, al menos, aislarse.',
    },
    attribution: {
      title: '¿Quién fue?',
      narration:
        'Meses después, Estados Unidos, Reino Unido y otros gobiernos señalan a Corea del Norte, que lo niega.',
      note: 'Atribución oficial de varios gobiernos; no es una certeza judicial.',
      heading: 'Lazarus',
      body: 'En diciembre de 2017, Estados Unidos, Reino Unido y otros países atribuyeron WannaCry a Corea del Norte. En septiembre de 2018, el Departamento de Justicia estadounidense presentó cargos contra Park Jin Hyok, a quien vincula con el grupo conocido como Lazarus.',
      technical:
        'Son acusaciones: no ha habido juicio y Corea del Norte las ha rechazado. Atribuir un ciberataque combina indicios técnicos e información de inteligencia.',
    },
    defense: {
      title: 'Lecciones',
      narration:
        'Parchear, retirar lo obsoleto, separar redes, copiar y vigilar: así se le cierra el paso a un gusano.',
      heading: 'Defensa en capas',
      body: 'Ninguna medida basta por sí sola. Juntas, hacen que un equipo olvidado no se convierta en una crisis nacional.',
      technical:
        'Un EDR vigila lo que hacen los programas en cada equipo y puede aislarlo al detectar un cifrado masivo.',
      defense:
        'Empieza por lo que más reduce el riesgo: actualizar, desactivar SMBv1 y comprobar que las copias se pueden restaurar.',
    },
  },
  places: {
    hospitals: 'Hospitales',
    telecom: 'Telecos',
    factories: 'Fábricas',
    universities: 'Universidades',
    logistics: 'Logística',
    asia: 'Asia',
    russia: 'Rusia',
    europe: 'Europa',
    india: 'India',
    africa: 'África',
    namerica: 'Norteamérica',
    samerica: 'Sudamérica',
    oceania: 'Oceanía',
    uk: 'NHS',
    spain: 'Telefónica',
    france: 'Renault',
    germany: 'Deutsche Bahn',
    china: 'Universidades',
    japan: 'Hitachi',
    usa: 'FedEx',
  },
  nodes: {
    worm: 'Infectado',
    victim: 'Víctima',
    backdoor: 'DoublePulsar',
    payload: 'WannaCry',
  },
  terminal: {
    title: 'consola recreada — 12 de mayo de 2017',
  },
  lines: {
    date: 'Viernes, 12 de mayo de 2017',
    wake: 'el programa se pone en marcha',
    lan: 'preguntar a los vecinos de la red local',
    wan: 'probar direcciones de internet al azar',
    open: 'Hay equipos que comparten archivos a la vista',
    unpatched: 'Algunos siguen sin el parche de marzo',
    noclick: 'Infección sin que nadie haga clic',
  },
  progress: {
    sweep: 'Explorando (puerto 445)',
    encrypting: 'Cifrando documentos',
    incoming: 'Mensaje recibido',
  },
  memory: {
    incoming: 'Mensaje que llega por la red',
    reserved: 'Espacio reservado',
    adjacent: 'Memoria vecina',
    control: 'Qué hacer después',
    hijacked: 'El mensaje ahora decide qué se ejecuta',
    patched: 'Con el parche: lo que no cabe se rechaza',
  },
  counters: {
    computers: 'equipos (estimación)',
    appointments: 'citas canceladas',
    countries: 'países',
  },
  processes: {
    system: 'sistema',
    office: 'ofimática',
    wannacry: 'wannacry (recreación)',
  },
  files: {
    report: 'informe',
    budget: 'presupuesto',
    scan: 'radiografia',
    agenda: 'agenda',
    records: 'registros',
    mail: 'correo',
    slides: 'presentacion',
    backup: 'copia_local',
  },
  ransom: {
    title: '¡Tus archivos han sido cifrados!',
    body: 'Envía el equivalente a 300 dólares en bitcoin. Después el precio se duplica y, más tarde, no podrás recuperarlos. (Recreación: esta pantalla no hace nada).',
    timer: 'El precio sube en',
    pay: '300 US$ en bitcoin (recreación)',
  },
  milestones: {
    patch: 'Microsoft publica MS17-010',
    leak: 'The Shadow Brokers filtra EternalBlue',
    outbreak: 'Estalla WannaCry',
    switch: 'Se activa el kill switch',
    emergency: 'Parche para sistemas sin soporte',
    attack: 'El ataque',
    governments: 'Varios gobiernos señalan a Corea del Norte',
    charges: 'Estados Unidos presenta cargos',
  },
  measures: {
    patching: 'Parchear pronto',
    smb1: 'Desactivar SMBv1',
    segmentation: 'Segmentar la red',
    backups: 'Copias desconectadas',
    edr: 'Detectar y aislar (EDR)',
  },
  ending: {
    stats: {
      computers: {
        value: '+{{n, number}}',
        label: 'equipos afectados (estimaciones de hasta 300.000)',
      },
      countries: {
        value: '~{{n, number}}',
        label: 'países',
      },
      appointments: {
        value: '+{{n, number}}',
        label: 'citas del NHS canceladas (estimación)',
      },
    },
    lessons: {
      patch: 'La corrección existía casi dos meses antes.',
      worm: 'Un fallo que no necesita clics se propaga a velocidad de máquina.',
      legacy: 'Los sistemas olvidados son la puerta de entrada.',
      luck: 'El kill switch fue suerte: no se puede planificar con ella.',
    },
    protections: {
      update: 'Mantén los sistemas actualizados y retira los que no tienen soporte.',
      smb: 'Desactiva SMBv1 y no expongas el puerto 445 a internet.',
      segment: 'Segmenta la red para contener contagios.',
      backup: 'Guarda copias desconectadas y ensaya la restauración.',
      edr: 'Usa detección en los equipos (EDR) y revisa sus avisos.',
      plan: 'Ten un plan de respuesta: a quién avisar y qué desconectar.',
    },
  },
  flow: {
    tool: {
      name: 'La herramienta',
      desc: 'EternalBlue: un fallo de Windows, que según se ha informado desarrolló la NSA.',
    },
    leak: {
      name: 'La filtración',
      desc: 'El 14 de abril de 2017, The Shadow Brokers la publican.',
    },
    web: {
      name: 'Al alcance de todos',
      desc: 'Queda publicada en internet, sin controlar quién la usa.',
    },
    may: {
      name: 'El ataque',
      desc: 'El 12 de mayo estalla WannaCry.',
    },
  },
  cards: {
    gap: {
      kicker: 'Entre el parche y el ataque',
      main: '59 días',
      caption:
        'Microsoft publicó MS17-010 el 14 de marzo de 2017. Cuando estalló el ataque habían pasado 59 días.',
    },
  },
  layers: {
    filekey: {
      name: 'Clave del archivo',
      desc: 'AES-128, aleatoria y distinta para cada archivo.',
    },
    machinekey: {
      name: 'Clave del equipo',
      desc: 'Una pareja RSA-2048 creada en cada equipo protege la anterior.',
    },
    attackerkey: {
      name: 'Clave del atacante',
      desc: 'La parte privada de esa pareja se cierra con una clave que solo tiene el atacante.',
    },
  },
  docs: {
    switch: {
      title: 'El interruptor',
      stamp: '12 de mayo',
      l1: 'Antes de actuar, el programa intentaba conectar con una dirección que no existía.',
      l2: 'Si no respondía, seguía adelante.',
      l3: 'MalwareTech la registró y empezó a responder.',
      l4: 'Las nuevas infecciones se detenían sin hacer daño.',
    },
    limits: {
      title: 'Sus límites',
      stamp: 'Un golpe de suerte',
      l1: 'No funcionaba en redes que obligan a salir por un proxy.',
      l2: 'Aparecieron variantes con otras direcciones, también registradas.',
      l3: 'No era una defensa: era suerte.',
    },
  },
};

/** Textos de la cinemática de NotPetya. */
export const filmEs = {
  title: 'NotPetya',
  subtitle: 'El falso secuestro que arrasó medio mundo',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas y los tiempos están comprimidos.',
  steps: {
    context: {
      title: 'Ucrania, 2017',
      narration:
        'Ucrania lleva años en conflicto con Rusia y sufriendo ciberataques. Muchas empresas usan el mismo programa de impuestos.',
      heading: 'Un país en el punto de mira',
      body: 'M.E.Doc era un programa ucraniano de contabilidad para presentar impuestos. Cualquier empresa con negocios en el país podía tenerlo instalado, también filiales de multinacionales.',
      technical:
        'La víspera de una fiesta nacional, el 27 de junio, es cuando estalla el ataque. Ucrania ya había sufrido ataques contra su red eléctrica en 2015 y 2016.',
      defense:
        'El software obligatorio o muy extendido en un país es un objetivo muy atractivo: hay que tratarlo con especial cuidado.',
    },
    backdoor: {
      title: 'La puerta en la actualización',
      narration:
        'Meses antes, los atacantes entran en la empresa de M.E.Doc y esconden una puerta trasera en sus actualizaciones.',
      heading: 'Ataque a la cadena de suministro',
      body: 'En lugar de atacar a cada víctima, atacaron a su proveedor. Las actualizaciones que los clientes instalaban con confianza llevaban dentro la puerta trasera.',
      technical:
        'ESET encontró la puerta trasera en actualizaciones de abril, mayo y junio de 2017. CISA indica que estaba en el entorno de desarrollo desde el 14 de abril.',
      defense:
        'Los proveedores de software deben proteger su proceso de compilación y distribución. Los clientes, vigilar qué hacen los programas después de actualizarse.',
    },
    update: {
      title: '27 de junio',
      narration:
        'Esa mañana llega una actualización como cualquier otra. Detrás de ella viene NotPetya.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'Lo normal como disfraz',
      body: 'Para los usuarios no había nada raro: el programa de siempre, actualizándose desde su servidor de siempre.',
      technical:
        'Microsoft observó que las primeras infecciones partían del proceso de actualización de M.E.Doc. La propia empresa fue una víctima: los atacantes usaron credenciales robadas.',
      defense:
        'Los programas de terceros no necesitan permisos de administrador para casi nada. Cuantos menos tengan, menos daño pueden hacer.',
    },
    exploit: {
      title: 'Un viejo conocido',
      narration:
        'Para saltar a otros equipos usa EternalBlue, el mismo fallo de WannaCry. El parche existía desde marzo.',
      heading: 'EternalBlue, otra vez',
      body: 'Solo seis semanas después de WannaCry, seguía habiendo equipos sin actualizar. Pero esta vez actualizar no bastaba.',
      technical:
        'Usaba EternalBlue y EternalRomance, dos fallos de SMBv1 corregidos con el boletín MS17-010 el 14 de marzo de 2017.',
      defense: 'Aplicar MS17-010 y desactivar SMBv1 cierra esta vía.',
    },
    credentials: {
      title: 'Con tus propias llaves',
      narration:
        'Además roba las contraseñas guardadas en memoria y entra en equipos parcheados como si fuera un administrador.',
      heading: 'El verdadero acelerador',
      body: 'Si en un equipo infectado había iniciado sesión un administrador, sus credenciales servían para entrar en muchos otros. No hace falta ningún fallo cuando tienes la llave.',
      technical:
        'Reutilizaba credenciales y sesiones activas, y se copiaba usando herramientas legítimas de administración de Windows.',
      defense:
        'Cuentas de administrador separadas y limitadas, contraseñas locales distintas en cada equipo y protección de las credenciales en memoria.',
    },
    boot: {
      title: 'Ataque al arranque',
      narration:
        'En cada equipo sobrescribe el registro de arranque, lo primero que lee el ordenador al encenderse.',
      note: 'Esquema simplificado de un disco; no representa su estructura real.',
      heading: 'Sin arranque no hay Windows',
      body: 'El registro de arranque es la puerta de entrada del disco. Al cambiarlo, el siguiente reinicio ya no carga Windows, sino el programa del atacante.',
      technical:
        'Modificaba el registro de arranque maestro (MBR) y programaba un reinicio. Antes, también cifraba archivos y borraba registros del sistema.',
      defense:
        'El arranque seguro (UEFI Secure Boot) y un sistema actualizado dificultan este tipo de manipulación.',
    },
    fakecheck: {
      title: 'La falsa reparación',
      narration:
        'Al reiniciar aparece una supuesta revisión del disco. En realidad está cifrando el índice de todos los archivos.',
      note: 'Pantalla recreada. Los archivos siguen ahí, pero ya no se sabe dónde está cada uno.',
      heading: 'Perder el índice',
      body: 'Un disco guarda un índice con la posición de cada archivo. Es como arrancar el índice y los números de página de una biblioteca entera: los libros están, pero no se pueden encontrar.',
      technical: 'Cifraba la tabla maestra de archivos (MFT) del sistema NTFS.',
      defense:
        'Si ves una revisión de disco inesperada en muchos equipos a la vez, desconéctalos de la red y avisa. Solo con copias se recuperan.',
    },
    ransom: {
      title: 'La nota de rescate',
      narration:
        'Aparece la exigencia: 300 dólares en bitcoin. Parece un ransomware más. No lo es.',
      note: 'Recreación simplificada: no incluye direcciones de pago reales.',
      heading: 'Un disfraz convincente',
      body: 'La nota pedía dinero y prometía una clave. Durante las primeras horas, muchos pensaron que era delincuencia común.',
      technical: 'El nombre viene de que imitaba a Petya, un ransomware anterior.',
      defense:
        'Pagar nunca garantiza nada. En este caso, además, era imposible recuperar los datos.',
    },
    nopay: {
      title: 'Pagar no servía',
      narration:
        'El correo de contacto se bloquea enseguida y, sobre todo, el código de cada víctima no sirve para descifrar nada.',
      note: 'Consola explicativa: no son órdenes reales.',
      heading: 'Un borrador disfrazado',
      body: 'Un ransomware de verdad necesita poder devolver los datos para que le paguen. NotPetya no guardaba nada que lo permitiera: su efecto real era destruir.',
      technical:
        'CISA no halló relación entre la clave de cifrado y el identificador mostrado a la víctima. Cisco Talos concluyó que la intención era destructiva, no económica.',
      defense: 'Ante un programa destructivo, la única salida son las copias y la reconstrucción.',
    },
    world: {
      title: 'Fuera de control',
      narration:
        'Por las redes internas de las multinacionales salta de Ucrania a decenas de países. Hasta empresas rusas caen.',
      note: 'Las líneas son ilustrativas: no muestran rutas reales. El contador es una animación.',
      heading: 'Daño colateral global',
      body: 'Una oficina en Ucrania conectada con el resto de la empresa bastaba para llevar la infección a todo el mundo.',
      technical:
        'Microsoft contó más de 12.500 equipos afectados en Ucrania y detectó infecciones en otros 64 países.',
    },
    maersk: {
      title: 'Maersk y el servidor de Ghana',
      narration:
        'La naviera Maersk pierde su red mundial. La salva un servidor en Ghana que estaba apagado por un corte de luz.',
      heading: 'Salvados por un apagón',
      body: 'El virus entró por un equipo de Odesa y se extendió a todo el grupo, incluidos los puertos. Todos los servidores que gestionan usuarios cayeron, salvo uno en Ghana, desconectado en ese momento. Sirvió para empezar a reconstruirlo todo.',
      technical:
        'Maersk rehízo unos 4.000 servidores y 45.000 ordenadores en unos diez días; la recuperación completa llevó cerca de dos meses.',
      defense:
        'Hay que tener copias desconectadas también de lo que parece redundante, como los servidores de identidad, y ensayar su restauración.',
    },
    bill: {
      title: 'La factura',
      narration:
        'Fábricas, envíos y puertos se paran. La Casa Blanca cifrará los daños en más de 10.000 millones de dólares.',
      note: 'Cifras por empresa según sus comunicaciones, recogidas por la Universidad de Columbia.',
      heading: 'El coste de un solo día',
      body: 'Los daños llegaron muy lejos del ordenador: producción de medicamentos y vacunas interrumpida, envíos parados y, en Chernóbil, controles de radiación hechos a mano.',
      technical:
        'En 2023, un tribunal de apelación de Nueva Jersey dio la razón a Merck: sus seguros no podían negarse a pagar alegando que fue un «acto de guerra».',
    },
    attribution: {
      title: '¿Quién fue?',
      narration:
        'Estados Unidos y el Reino Unido señalan al ejército ruso. Rusia lo niega. En 2020 se acusa a seis militares.',
      note: 'Acusaciones sin sentencia: los acusados no han sido juzgados.',
      heading: 'Atribución',
      body: 'En febrero de 2018, los gobiernos británico y estadounidense atribuyeron NotPetya al ejército ruso. El Kremlin rechazó la acusación por infundada.',
      technical:
        'En octubre de 2020, Estados Unidos presentó cargos contra seis oficiales de la unidad 74455 del GRU, la inteligencia militar rusa.',
    },
    defense: {
      title: 'Qué aprendimos',
      narration:
        'Separar redes, limitar a los administradores y tener copias desconectadas marca la diferencia entre un susto y la ruina.',
      heading: 'Contener y reconstruir',
      body: 'No siempre se puede impedir la entrada, y menos si llega por un proveedor. Lo decisivo es hasta dónde puede llegar y cuánto se tarda en volver.',
      technical:
        'En Maersk, la falta de segmentación y los sistemas antiguos ya se habían señalado antes del ataque.',
      defense: 'Pregunta hoy: si mañana se borran todos los equipos, ¿desde dónde empezamos?',
    },
  },
  places: {
    kyiv: 'Kiev',
    odesa: 'Odesa',
    ukraine: 'Ucrania',
    denmark: 'Dinamarca',
    russia: 'Rusia',
    netherlands: 'Países Bajos',
    usa: 'EE. UU.',
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    date: '27 de junio de 2017',
    available: 'El programa de impuestos busca actualizaciones',
    signed: 'Viene del servidor de siempre',
    hidden: 'Lleva una puerta trasera escondida',
    inside: 'Los atacantes ya están dentro',
    pay: 'La víctima decide pagar',
    proof: 'Debe enviar el comprobante a un correo',
    mailbox: 'El proveedor ha cerrado ese correo',
    random: 'El código mostrado no guarda relación con la clave',
    nokey: 'Nadie puede devolver los archivos',
    wiper: 'No era un secuestro: era destrucción',
  },
  progress: {
    install: 'Instalando la actualización',
    check: 'Reparando el sistema de archivos…',
  },
  counters: {
    countries: 'países',
    billion: 'miles de millones de $ (estimación)',
  },
  disk: {
    boot: 'Registro de arranque',
    index: 'Índice de archivos',
    files: 'Tus archivos',
    ok: 'El ordenador arranca y encuentra cada archivo',
    noboot: 'El ordenador ya no puede arrancar Windows',
    lost: 'El ordenador ya no puede usar sus archivos',
    checking: 'No apagues el equipo (falso)',
  },
  ransom: {
    title: '¡Tus archivos están cifrados!',
    body: 'Si quieres recuperarlos, envía 300 dólares en bitcoin y el comprobante por correo. (Recreación: esta pantalla no hace nada).',
    pay: '300 US$ en bitcoin (recreación)',
  },
  milestones: {
    merck: 'Merck: unos 870 M$',
    fedex: 'FedEx (TNT): unos 400 M$',
    maersk: 'Maersk: 250–300 M$',
    mondelez: 'Mondelēz: casi 190 M$',
    chernobyl: 'Chernóbil: radiación medida a mano',
    attack: 'El ataque',
    governments: 'Reino Unido y EE. UU. lo atribuyen a Rusia',
    denial: 'El Kremlin lo niega',
    charges: 'Cargos contra seis oficiales del GRU',
  },
  measures: {
    segmentation: 'Redes separadas',
    privileges: 'Pocos administradores y bien protegidos',
    updates: 'Parches al día y SMBv1 fuera',
    offline: 'Copias desconectadas',
    suppliers: 'Vigilar el software de terceros',
    rebuild: 'Plan de reconstrucción ensayado',
  },
  ending: {
    stats: {
      countries: {
        value: '+{{n, number}}',
        label: 'países además de Ucrania',
      },
      machines: {
        value: '+{{n, number}}',
        label: 'equipos en Ucrania',
      },
      damage: {
        value: '+{{n, number}} M$',
        label: 'en daños (estimación)',
      },
      maersk: {
        value: '{{n, number}}',
        label: 'ordenadores reinstalados en Maersk',
      },
    },
    lessons: {
      supply: 'Una actualización de confianza puede ser la puerta de entrada.',
      credentials: 'Un equipo parcheado cae igual si el atacante tiene la contraseña.',
      wiper: 'Una nota de rescate no significa que se pueda recuperar nada.',
      collateral: 'Un arma digital contra un país golpea a medio mundo.',
    },
    protections: {
      segment: 'Separa las redes por países, sedes y funciones.',
      admin: 'Limita las cuentas de administrador y no reutilices contraseñas.',
      update: 'Actualiza y retira los protocolos antiguos.',
      backup: 'Guarda copias desconectadas, incluidos los servidores de identidad.',
      vendors: 'Controla qué puede hacer el software de tus proveedores.',
      plan: 'Ensaya cómo reconstruir la red desde cero.',
    },
  },
  flow: {
    dev: {
      name: 'El proveedor',
      desc: 'Los atacantes entran en la empresa de M.E.Doc, desde el 14 de abril según CISA.',
    },
    update: {
      name: 'La actualización',
      desc: 'Lleva escondida una puerta trasera (ESET la halló en abril, mayo y junio).',
    },
    clients: {
      name: 'Los clientes',
      desc: 'La instalan con confianza, como cualquier otra.',
    },
  },
  cards: {
    weeks: {
      kicker: 'Después de WannaCry',
      main: '6 semanas',
      caption:
        'Seguía habiendo equipos sin el parche MS17-010, publicado el 14 de marzo de 2017. Pero esta vez actualizar no bastaba.',
    },
  },
  docs: {
    keys: {
      title: 'Con tus propias llaves',
      stamp: 'Credenciales',
      l1: 'Roba las contraseñas guardadas en la memoria.',
      l2: 'Entra en equipos ya parcheados como si fuera un administrador.',
      l3: 'Por eso actualizar no bastaba.',
    },
  },
  grid: {
    servers: {
      title: 'Servidores de identidad del grupo (esquema ilustrativo)',
      ok: 'El de Ghana, desconectado',
      damaged: 'Caídos',
    },
  },
};

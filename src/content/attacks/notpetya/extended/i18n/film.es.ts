/** Textos de la versión extendida de NotPetya. */
export const filmEs = {
  title: 'NotPetya, a fondo',
  subtitle: 'La historia completa del falso secuestro que arrasó medio mundo',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo confirmado, lo informado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no hay código ni órdenes reales.',
  steps: {
    morning: {
      title: 'Martes 27 de junio',
      narration:
        'Martes, veintisiete de junio de dos mil diecisiete. En Ucrania es la víspera de una fiesta nacional y muchas oficinas trabajan con normalidad. En pocas horas, ordenadores de empresas, bancos y organismos públicos empezarán a mostrar una falsa revisión del disco y, después, una nota de rescate. Esta es la historia de NotPetya, el ataque que parecía un secuestro y era una destrucción.',
      heading: 'Un día corriente',
      body: 'Nada anunciaba lo que iba a pasar. El ataque no pidió permiso: llegó dentro de algo en lo que todos confiaban.',
    },
    ukraine: {
      title: 'Un país en el punto de mira',
      narration:
        'Ucrania lleva años en conflicto con Rusia y sufriendo ciberataques. En dos mil quince y dos mil dieciséis ya habían sufrido ataques contra su red eléctrica. Eso importa para entender lo que viene: el país era un terreno de pruebas conocido, y muchas empresas internacionales tenían allí una pequeña oficina conectada al resto del grupo.',
      heading: 'Una oficina pequeña, una red grande',
      body: 'Una filial local suele estar conectada a la red central de la empresa. Si cae la pequeña, la grande queda a un salto.',
      technical:
        'Los ataques contra la red eléctrica ucraniana ocurrieron en 2015 y 2016, según lo recogido en las fuentes del caso.',
      defense:
        'Trata cada sede, por pequeña que sea, como una posible puerta hacia el resto de la red.',
    },
    medoc: {
      title: 'El programa de los impuestos',
      narration:
        'M.E.Doc era un programa ucraniano de contabilidad para presentar impuestos. Cualquier empresa con negocios en el país podía tenerlo instalado, también las filiales de multinacionales. Eso lo convertía en un objetivo muy atractivo: no hacía falta atacar a cada empresa, bastaba con llegar a la que fabricaba el programa y esperar a que todas lo actualizaran.',
      heading: 'Software de todos',
      body: 'Cuando un programa es obligatorio o casi, su proveedor concentra una confianza enorme. Esa confianza es lo que el atacante quería heredar.',
      technical: 'ESET y Cisco Talos documentaron el papel de M.E.Doc como vía de entrada inicial.',
      defense:
        'El software muy extendido en un país es un objetivo prioritario: merece una revisión especial.',
    },
    supply: {
      title: 'Ataque a la cadena de suministro',
      narration:
        'En lugar de atacar a cada víctima, los atacantes atacaron a su proveedor. Entraron en la empresa que hacía el programa y escondieron una puerta trasera en sus actualizaciones. Después, la propia empresa envió esas actualizaciones a todos sus clientes, que las instalaron con confianza, como cualquier otra. El mensajero era legítimo; el paquete, no.',
      heading: 'La confianza como vector',
      body: 'Una actualización firmada y descargada del servidor de siempre es lo que cualquier defensa enseña a aceptar. Aquí, esa regla se volvió en contra.',
      technical:
        'ESET encontró la puerta trasera en actualizaciones de abril, mayo y junio de 2017.',
      defense: 'Vigila qué hacen los programas después de actualizarse, no solo de dónde vienen.',
    },
    dates: {
      title: 'Tres fechas',
      narration:
        'Para ver cómo se juntó todo, fíjate en tres fechas. El catorce de marzo, Microsoft corrige un fallo grave en el protocolo de compartir archivos. El catorce de abril, según CISA, los atacantes ya estaban en el entorno de desarrollo de la empresa del programa. Y el veintisiete de junio, esa puerta trasera se usa para lanzar el ataque. Hubo semanas de margen.',
      note: 'La fecha del 14 de abril es la que indica CISA para el entorno de desarrollo.',
      heading: 'Semanas de margen',
      body: 'El parche existía antes de que los atacantes entraran en el proveedor. Aun así, aplicarlo no habría bastado para frenarlo todo, como se verá.',
    },
    update: {
      title: 'La mañana del 27',
      narration:
        'Esa mañana llega una actualización como cualquier otra. Para los usuarios no hay nada raro: el programa de siempre, actualizándose desde su servidor de siempre. Pero esta vez la actualización lleva escondida la puerta de entrada. Microsoft observó que las primeras infecciones partían del proceso de actualización de M.E.Doc. Detrás de ella viene NotPetya.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'Lo normal como disfraz',
      body: 'Una amenaza que se parece a lo cotidiano no levanta sospechas. Por eso la defensa no puede depender solo de reconocer lo raro.',
      technical: 'La propia empresa fue una víctima: los atacantes usaron credenciales robadas.',
      defense:
        'Los programas de terceros casi nunca necesitan permisos de administrador. Cuantos menos tengan, menos daño pueden hacer.',
    },
    weeks: {
      title: 'Seis semanas después de WannaCry',
      narration:
        'Para saltar a otros equipos usa EternalBlue, el mismo fallo que WannaCry había explotado seis semanas antes. El parche existía desde marzo y, aun así, seguía habiendo equipos sin actualizar. Pero, como se verá a continuación, actualizar no era suficiente. NotPetya tenía otra forma de moverse.',
      heading: 'EternalBlue, otra vez',
      body: 'Solo seis semanas después de WannaCry, seguía habiendo equipos sin parche. La lección anterior no se había aprendido del todo.',
      technical:
        'Usaba EternalBlue y EternalRomance, dos fallos de SMBv1 corregidos con el boletín MS17-010 el 14 de marzo de 2017.',
      defense: 'Aplicar MS17-010 y desactivar SMBv1 cierra esa vía.',
    },
    paths: {
      title: 'Tres formas de moverse',
      narration:
        'NotPetya combinaba varias vías para pasar de un equipo a otro. La primera, el fallo del protocolo de compartir archivos en máquinas sin parche. La segunda, las credenciales: contraseñas y sesiones que encontraba en memoria. Y la tercera, copiarse usando herramientas legítimas de administración de Windows. Si una vía no funcionaba, probaba la siguiente.',
      note: 'Descripción de alto nivel, sin detalles reproducibles.',
      heading: 'Varias llaves',
      body: 'Un defensor que cierra una sola puerta se encuentra con que el atacante tiene otras. Por eso la defensa es una suma de capas.',
      technical:
        'Reutilizaba credenciales y sesiones activas, y se copiaba con herramientas legítimas de administración de Windows.',
      defense:
        'Cierra las tres: parches, cuentas de administrador limitadas y control de las herramientas de administración.',
    },
    keys: {
      title: 'Con tus propias llaves',
      narration:
        'Además roba las contraseñas guardadas en memoria y entra en equipos parcheados como si fuera un administrador. Si en un equipo infectado había iniciado sesión un administrador, sus credenciales servían para entrar en muchos otros. No hace falta ningún fallo cuando tienes la llave. Ese fue el verdadero acelerador del ataque.',
      heading: 'El verdadero acelerador',
      body: 'Un equipo perfectamente parcheado cae igual si el atacante presenta credenciales válidas.',
      technical: 'Esto explica por qué el contagio alcanzó equipos al día en sus actualizaciones.',
      defense:
        'Cuentas de administrador separadas y limitadas, contraseñas locales distintas en cada equipo y protección de las credenciales en memoria.',
    },
    spread: {
      title: 'Una red que cae por dentro',
      narration:
        'Dentro de una red corporativa, el avance es rápido. Un equipo infectado prueba con sus vecinos, y cada vecino con los suyos. Sin separaciones internas, una sola oficina conectada puede acabar siendo toda la empresa. Es una cuestión de minutos, no de días, y muchas veces no hay tiempo de reaccionar.',
      note: 'Esquema ilustrativo: cada celda representa un equipo, no hay cifras reales.',
      heading: 'Sin muros internos',
      body: 'Una red plana es como un edificio sin puertas cortafuegos: lo que se enciende en una sala llega a todas.',
      defense: 'Segmenta la red: un equipo infectado no debería ver a todos los demás.',
    },
    boot: {
      title: 'Ataque al arranque',
      narration:
        'En cada equipo sobrescribe el registro de arranque, lo primero que lee el ordenador al encenderse. Es la puerta de entrada del disco. Al cambiarlo, el siguiente reinicio ya no carga Windows, sino el programa del atacante. Por eso el ordenador, sin avisar, programa un reinicio.',
      note: 'Esquema simplificado de un disco; no representa su estructura real.',
      heading: 'Sin arranque no hay Windows',
      body: 'Cambiar la puerta de entrada del disco es más drástico que cifrar documentos: el ordenador ni siquiera llega a arrancar.',
      technical:
        'Modificaba el registro de arranque maestro (MBR) y programaba un reinicio. Antes, también cifraba archivos y borraba registros del sistema.',
      defense:
        'El arranque seguro (UEFI Secure Boot) y un sistema actualizado dificultan este tipo de manipulación.',
    },
    fakecheck: {
      title: 'La falsa reparación',
      narration:
        'Al reiniciar aparece una supuesta revisión del disco. Parece una reparación rutinaria, y muchos usuarios esperan. En realidad, el programa está cifrando el índice de todos los archivos. Los archivos siguen ahí, pero el ordenador ya no sabe dónde está cada uno. Es como arrancar el índice de una biblioteca entera.',
      note: 'Pantalla recreada. Los archivos siguen ahí, pero ya no se sabe dónde está cada uno.',
      heading: 'Perder el índice',
      body: 'Un disco guarda un índice con la posición de cada archivo. Sin él, los libros están, pero no se pueden encontrar.',
      technical: 'Cifraba la tabla maestra de archivos (MFT) del sistema NTFS.',
      defense:
        'Si ves una revisión de disco inesperada en muchos equipos a la vez, desconéctalos de la red y avisa. Solo con copias se recupera.',
    },
    ransom: {
      title: 'La nota de rescate',
      narration:
        'Después aparece la exigencia: trescientos dólares en bitcoin. Parece un ransomware más. Durante las primeras horas, muchos pensaron que era delincuencia común, y algunas empresas empezaron a plantearse pagar. No lo es.',
      note: 'Recreación simplificada: no incluye direcciones de pago reales.',
      heading: 'Un disfraz convincente',
      body: 'La nota pedía dinero y prometía una clave. Todo estaba pensado para parecer un secuestro corriente.',
      technical: 'El nombre viene de que imitaba a Petya, un ransomware anterior.',
      defense:
        'Pagar nunca garantiza nada. En este caso, además, era imposible recuperar los datos.',
    },
    nopay: {
      title: 'Pagar no servía',
      narration:
        'El correo de contacto se bloquea enseguida. Pero, sobre todo, el código que se muestra a cada víctima no sirve para descifrar nada. Un ransomware de verdad necesita poder devolver los datos para que le paguen. NotPetya no guardaba nada que lo permitiera: su efecto real era destruir.',
      note: 'Consola explicativa: no son órdenes reales.',
      heading: 'Un borrador disfrazado',
      body: 'Todo lo que parecía un negocio era decorado. El objetivo era dejar los equipos inservibles.',
      technical:
        'CISA no halló relación entre la clave de cifrado y el identificador mostrado a la víctima. Cisco Talos concluyó que la intención era destructiva, no económica.',
      defense: 'Ante un programa destructivo, la única salida son las copias y la reconstrucción.',
    },
    evidence: {
      title: 'Lo que concluyeron los analistas',
      narration:
        'Varios equipos analizaron el programa por separado y llegaron a conclusiones parecidas. CISA no encontró relación entre la clave de cifrado y el código mostrado a la víctima. Cisco Talos concluyó que la intención era destructiva y no económica. Es decir: aunque alguien hubiera pagado, nadie podía devolverle los archivos.',
      note: 'Según CISA y Cisco Talos.',
      heading: 'Una conclusión técnica, no una opinión',
      body: 'Distinguir un ransomware de un destructor importa: cambia la respuesta, la comunicación y hasta lo que cubre un seguro.',
      technical: 'Esa distinción se discutió después en los tribunales, como se verá más adelante.',
      defense: 'Antes de pagar nada, confirma con expertos qué tipo de amenaza es.',
    },
    world: {
      title: 'Fuera de control',
      narration:
        'Por las redes internas de las multinacionales salta de Ucrania a decenas de países. Hasta empresas rusas caen. Una oficina en Ucrania conectada con el resto de la empresa bastaba para llevar la infección a todo el mundo. Microsoft contó más de doce mil quinientos equipos afectados en Ucrania y detectó infecciones en otros sesenta y cuatro países.',
      note: 'Las líneas son ilustrativas: no muestran rutas reales. El contador es una animación.',
      heading: 'Daño colateral global',
      body: 'Un arma pensada contra un país golpeó a medio mundo. Las redes de las empresas no entienden de fronteras.',
      technical:
        'Microsoft contó más de 12.500 equipos afectados en Ucrania y detectó infecciones en otros 64 países.',
    },
    maerskflow: {
      title: 'Maersk y el servidor de Ghana',
      narration:
        'La naviera Maersk pierde su red mundial. El virus entró por un equipo de Odesa y se extendió a todo el grupo, incluidos los puertos. Todos los servidores que gestionan usuarios cayeron, salvo uno en Ghana, que estaba desconectado en ese momento por un corte de luz. Esa copia sirvió para empezar a reconstruirlo todo.',
      note: 'Según el estudio de caso de la Universidad de Columbia (SIPA).',
      heading: 'Salvados por un apagón',
      body: 'La supervivencia de un solo servidor decidió la velocidad de la recuperación. Fue una casualidad, no un plan.',
      technical:
        'Los servidores de identidad gestionan quién puede entrar y con qué permisos: sin ellos, nadie inicia sesión en nada.',
      defense:
        'Hay que tener copias desconectadas también de lo que parece redundante, como los servidores de identidad.',
    },
    servers: {
      title: 'Un servidor entre cien',
      narration:
        'Imagina los servidores de identidad del grupo como una cuadrícula. Cuando el ataque avanza, caen casi todos a la vez. Queda uno, el de Ghana, intacto porque estaba apagado. Es la diferencia entre empezar de cero y empezar desde una copia.',
      note: 'Esquema ilustrativo: no representa el número real de servidores.',
      heading: 'Uno que no cayó',
      body: 'La resiliencia a veces depende de un detalle tan pequeño como un cable desenchufado.',
      defense: 'Planifica esa casualidad: ten siempre una copia fuera de la red.',
    },
    rebuild: {
      title: 'Reconstruir desde cero',
      narration:
        'Maersk tuvo que rehacer unos cuatro mil servidores y cuarenta y cinco mil ordenadores. La primera fase se hizo en unos diez días, y la recuperación completa llevó cerca de dos meses. Durante ese tiempo, la empresa siguió moviendo carga con procedimientos manuales. Fue una reconstrucción en tiempo récord, y aun así costosa.',
      note: 'Cifras según el estudio de caso de la Universidad de Columbia (SIPA).',
      heading: 'Diez días y dos meses',
      body: 'Recuperarse no es volver a encender: es reinstalar, reconfigurar y comprobar, equipo por equipo.',
      technical:
        'La falta de segmentación y los sistemas antiguos ya se habían señalado en Maersk antes del ataque.',
      defense:
        'Ensaya la reconstrucción antes de necesitarla: cuántos equipos, quién los hace y en qué orden.',
    },
    bill: {
      title: 'La factura',
      narration:
        'Fábricas, envíos y puertos se paran. La Casa Blanca cifrará los daños en más de diez mil millones de dólares. Por empresa, según sus propias comunicaciones: Merck, unos ochocientos setenta millones; FedEx, a través de TNT, unos cuatrocientos; Maersk, entre doscientos cincuenta y trescientos; Mondelez, casi ciento noventa. Y en Chernóbil, controles de radiación hechos a mano.',
      note: 'Cifras por empresa según sus comunicaciones, recogidas por la Universidad de Columbia.',
      heading: 'El coste de un solo día',
      body: 'Los daños llegaron muy lejos del ordenador: producción de medicamentos y vacunas interrumpida, envíos parados y vigilancia manual de la radiación.',
      technical:
        'La cifra de la Casa Blanca es una estimación. Las cifras por empresa son las que declararon, no auditorías.',
    },
    court: {
      title: '¿Acto de guerra?',
      narration:
        'El seguro de Merck se negó a pagar alegando que fue un acto de guerra, una exclusión habitual en las pólizas. Años después, en dos mil veintitrés, un tribunal de apelación de Nueva Jersey dio la razón a Merck: la exclusión no cubría este caso. Es un ejemplo de cómo un ciberataque puede acabar discutiéndose en los juzgados durante años.',
      note: 'Según la prensa especializada (Insurance Journal, 2023).',
      heading: 'El coste legal',
      body: 'Cuando un ataque se atribuye a un Estado, los contratos se llenan de preguntas nuevas. Quién cubre qué deja de ser evidente.',
      technical:
        'La sentencia se refiere a una póliza concreta y a su redacción; no es una regla general.',
      defense:
        'Revisa qué excluye tu seguro cibernético y si un ataque atribuido a un Estado lo activa.',
    },
    attribution: {
      title: '¿Quién fue?',
      narration:
        'Estados Unidos y el Reino Unido señalan al ejército ruso en febrero de dos mil dieciocho. Rusia lo niega. En octubre de dos mil veinte, Estados Unidos presenta cargos contra seis oficiales de una unidad de la inteligencia militar rusa. Son acusaciones: los acusados no han sido juzgados.',
      note: 'Acusaciones sin sentencia: los acusados no han sido juzgados.',
      heading: 'Atribución',
      body: 'En febrero de 2018, los gobiernos británico y estadounidense atribuyeron NotPetya al ejército ruso. El Kremlin rechazó la acusación por infundada.',
      technical:
        'En octubre de 2020, Estados Unidos presentó cargos contra seis oficiales de la unidad 74455 del GRU, la inteligencia militar rusa.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'NotPetya dejó cuatro lecciones. Vigilar lo que hace el software de los proveedores. Limitar a los administradores y no reutilizar contraseñas. Separar las redes para que un fallo no se extienda. Y guardar copias desconectadas, incluidas las de los sistemas que gestionan usuarios. Nada de eso es exótico: es lo básico, sostenido en el tiempo.',
      heading: 'Defensa en capas',
      body: 'Ninguna medida basta por sí sola. Juntas, hacen que una oficina pequeña no sea la puerta de la ruina.',
      technical:
        'En Maersk, la falta de segmentación y los sistemas antiguos ya se habían señalado antes del ataque.',
      defense: 'Pregunta hoy: si mañana se borran todos los equipos, ¿desde dónde empezamos?',
    },
    defense: {
      title: 'Contener y reconstruir',
      narration:
        'No siempre se puede impedir la entrada, y menos si llega por un proveedor. Lo decisivo es hasta dónde puede llegar y cuánto se tarda en volver. Redes separadas, pocos administradores bien protegidos, parches al día, copias desconectadas, vigilancia del software de terceros y un plan de reconstrucción ensayado. Esa es la diferencia entre un susto y la ruina.',
      heading: 'Lo básico, bien hecho',
      body: 'No hay una medida mágica. Es la suma de segmentar, limitar, actualizar, copiar, vigilar y ensayar.',
      technical: 'Un plan de reconstrucción ensayado reduce semanas a días.',
      defense:
        'Revisa hoy qué cuentas de administrador existen, qué copias están desconectadas y cuándo ensayaste restaurar.',
    },
  },
  places: {
    kyiv: 'Kiev',
    odesa: 'Odesa',
    chernobyl: 'Chernóbil',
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
    patch: 'Microsoft publica la corrección (MS17-010)',
    devaccess: 'Atacantes en el entorno de desarrollo (CISA)',
    attack: 'El ataque',
    merck: 'Merck: unos 870 M$',
    fedex: 'FedEx (TNT): unos 400 M$',
    maersk: 'Maersk: 250–300 M$',
    mondelez: 'Mondelēz: casi 190 M$',
    chernobyl: 'Chernóbil: radiación medida a mano',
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
  layers: {
    smbflaw: {
      name: 'El fallo del protocolo',
      desc: 'En equipos sin parche: EternalBlue y EternalRomance.',
    },
    stolen: {
      name: 'Credenciales robadas',
      desc: 'Contraseñas y sesiones que encuentra en memoria.',
    },
    admintools: {
      name: 'Herramientas de administración',
      desc: 'Se copia usando utilidades legítimas de Windows.',
    },
    vendor: {
      name: 'Vigilar a los proveedores',
      desc: 'Qué hace su software después de actualizarse.',
    },
    privileges: {
      name: 'Administradores limitados',
      desc: 'Cuentas separadas y contraseñas locales distintas.',
    },
    segments: {
      name: 'Redes separadas',
      desc: 'Que un fallo no llegue a todas las sedes.',
    },
    backups: {
      name: 'Copias desconectadas',
      desc: 'También de los servidores que gestionan usuarios.',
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
    trusted: {
      name: 'Dentro de la red',
      desc: 'Un programa de confianza abre la puerta desde dentro.',
    },
    odesa: {
      name: 'Odesa',
      desc: 'El virus entra por un equipo de la sede ucraniana.',
    },
    group: {
      name: 'Todo el grupo',
      desc: 'Se extiende a la red mundial, puertos incluidos.',
    },
    ghana: {
      name: 'Un servidor en Ghana',
      desc: 'Desconectado por un corte de luz: la única copia intacta.',
    },
    rebuild: {
      name: 'La reconstrucción',
      desc: 'A partir de esa copia se rehace todo lo demás.',
    },
  },
  grid: {
    spread: {
      title: 'Una red corporativa que cae (esquema ilustrativo)',
      ok: 'Sin tocar',
      infected: 'Infectado',
    },
    servers: {
      title: 'Servidores de identidad del grupo (esquema ilustrativo)',
      ok: 'El de Ghana, desconectado',
      damaged: 'Caídos',
    },
  },
  docs: {
    program: {
      title: 'M.E.Doc',
      stamp: 'Contabilidad',
      l1: 'Programa ucraniano para presentar impuestos.',
      l2: 'Muchas empresas con negocio en el país lo tenían instalado.',
      l3: 'También filiales de multinacionales.',
    },
    reach: {
      title: 'El alcance',
      stamp: 'Objetivo',
      l1: 'No hacía falta atacar a cada empresa.',
      l2: 'Bastaba con llegar a la que hacía el programa.',
      l3: 'Y esperar a que todas actualizaran.',
    },
    keys: {
      title: 'Con tus propias llaves',
      stamp: 'Credenciales',
      l1: 'Roba las contraseñas guardadas en la memoria.',
      l2: 'Entra en equipos ya parcheados como si fuera un administrador.',
      l3: 'Por eso actualizar no bastaba.',
    },
    admin: {
      title: 'El administrador conectado',
      stamp: 'Riesgo',
      l1: 'Si un administrador había iniciado sesión en un equipo infectado…',
      l2: '…sus credenciales servían en muchos otros.',
      l3: 'No hace falta un fallo cuando se tiene la llave.',
    },
    cisa: {
      title: 'CISA',
      stamp: 'Análisis',
      l1: 'No halló relación entre la clave de cifrado y el identificador mostrado.',
      l2: 'Es decir: ese código no sirve para descifrar.',
      l3: 'Aunque se pagara, no había modo de devolver los datos.',
    },
    talos: {
      title: 'Cisco Talos',
      stamp: 'Conclusión',
      l1: 'Concluyó que la intención era destructiva.',
      l2: 'No económica.',
      l3: 'La nota de rescate era un disfraz.',
    },
    scale: {
      title: 'La escala',
      stamp: 'SIPA',
      l1: 'Unos 4.000 servidores.',
      l2: 'Unos 45.000 ordenadores.',
      l3: 'Rehechos por la naviera.',
    },
    time: {
      title: 'El tiempo',
      stamp: 'SIPA',
      l1: 'Unos diez días para la primera fase.',
      l2: 'Cerca de dos meses para la recuperación completa.',
      l3: 'Mientras tanto, procedimientos manuales.',
    },
    merckcase: {
      title: 'El seguro de Merck',
      stamp: '2023',
      l1: 'La aseguradora alegó una exclusión por acto de guerra.',
      l2: 'Un tribunal de apelación de Nueva Jersey dio la razón a Merck.',
      l3: 'La exclusión no cubría este caso.',
    },
    war: {
      title: 'Una sentencia concreta',
      stamp: 'Cautela',
      l1: 'Se refiere a una póliza y a su redacción.',
      l2: 'No es una regla general.',
      l3: 'Revisa qué excluye tu seguro.',
    },
  },
  cards: {
    morning: {
      kicker: 'Martes',
      main: '27 de junio de 2017',
      caption: 'Un día de trabajo normal, hasta que dejó de serlo.',
    },
    weeks: {
      kicker: 'Después de WannaCry',
      main: '6 semanas',
      caption:
        'Seguía habiendo equipos sin el parche MS17-010, publicado el 14 de marzo de 2017. Pero esta vez actualizar no bastaba.',
    },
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
};

/** Textos de la versión extendida de SolarWinds. */
export const filmEs = {
  title: 'SolarWinds, a fondo',
  subtitle: 'La historia completa de la actualización de confianza que llevaba un intruso',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo confirmado, lo informado y lo atribuido se distinguen en pantalla. Las imágenes son esquemas; no hay código ni detalles reproducibles.',
  steps: {
    december: {
      title: '8 de diciembre de 2020',
      narration:
        'Ocho de diciembre de dos mil veinte. Una empresa de ciberseguridad anuncia que ha sufrido una intrusión y que le han robado sus herramientas de pruebas. Lo que parece un incidente aislado es la punta de un hilo: tirando de él aparecerá una operación de espionaje que llevaba meses dentro de miles de redes, escondida en una actualización de confianza. Esta es la historia de SolarWinds.',
      heading: 'La punta del hilo',
      body: 'Nadie dentro de las víctimas había detectado nada. Lo destapó quien investigaba su propio problema.',
    },
    trust: {
      title: 'Una actualización de confianza',
      narration:
        'Las empresas instalan las actualizaciones de sus proveedores sin dudar. Es lo que se espera que hagan, y lo que este ataque aprovechó. Un programa que viene del proveedor oficial se instala con permisos elevados y casi nadie lo revisa. Si el origen es de fiar, el resto también lo parece.',
      heading: 'Confiar es parte del trabajo',
      body: 'Cada eslabón de esta cadena parece de fiar. Si uno falla, los siguientes lo heredan sin saberlo.',
      technical:
        'Se llama ataque a la cadena de suministro: en vez de entrar en cada víctima, se compromete algo que todas ellas ya aceptan instalar.',
      defense:
        'Actualizar sigue siendo necesario; lo que cambia es que también hay que vigilar de dónde viene.',
    },
    orion: {
      title: 'Orion, el vigilante de la red',
      narration:
        'Orion, de la empresa SolarWinds, supervisa redes enteras. Para hacerlo necesita ver y llegar a casi todo lo que hay dentro. Habla con routers, servidores y equipos. Si alguien lo controla, hereda esa visibilidad y esos permisos. Por eso un programa de gestión de redes es un objetivo tan valioso.',
      note: 'Esquema simplificado de lo que hace un software de monitorización.',
      heading: 'El software con más llaves',
      body: 'Una herramienta que lo ve todo es también la herramienta que, si cae, lo expone todo.',
      technical:
        'Por su función, estas herramientas guardan credenciales y se les concede acceso amplio. Eso las convierte en un objetivo muy valioso.',
      defense:
        'Trata las herramientas de administración como sistemas críticos: acceso mínimo y bien vigilado.',
    },
    access: {
      title: 'Alguien ya estaba dentro',
      narration:
        'Un intruso consigue acceso al entorno donde SolarWinds fabrica sus programas. Según la empresa, llevaba allí meses sin que nadie lo notara. El objetivo no era atacar a los clientes uno a uno, sino llegar al punto donde se compila el programa que luego recibirán todos. Y la propia empresa reconoce que no sabe cuándo ni cómo entraron exactamente.',
      note: 'SolarWinds reconoce que no sabe cuándo ni cómo entraron exactamente.',
      heading: 'La fábrica, no el producto',
      body: 'Atacar la fábrica rinde más que atacar cada tienda. Por eso los entornos de desarrollo son un objetivo prioritario.',
      technical:
        'SolarWinds afirma que el actor tenía acceso persistente al menos nueve meses antes de su prueba de octubre de 2019, y que no sabe con precisión cuándo ni cómo accedió por primera vez.',
      defense: 'Protege el entorno de desarrollo como si fuera producción: es parte del producto.',
    },
    timeline: {
      title: 'Una prueba, y luego los paquetes',
      narration:
        'En octubre de dos mil diecinueve los atacantes hacen una prueba. Entre marzo y junio de dos mil veinte las versiones de Orion salen ya modificadas. Y el ocho de diciembre, FireEye anuncia que ha sufrido una intrusión. Ensayaron primero su capacidad de modificar el programa sin romperlo. Solo después llegaron las versiones que acabarían en miles de redes.',
      note: 'Fechas según SolarWinds y FireEye.',
      heading: 'Meses de paciencia',
      body: 'Una operación así no se improvisa. Cada paso tuvo su ensayo.',
      technical:
        'SolarWinds sitúa la prueba en octubre de 2019 y la inyección en versiones publicadas entre marzo y junio de 2020.',
      defense: 'Cuanto más tarde se detecta algo, más seguro está el atacante de haber acertado.',
    },
    factory: {
      title: 'De la fábrica a los clientes',
      narration:
        'Visto en capas, el recorrido es claro. Abajo, el entorno donde se compila. En medio, el producto, Orion, con el sello del proveedor. Arriba, los clientes, que reciben lo que sale de la fábrica. Si la capa de abajo está comprometida, todo lo que sube lleva la marca del intruso, aunque lleve la firma legítima.',
      heading: 'Una cascada de confianza',
      body: 'El cliente no tiene forma de ver la fábrica. Solo puede confiar en que el producto es el que debe ser.',
      defense: 'Pide a tus proveedores garantías sobre cómo protegen su proceso de desarrollo.',
    },
    build: {
      title: 'Cambiar el programa al compilarlo',
      narration:
        'Una pieza del ataque vigila cuándo se compila Orion y sustituye un archivo solo durante ese proceso, para no dejar rastro y no romper nada. Si el cambio vive solo mientras el programa se construye, quien revise el código fuente después no ve nada raro. El producto final, en cambio, sale modificado.',
      note: 'Consola explicativa: según el análisis de CrowdStrike, sin detalles de código.',
      heading: 'Invisible para quien revisa',
      body: 'La revisión del código mira el plano; el ataque cambia el edificio mientras se construye.',
      technical:
        'CrowdStrike llamó a esta pieza SUNSPOT y la describe como un implante en el proceso de compilación que inserta la puerta trasera SUNBURST, con salvaguardas para que las compilaciones no fallen.',
      defense:
        'Compilaciones reproducibles y comprobar el resultado frente al código revisado dificultan este tipo de cambio.',
    },
    downloads: {
      title: 'Hasta 18.000 descargas',
      narration:
        'La versión modificada viaja por el canal oficial de actualizaciones. Hasta dieciocho mil clientes podrían haberla descargado. Pero cuidado con la cifra: es el máximo de descargas, no el de afectados. SolarWinds explica que se usó por error como la de víctimas.',
      note: 'SolarWinds aclara que 18.000 es el máximo de descargas, no el de afectados.',
      heading: 'Con el sello del proveedor',
      body: 'Para quien la instalaba, era una actualización más: venía del sitio de siempre y de la empresa de siempre.',
      technical:
        'Las versiones afectadas, según CISA, fueron de la 2019.4 a la 2020.2.1 HF1, y luego se acotó a unas pocas.',
      defense:
        'Tener una forma de saber qué versión corre en cada sitio acorta mucho la respuesta.',
    },
    sleep: {
      title: 'Esperar antes de actuar',
      narration:
        'Una vez instalado, el programa espera entre doce y catorce días antes de hacer nada. Después, se comporta como una pieza más de Orion. Esperar evita que el comportamiento extraño coincida con la actualización, y hace más difícil relacionar una cosa con la otra.',
      note: 'Consola explicativa: el retardo viene del análisis de CISA.',
      heading: 'Paciencia para pasar desapercibido',
      body: 'Un ataque que actúa en el momento de la instalación llama la atención. Uno que espera semanas, mucho menos.',
      technical:
        'CISA indica que el código fija un retardo de ejecución de entre 288 y 336 horas, de 12 a 14 días, desde que se escribió el archivo.',
      defense:
        'Mira también el comportamiento semanas después de una actualización, no solo el día que se instala.',
    },
    selective: {
      title: 'Elegir a quién entrar',
      narration:
        'No usaron todas las puertas abiertas. De miles de instalaciones, los atacantes eligieron solo unas pocas para seguir adelante. Mantener la discreción importaba más que el número. Quienes no interesaban quedaron sin tocar, y eso retrasó el descubrimiento. SolarWinds estima menos de cien clientes comprometidos, frente a las dieciocho mil descargas.',
      note: 'Esquema ilustrativo: SolarWinds estima menos de 100 clientes afectados.',
      heading: 'Un espionaje, no una epidemia',
      body: 'Un ataque ruidoso se descubre pronto. Uno selectivo puede durar meses.',
      technical:
        'SolarWinds estima que el número de clientes comprometidos mediante SUNBURST fue de menos de 100, frente a las 18.000 descargas.',
      defense:
        'Que no te hayan elegido no es lo mismo que no estar expuesto: tener la puerta abierta ya es el riesgo.',
    },
    discovery: {
      title: 'Lo descubre una empresa de seguridad',
      narration:
        'El ocho de diciembre de dos mil veinte, FireEye anuncia que le han robado sus herramientas de pruebas. Cinco días después, el gobierno de Estados Unidos da la orden de desconectar Orion. Y el dieciséis, el FBI, CISA y la inteligencia nacional confirman que el ataque afectó a redes del gobierno federal. Nadie dentro de las víctimas lo detectó.',
      note: 'Fechas: FireEye (8-XII), CISA y Microsoft (13-XII), comunicado conjunto (16-XII).',
      heading: 'La alarma llega de fuera',
      body: 'Lo destapó una empresa especializada al investigar su propia intrusión.',
      technical:
        'CISA publicó su directiva de emergencia 21-01 el 13 de diciembre. Ese día Microsoft dijo no haber encontrado en su entorno pruebas de un ataque exitoso.',
      defense:
        'Comparte pronto lo que detectes: el aviso de una empresa permitió proteger a muchas otras.',
    },
    directive: {
      title: 'La orden de emergencia',
      narration:
        'La directiva de emergencia de CISA obliga a las agencias federales a apagar o desconectar los equipos con Orion y a informar antes del mediodía del catorce de diciembre. Se publican las versiones afectadas, de la dos mil diecinueve punto cuatro a la dos mil veinte punto dos punto uno con su primer parche, y se recomienda una versión corregida.',
      note: 'Consola explicativa basada en la directiva de emergencia de CISA.',
      heading: 'Primero cortar',
      body: 'Cuando no se sabe hasta dónde llegó el intruso, lo primero es cortarle el acceso.',
      technical:
        'Las versiones con la puerta trasera se acotaron luego a unas pocas, y se recomendó la 2020.2.1 HF2 como mínima, verificada por la NSA.',
      defense:
        'Prepara de antemano qué hacer si hay que apagar una herramienta crítica: plan y contactos.',
    },
    toll: {
      title: 'Agencias y empresas',
      narration:
        'En febrero de dos mil veintiuno la Casa Blanca cifra el alcance: unas cien empresas privadas y nueve agencias federales comprometidas. Es el recuento oficial en ese momento, según la prensa. Muchas víctimas no hicieron pública su situación, así que el cuadro completo probablemente nunca se conozca.',
      note: 'Cifras del briefing de la Casa Blanca (17-II-2021), según la prensa; es el recuento oficial en ese momento.',
      heading: 'Quién cayó, y quién no se sabe',
      body: 'Entre las víctimas hubo organismos de gobierno y compañías privadas.',
      technical: 'Las cifras salen de la prensa; el texto íntegro del briefing no se pudo leer.',
    },
    visibility: {
      title: 'Lo que el gobierno no veía',
      narration:
        'La asesora Anne Neuberger dijo que unas dieciocho mil entidades habían descargado la actualización, y que el gobierno apenas tenía visibilidad de las redes privadas. Es una confesión importante: ni siquiera quien tiene los mayores recursos de defensa puede ver lo que ocurre en las redes de otros. Si el aviso llega por la prensa, quizá ya vas tarde.',
      note: 'Según la prensa; no se pudo leer el texto íntegro del briefing.',
      heading: 'Un problema de visibilidad',
      body: 'Nadie puede defender lo que no ve. Y en una cadena de suministro hay mucho que no se ve.',
      defense: 'Define cómo te enterarás de estos incidentes antes de que ocurran.',
    },
    cleanup: {
      title: 'Desconectar y revisar',
      narration:
        'Con un atacante que lleva meses dentro, apagar una herramienta no basta. Primero se corta el acceso, luego hay que averiguar qué vio, a qué accedió y qué dejó. Después se reconstruye lo comprometido y solo entonces se restaura el servicio. Es un proceso largo, y cada paso depende del anterior.',
      note: 'Esquema basado en la directiva de emergencia de CISA.',
      heading: 'Primero cortar, luego averiguar',
      body: 'Una limpieza apresurada puede dejar al atacante dentro. Por eso se hace por fases.',
      technical: 'La directiva 21-01 pedía informar antes del mediodía del 14 de diciembre.',
      defense:
        'Ten un plan de respuesta que contemple cortar, investigar, reconstruir y restaurar, en ese orden.',
    },
    attribution: {
      title: 'Una atribución oficial',
      narration:
        'En abril de dos mil veintiuno el gobierno de Estados Unidos atribuye el ataque al servicio de inteligencia exterior ruso, el SVR. Rusia lo niega. Lo afirma un gobierno, que acompañó la acusación de sanciones. No hay una sentencia que la confirme.',
      note: 'Atribución de EE. UU. (CISA, 15-IV-2021); Rusia niega su implicación.',
      heading: 'Atribuido, no juzgado',
      body: 'Atribuir un ciberataque combina indicios técnicos e información de inteligencia. Las conclusiones de los gobiernos son un punto de partida, no una sentencia.',
      technical:
        'CISA actualizó su informe el 15 de abril de 2021 para decir que el gobierno de EE. UU. atribuye la actividad al SVR.',
      defense:
        'Para defenderte importa menos quién fue que cómo entró: céntrate en lo que puedes cerrar.',
    },
    caution: {
      title: 'Qué se afirma y qué no',
      narration:
        'Conviene separar lo que se afirma de lo que está probado. Estados Unidos atribuye la operación al SVR. Rusia lo niega. No hay juicio ni sentencia. Y las cifras de víctimas dependen de lo que cada organización decidió contar. Un buen relato de este caso distingue siempre entre dato, atribución y estimación.',
      heading: 'Tres tipos de afirmaciones',
      body: 'Dato, atribución y estimación no pesan igual. Mezclarlos es la forma más fácil de contar mal una historia.',
      defense:
        'En tu propio informe de incidente, etiqueta cada afirmación según su grado de certeza.',
    },
    lessons: {
      title: 'Confiar, pero comprobar',
      narration:
        'La lección no es dejar de actualizar. Es comprobar qué se instala, con qué permisos corre y qué hace después. Un control entre el proveedor y tus equipos, como segmentar, limitar permisos y vigilar el tráfico, convierte la confianza ciega en confianza razonable. Ninguna medida detiene por sí sola un ataque así: es la suma de capas.',
      heading: 'Una puerta de comprobación',
      body: 'La herramienta comprometida llega hasta donde se le deja llegar.',
      defense: 'Da a cada herramienta solo el acceso que necesita, y vigila lo que hace con él.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Conocer qué software tienes, segmentar la red, dar permisos mínimos y vigilar lo que hacen tus proveedores limita el daño de un ataque así. No se puede evitar por completo que un proveedor sea atacado. Sí se puede limitar lo que su software puede hacer en tu red, y detectar cuándo hace algo que no debe.',
      heading: 'Menos confianza ciega',
      body: 'La meta no es la inmunidad, sino que un fallo ajeno no se convierta en una crisis propia.',
      technical:
        'Inventario de software, segmentación, privilegios mínimos, monitorización de tráfico saliente y exigencias de seguridad a proveedores.',
      defense: 'Revisa hoy qué herramientas de administración tienen más permisos que nadie.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    source: 'El código fuente revisado parece correcto',
    watch: 'Una pieza vigila cuándo se compila Orion',
    swap: 'Sustituye un archivo solo durante la compilación',
    restore: 'Evita que la compilación falle y no deja el cambio',
    clean: 'El resultado: un programa distinto al revisado',
    installed: 'La actualización se instala como cualquier otra',
    wait: 'Espera entre 12 y 14 días antes de actuar',
    normal: 'Pasa a comportarse como un componente más de Orion',
    quiet: 'Nada llama la atención en las semanas siguientes',
    order: '13 de diciembre de 2020: CISA ordena desconectar Orion',
    versions: 'Versiones afectadas: de la 2019.4 a la 2020.2.1 HF1',
    fixed: 'Versión corregida recomendada: 2020.2.1 HF2 o posterior',
    rebuild: 'Las agencias deben informar de incidentes antes del 14-XII',
  },
  milestones: {
    trial: 'Prueba de los atacantes',
    builds: 'Versiones modificadas (marzo-junio)',
    fireeye: 'FireEye anuncia una intrusión',
    directive: 'CISA ordena desconectar Orion',
    statement: 'Comunicado conjunto FBI, CISA y ODNI',
    sanctions: 'EE. UU. atribuye el ataque al SVR',
  },
  measures: {
    inventory: 'Inventariar el software y sus versiones',
    segment: 'Segmentar la red',
    privileges: 'Dar permisos mínimos a las herramientas',
    monitor: 'Vigilar el tráfico saliente',
    vendors: 'Exigir seguridad a los proveedores',
    build: 'Proteger y verificar las compilaciones',
  },
  grid: {
    chosen: {
      title: 'Instalaciones con la versión modificada (esquema ilustrativo)',
      ok: 'Sin tocar',
      infected: 'Elegidas para seguir',
    },
  },
  layers: {
    sees: {
      name: 'Ve toda la red',
      desc: 'Habla con routers, servidores y equipos.',
    },
    holds: {
      name: 'Guarda credenciales',
      desc: 'Necesita acceso amplio para funcionar.',
    },
    reaches: {
      name: 'Llega a casi todo',
      desc: 'Quien lo controla hereda ese alcance.',
    },
    factory: {
      name: 'Donde se compila',
      desc: 'El objetivo: el entorno donde se fabrica el programa.',
    },
    product: {
      name: 'El producto',
      desc: 'Orion, con el sello del proveedor.',
    },
    customers: {
      name: 'Los clientes',
      desc: 'Reciben lo que sale de la fábrica.',
    },
    trustit: {
      name: 'Confiar',
      desc: 'Seguir actualizando: es necesario.',
    },
    checkit: {
      name: 'Comprobar',
      desc: 'Qué se instala y de dónde viene.',
    },
    limitit: {
      name: 'Limitar',
      desc: 'Permisos mínimos y red segmentada.',
    },
    watchit: {
      name: 'Vigilar',
      desc: 'Qué hace la herramienta semanas después.',
    },
  },
  flow: {
    vendor: {
      name: 'El proveedor',
      desc: 'La empresa de siempre.',
    },
    build: {
      name: 'Su compilación',
      desc: 'Donde se fabrica el programa.',
    },
    channel: {
      name: 'El canal oficial',
      desc: 'El sitio de actualizaciones de siempre.',
    },
    customer: {
      name: 'El cliente',
      desc: 'Instala con permisos elevados y casi sin revisar.',
    },
    cut: {
      name: '1. Cortar',
      desc: 'Apagar o desconectar la herramienta.',
    },
    scope: {
      name: '2. Averiguar',
      desc: 'Qué vio, a qué accedió y qué dejó.',
    },
    rebuild: {
      name: '3. Reconstruir',
      desc: 'Rehacer lo comprometido.',
    },
    restore: {
      name: '4. Restaurar',
      desc: 'Solo entonces, volver a dar servicio.',
    },
  },
  docs: {
    inside: {
      title: 'Dentro de la fábrica',
      stamp: 'SolarWinds',
      l1: 'Acceso persistente al menos nueve meses antes de la prueba de octubre de 2019.',
      l2: 'El objetivo: el entorno donde se compila Orion.',
      l3: 'No se atacaba a cada cliente.',
    },
    unknown: {
      title: 'Lo que no se sabe',
      stamp: 'Sin respuesta',
      l1: 'Cuándo accedieron por primera vez.',
      l2: 'Cómo accedieron.',
      l3: 'SolarWinds reconoce que no lo sabe con precisión.',
    },
    neuberger: {
      title: 'Dieciocho mil descargas',
      stamp: 'Casa Blanca',
      l1: 'Unas 18.000 entidades descargaron la actualización.',
      l2: 'Es el máximo de descargas, no de víctimas.',
      l3: 'El gobierno apenas veía las redes privadas.',
    },
    silence: {
      title: 'El silencio',
      stamp: 'Sin cifra',
      l1: 'Muchas víctimas no hicieron pública su situación.',
      l2: 'El recuento oficial depende de lo que se declaró.',
      l3: 'El cuadro completo puede no conocerse nunca.',
    },
    claim: {
      title: 'Lo que se afirma',
      stamp: 'Atribución',
      l1: 'EE. UU. atribuye la operación al SVR.',
      l2: 'CISA actualizó su informe el 15 de abril de 2021.',
      l3: 'Acompañó la acusación con sanciones.',
    },
    denial: {
      title: 'Lo que no se ha probado',
      stamp: 'Sin juicio',
      l1: 'Rusia niega su implicación.',
      l2: 'No hay sentencia que confirme la atribución.',
      l3: 'Las cifras de víctimas son estimaciones.',
    },
  },
  cards: {
    december: {
      kicker: 'FireEye',
      main: '8 de diciembre de 2020',
      caption: 'Una empresa de seguridad anuncia una intrusión: de ahí sale el hilo.',
    },
    downloads: {
      kicker: 'Descargas, no víctimas',
      main: '18.000',
      caption:
        'Es el máximo de descargas de la versión modificada. SolarWinds estima menos de 100 clientes comprometidos.',
    },
    toll: {
      kicker: 'Casa Blanca, 17 de febrero de 2021',
      main: '9 + ~100',
      caption:
        'Nueve agencias federales y unas cien empresas privadas comprometidas, según la prensa. Muchas no hicieron pública su situación.',
    },
  },
  ending: {
    stats: {
      downloads: {
        value: '{{n, number}}',
        label: 'descargas posibles de la actualización (máximo)',
      },
      hacked: {
        value: '<{{n, number}}',
        label: 'clientes comprometidos según SolarWinds',
      },
      agencies: {
        value: '{{n, number}}',
        label: 'agencias federales comprometidas (cifra oficial)',
      },
      months: {
        value: '{{n, number}}+',
        label: 'meses de acceso antes de la prueba de octubre de 2019',
      },
    },
    lessons: {
      trust: 'La confianza en un proveedor también es una superficie de ataque.',
      vendors: 'Lo que instalas es tan seguro como la fábrica donde se hizo.',
      visibility: 'Lo descubrió quien investigaba su propia intrusión, no las víctimas.',
      selective: 'Un ataque discreto puede ser mucho más dañino que uno ruidoso.',
    },
    protections: {
      inventory: 'Sabe qué software y versiones tienes en cada sitio.',
      segment: 'Segmenta: que una herramienta comprometida no llegue a todo.',
      privileges: 'Da a cada herramienta solo los permisos que necesita.',
      monitor: 'Vigila las conexiones salientes de los servidores de gestión.',
      vendors: 'Pide a tus proveedores prácticas de desarrollo seguro.',
      build: 'Protege el proceso de compilación y comprueba el resultado.',
    },
  },
};

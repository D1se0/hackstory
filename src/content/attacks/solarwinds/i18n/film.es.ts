/** Textos de la cinemática de SolarWinds. */
export const filmEs = {
  title: 'SolarWinds',
  subtitle: 'La actualización de confianza que llevaba un intruso',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y no se muestra ningún detalle técnico reproducible.',
  steps: {
    trust: {
      title: 'Una actualización de confianza',
      narration:
        'Las empresas instalan las actualizaciones de sus proveedores sin dudar. Es lo que se espera que hagan, y lo que este ataque aprovechó.',
      heading: 'Confiar es parte del trabajo',
      body: 'Un programa que viene del proveedor oficial se instala con permisos elevados y casi nadie lo revisa. Si el origen es de fiar, el resto también lo parece.',
      technical:
        'Se llama ataque a la cadena de suministro: en vez de entrar en cada víctima, se compromete algo que todas ellas ya aceptan instalar.',
      defense:
        'Actualizar sigue siendo necesario; lo que cambia es que también hay que vigilar de dónde viene.',
    },
    orion: {
      title: 'Orion, el vigilante de la red',
      narration:
        'Orion, de la empresa SolarWinds, supervisa redes enteras. Para hacerlo necesita ver y llegar a casi todo lo que hay dentro.',
      note: 'Esquema simplificado de lo que hace un software de monitorización.',
      heading: 'El software con más llaves',
      body: 'Un programa de gestión de redes habla con routers, servidores y equipos. Si alguien lo controla, hereda esa visibilidad y esos permisos.',
      technical:
        'Por su función, estas herramientas guardan credenciales y se les concede acceso amplio. Eso las convierte en un objetivo muy valioso.',
      defense:
        'Trata las herramientas de administración como sistemas críticos: acceso mínimo y bien vigilado.',
    },
    access: {
      title: 'Alguien ya estaba dentro',
      narration:
        'Un intruso consigue acceso al entorno donde SolarWinds fabrica sus programas. Según la empresa, llevaba allí meses sin que nadie lo notara.',
      note: 'SolarWinds reconoce que no sabe cuándo ni cómo entraron exactamente.',
      heading: 'La fábrica, no el producto',
      body: 'El objetivo no era atacar a los clientes uno a uno, sino llegar al punto donde se compila el programa que luego recibirán todos.',
      technical:
        'SolarWinds afirma que el actor tenía acceso persistente al menos nueve meses antes de su prueba de octubre de 2019, y que no sabe con precisión cuándo ni cómo accedió por primera vez.',
      defense: 'Protege el entorno de desarrollo como si fuera producción: es parte del producto.',
    },
    test: {
      title: 'Una prueba, y luego los paquetes',
      narration:
        'En octubre de 2019 los atacantes hacen una prueba. Entre marzo y junio de 2020 las versiones de Orion salen ya modificadas.',
      note: 'Fechas según SolarWinds y FireEye.',
      heading: 'Meses de paciencia',
      body: 'Ensayaron primero su capacidad de modificar el programa sin romperlo. Solo después llegaron las versiones que acabarían en miles de redes.',
      technical:
        'SolarWinds sitúa la prueba en octubre de 2019 y la inyección en versiones publicadas entre marzo y junio de 2020. El 8 de diciembre FireEye anunció que había sufrido una intrusión.',
      defense: 'Cuanto más tarde se detecta algo, más seguro está el atacante de haber acertado.',
    },
    build: {
      title: 'Cambiar el programa al compilarlo',
      narration:
        'Una pieza del ataque vigila cuándo se compila Orion y sustituye un archivo solo durante ese proceso, para no dejar rastro y no romper nada.',
      note: 'Consola explicativa: según el análisis de CrowdStrike, sin detalles de código.',
      heading: 'Invisible para quien revisa',
      body: 'Si el cambio vive solo mientras el programa se construye, quien revise el código fuente después no ve nada raro. El producto final, en cambio, sale modificado.',
      technical:
        'CrowdStrike llamó a esta pieza SUNSPOT y la describe como un implante en el proceso de compilación que inserta la puerta trasera SUNBURST, con salvaguardas para que las compilaciones no fallen.',
      defense:
        'Compilaciones reproducibles y comprobar el resultado frente al código revisado dificultan este tipo de cambio.',
    },
    update: {
      title: 'Hasta 18.000 descargas',
      narration:
        'La versión modificada viaja por el canal oficial de actualizaciones. Hasta 18.000 clientes podrían haberla descargado.',
      note: 'SolarWinds aclara que 18.000 es el máximo de descargas, no el de afectados.',
      heading: 'Con el sello del proveedor',
      body: 'Para quien la instalaba, era una actualización más: venía del sitio de siempre y de la empresa de siempre.',
      technical:
        'SolarWinds explica que la cifra se usó por error como la de víctimas. Las versiones afectadas, según CISA, fueron de la 2019.4 a la 2020.2.1 HF1, y luego se acotó a unas pocas.',
      defense:
        'Tener una forma de saber qué versión corre en cada sitio acorta mucho la respuesta.',
    },
    sleep: {
      title: 'Esperar antes de actuar',
      narration:
        'Una vez instalado, el programa espera entre doce y catorce días antes de hacer nada. Después, se comporta como una pieza más de Orion.',
      note: 'Consola explicativa: el retardo viene del análisis de CISA.',
      heading: 'Paciencia para pasar desapercibido',
      body: 'Esperar evita que el comportamiento extraño coincida con la actualización, y hace más difícil relacionar una cosa con la otra.',
      technical:
        'CISA indica que el código fija un retardo de ejecución de entre 288 y 336 horas, de 12 a 14 días, desde que se escribió el archivo.',
      defense:
        'Mira también el comportamiento semanas después de una actualización, no solo el día que se instala.',
    },
    selective: {
      title: 'Elegir a quién entrar',
      narration:
        'No usaron todas las puertas abiertas. De miles de instalaciones, los atacantes eligieron solo unas pocas para seguir adelante.',
      note: 'Esquema ilustrativo: SolarWinds estima menos de 100 clientes afectados.',
      heading: 'Un espionaje, no una epidemia',
      body: 'Mantener la discreción importaba más que el número. Quienes no interesaban quedaron sin tocar, y eso retrasó el descubrimiento.',
      technical:
        'SolarWinds estima que el número de clientes comprometidos mediante SUNBURST fue de menos de 100, frente a las 18.000 descargas.',
      defense:
        'Que no te hayan elegido no es lo mismo que no estar expuesto: tener la puerta abierta ya es el riesgo.',
    },
    discovery: {
      title: 'Lo descubre una empresa de seguridad',
      narration:
        'El 8 de diciembre de 2020, FireEye anuncia que le han robado sus herramientas de pruebas. Cinco días después, el gobierno de EE. UU. da la orden de desconectar Orion.',
      note: 'Fechas: FireEye (8-XII), CISA y Microsoft (13-XII), comunicado conjunto (16-XII).',
      heading: 'La alarma llega de fuera',
      body: 'Nadie dentro de las víctimas detectó el ataque: lo destapó una empresa especializada al investigar su propia intrusión.',
      technical:
        'CISA publicó su directiva de emergencia 21-01 el 13 de diciembre. Ese día Microsoft dijo no haber encontrado en su entorno pruebas de un ataque exitoso. El 16 de diciembre el FBI, CISA y la ODNI confirmaron que afectó a redes del gobierno federal.',
      defense:
        'Comparte pronto lo que detectes: el aviso de una empresa permitió proteger a muchas otras.',
    },
    scale: {
      title: 'Agencias y empresas',
      narration:
        'En febrero de 2021 la Casa Blanca cifra el alcance: unas cien empresas privadas y nueve agencias federales comprometidas.',
      note: 'Cifras del briefing de la Casa Blanca (17-II-2021), según la prensa; es el recuento oficial en ese momento.',
      heading: 'Quién cayó, y quién no se sabe',
      body: 'Entre las víctimas hubo organismos de gobierno y compañías privadas. Muchas no hicieron pública su situación.',
      technical:
        'La asesora Anne Neuberger dijo que unas 18.000 entidades habían descargado la actualización. Y que el gobierno apenas tenía visibilidad de las redes privadas.',
      defense:
        'Si el aviso llega por la prensa, quizá ya vas tarde: define cómo te enterarás de estos incidentes.',
    },
    cleanup: {
      title: 'Desconectar y revisar',
      narration:
        'CISA ordena a las agencias federales apagar o desconectar los equipos con Orion. Más tarde se acotan las versiones afectadas y se publica una corregida.',
      note: 'Consola explicativa basada en la directiva de emergencia de CISA.',
      heading: 'Primero cortar, luego averiguar',
      body: 'Con un atacante que lleva meses dentro, apagar una herramienta no basta. Hay que averiguar qué vio, a qué accedió y qué dejó.',
      technical:
        'La directiva 21-01 pedía informar antes del mediodía del 14 de diciembre. Las versiones con la puerta trasera se acotaron luego a unas pocas, y se recomendó la 2020.2.1 HF2 como mínima, verificada por la NSA.',
      defense:
        'Prepara de antemano qué hacer si hay que apagar una herramienta crítica: plan y contactos.',
    },
    attribution: {
      title: 'Una atribución oficial',
      narration:
        'En abril de 2021 el gobierno de EE. UU. atribuye el ataque al servicio de inteligencia exterior ruso, el SVR. Rusia lo niega.',
      note: 'Atribución de EE. UU. (CISA, 15-IV-2021); Rusia niega su implicación.',
      heading: 'Atribuido, no juzgado',
      body: 'Lo afirma un gobierno, que acompañó la acusación de sanciones. No hay una sentencia que la confirme, y Rusia insiste en que no tuvo parte.',
      technical:
        'CISA actualizó su informe el 15 de abril de 2021 para decir que el gobierno de EE. UU. atribuye la actividad al SVR.',
      defense:
        'Para defenderte importa menos quién fue que cómo entró: céntrate en lo que puedes cerrar.',
    },
    verify: {
      title: 'Confiar, pero comprobar',
      narration:
        'La lección no es dejar de actualizar. Es comprobar qué se instala, con qué permisos corre y qué hace después.',
      heading: 'Una puerta de comprobación',
      body: 'Un control entre el proveedor y tus equipos, como segmentar, limitar permisos y vigilar el tráfico, convierte la confianza ciega en confianza razonable.',
      technical:
        'Ninguna medida detiene por sí sola un ataque así. Es la suma de capas: la herramienta comprometida llega hasta donde se le deja llegar.',
      defense: 'Da a cada herramienta solo el acceso que necesita, y vigila lo que hace con él.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Conocer qué software tienes, segmentar la red, dar permisos mínimos y vigilar lo que hacen tus proveedores limita el daño de un ataque así.',
      heading: 'Menos confianza ciega',
      body: 'No se puede evitar por completo que un proveedor sea atacado. Sí se puede limitar lo que su software puede hacer en tu red.',
      technical:
        'Inventario de software, segmentación, privilegios mínimos, monitorización de tráfico saliente y exigencias de seguridad a proveedores.',
      defense: 'Revisa hoy qué herramientas de administración tienen más permisos que nadie.',
    },
  },
  nodes: {
    vendor: 'Proveedor',
    orion: 'Orion',
    router: 'Router',
    database: 'Base de datos',
    laptop: 'Equipo',
    gate: 'Comprobación',
    client: 'Tu red',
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
  },
  layers: {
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
  },
  cards: {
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
  grid: {
    chosen: {
      title: 'Instalaciones con la versión modificada (esquema ilustrativo)',
      ok: 'Sin tocar',
      infected: 'Elegidas para seguir',
    },
  },
};

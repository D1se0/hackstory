export const es = {
  meta: {
    title: 'Cyber Attack Chronicles — Los grandes ciberataques, paso a paso',
    description:
      'Web educativa e interactiva que explica los ciberataques más famosos de la historia como una cinemática sobre un mapa del mundo.',
    ogLocale: 'es_ES',
  },
  common: {
    loading: 'Cargando…',
    brand: 'Cyber Attack Chronicles',
    close: 'Cerrar',
    comingSoon: 'Próximamente',
    skipToContent: 'Saltar al contenido',
  },
  language: {
    label: 'Idioma',
    es: 'Ver en español',
    en: 'Ver en inglés',
  },
  nav: {
    label: 'Navegación principal',
    map: 'Atlas',
    about: 'Acerca de',
  },
  categories: {
    worm: 'Gusano',
    ransomware: 'Ransomware',
    sabotage: 'Sabotaje',
    botnet: 'Botnet',
    espionage: 'Espionaje',
    vulnerability: 'Vulnerabilidad',
    breach: 'Filtración de datos',
    fraud: 'Fraude',
  },
  intro: {
    label: 'Introducción',
    skip: 'Saltar intro',
    enter: 'Entrar al mapa',
    tagline: 'Las historias que cambiaron internet',
    lead: 'Un atlas interactivo de los ciberataques más famosos, contados como un documental.',
  },
  hub: {
    title: 'Los ataques que cambiaron el mundo',
    lead: 'Gira el globo, elige un caso y mira cómo ocurrió, escena a escena, y cómo se detuvo.',
    mapLabel: 'Globo con los ataques. Arrastra para girarlo y usa la rueda para acercar.',
    spinOn: 'Reanudar el giro',
    spinOff: 'Detener el giro',
    count: '{{n}} de {{total}} casos',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    resetView: 'Vista global',
    openList: 'Lista de ataques',
    replayIntro: 'Repetir intro',
    loading: 'Cargando mapa…',
    error: 'No se pudo cargar el mapa. La lista de ataques sigue disponible.',
    retry: 'Reintentar',
    markerAvailable: '{{name}}, {{year}}, {{category}}. Ver ficha',
    markerLocked: '{{name}}, {{year}}, {{category}}. Próximamente',
  },
  filters: {
    label: 'Filtrar por categoría',
    all: 'Todos',
    empty: 'Ningún caso coincide con los filtros.',
    reset: 'Quitar filtros',
  },
  timeline: {
    label: 'Línea de tiempo',
    from: 'Año inicial',
    to: 'Año final',
    range: '{{from}} – {{to}}',
  },
  panel: {
    history: 'La historia',
    stats: 'Impacto en cifras',
    affected: 'Mapa de impacto',
    affectedNote: 'Víctimas destacadas, señaladas en el globo. No es una lista completa.',
    sources: 'Fuentes',
    newTab: 'se abre en una pestaña nueva',
    watch: 'Ver cinemática',
    watchExtended: 'Versión extendida',
    close: 'Cerrar ficha',
    locked: 'Este caso aún está en el archivo. Su cinemática llegará en una próxima entrega.',
    loading: 'Descifrando expediente…',
    error: 'No se pudo cargar la ficha.',
  },
  cinematic: {
    status: 'En producción',
    body: 'La cinemática de este caso está en producción. Pronto podrás reproducirla paso a paso.',
    back: 'Volver al mapa',
    demo: 'Ver demostración del motor',
    loading: 'Cargando cinemática…',
    failed: 'No se ha podido cargar la cinemática.',
  },
  player: {
    region: 'Reproductor de cinemática',
    start: 'Reproducir',
    keys: 'Teclado: espacio pausa · flechas cambian de paso · I información · V voz',
    play: 'Reproducir',
    pause: 'Pausar',
    continue: 'Continuar',
    prev: 'Paso anterior',
    next: 'Paso siguiente',
    progress: 'Posición de la cinemática',
    position: '{{current}} de {{total}}',
    step: 'Paso {{n}} de {{total}}',
    stepMarker: 'Ir al paso {{n}}: {{title}}',
    speed: 'Velocidad',
    mode: 'Modo',
    continuous: 'Cinemática continua',
    extended: 'Versión extendida: la historia a fondo',
    short: 'Ver la versión corta',
    narrated: 'Narrada paso a paso',
    continuousShort: 'Continua',
    narratedShort: 'Narrada',
    soundOn: 'Activar sonido',
    soundOff: 'Silenciar',
    voiceOn: 'Activar la voz narradora',
    voiceOff: 'Silenciar la voz narradora',
    voiceNone: 'Esta cinemática aún no tiene narración con voz',
    fullscreen: 'Pantalla completa',
    exitFullscreen: 'Salir de pantalla completa',
    exit: 'Salir al mapa',
    info: 'Información de este punto',
    infoShort: 'Info',
    fictional: 'Simulación ficticia',
  },
  info: {
    close: 'Cerrar información',
    running: 'La cinemática sigue en marcha.',
    pause: 'Pausar ahora',
    autoPause: 'Pausar automáticamente al abrir',
    technical: 'Nota técnica',
    defense: 'Cómo se mitiga',
  },
  ending: {
    title: 'Fin de la cinemática',
    impact: 'Resumen de impacto',
    lessons: 'Lecciones aprendidas',
    protect: 'Cómo protegerse',
    sources: 'Ver fuentes',
    replay: 'Volver a ver',
    back: 'Volver al mapa',
  },
  scene: {
    state: {
      healthy: 'Sano',
      scanned: 'Escaneado',
      vulnerable: 'Vulnerable',
      compromised: 'Comprometido',
      encrypted: 'Cifrado',
      protected: 'Protegido',
    },
    processes: 'Procesos',
    files: 'Archivos',
    network: 'Red local simulada',
    botnet: 'Botnet: dispositivos infectados atacando un objetivo',
    map: 'Mapa de la propagación',
  },
  attacks: {
    morris: {
      name: 'Gusano Morris',
      place: 'Cambridge, EE. UU.',
      summary:
        'Uno de los primeros gusanos de internet: se replicó sin control y saturó miles de sistemas Unix.',
    },
    stuxnet: {
      name: 'Stuxnet',
      place: 'Natanz, Irán',
      summary:
        'Malware diseñado para sabotear en silencio las centrifugadoras de enriquecimiento de uranio.',
    },
    heartbleed: {
      name: 'Heartbleed',
      place: 'Oulu, Finlandia',
      summary:
        'Un fallo en OpenSSL permitía leer fragmentos de memoria de servidores supuestamente seguros.',
    },
    mirai: {
      name: 'Mirai',
      place: 'Manchester (Nuevo Hampshire), EE. UU.',
      summary:
        'Una botnet de cámaras y routers mal protegidos que lanzó ataques masivos de denegación de servicio.',
    },
    wannacry: {
      name: 'WannaCry',
      place: 'Londres, Reino Unido',
      summary:
        'Un ransomware con forma de gusano que paralizó hospitales y empresas de todo el mundo en cuestión de horas.',
    },
    notpetya: {
      name: 'NotPetya',
      place: 'Kiev, Ucrania',
      summary:
        'Disfrazado de ransomware, destruyó datos; empezó en Ucrania y se extendió a multinacionales.',
    },
    bluekeep: {
      name: 'BlueKeep',
      place: 'Redmond, EE. UU.',
      summary:
        'Un fallo crítico en el Escritorio remoto de Windows que hizo temer un nuevo WannaCry.',
    },
    solarwinds: {
      name: 'SolarWinds',
      place: 'Austin, EE. UU.',
      summary:
        'Una actualización legítima manipulada abrió la puerta a redes de gobiernos y empresas.',
    },
    colonial: {
      name: 'Colonial Pipeline',
      place: 'Alpharetta, EE. UU.',
      summary:
        'Un ransomware obligó a detener un gran oleoducto de combustible en la costa este de EE. UU.',
    },
    log4shell: {
      name: 'Log4Shell',
      place: 'Hangzhou, China',
      summary: 'Un fallo en una librería de registro presente en infinidad de aplicaciones Java.',
    },
    iloveyou: {
      name: 'ILOVEYOU',
      place: 'Manila, Filipinas',
      summary:
        'Un correo con asunto «ILOVEYOU» infectó millones de ordenadores en pocas horas y obligó a apagar sistemas de correo en medio mundo.',
    },
    slammer: {
      name: 'SQL Slammer',
      place: 'Seúl, Corea del Sur',
      summary:
        'Un gusano diminuto se propagó por internet en minutos y saturó redes y afectó a cajeros automáticos y vuelos.',
    },
    estonia: {
      name: 'Ciberataques a Estonia',
      place: 'Tallin, Estonia',
      summary:
        'Tras una disputa política, webs del gobierno, bancos y medios estonios quedaron saturados durante semanas por ataques de denegación de servicio.',
    },
    aurora: {
      name: 'Operación Aurora',
      place: 'Mountain View, EE. UU.',
      summary:
        'Google y otras empresas sufrieron intrusiones dirigidas que buscaban propiedad intelectual y cuentas de activistas.',
    },
    shamoon: {
      name: 'Shamoon',
      place: 'Dahrán, Arabia Saudí',
      summary:
        'Un programa borró los datos de decenas de miles de ordenadores de la petrolera saudí Aramco.',
    },
    target: {
      name: 'Target',
      place: 'Minneapolis, EE. UU.',
      summary:
        'Los atacantes entraron en una gran cadena de tiendas con credenciales de un proveedor y se llevaron datos de millones de tarjetas.',
    },
    sony: {
      name: 'Sony Pictures',
      place: 'Culver City, EE. UU.',
      summary:
        'Un ataque destructivo y filtraciones masivas paralizaron a Sony Pictures; EE. UU. lo atribuyó a Corea del Norte.',
    },
    mtgox: {
      name: 'Mt. Gox',
      place: 'Tokio, Japón',
      summary:
        'La mayor casa de cambio de bitcoin del mundo quebró tras perder cientos de miles de bitcoin.',
    },
    ukrainegrid: {
      name: 'Red eléctrica de Ucrania',
      place: 'Ivano-Frankivsk, Ucrania',
      summary:
        'Uno de los primeros apagones causados por un ciberataque dejó sin luz a cientos de miles de clientes en Ucrania.',
    },
    bangladeshbank: {
      name: 'Banco de Bangladés',
      place: 'Daca, Bangladés',
      summary:
        'Los atacantes usaron la red SWIFT para ordenar transferencias fraudulentas del banco central y se llevaron unos 81 millones de dólares.',
    },
    pegasus: {
      name: 'Pegasus',
      place: 'Herzliya, Israel',
      summary:
        'Un programa espía comercial se instaló en teléfonos de periodistas y activistas, a veces sin que la víctima hiciera clic.',
    },
    triton: {
      name: 'Triton',
      place: 'Arabia Saudí',
      summary:
        'Los atacantes llegaron a los sistemas de seguridad de una planta petroquímica, diseñados para evitar explosiones.',
    },
    capitalone: {
      name: 'Capital One',
      place: 'McLean, EE. UU.',
      summary:
        'Una mala configuración en la nube permitió a alguien que había trabajado en un proveedor de nube llevarse datos de más de cien millones de personas.',
    },
    spectre: {
      name: 'Spectre y Meltdown',
      place: 'Graz, Austria',
      summary:
        'Dos fallos en el diseño de los procesadores afectaron a la mayoría de los ordenadores y móviles modernos.',
    },
    kaseya: {
      name: 'Kaseya',
      place: 'Miami, EE. UU.',
      summary:
        'Una vulnerabilidad en un software de gestión remota llevó el ransomware a empresas de muchos países a través de sus proveedores de TI.',
    },
    xz: {
      name: 'XZ Utils',
      place: 'San Francisco, EE. UU.',
      summary:
        'Una puerta trasera escondida en una librería de compresión de Linux se descubrió por casualidad a tiempo.',
    },
    ashleymadison: {
      name: 'Ashley Madison',
      place: 'Toronto, Canadá',
      summary:
        'La filtración pública de los datos de un sitio de citas para personas casadas expuso a millones de usuarios.',
    },
    ronin: {
      name: 'Ronin Network',
      place: 'Ciudad Ho Chi Minh, Vietnam',
      summary:
        'El robo de unos 600 millones de dólares en criptomonedas a la red de un videojuego.',
    },
    optus: {
      name: 'Optus',
      place: 'Sídney, Australia',
      summary:
        'Una operadora australiana sufrió una filtración que expuso datos personales de millones de clientes.',
    },
    conticostarica: {
      name: 'Conti y Costa Rica',
      place: 'San José, Costa Rica',
      summary:
        'Un ataque de ransomware paralizó organismos del Estado y llevó a declarar la emergencia nacional.',
    },
    changehealthcare: {
      name: 'Change Healthcare',
      place: 'Nashville, EE. UU.',
      summary:
        'Un ataque de ransomware a una gran procesadora de pagos sanitarios alteró farmacias y consultas en todo el país.',
    },
    bybit: {
      name: 'Bybit',
      place: 'Dubái, Emiratos Árabes Unidos',
      summary:
        'El mayor robo de criptomonedas conocido: una casa de cambio perdió unos 1.500 millones de dólares en ether.',
    },
  },
  notice: {
    title: 'Aviso educativo',
    conceptual:
      'Este proyecto explica los ataques a nivel conceptual: qué ocurrió, por qué funcionó y cómo se mitigó.',
    noExploits:
      'No contiene código de explotación ni instrucciones para reproducir ningún ataque. Las consolas y pantallas que aparecen son simulaciones.',
  },
  about: {
    title: 'Acerca de',
    intro:
      'Cyber Attack Chronicles cuenta los ciberataques que cambiaron la historia para que cualquiera entienda qué pasó y cómo protegerse.',
    legal:
      'Usa lo aprendido para defender. Acceder a sistemas ajenos sin permiso es delito en la mayoría de los países.',
    methodTitle: 'Cómo se elabora',
    method:
      'Cada caso enlaza sus fuentes. Lo que está discutido o sin confirmar se señala como tal, y las pantallas recreadas se identifican.',
    report: 'Si ves un error, avísalo en el repositorio.',
    issues: 'Abrir una incidencia en GitHub',
    privacyTitle: 'Privacidad',
    privacy:
      'Sin cuentas, sin cookies y sin analítica. Tu idioma y tus preferencias se guardan solo en tu navegador.',
    hosting:
      'La web está alojada en GitHub Pages, que puede registrar las visitas según su propia política.',
    accessTitle: 'Accesibilidad',
    access:
      'Se puede usar con teclado, respeta la opción de reducir movimiento y ofrece una lista de ataques como alternativa al mapa. El sonido empieza apagado.',
    creditsTitle: 'Créditos',
    map: 'Mapa: datos de Natural Earth a través de world-atlas.',
    fonts: 'Tipografías Instrument Serif, Geist y Geist Mono (SIL Open Font License).',
    demo: 'Ver la demostración del motor (historia inventada)',
  },
  design: {
    title: 'Sistema de diseño',
    intro: 'Los colores, tipografías y componentes que comparten todas las pantallas.',
    colors: 'Colores',
    typography: 'Tipografías',
    components: 'Componentes',
    colorNames: {
      bg: 'Fondo',
      surface: 'Superficie',
      text: 'Texto',
      muted: 'Texto secundario',
      accent: 'Acento principal',
      alt: 'Acento secundario',
      amber: 'Alerta',
      red: 'Infección',
      green: 'Defensa',
    },
    fonts: {
      display: 'Titulares',
      body: 'Texto corrido',
      mono: 'Datos y terminal',
      sample: 'Análisis del incidente 0123456789',
    },
    buttonPrimary: 'Acción principal',
    buttonGhost: 'Acción secundaria',
    buttonDisabled: 'No disponible',
    states: {
      healthy: 'Sano',
      scanned: 'Escaneado',
      vulnerable: 'Vulnerable',
      compromised: 'Comprometido',
      encrypted: 'Cifrado',
    },
    tooltipTrigger: 'Pasa el cursor o enfoca',
    tooltipText: 'Información breve y contextual.',
    openModal: 'Abrir ventana',
  },
};

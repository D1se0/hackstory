export const es = {
  meta: {
    title: 'Cyber Attack Chronicles — Los grandes ciberataques, paso a paso',
    description:
      'Web educativa e interactiva que explica los ciberataques más famosos de la historia como una cinemática sobre un mapa del mundo.',
    ogLocale: 'es_ES',
  },
  common: {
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
    map: 'Mapa',
    design: 'Sistema de diseño',
  },
  categories: {
    worm: 'Gusano',
    ransomware: 'Ransomware',
    sabotage: 'Sabotaje',
    botnet: 'Botnet',
    espionage: 'Espionaje',
    vulnerability: 'Vulnerabilidad',
  },
  intro: {
    label: 'Introducción',
    skip: 'Saltar intro',
    enter: 'Entrar al mapa',
    tagline: 'Los ataques que cambiaron la red',
    boot: {
      archive: 'Montando archivo histórico (simulación)',
      map: 'Trazando mapa de operaciones',
      cases: 'Indexando casos desde 1988',
      ready: 'Sistema listo. Bienvenido, analista.',
    },
  },
  hub: {
    title: 'Mapa de operaciones',
    mapLabel:
      'Mapa del mundo con los ataques. Arrastra para desplazarte y usa la rueda para acercar.',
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
    affectedNote: 'Víctimas destacadas, marcadas en rojo en el mapa. No es una lista completa.',
    sources: 'Fuentes',
    newTab: 'se abre en una pestaña nueva',
    watch: 'Ver cinemática',
    close: 'Cerrar ficha',
    locked: 'Este caso aún está en el archivo. Su cinemática llegará en una próxima entrega.',
    loading: 'Descifrando expediente…',
    error: 'No se pudo cargar la ficha.',
  },
  cinematic: {
    status: 'En producción',
    body: 'La cinemática de este caso está en producción. Pronto podrás reproducirla paso a paso.',
    back: 'Volver al mapa',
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
  },
  notice: {
    title: 'Aviso educativo',
    conceptual:
      'Este proyecto explica los ataques a nivel conceptual: qué ocurrió, por qué funcionó y cómo se mitigó.',
    noExploits:
      'No contiene código de explotación ni instrucciones para reproducir ningún ataque. Las terminales que aparezcan serán simulaciones ficticias.',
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
      cyan: 'Acento principal',
      magenta: 'Acento secundario',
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

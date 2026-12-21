/** Textos de la cinemática de Stuxnet. */
export const filmEs = {
  title: 'Stuxnet',
  subtitle: 'El primer ciberataque conocido que rompió máquinas',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas y los tiempos están comprimidos.',
  steps: {
    context: {
      title: 'Natanz, Irán',
      narration:
        'En Natanz, miles de centrifugadoras enriquecen uranio. El programa nuclear iraní preocupa a medio mundo.',
      heading: 'Una instalación en el punto de mira',
      body: 'Enriquecer uranio sirve para fabricar combustible de centrales y, llevado mucho más lejos, para armas. Irán defendía que su programa era civil; muchos países no se fiaban. Parar Natanz con bombas habría sido una guerra.',
      technical:
        'La planta usaba centrifugadoras IR-1, agrupadas en cascadas de 164 máquinas. Giran a decenas de miles de vueltas por minuto y son delicadas.',
      defense:
        'Las instalaciones críticas son un objetivo político. Su defensa debe contar con atacantes pacientes y con muchos recursos.',
    },
    airgap: {
      title: 'Aislada de internet',
      narration:
        'Los equipos que controlan las máquinas no están conectados a internet. Desde fuera no hay camino.',
      heading: 'El «hueco de aire»',
      body: 'Separar físicamente una red de internet se llama «air gap». Es una buena protección, pero no es absoluta: los programas y los datos tienen que entrar de alguna manera.',
      technical:
        'Las máquinas las gobiernan autómatas programables (PLC). Se programan desde ordenadores Windows con el software Step 7 de Siemens, que suelen ser portátiles de ingeniería.',
      defense:
        'Hay que saber por dónde entra cada cosa en la red aislada: memorias, portátiles, actualizaciones y visitas.',
    },
    usb: {
      title: 'La memoria USB',
      narration:
        'Alguien cruza el hueco con la infección encima: probablemente en una memoria USB o en el equipo de un contratista.',
      note: 'No se ha confirmado cómo entró. Es la explicación más aceptada, no un hecho probado.',
      heading: 'Saltar el hueco',
      body: 'Los investigadores creen que el ataque llegó a través de terceros con acceso a la planta. En 2024, el periódico neerlandés De Volkskrant informó de que un ingeniero reclutado por la inteligencia de su país habría ayudado a introducirlo.',
      technical:
        'Según una de las fuentes del periódico, llegó dentro de bombas de agua. Otros expertos lo ponen en duda. Symantec rastreó las infecciones hasta cinco organizaciones atacadas en 2009 y 2010.',
      defense:
        'Los proveedores y contratistas forman parte de tu red aunque no estén en ella. Sus equipos y memorias deben revisarse antes de conectarse.',
    },
    shortcut: {
      title: 'Basta con mirar',
      narration:
        'Al abrir la carpeta de la memoria, Windows intenta dibujar un icono. Ese gesto ya ejecuta el gusano.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'El fallo de los accesos directos',
      body: 'Nadie tenía que abrir ningún archivo. Un acceso directo preparado aprovechaba la forma en que Windows cargaba su icono para ejecutar código.',
      technical:
        'Es la vulnerabilidad CVE-2010-2568, corregida con el boletín MS10-046. La usaron las versiones de 2010; la primera conocida, de 2009, se apoyaba en la reproducción automática de memorias.',
      defense:
        'Desactivar la ejecución automática, permitir solo programas autorizados y mantener Windows actualizado reduce mucho este riesgo.',
    },
    disguise: {
      title: 'Con firma de confianza',
      narration:
        'Parte del gusano va firmada con certificados robados a dos fabricantes reales. Windows se fía.',
      heading: 'Certificados robados',
      body: 'Una firma digital dice «esto lo hizo esta empresa y nadie lo ha cambiado». Con las claves robadas, el malware parecía software legítimo. Además, escondía sus propios archivos.',
      technical:
        'Los controladores iban firmados con certificados de Realtek y, más tarde, de JMicron. Ambos se revocaron en julio de 2010.',
      defense:
        'Una firma válida no garantiza que algo sea bueno. Las claves de firma deben guardarse en dispositivos protegidos.',
    },
    spread: {
      title: 'Buscando el camino',
      narration:
        'Dentro, se propaga por impresoras, carpetas compartidas, proyectos de ingeniería y nuevas memorias USB.',
      heading: 'Cuatro días cero',
      body: 'Un «día cero» es un fallo que el fabricante todavía no conoce, así que no hay parche. Usar cuatro a la vez era algo nunca visto y señal de un atacante con muchos medios.',
      technical:
        'Además del fallo de los accesos directos, usaba uno de la cola de impresión (MS10-061), dos para ganar privilegios y otro antiguo ya corregido (MS08-067). Se actualizaba entre equipos de la misma red.',
      defense:
        'Segmentar la red y vigilar comportamientos extraños ayuda incluso contra fallos que nadie conoce.',
    },
    world: {
      title: 'Se escapa al mundo',
      narration:
        'El gusano acaba muy lejos de su objetivo: unos 100.000 equipos infectados, la mayoría en Irán.',
      note: 'Las líneas son ilustrativas: no muestran rutas reales. El contador es una animación.',
      heading: 'Daño colateral',
      body: 'Un programa que se copia solo es difícil de contener. Eso fue lo que permitió descubrirlo: aparecía en ordenadores que no tenían nada que ver con Natanz.',
      technical:
        'Symantec contó unos 100.000 equipos a 29 de septiembre de 2010: cerca del 60 % en Irán, un 18 % en Indonesia y un 10 % en India.',
    },
    target: {
      title: '¿Eres tú mi víctima?',
      narration:
        'En cada equipo hace preguntas muy precisas. Si la instalación no encaja, no sabotea nada.',
      note: 'Consola explicativa: resume las comprobaciones, no es código real.',
      heading: 'Un misil de precisión',
      body: 'Stuxnet solo activaba su carga ante una configuración muy concreta: el software de Siemens, ciertos autómatas y un tipo determinado de motores con velocidad regulable.',
      technical:
        'Buscaba variadores de frecuencia de dos fabricantes, Vacon (Finlandia) y Fararo Paya (Teherán), girando en un rango muy específico. Esperaba y observaba durante días antes de actuar.',
      defense:
        'Que un atacante conozca tan bien una planta implica reconocimiento previo. Los planos y configuraciones son información sensible.',
    },
    plc: {
      title: 'Dentro del autómata',
      narration:
        'Al dar con el objetivo, cambia las instrucciones del autómata y esconde el cambio a los ingenieros.',
      heading: 'El primer rootkit de PLC',
      body: 'El autómata es quien de verdad mueve válvulas y motores. Si un ingeniero pedía ver su programa, el equipo infectado le enseñaba la versión original.',
      technical:
        'Stuxnet sustituía la biblioteca con la que Step 7 habla con el PLC, de modo que podía filtrar lo que se leía y se escribía.',
      defense:
        'Conviene comparar el programa real del autómata con una copia de referencia desde un equipo independiente y de confianza.',
    },
    overpressure: {
      title: 'Primer sabotaje: la presión',
      narration:
        'Una versión temprana graba lecturas normales y las repite en la pantalla mientras sube la presión real.',
      note: 'Versión temprana del ataque. Valores relativos (100 = normal) y tiempos comprimidos.',
      heading: 'Una película de normalidad',
      body: 'El autómata grababa lo que medían los sensores y lo repetía en bucle. En la sala de control todo parecía correcto, y las alarmas tampoco saltaban, mientras las válvulas se cerraban y la presión crecía.',
      technical:
        'Según Langner, se grababan 21 segundos de señales. El objetivo no parecía destruir de golpe las máquinas, sino desgastarlas sin levantar sospechas.',
      defense:
        'Medir lo crítico con un segundo sistema independiente permite descubrir que la pantalla principal miente.',
    },
    speed: {
      title: 'Segundo sabotaje: la velocidad',
      narration:
        'La versión de 2009 acelera las centrifugadoras muy por encima de lo normal y, semanas después, casi las detiene.',
      note: 'Este segundo ataque no falseaba las lecturas, aunque a menudo se cuente así. Tiempos muy comprimidos.',
      heading: 'Acelerar y frenar',
      body: 'Cambiar bruscamente la velocidad somete a los rotores a vibraciones y esfuerzos que pueden romperlos. Lo hacía muy de vez en cuando, para que las averías parecieran mala suerte.',
      technical:
        'La frecuencia de los motores pasaba de 1.064 a 1.410 Hz durante unos 15 minutos. Unos 27 días después bajaba a 2 Hz y volvía a subir.',
      defense:
        'Los límites físicos de seguridad deben estar en el propio equipo, fuera del alcance del software que lo controla.',
    },
    damage: {
      title: '¿Cuánto daño hizo?',
      narration:
        'Entre finales de 2009 y principios de 2010, Irán retira unas mil centrifugadoras. La causa encaja con Stuxnet.',
      note: 'Es una estimación basada en inspecciones, no una cifra confirmada.',
      heading: 'Una cifra con asteriscos',
      body: 'El instituto ISIS, a partir de datos del organismo de la ONU para la energía atómica, planteó que Stuxnet podría explicar esa sustitución. Sus autores avisaron de que quedaban preguntas abiertas.',
      technical:
        'Eran unas 1.000 máquinas IR-1 de unas 9.000 instaladas. También se han señalado otras causas posibles, como los fallos propios de ese modelo.',
    },
    discovery: {
      title: 'Descubierto',
      narration:
        'En junio de 2010 una pequeña empresa bielorrusa da la alarma. Meses después se entiende para qué servía.',
      heading: 'De virus raro a arma',
      body: 'Al principio parecía un gusano más con un truco nuevo. El análisis de varios equipos de investigadores reveló que su objetivo eran sistemas industriales.',
      technical:
        'La muestra conocida más antigua del gusano es de junio de 2009. VirusBlokAda informó el 17 de junio de 2010 y Microsoft publicó la corrección de los accesos directos el 2 de agosto.',
      defense:
        'Compartir muestras e indicadores entre empresas y organismos permitió entenderlo y protegerse.',
    },
    attribution: {
      title: '¿Quién fue?',
      narration:
        'La prensa lo atribuye a Estados Unidos e Israel. Ningún gobierno lo ha reconocido oficialmente.',
      note: 'Atribución según investigaciones periodísticas; no hay reconocimiento oficial.',
      heading: 'Operación Olympic Games',
      body: 'En 2012, el New York Times informó, con fuentes anónimas, de que era parte de un programa secreto iniciado con George W. Bush y acelerado con Barack Obama, en colaboración con Israel.',
      technical:
        'Las pruebas técnicas muestran un equipo grande y muy bien informado, pero por sí solas no identifican a un país.',
    },
    defense: {
      title: 'Qué aprendimos',
      narration:
        'El aislamiento no basta. Hace falta controlar lo que entra, vigilar los autómatas y medir por dos vías.',
      heading: 'Defensa en profundidad',
      body: 'Ninguna medida por sí sola habría garantizado nada. Varias capas juntas hacen que un ataque así sea mucho más difícil de ejecutar y más fácil de detectar.',
      technical:
        'Hoy existen guías específicas para la tecnología industrial, como la NIST SP 800-82.',
      defense:
        'Empieza por un inventario: no se puede proteger un autómata que no sabes que tienes.',
    },
  },
  places: {
    natanz: 'Natanz',
    tehran: 'Teherán',
    vienna: 'Viena (inspectores de la ONU)',
    iran: 'Irán',
    indonesia: 'Indonesia',
    india: 'India',
    azerbaijan: 'Azerbaiyán',
    pakistan: 'Pakistán',
  },
  nodes: {
    realtek: 'Firma de Realtek',
    jmicron: 'Firma de JMicron',
    driver: 'Controlador falso',
    windows: 'Windows',
    usa: 'EE. UU. (según prensa)',
    israel: 'Israel (según prensa)',
    weapon: 'Stuxnet',
    natanz: 'Natanz',
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    plug: 'Alguien conecta una memoria USB',
    browse: 'Abre la carpeta para ver qué hay',
    icon: 'Windows lee un acceso directo para dibujar su icono…',
    flaw: 'Fallo: al dibujar el icono se ejecuta código',
    run: 'El gusano ya está dentro',
    noclick: 'Nadie ha abierto ningún archivo',
    siemens: '¿Hay software industrial de Siemens?',
    controller: '¿Controla el tipo de autómata que busco?',
    drives: '¿Están conectados esos motores concretos?',
    no: 'Si no encaja: no sabotear y seguir copiándose',
    yes: 'Encaja: objetivo encontrado',
  },
  progress: {
    match: 'Comparando la instalación',
  },
  counters: {
    hosts: 'equipos infectados',
    replaced: 'centrifugadoras (estimación)',
  },
  control: {
    real: 'Lo que pasa en la sala de máquinas',
    screen: 'Lo que ve el operador',
    live: 'Lecturas en directo',
    looping: 'Grabación repetida en bucle',
    pressure: {
      label: 'Presión (100 = normal)',
      unit: '%',
    },
    speed: {
      label: 'Frecuencia de los motores',
      unit: 'Hz',
    },
  },
  milestones: {
    sample: 'Muestra más antigua conocida',
    found: 'VirusBlokAda da la alarma',
    advisory: 'Aviso de Microsoft y primer certificado revocado',
    patch: 'Parche MS10-046',
    analysis: 'Symantec publica su análisis',
  },
  measures: {
    removable: 'Controlar memorias y portátiles',
    allowlist: 'Solo programas autorizados',
    contractors: 'Exigir seguridad a los proveedores',
    integrity: 'Verificar el programa de los autómatas',
    sensors: 'Sensores y alarmas independientes',
    segmentation: 'Separar y vigilar las redes',
  },
  ending: {
    stats: {
      zerodays: {
        value: '{{n, number}}',
        label: 'vulnerabilidades de día cero',
      },
      hosts: {
        value: '~{{n, number}}',
        label: 'equipos infectados',
      },
      iran: {
        value: '~{{n, number}} %',
        label: 'de ellos, en Irán',
      },
      centrifuges: {
        value: '~{{n, number}}',
        label: 'centrifugadoras sustituidas (estimación)',
      },
    },
    lessons: {
      physical: 'Un programa puede romper máquinas reales.',
      airgap: 'Estar desconectado de internet no es estar a salvo.',
      trust: 'Firmas, pantallas y proveedores de confianza también pueden engañar.',
      escape: 'Un arma digital se escapa, se analiza y otros aprenden de ella.',
    },
    protections: {
      removable: 'Limita y revisa las memorias USB y los equipos externos.',
      inventory: 'Haz inventario de autómatas, versiones y conexiones.',
      allowlist: 'Permite ejecutar solo lo autorizado en los equipos de control.',
      integrity: 'Compara periódicamente la lógica de los autómatas con la de referencia.',
      sensors: 'Mantén protecciones y mediciones que el software de control no pueda tocar.',
      suppliers: 'Acuerda y comprueba la seguridad de contratistas y proveedores.',
    },
  },
  flow: {
    web: {
      name: 'Internet',
      desc: 'Sin camino directo hasta la planta.',
    },
    engineering: {
      name: 'Ordenadores de ingeniería',
      desc: 'Windows con el software Step 7 de Siemens, a menudo portátiles.',
    },
    plcs: {
      name: 'Autómatas (PLC)',
      desc: 'Se programan desde esos equipos.',
    },
    machines: {
      name: 'Las máquinas',
      desc: 'Los autómatas mueven válvulas y motores.',
    },
  },
  docs: {
    third: {
      title: 'Lo más aceptado',
      stamp: 'Hipótesis',
      l1: 'Llegó a través de terceros con acceso a la planta.',
      l2: 'Symantec rastreó las infecciones hasta cinco organizaciones.',
      l3: 'No se ha confirmado cómo entró.',
    },
    dutch: {
      title: 'Otra versión',
      stamp: 'No confirmado',
      l1: 'De Volkskrant (2024): un ingeniero reclutado por la inteligencia neerlandesa.',
      l2: 'Según una fuente anónima, habría ayudado a introducirlo.',
      l3: 'Otros expertos lo ponen en duda.',
    },
  },
  cards: {
    zerodays: {
      kicker: 'Fallos que el fabricante no conocía',
      main: '4',
      caption:
        'Usar cuatro «días cero» a la vez era algo nunca visto y señal de un atacante con muchos medios (el recuento se discute).',
    },
  },
  layers: {
    engineer: {
      name: 'El ingeniero',
      desc: 'Pide ver el programa del autómata.',
    },
    library: {
      name: 'La biblioteca sustituida',
      desc: 'Filtra lo que se lee y se escribe: enseña la versión original.',
    },
    controller: {
      name: 'El autómata',
      desc: 'Ejecuta el programa modificado.',
    },
  },
};

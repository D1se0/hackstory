/** Textos de la versión extendida de ILOVEYOU. */
export const filmEs = {
  title: 'ILOVEYOU, a fondo',
  subtitle: 'La historia completa del gusano que llegó con una declaración de amor',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: las cifras de CERT/CC y del GAO miden cosas distintas y se indican como tales. El sospechoso nunca fue condenado y no se nombra. Las imágenes son esquemas; no hay código del gusano.',
  steps: {
    may: {
      title: '4 de mayo de 2000',
      narration:
        'Cuatro de mayo de dos mil. Una mañana cualquiera de trabajo. Millones de personas abren su correo y encuentran un mensaje de alguien que conocen, con un asunto que dice «ILOVEYOU». En cuestión de horas, el correo de empresas y gobiernos de medio mundo se colapsa. Esta es la historia del gusano que llegó con una declaración de amor.',
      heading: 'Una declaración inesperada',
      body: 'Nadie esperaba que un mensaje de afecto fuera un ataque. Ahí estaba su fuerza.',
    },
    mail: {
      title: 'El correo, en el año 2000',
      narration:
        'En el año dos mil el correo electrónico ya era la herramienta de trabajo de millones de personas, y se confiaba en quien lo enviaba. Recibir un correo de un compañero o un amigo era normal y no despertaba sospechas. Esa confianza fue lo que el gusano aprovechó.',
      note: 'Esquema ilustrativo.',
      heading: 'Un mensaje de alguien conocido',
      body: 'Un buzón lleno de remitentes familiares es el lugar más cómodo para un engaño.',
      technical:
        'El GAO lo describe como un mensaje que suele venir «de alguien que el destinatario conoce».',
      defense: 'Que el remitente sea conocido no garantiza que el mensaje lo haya escrito él.',
    },
    bait: {
      title: 'Un asunto irresistible',
      narration:
        'El mensaje decía «ILOVEYOU», traía un archivo adjunto que parecía un simple texto y venía de alguien de confianza. Mucha gente lo abrió. Una declaración de amor de un conocido despierta curiosidad, no alarma. El adjunto parecía inofensivo, pero no lo era.',
      note: 'Consola explicativa; no es el contenido literal del mensaje.',
      heading: 'Curiosidad y confianza',
      body: 'Los mejores engaños no asustan: tientan.',
      technical:
        'CERT/CC lo describe como un programa malicioso en VBScript que se propagaba por correo adjunto. Parecía un archivo de texto.',
      defense: 'Desconfía de los adjuntos inesperados, aunque los envíe alguien conocido.',
    },
    attachment: {
      title: 'Abrir el adjunto',
      narration:
        'Al abrir el adjunto, no se mostraba una carta: se ejecutaba un programa en el ordenador de quien lo abría. Para el usuario, el archivo parecía un documento. Para el sistema, era un programa y se ejecutaba como tal. Afectaba a Windows con el Windows Scripting Host activado.',
      note: 'Esquema ilustrativo: no se muestra ningún código.',
      heading: 'Un archivo que era un programa',
      body: 'La distancia entre lo que parece un archivo y lo que es explica buena parte de los engaños.',
      technical:
        'Afectaba a sistemas Windows con el Windows Scripting Host activado. CERT/CC pedía desactivarlo y no ejecutar scripts recibidos por correo.',
      defense: 'Limita lo que el sistema ejecuta por su cuenta al abrir un mensaje o un adjunto.',
    },
    spread: {
      title: 'A todos tus contactos',
      narration:
        'El gusano se enviaba a sí mismo a todas las direcciones de todas las libretas de contactos del ordenador infectado. Cada ordenador infectado enviaba el gusano a los contactos de su dueño, que a su vez lo enviaban a los suyos. Cada víctima era un nuevo emisor.',
      note: 'Esquema ilustrativo. Según CERT/CC y el GAO.',
      heading: 'Cada víctima, un nuevo emisor',
      body: 'La confianza entre contactos hizo de canal: cada conocido era un puente hacia otros conocidos.',
      technical:
        'El GAO explica que se enviaba a «todas las entradas de todas las libretas de direcciones» del destinatario.',
      defense: 'Una libreta de contactos grande multiplica el alcance de cualquier infección.',
    },
    melissa: {
      title: 'Cincuenta frente a todos',
      narration:
        'Hubo un antecedente: Melissa, un gusano de un año antes. La diferencia clave estaba en el alcance. Melissa se enviaba solo a las primeras cincuenta direcciones de la libreta; este, a todas. Y además llegó en plena semana laboral, lo que lo hizo correr más rápido que su predecesor.',
      heading: 'De cincuenta a todas',
      body: 'Un cambio pequeño en el diseño multiplicó el efecto.',
      technical:
        'Según el GAO, su predecesor, Melissa, solo lo hacía a las primeras 50 direcciones. Este corrió más porque llegó en plena semana laboral.',
    },
    grid: {
      title: 'Una ola de correo',
      narration:
        'En una organización, el resultado se ve rápido. Un equipo infectado envía a toda su libreta; cada receptor que abre el adjunto hace lo mismo. En horas, la mayoría de los equipos están afectados. Es el efecto de las cadenas, aplicado al correo.',
      note: 'Esquema ilustrativo: cada celda representa un equipo.',
      heading: 'Una cadena que se acelera',
      body: 'El crecimiento depende de cuántos contactos tiene cada persona, no de la potencia del ataque.',
      defense: 'Detecta picos anómalos de correo saliente y entrante.',
    },
    damage: {
      title: 'Más que un correo',
      narration:
        'Además del correo, se copiaba por carpetas compartidas, chats y foros, y estropeaba archivos de imágenes, vídeo y música. No solo se propagaba: dañaba archivos del usuario, y la cantidad de mensajes llegó a saturar servidores de correo en muchas organizaciones.',
      note: 'Consola explicativa, según CERT/CC y el GAO.',
      heading: 'Daño en archivos y saturación de redes',
      body: 'Dos daños distintos: el de los archivos, que se pierde, y el de la saturación, que paraliza.',
      technical:
        'CERT/CC cita correo, recursos compartidos de Windows, IRC y USENET. El GAO indica que sobrescribía archivos de imagen, vídeo y música.',
      defense: 'Las copias de seguridad permiten recuperar archivos dañados.',
    },
    hours: {
      title: 'Cuestión de horas',
      narration:
        'El cuatro de mayo, a media tarde, CERT/CC ya contaba más de trescientos mil sistemas afectados. Al caer la tarde, el GAO hablaba de más de cuatrocientos veinte mil equipos. Las dos cifras miden cosas algo distintas, pero señalan lo mismo: en un solo día de trabajo había llegado a medio mundo.',
      note: 'Cifras de CERT/CC (14:00, hora del este) y del GAO (18:00); miden cosas algo distintas. La curva es ilustrativa.',
      heading: 'Una epidemia de un día',
      body: 'Un gusano que se envía a toda la libreta de contactos crece muy deprisa.',
      technical:
        'CERT/CC: más de 250 sitios y más de 300.000 sistemas a las 14:00 del 4-V-2000. GAO: más de 400 informes directos y más de 420.000 equipos conectados a internet a las 18:00.',
      defense: 'Cuanto antes se detecte, menos tiempo tiene para crecer.',
    },
    federal: {
      title: 'También en el gobierno',
      narration:
        'Llegó a la mayoría de las agencias federales de Estados Unidos. Hubo que apagar el correo, y algunos organismos recibieron millones de mensajes. Para frenarlo, muchos tuvieron que apagar el correo un tiempo, con lo que el trabajo se complicó mucho.',
      note: 'Según el GAO; las cifras de agencias son «según informes».',
      heading: 'Correo apagado, trabajo parado',
      body: 'A veces, la única forma de contener un fallo es quitarse una herramienta esencial.',
      technical:
        'El GAO señala que al menos 14 agencias federales fueron afectadas, según informes. El Departamento de Salud recibió unos 3 millones de mensajes y la Administración de Salud de Veteranos, 7 millones hasta el 10 de mayo.',
      defense: 'Ten un medio alternativo de comunicación para cuando el correo deje de funcionar.',
    },
    alert: {
      title: 'Un aviso que llegó tarde',
      narration:
        'El centro de alertas del gobierno supo del gusano de madrugada, a las cinco cuarenta y cinco, pero su aviso público llegó a las once, horas después de que muchas agencias ya estuvieran afectadas. De veinte agencias consultadas por el GAO, solo dos lo supieron primero por el centro federal de respuesta.',
      note: 'Esquema ilustrativo. Cifras del GAO.',
      heading: 'Una alerta que no corrió lo bastante',
      body: 'La mayoría de las agencias se enteraron por otros medios. El GAO recomendó mejorar la forma de avisar y de coordinarse.',
      technical: 'El NIPC lo supo a las 5:45 y publicó el aviso a las 11:00 del 4-V.',
      defense: 'Define cómo te llegarán los avisos y quién actúa sobre ellos.',
    },
    cost: {
      title: '¿Cuánto costó?',
      narration:
        'Las primeras estimaciones iban de cien millones a más de diez mil millones de dólares. El propio GAO decía no tener base para dar una cifra. Contar el coste de un día de trabajo perdido en millones de empresas es casi imposible. Pero advirtió de que el siguiente virus podría propagarse más rápido y hacer más daño.',
      note: 'GAO (18-V-2000); la cifra de 8.700 millones es de analistas citados por Computerworld.',
      heading: 'Una cifra que nadie pudo fijar',
      body: 'Las cifras que circulan son estimaciones muy dispares.',
      technical:
        'El GAO habló de entre 100 millones y más de 10.000 millones de dólares y precisó que el daño en sistemas fue relativamente limitado.',
      defense: 'Cuando oigas una cifra de daños, mira quién la calcula y con qué método.',
    },
    trace: {
      title: 'Buscando al autor',
      narration:
        'Se podía rastrear el ordenador desde el que se lanzó, pero no a la persona. Una investigación en Manila señaló a un estudiante como sospechoso. Las pistas llevaron a un domicilio, pero la policía no encontró un ordenador ni un módem. Atribuir un ataque a una persona exige pruebas más sólidas que una dirección.',
      note: 'El sospechoso nunca fue condenado, así que no se le nombra. Fuentes: GAO, AP/CBS y Computerworld.',
      heading: 'De una máquina a una persona',
      body: 'Una dirección apunta a un equipo; un equipo, a una casa; una casa, a varias personas. Cada salto necesita pruebas.',
      technical:
        'El GAO advirtió de que solo se puede rastrear el equipo, no al programador. La policía filipina registró un piso el 8-V y detuvo a una segunda persona, liberada al día siguiente.',
      defense: 'Atribuir un ataque a una persona exige pruebas más sólidas que una dirección.',
    },
    suspect: {
      title: 'Lo que se dijo y lo que no',
      narration:
        'El principal sospechoso, un exalumno de una escuela de informática, dijo que quizá lo soltó por accidente, pero no dijo si era el autor. La policía registró un domicilio y no encontró un ordenador ni un módem. Un sospechoso no es un culpable, y por eso aquí no se le nombra: nunca fue condenado.',
      note: 'Fuentes: GAO, AP/CBS y Computerworld. Sin nombrar al sospechoso.',
      heading: 'Sospechar no es probar',
      body: 'La presunción de inocencia obliga a contar estos casos con cuidado, incluso años después.',
      technical:
        'El principal sospechoso dijo que quizá lo soltó por accidente, pero no dijo si era el autor.',
    },
    timeline: {
      title: 'Del brote al archivo del caso',
      narration:
        'Entre el brote de mayo y el archivo del caso en agosto pasaron menos de cuatro meses, con audiencias en el Congreso de por medio. El Congreso de Estados Unidos celebró audiencias a los pocos días, y la justicia filipina archivó el caso el veintiuno de agosto.',
      note: 'Fechas del GAO, CERT/CC, AP/CBS y Computerworld.',
      heading: 'Cronología',
      body: 'Una investigación seria sobre un incidente deja lecciones públicas.',
      technical:
        'Brote el 4-V-2000; registro el 8-V; audiencia en la Cámara el 10-V (Rhodes, GAO); audiencia en el Senado el 18-V (Brock, GAO); cargos el 29-VI; cargos retirados el 21-VIII.',
      defense: 'Documenta tus incidentes: las lecciones valen cuando se comparten.',
    },
    law: {
      title: 'Sin ley para castigarlo',
      narration:
        'Acusaron al sospechoso de robo, pero en agosto se retiraron los cargos: no había pruebas suficientes, y el delito informático no estaba cubierto. Filipinas no tenía una ley específica sobre delitos informáticos cuando ocurrió. La nueva ley llegó en junio, pero no se podía aplicar a hechos anteriores.',
      note: 'Según AP/CBS y Computerworld. Consola explicativa.',
      heading: 'Un vacío legal',
      body: 'El derecho suele ir un paso por detrás de la tecnología. Este fue un ejemplo claro.',
      technical:
        'El 29-VI se le acusó de robo, bajo una norma sobre fraude con tarjetas, con una pena máxima de 20 años. El 21-VIII se retiraron los cargos por falta de pruebas y porque no se referían específicamente a un delito informático.',
      defense: 'Las leyes tienen que ir al paso de la tecnología; si no, hay ataques impunes.',
    },
    lessons: {
      title: 'Una pausa antes de abrir',
      narration:
        'La lección más simple es la más difícil de aplicar: detenerse un segundo antes de abrir un adjunto que nadie esperaba. Ante un mensaje inesperado, aunque sea de alguien conocido, confirma por otra vía que lo envió él antes de abrir nada. El GAO recomendó enseñar a los usuarios que los adjuntos no siempre son lo que parecen.',
      note: 'Esquema ilustrativo.',
      heading: 'Un segundo de duda',
      body: 'Dudar a tiempo cuesta un segundo. No hacerlo, mucho más.',
      technical:
        'CERT/CC aconsejó no abrir adjuntos de origen desconocido ni ejecutar scripts recibidos por correo.',
      defense: 'Confirma por otro canal los adjuntos inesperados.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Cautela con los adjuntos, antivirus al día, menos ejecución automática, detección de picos de correo, comunicación alternativa y formación. Ninguna medida basta por sí sola. La suma de formación, herramientas y plan de respuesta es lo que frena un gusano.',
      heading: 'Lo básico, bien hecho',
      body: 'Veinticinco años después, el engaño cambia de forma, pero los hábitos que protegen son casi los mismos.',
      technical:
        'El GAO pedía antivirus actualizado, detección de intrusiones (por ejemplo, alertar si de pronto llegan cien correos iguales) y vías de comunicación alternativas.',
      defense: 'Revisa hoy qué ejecuta tu equipo por su cuenta al abrir un correo.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    from: 'Llega un mensaje de alguien conocido',
    subject: 'Asunto: «ILOVEYOU»',
    attached: 'Adjunto: parece un archivo de texto',
    open: 'El usuario lo abre',
    mailall: 'Se envía a todos los contactos de todas las libretas',
    channels: 'También por carpetas compartidas, IRC y USENET',
    files: 'Sobrescribe archivos de imagen, vídeo y música',
    workweek: 'Llega en plena semana laboral: más rápido que Melissa',
    mostagencies: 'Afecta a la mayoría de las agencias federales',
    fourteen: 'Al menos 14 agencias, según informes',
    messages: 'Un organismo: 7 millones de mensajes en seis días',
    offline: 'Se apaga el correo para frenarlo',
    range: 'Estimación inicial: de 100 millones a más de 10.000 millones de dólares',
    nobasis: 'El GAO: no hay base para dar una cifra global',
    limited: 'Daño en sistemas relativamente limitado',
    next: 'Advertencia: el próximo virus podría correr más y hacer más daño',
    theft: '29 de junio: acusación de robo (ley de fraude con tarjetas)',
    dropped: '21 de agosto: se retiran los cargos',
    nolaw: 'Filipinas no tenía una ley específica de delitos informáticos',
    retro: 'La nueva ley de junio no podía aplicarse a hechos anteriores',
  },
  milestones: {
    outbreak: '4 de mayo: el brote',
    raid: '8 de mayo: registro en Manila',
    senate: '18 de mayo: audiencia en el Senado (GAO)',
    charged: '29 de junio: cargos por robo',
    dropped: '21 de agosto: se retiran los cargos',
  },
  measures: {
    attachments: 'Cautela con los adjuntos',
    antivirus: 'Antivirus al día',
    scripts: 'Limitar lo que se ejecuta solo',
    detect: 'Detectar picos de correo',
    offline: 'Comunicación alternativa',
    training: 'Formar a los usuarios',
  },
  grid: {
    wave: {
      title: 'Equipos de una organización (esquema ilustrativo)',
      ok: 'Sin afectar',
      infected: 'Con el gusano',
    },
  },
  inbox: {
    title: 'Tu bandeja, año 2000 (esquema ilustrativo)',
    friend: {
      from: 'Una amiga',
      subject: 'Mira lo que te mando',
      preview: 'Un mensaje de alguien que conoces.',
    },
    colleague: {
      from: 'Un compañero de trabajo',
      subject: 'Fwd: reunión del jueves',
      preview: 'Nada que haga sospechar.',
    },
    boss: {
      from: 'Tu jefe',
      subject: 'Presupuesto',
      preview: 'Se confiaba en quien lo enviaba.',
    },
  },
  layers: {
    pauseit: {
      name: 'Pausa',
      desc: 'Confirmar por otra vía lo inesperado.',
    },
    toolsit: {
      name: 'Herramientas',
      desc: 'Antivirus y menos ejecución automática.',
    },
    detectit: {
      name: 'Detección',
      desc: 'Alertar ante picos de correo.',
    },
    altchannel: {
      name: 'Plan alternativo',
      desc: 'Comunicarse cuando el correo cae.',
    },
  },
  flow: {
    infectedpc: {
      name: 'Equipo infectado',
      desc: 'Abre el adjunto, ejecuta el programa.',
    },
    addressbook: {
      name: 'Libreta de contactos',
      desc: 'Todas las entradas de todas las libretas.',
    },
    contacts: {
      name: 'Contactos',
      desc: 'Reciben un mensaje de alguien que conocen.',
    },
    newhosts: {
      name: 'Nuevos equipos',
      desc: 'Cada víctima es un nuevo emisor.',
    },
    originpc: {
      name: 'Equipo de origen',
      desc: 'Se puede rastrear la máquina.',
    },
    manila: {
      name: 'Un domicilio en Manila',
      desc: 'Registrado el 8 de mayo; sin ordenador ni módem.',
    },
    nobody: {
      name: 'Autor sin determinar',
      desc: 'Ninguna condena.',
    },
  },
  docs: {
    seems: {
      title: 'Lo que parecía',
      stamp: 'Para el usuario',
      l1: 'Un documento de texto.',
      l2: 'Una «carta de amor» adjunta.',
    },
    is: {
      title: 'Lo que era',
      stamp: 'Para el sistema',
      l1: 'Un programa, y se ejecutaba como tal.',
      l2: 'Afectaba a Windows con el Windows Scripting Host activado.',
      l3: 'CERT/CC pedía desactivarlo y no ejecutar scripts recibidos por correo.',
    },
    nipc: {
      title: 'El centro de alertas',
      stamp: 'GAO',
      l1: 'Supo del gusano a las 5:45.',
      l2: 'Publicó el aviso a las 11:00 del 4 de mayo.',
      l3: 'Muchas agencias ya estaban afectadas.',
    },
    survey: {
      title: 'La encuesta',
      stamp: 'GAO',
      l1: 'Se consultó a 20 agencias.',
      l2: 'Solo dos lo supieron primero por el centro federal de respuesta.',
      l3: 'El GAO recomendó mejorar el aviso y la coordinación.',
    },
    raid: {
      title: 'El registro',
      stamp: '8 de mayo',
      l1: 'La policía filipina registró un piso.',
      l2: 'No encontró un ordenador ni un módem.',
      l3: 'Una segunda persona fue detenida y liberada al día siguiente.',
    },
    words: {
      title: 'Las palabras del sospechoso',
      stamp: 'Sin condena',
      l1: 'Dijo que quizá lo soltó por accidente.',
      l2: 'No dijo si era el autor.',
      l3: 'Nunca fue condenado: por eso no se le nombra.',
    },
  },
  cards: {
    may: {
      kicker: 'Jueves',
      main: '4 de mayo de 2000',
      caption: 'Millones de personas abren un correo de alguien que conocen.',
    },
    melissa: {
      kicker: 'Melissa, un año antes',
      main: '50',
      caption: 'Solo se enviaba a las primeras 50 direcciones de la libreta. ILOVEYOU, a todas.',
    },
  },
  charts: {
    day: {
      title: 'Sistemas afectados el 4 de mayo de 2000 (curva ilustrativa)',
      from: 'Mañana',
      to: 'Tarde',
      cert: '14:00 · más de 300.000 sistemas (CERT/CC)',
      gao: '18:00 · más de 420.000 equipos (GAO)',
    },
  },
  ending: {
    stats: {
      hosts: {
        value: '>{{n, number}}',
        label: 'equipos conectados a internet (GAO, 4 de mayo)',
      },
      reports: {
        value: '>{{n, number}}',
        label: 'informes directos a CERT/CC el primer día',
      },
      agencies: {
        value: '≥{{n, number}}',
        label: 'agencias federales, según informes (GAO)',
      },
      messages: {
        value: '{{n, number}}',
        label: 'mensajes recibidos por un solo organismo (hasta el 10 de mayo)',
      },
    },
    lessons: {
      known: 'Un remitente conocido no garantiza un mensaje inocuo.',
      looks: 'Un adjunto no siempre es lo que parece.',
      slow: 'El aviso público llegó cuando muchos ya estaban afectados.',
      law: 'Sin una ley adecuada, el caso se quedó sin condena.',
    },
    protections: {
      attachments: 'Desconfía de los adjuntos inesperados.',
      antivirus: 'Mantén el antivirus actualizado.',
      scripts: 'Limita lo que se ejecuta automáticamente.',
      detect: 'Alerta si llegan muchos correos iguales de golpe.',
      offline: 'Ten una vía alternativa si el correo cae.',
      training: 'Forma a los usuarios para que dudar sea un hábito.',
    },
  },
};

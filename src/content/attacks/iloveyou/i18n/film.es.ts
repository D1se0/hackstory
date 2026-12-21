/** Textos de la cinemática de ILOVEYOU. */
export const filmEs = {
  title: 'ILOVEYOU',
  subtitle: 'El gusano que llegó con una declaración de amor',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y no se muestra ningún código del gusano.',
  steps: {
    mail: {
      title: 'El correo, en el año 2000',
      narration:
        'En el año 2000 el correo electrónico ya era la herramienta de trabajo de millones de personas, y se confiaba en quien lo enviaba.',
      note: 'Esquema ilustrativo.',
      heading: 'Un mensaje de alguien conocido',
      body: 'Recibir un correo de un compañero o un amigo era normal y no despertaba sospechas. Esa confianza fue lo que el gusano aprovechó.',
      technical:
        'El GAO lo describe como un mensaje que suele venir «de alguien que el destinatario conoce».',
      defense: 'Que el remitente sea conocido no garantiza que el mensaje lo haya escrito él.',
    },
    bait: {
      title: 'Un asunto irresistible',
      narration:
        'El mensaje decía «ILOVEYOU», traía un archivo adjunto que parecía un simple texto y venía de alguien de confianza. Mucha gente lo abrió.',
      note: 'Consola explicativa; no es el contenido literal del mensaje.',
      heading: 'Curiosidad y confianza',
      body: 'Una declaración de amor de un conocido despierta curiosidad, no alarma. El adjunto parecía inofensivo, pero no lo era.',
      technical:
        'CERT/CC lo describe como un programa malicioso en VBScript que se propagaba por correo adjunto. Parecía un archivo de texto.',
      defense: 'Desconfía de los adjuntos inesperados, aunque los envíe alguien conocido.',
    },
    attachment: {
      title: 'Abrir el adjunto',
      narration:
        'Al abrir el adjunto, no se mostraba una carta: se ejecutaba un programa en el ordenador de quien lo abría.',
      note: 'Esquema ilustrativo: no se muestra ningún código.',
      heading: 'Un archivo que era un programa',
      body: 'Para el usuario, el archivo parecía un documento. Para el sistema, era un programa y se ejecutaba como tal.',
      technical:
        'Afectaba a sistemas Windows con el Windows Scripting Host activado. CERT/CC pedía desactivarlo y no ejecutar scripts recibidos por correo.',
      defense: 'Limita lo que el sistema ejecuta por su cuenta al abrir un mensaje o un adjunto.',
    },
    spread: {
      title: 'A todos tus contactos',
      narration:
        'El gusano se enviaba a sí mismo a todas las direcciones de todas las libretas de contactos del ordenador infectado.',
      note: 'Esquema ilustrativo. Según CERT/CC y el GAO.',
      heading: 'Cada víctima, un nuevo emisor',
      body: 'Cada ordenador infectado enviaba el gusano a los contactos de su dueño, que a su vez lo enviaban a los suyos.',
      technical:
        'El GAO explica que se enviaba a «todas las entradas de todas las libretas de direcciones» del destinatario. Su predecesor, Melissa, solo lo hacía a las primeras 50.',
      defense: 'Una libreta de contactos grande multiplica el alcance de cualquier infección.',
    },
    damage: {
      title: 'Más que un correo',
      narration:
        'Además del correo, se copiaba por carpetas compartidas, chats y foros, y estropeaba archivos de imágenes, vídeo y música.',
      note: 'Consola explicativa, según CERT/CC y el GAO.',
      heading: 'Daño en archivos y saturación de redes',
      body: 'No solo se propagaba: dañaba archivos del usuario y la cantidad de mensajes llegó a saturar servidores de correo en muchas organizaciones.',
      technical:
        'CERT/CC cita correo, recursos compartidos de Windows, IRC y USENET. El GAO indica que sobrescribía archivos de imagen, vídeo y música, y que corrió más que Melissa porque llegó en plena semana laboral.',
      defense: 'Las copias de seguridad permiten recuperar archivos dañados.',
    },
    hours: {
      title: 'Cuestión de horas',
      narration:
        'El 4 de mayo de 2000, a media tarde, CERT/CC ya contaba más de trescientos mil sistemas afectados. Al caer la tarde, el GAO hablaba de más de cuatrocientos mil.',
      note: 'Cifras de CERT/CC (14:00, hora del este) y del GAO (18:00); miden cosas algo distintas.',
      heading: 'Una epidemia de un día',
      body: 'Un gusano que se envía a toda la libreta de contactos crece muy deprisa. En un solo día de trabajo ya había llegado a medio mundo.',
      technical:
        'CERT/CC: más de 250 sitios y más de 300.000 sistemas a las 14:00 del 4-V-2000. GAO: más de 400 informes directos y más de 420.000 equipos conectados a internet a las 18:00.',
      defense: 'Cuanto antes se detecte, menos tiempo tiene para crecer.',
    },
    federal: {
      title: 'También en el gobierno',
      narration:
        'Llegó a la mayoría de las agencias federales de Estados Unidos. Hubo que apagar el correo, y algunos organismos recibieron millones de mensajes.',
      note: 'Según el GAO; las cifras de agencias son «según informes».',
      heading: 'Correo apagado, trabajo parado',
      body: 'Para frenarlo, muchos tuvieron que apagar el correo un tiempo, con lo que el trabajo se complicó mucho.',
      technical:
        'El GAO señala que al menos 14 agencias federales fueron afectadas, según informes. El Departamento de Salud recibió unos 3 millones de mensajes y la Administración de Salud de Veteranos, 7 millones hasta el 10 de mayo (750.000 con Melissa).',
      defense: 'Ten un medio alternativo de comunicación para cuando el correo deje de funcionar.',
    },
    warning: {
      title: 'Un aviso que llegó tarde',
      narration:
        'El centro de alertas del gobierno supo del gusano de madrugada, pero su aviso público llegó horas después de que muchas agencias ya estuvieran afectadas.',
      note: 'Esquema ilustrativo. Cifras del GAO.',
      heading: 'Una alerta que no corrió lo bastante',
      body: 'La mayoría de las agencias se enteraron por otros medios. El GAO recomendó mejorar la forma de avisar y de coordinarse.',
      technical:
        'El NIPC lo supo a las 5:45 y publicó el aviso a las 11:00 del 4-V. De 20 agencias consultadas por el GAO, solo dos lo supieron primero por el centro federal de respuesta.',
      defense: 'Define cómo te llegarán los avisos y quién actúa sobre ellos.',
    },
    cost: {
      title: '¿Cuánto costó?',
      narration:
        'Las primeras estimaciones iban de cien millones a más de diez mil millones de dólares. El propio GAO decía no tener base para dar una cifra.',
      note: 'GAO (18-V-2000); la cifra de 8.700 millones es de analistas citados por Computerworld.',
      heading: 'Una cifra que nadie pudo fijar',
      body: 'Contar el coste de un día de trabajo perdido en millones de empresas es casi imposible. Las cifras que circulan son estimaciones muy dispares.',
      technical:
        'El GAO habló de entre 100 millones y más de 10.000 millones de dólares y precisó que el daño en sistemas fue relativamente limitado. Advirtió de que el siguiente virus podría propagarse más rápido y hacer más daño.',
      defense: 'Cuando oigas una cifra de daños, mira quién la calcula y con qué método.',
    },
    trace: {
      title: 'Buscando al autor',
      narration:
        'Se podía rastrear el ordenador desde el que se lanzó, pero no a la persona. Una investigación en Manila señaló a un estudiante como sospechoso.',
      note: 'El sospechoso nunca fue condenado, así que no se le nombra. Fuentes: GAO, AP/CBS y Computerworld.',
      heading: 'De una máquina a una persona',
      body: 'Las pistas llevaron a Manila. La policía registró un domicilio, pero no encontró un ordenador ni un módem.',
      technical:
        'El GAO advirtió de que solo se puede rastrear el equipo, no al programador. La policía filipina registró un piso el 8-V y detuvo a una segunda persona, liberada al día siguiente. El principal sospechoso, un exalumno de una escuela de informática, dijo que quizá lo soltó por accidente, pero no dijo si era el autor.',
      defense: 'Atribuir un ataque a una persona exige pruebas más sólidas que una dirección.',
    },
    timeline: {
      title: 'Del brote al archivo del caso',
      narration:
        'Entre el brote de mayo y el archivo del caso en agosto pasaron menos de cuatro meses, con audiencias en el Congreso de por medio.',
      note: 'Fechas del GAO, CERT/CC, AP/CBS y Computerworld.',
      heading: 'Cronología',
      body: 'El Congreso de Estados Unidos celebró audiencias a los pocos días, y la justicia filipina archivó el caso en agosto.',
      technical:
        'Brote el 4-V-2000; registro el 8-V; audiencia en la Cámara el 10-V (Rhodes, GAO); audiencia en el Senado el 18-V (Brock, GAO); cargos el 29-VI; cargos retirados el 21-VIII.',
      defense: 'Una investigación seria sobre un incidente deja lecciones públicas.',
    },
    law: {
      title: 'Sin ley para castigarlo',
      narration:
        'Acusaron al sospechoso de robo, pero en agosto se retiraron los cargos: no había pruebas suficientes, y el delito informático no estaba cubierto.',
      note: 'Según AP/CBS y Computerworld. Consola explicativa.',
      heading: 'Un vacío legal',
      body: 'Filipinas no tenía una ley específica sobre delitos informáticos cuando ocurrió. La nueva ley llegó en junio, pero no se podía aplicar a hechos anteriores.',
      technical:
        'El 29-VI se le acusó de robo, bajo una norma sobre fraude con tarjetas, con una pena máxima de 20 años. El 21-VIII se retiraron los cargos por falta de pruebas y porque no se referían específicamente a un delito informático.',
      defense: 'Las leyes tienen que ir al paso de la tecnología; si no, hay ataques impunes.',
    },
    trust: {
      title: 'Una pausa antes de abrir',
      narration:
        'La lección más simple es la más difícil de aplicar: detenerse un segundo antes de abrir un adjunto que nadie esperaba.',
      note: 'Esquema ilustrativo.',
      heading: 'Un segundo de duda',
      body: 'Ante un mensaje inesperado, aunque sea de alguien conocido, confirma por otra vía que lo envió él antes de abrir nada.',
      technical:
        'El GAO recomendó enseñar a los usuarios que «los adjuntos no siempre son lo que parecen». CERT/CC aconsejó no abrir adjuntos de origen desconocido ni ejecutar scripts recibidos por correo.',
      defense: 'Confirma por otro canal los adjuntos inesperados.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Cautela con los adjuntos, antivirus al día, menos ejecución automática, detección de picos de correo, comunicación alternativa y formación.',
      heading: 'Lo básico, bien hecho',
      body: 'Ninguna medida basta por sí sola. La suma de formación, herramientas y plan de respuesta es lo que frena un gusano.',
      technical:
        'El GAO pedía antivirus actualizado, detección de intrusiones (por ejemplo, alertar si de pronto llegan cien correos iguales) y vías de comunicación alternativas. CERT/CC pedía no ejecutar scripts recibidos por correo.',
      defense: 'Revisa hoy qué ejecuta tu equipo por su cuenta al abrir un correo.',
    },
  },
  nodes: {
    victim: 'Equipo infectado',
    book: 'Libreta de contactos',
    contact1: 'Contacto',
    contact2: 'Contacto',
    contact3: 'Contacto',
    center: 'Centro de alertas',
    alertweb: 'Aviso público',
    late: 'Agencias avisadas',
    hit: 'Agencias ya afectadas',
    investigators: 'Investigadores',
    source: 'Equipo de origen',
    home: 'Domicilio registrado',
    author: 'Autor (sin determinar)',
    sender: 'Remitente conocido',
    message: 'Mensaje inesperado',
    pause: 'Confirmar antes de abrir',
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
};

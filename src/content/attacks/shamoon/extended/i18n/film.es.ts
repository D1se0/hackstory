/** Textos de la versión extendida de Shamoon. */
export const filmEs = {
  title: 'Shamoon, a fondo',
  subtitle: 'La historia completa del virus que borró treinta mil ordenadores',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo contrastado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: 'Agosto de 2012',
      narration:
        'Agosto de dos mil doce. En una de las mayores petroleras del mundo, miles de pantallas se apagan en cuestión de horas. No hay rescate, ni nota, ni cuenta atrás: los datos desaparecen. Esta es la historia de Shamoon.',
      heading: 'Sin rescate',
      body: 'El objetivo no era cobrar, sino destruir.',
    },
    aug15: {
      title: '15 de agosto de 2012',
      narration:
        'El quince de agosto de dos mil doce, miles de ordenadores de la petrolera Saudi Aramco dejan de funcionar. Es una de las mayores destrucciones de datos de una empresa. No buscaba dinero ni secretos: buscaba que los equipos dejaran de servir.',
      note: 'Fecha según el CCDCOE y NBC.',
      heading: 'Un ataque para destruir',
      body: 'No buscaba dinero ni secretos: buscaba que los equipos dejaran de servir.',
      technical:
        'El CCDCOE sitúa el ataque el 15-VIII-2012; NBC cita la confirmación de Aramco del 27-VIII.',
    },
    announce: {
      title: 'Una reivindicación previa',
      narration:
        'Un grupo llamado Espada Cortante de la Justicia anunció el ataque en internet y dijo que era una represalia contra el régimen saudí. Aramco lo confirmó después. Los atacantes presentaron el hecho como una protesta, no como un delito.',
      note: 'NBC y CFR. «Cutting Sword of Justice» es el nombre que usó el grupo. Consola explicativa.',
      heading: 'Un mensaje político',
      body: 'Los atacantes presentaron el hecho como una protesta, no como un delito.',
      technical:
        'NBC: los atacantes anunciaron la hora en un mensaje del 15-VIII; Aramco confirmó el 27-VIII que unos 30.000 equipos fueron infectados. CFR: dijeron actuar en represalia contra el régimen de Al Saud.',
      defense: 'Una reivindicación pública no prueba quién está detrás: puede ser una tapadera.',
    },
    wipe: {
      title: 'Datos borrados',
      narration:
        'El programa sobrescribía los datos y dejaba los equipos inservibles. En pantalla, una imagen de una bandera estadounidense en llamas. Cuando el daño es el borrado, solo salva lo que ya estaba guardado fuera.',
      note: 'Esquema ilustrativo. No se muestra ninguna técnica.',
      heading: 'No hay copia que recuperar',
      body: 'Cuando el daño es el borrado, solo salva lo que ya estaba guardado fuera.',
      technical:
        'El CCDCOE señala que borró datos de tres cuartas partes de los equipos corporativos; Unit 42 describe una imagen de una bandera estadounidense en llamas.',
      defense: 'Las copias de seguridad aisladas son lo que decide si te recuperas o no.',
    },
    scale: {
      title: 'Unos treinta mil equipos',
      narration:
        'Aramco reconoció que unos treinta mil ordenadores habían sido infectados. Otras fuentes dan cifras algo distintas. Los recuentos de equipos afectados se basan en distintas definiciones.',
      note: 'NBC (30.000, confirmado por Aramco) y CFR (unos 35.000).',
      heading: 'Una cifra que varía según quién cuente',
      body: 'Los recuentos de equipos afectados se basan en distintas definiciones.',
      technical:
        'NBC, citando a Aramco: unos 30.000 equipos. CCDCOE: más de 30.000 quedaron inservibles y hubo que sustituirlos. CFR: unos 35.000.',
    },
    offline: {
      title: 'La red de oficinas, apagada',
      narration:
        'Aramco apagó su red corporativa: sin correo ni internet para sus empleados. La producción de petróleo siguió, porque dependía de sistemas aislados. La separación entre oficinas y producción limitó el daño al lado administrativo.',
      note: 'Esquema ilustrativo. Según el CCDCOE y NBC.',
      heading: 'Una red separada de la que produce',
      body: 'La separación entre oficinas y producción limitó el daño al lado administrativo.',
      technical:
        'CCDCOE: Aramco apagó la red interna; la producción y exploración no se vieron afectadas porque dependen de sistemas aislados. NBC: «no afectó a la producción de petróleo ni a otros sistemas esenciales».',
      defense: 'Separa la red administrativa de la que controla la producción.',
    },
    restore: {
      title: 'Volver a empezar',
      narration:
        'A finales de agosto Aramco dijo haber restaurado sus principales servicios internos. Los equipos se limpiaron y volvieron a funcionar. No aclaró si se robaron datos. «Restaurado» no cuenta cuánto trabajo costó ni si se perdió algo para siempre.',
      note: 'NBC y CCDCOE. Consola explicativa.',
      heading: 'Meses de trabajo detrás de una frase',
      body: '«Restaurado» no cuenta cuánto trabajo costó ni si se perdió algo para siempre.',
      technical:
        'NBC: «los equipos han sido limpiados y devueltos al servicio»; la empresa no dijo si se destruyeron o robaron datos. El CCDCOE: a finales de agosto Aramco publicó que había restaurado los principales servicios de red.',
      defense:
        'Practica la restauración desde cero: es la parte más cara de un ataque destructivo.',
    },
    rasgas: {
      title: 'Otra empresa, poco después',
      narration:
        'Menos de dos semanas más tarde, la gasista catarí RasGas también se quedó sin conexión, por un ataque que se sospecha del mismo tipo. Las empresas del sector energético del Golfo compartían riesgos parecidos.',
      note: 'CFR. Consola explicativa. No se pudo contrastar con una segunda fuente.',
      heading: 'Un patrón regional',
      body: 'Las empresas del sector energético del Golfo compartían riesgos parecidos.',
      technical:
        'CFR: «menos de dos semanas después del incidente de Aramco, la gasista catarí RasGas también quedó sin conexión por atacantes sospechosos de contar con apoyo estatal».',
      defense:
        'Si ocurre a un competidor, asume que puede ocurrirte y revisa tus propias defensas.',
    },
    insider: {
      title: 'Un posible infiltrado',
      narration:
        'El CCDCOE afirma que el virus fue lanzado por una persona de la empresa con acceso privilegiado. Es una afirmación que otras fuentes leídas no confirman. Un ataque desde dentro es difícil de frenar con barreras de fuera.',
      note: 'Solo el CCDCOE lo dice; no se contrastó.',
      heading: 'Quién tiene las llaves',
      body: 'Un ataque desde dentro es difícil de frenar con barreras de fuera.',
      technical:
        'CCDCOE: lanzado «por un infiltrado con acceso privilegiado a la red de Aramco». Ninguna otra fuente leída lo respalda; el propio CCDCOE añade que ni investigadores ni autoridades han publicado los nombres de los atacantes.',
      defense: 'Limita los privilegios y registra quién puede hacer qué en los sistemas críticos.',
    },
    attrib: {
      title: '¿Irán?',
      narration:
        'Fuentes de inteligencia estadounidenses atribuyeron el ataque a Irán, pero sin ofrecer pruebas concretas. Nadie ha identificado ni detenido a los autores. La hipótesis es plausible, pero no está demostrada en los textos leídos.',
      note: 'CCDCOE (citando a The New York Times) y CFR. Atribución no probada. Consola explicativa.',
      heading: 'Una atribución sin pruebas públicas',
      body: 'La hipótesis es plausible, pero no está demostrada en los textos leídos.',
      technical:
        'CCDCOE: funcionarios de inteligencia de EE. UU. consideraron que el autor era Irán, «aunque no ofrecieron pruebas específicas». CFR añade que Irán pudo responder a un ataque anterior con un programa llamado «Wiper» contra su Ministerio de Petróleo.',
      defense: 'Trata con cautela toda atribución sin pruebas públicas.',
    },
    shamoon2: {
      title: 'Cuatro años después, otra vez',
      narration:
        'En noviembre de dos mil dieciséis aparece una variante, Shamoon 2, que borra datos en organizaciones de Arabia Saudí. Se reparte usando credenciales de administrador robadas. Robar la llave de un administrador abre todas las puertas que esa llave abre.',
      note: 'Unit 42 (noviembre de 2016 y enero de 2017). La atribución a un país no se afirma en esas fuentes.',
      heading: 'El mismo método, con credenciales',
      body: 'Robar la llave de un administrador abre todas las puertas que esa llave abre.',
      technical:
        'Unit 42: muestras programadas para empezar a borrar el 17-XI-2016 a las 20:45, y una segunda organización el 29-XI a la 01:30. Se propaga por la red local con credenciales de administrador robadas. Los autores se describen como «probablemente asociados» a la campaña Shamoon. El CCDCOE dice que se lanzó, según informes, desde Irán.',
      defense: 'Protege las cuentas de administrador y detecta su uso inusual.',
    },
    timeline: {
      title: 'De 2012 a 2017',
      narration:
        'Del primer ataque a su confirmación pasaron doce días. Cuatro años después volvió con otra variante, y los analistas la describieron en enero de dos mil diecisiete. Un ataque destructivo puede repetirse años después con el mismo nombre y herramientas mejoradas.',
      note: 'Fechas de NBC, CCDCOE y Unit 42.',
      heading: 'Cronología',
      body: 'Un ataque destructivo puede repetirse años después con el mismo nombre y herramientas mejoradas.',
      technical:
        '15-VIII-2012: ataque; 27-VIII: Aramco lo confirma; 17-XI-2016 y 29-XI: Shamoon 2; 9-I-2017: análisis de la segunda ola (Unit 42).',
      defense: 'Revisa los incidentes del sector: lo que le pasó a otros, te puede pasar a ti.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Copias de seguridad aisladas, separar oficinas y producción, limitar privilegios, vigilar, ensayar la restauración y tener un plan. Como no se puede negociar con un borrador, la defensa es no perder lo único que importa: los datos y el tiempo para recuperarlos.',
      heading: 'Contra un borrador de datos',
      body: 'Como no se puede negociar con un borrador, la defensa es no perder lo único que importa: los datos y el tiempo para recuperarlos.',
      technical:
        'Las medidas son de buenas prácticas generales; las fuentes leídas no detallan las de Aramco.',
      defense: 'Prueba hoy si tus copias se pueden restaurar sin depender de la red principal.',
    },
    claim: {
      title: 'Una tapadera posible',
      narration:
        'Los atacantes se presentaron como un grupo que protestaba contra el régimen saudí. Es una forma conocida de presentar un ataque: como activismo. Las fuentes leídas no permiten confirmar si lo era o si había otra mano detrás. Lo que sí se sabe es que el daño fue real.',
      note: 'NBC y CFR. Valoración de este relato, no de las fuentes.',
      heading: 'Reivindicar no es probar',
      body: 'Un nombre y un mensaje son fáciles de crear; lo difícil es verificarlos.',
      technical:
        'NBC y CFR recogen la reivindicación; ninguna fuente leída aporta pruebas independientes sobre la identidad o el móvil del grupo.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Shamoon dejó cuatro lecciones. Un ataque destructivo no pide rescate: solo salva lo que ya estaba guardado fuera. Separar la red de oficinas de la de producción protegió la producción. Reconstruir miles de equipos lleva semanas. Y la atribución a un Estado sigue sin pruebas públicas.',
      heading: 'Defensa en capas',
      body: 'Copias aisladas, redes separadas, privilegios acotados y restauración ensayada.',
      defense:
        'Empieza por comprobar que puedes restaurar tus sistemas sin depender de la red principal.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    claim: 'Un grupo anuncia el ataque en internet',
    pastebin: 'Publica la hora del ataque con antelación',
    motive: 'Dice actuar contra el régimen saudí',
    clean: 'Los equipos se limpian',
    restored: 'Aramco: servicios internos restaurados a finales de agosto',
    nodata: 'No dice si se robaron datos',
    ras1: 'Menos de dos semanas después: RasGas, sin conexión',
    ras2: 'Atacantes sospechosos de contar con apoyo estatal (CFR)',
    intel: 'Fuentes de EE. UU.: el autor sería Irán',
    noevid: 'Sin pruebas concretas',
    wiper: 'Irán pudo responder a un ataque previo (CFR)',
    names: 'Nadie ha identificado a los autores',
  },
  nodes: {
    office1: 'Equipo de oficina',
    office2: 'Equipo de oficina',
    office3: 'Equipo de oficina',
    corp: 'Red corporativa',
    plant: 'Producción (aislada)',
  },
  disk: {
    boot: 'Registro de arranque',
    index: 'Índice de archivos',
    files: 'Datos de la empresa',
    ok: 'El ordenador arranca y encuentra cada dato',
    noboot: 'El ordenador ya no puede arrancar',
    lost: 'Los datos han sido sobrescritos',
    checking: 'Sobrescribiendo (esquema)',
  },
  cards: {
    aug15: {
      kicker: 'El ataque',
      main: '15 de agosto de 2012',
      caption: 'Miles de equipos de Saudi Aramco dejan de funcionar.',
    },
    scale: {
      kicker: 'Equipos infectados',
      main: '~30.000',
      caption: 'Cifra confirmada por Aramco (NBC); otras fuentes dan hasta 35.000.',
    },
    intro: {
      kicker: 'Saudi Aramco',
      main: 'Agosto de 2012',
      caption: 'Miles de pantallas se apagan en cuestión de horas.',
    },
  },
  docs: {
    claim: {
      title: 'La afirmación',
      stamp: 'CCDCOE',
      l1: 'Lanzado por una persona de la empresa.',
      l2: 'Con acceso privilegiado a la red.',
      l3: 'Solo lo dice esta fuente.',
    },
    unknown: {
      title: 'Lo que no se sabe',
      stamp: 'Sin identificar',
      l1: 'Nadie ha publicado los nombres de los atacantes.',
      l2: 'Ninguno fue identificado ni detenido.',
      l3: 'No se ha probado el vínculo con ningún Estado.',
    },
    nov: {
      title: 'Noviembre de 2016',
      stamp: 'Unit 42',
      l1: 'Borrado programado para el 17 de noviembre.',
      l2: 'Una segunda organización el día 29.',
      l3: 'Imagen de un niño, Alan Kurdi, en pantalla.',
    },
    creds: {
      title: 'Cómo se reparte',
      stamp: 'Unit 42',
      l1: 'Por la red local.',
      l2: 'Con credenciales de administrador robadas.',
      l3: 'Autores «probablemente asociados» a Shamoon.',
    },
    cover: {
      title: 'La reivindicación',
      stamp: 'NBC · CFR',
      l1: 'Un grupo con nombre propio.',
      l2: 'Un mensaje político contra el régimen.',
      l3: 'Sin pruebas independientes de quién era.',
    },
    proof: {
      title: 'Lo que consta',
      stamp: 'Aramco',
      l1: 'Unos 30.000 equipos infectados.',
      l2: 'Red corporativa apagada.',
      l3: 'Producción no afectada, según la empresa.',
    },
  },
  milestones: {
    attack: '15 de agosto de 2012: el ataque',
    confirm: '27 de agosto: Aramco lo confirma',
    sh2a: '17 de noviembre de 2016: Shamoon 2',
    sh2b: '29 de noviembre de 2016: segunda organización',
    unit42: '9 de enero de 2017: análisis de la segunda ola',
  },
  measures: {
    backup: 'Copias aisladas',
    segment: 'Separar oficinas y producción',
    privileges: 'Limitar privilegios',
    monitor: 'Vigilar la red',
    restore: 'Ensayar la restauración',
    plan: 'Plan de respuesta',
  },
  layers: {
    backupit: {
      name: 'Copias',
      desc: 'Aisladas y comprobadas.',
    },
    splitit: {
      name: 'Separar',
      desc: 'Oficinas y producción por separado.',
    },
    adminit: {
      name: 'Privilegios',
      desc: 'Pocas llaves y bien vigiladas.',
    },
    restoreit: {
      name: 'Restaurar',
      desc: 'Ensayado antes de que haga falta.',
    },
  },
  ending: {
    stats: {
      computers: {
        value: '~{{n, number}}',
        label: 'equipos infectados en 2012, según Aramco (NBC)',
      },
      days: {
        value: '{{n, number}}',
        label: 'días hasta la confirmación pública de Aramco',
      },
      years: {
        value: '{{n, number}}',
        label: 'años hasta la reaparición de Shamoon (2016)',
      },
      orgs: {
        value: '{{n, number}}',
        label: 'organizaciones saudíes en las dos primeras olas de Shamoon 2',
      },
    },
    lessons: {
      wiper: 'Un ataque destructivo no pide rescate: solo salva lo que ya estaba guardado fuera.',
      segment: 'Separar la red de oficinas de la de producción protegió la producción.',
      recover: 'Reconstruir miles de equipos lleva semanas.',
      attrib: 'La atribución a un Estado sigue sin pruebas públicas.',
    },
    protections: {
      backup: 'Guarda copias aisladas y comprueba que se restauran.',
      segment: 'Separa la red administrativa de la de producción.',
      privileges: 'Limita los privilegios y protege las cuentas de administrador.',
      monitor: 'Vigila la red en busca de uso inusual.',
      restore: 'Ensaya la restauración desde cero.',
      plan: 'Ten un plan de respuesta.',
    },
  },
};

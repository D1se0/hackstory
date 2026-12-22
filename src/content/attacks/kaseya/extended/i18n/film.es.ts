/** Textos de la versión extendida de Kaseya 2021. */
export const filmEs = {
  title: 'Kaseya 2021, a fondo',
  subtitle: 'La historia completa del ransomware repartido por los proveedores de TI',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo acusado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: 'Julio de 2021',
      narration:
        'Julio de dos mil veintiuno. Muchas pequeñas empresas dependen de un proveedor de informática que se ocupa de todo. Esta es la historia de lo que pasó cuando la herramienta con la que ese proveedor administraba a sus clientes se convirtió en la vía de entrada de un ransomware.',
      heading: 'El eslabón compartido',
      body: 'La comodidad de delegar convierte al proveedor en un objetivo valioso.',
    },
    msp: {
      title: 'Qué es un proveedor de servicios gestionados',
      narration:
        'Muchas empresas pequeñas no tienen un equipo informático propio. Contratan a un proveedor de servicios gestionados, que se ocupa de sus ordenadores desde fuera. Para ello, el proveedor necesita privilegios de administración sobre los equipos de sus clientes. Esa confianza es útil, pero concentra el riesgo: quien consigue controlar las herramientas del proveedor puede llegar a todos sus clientes a la vez. Es exactamente el tipo de punto único de fallo que este caso puso a la vista.',
      heading: 'Un intermediario con llaves de muchas casas',
      body: 'Explicación general del modelo de negocio.',
    },
    trust: {
      title: 'Una cadena de confianza',
      narration:
        'Muchas empresas pequeñas no gestionan su propia informática: la subcontratan a proveedores de servicios gestionados. Esos proveedores usan herramientas de gestión remota, como Kaseya VSA, con permisos de administración sobre sus clientes. Si cae la herramienta del proveedor, caen los clientes del proveedor. En la práctica: pregunta a tu proveedor de TI qué herramientas usa y cómo las protege.',
      note: 'CyberScoop e ITPro. Esquema simplificado.',
      heading: 'Un permiso que se hereda',
      body: 'Si cae la herramienta del proveedor, caen los clientes del proveedor.',
      technical:
        'CyberScoop: Kaseya VSA es una plataforma «usada por proveedores de servicios gestionados» (MSP), que tienen privilegios de administración con sus clientes. ITPro: una función clave es instalar software y tareas de TI automatizadas, lo que lo convirtió en vía hacia los clientes de los clientes de Kaseya.',
      defense: 'Pregunta a tu proveedor de TI qué herramientas usa y cómo las protege.',
    },
    vsa: {
      title: 'Qué hace Kaseya VSA',
      narration:
        'CyberScoop describe Kaseya VSA como una plataforma usada por proveedores de servicios gestionados. ITPro explica que una función clave es instalar software y tareas de tecnología automatizadas en los equipos. Es una herramienta pensada para administrar muchos ordenadores desde un solo sitio, y por eso es tan potente. Esa misma capacidad la convirtió, según ITPro, en una vía hacia los clientes de los clientes de Kaseya. Aquí no se explica cómo se abusó de ella.',
      heading: 'Una herramienta potente',
      body: 'No se describe la técnica.',
    },
    friday: {
      title: 'Viernes, 2 de julio de 2021',
      narration:
        'El dos de julio de dos mil veintiuno, justo antes del fin de semana festivo del cuatro de julio en Estados Unidos, empiezan a cifrarse sistemas de empresas en muchos países. Un fin de semana largo reduce el personal disponible para responder.',
      note: 'CISA, Rapid7 y CyberScoop.',
      heading: 'El peor momento para ayudar',
      body: 'Un fin de semana largo reduce el personal disponible para responder.',
      technical:
        'CISA: desde el 2 de julio de 2021 responde, junto al FBI, al ataque. Rapid7: sus detecciones empezaron «el viernes 2 de julio de 2021». CyberScoop: el ataque ocurrió justo antes del fin de semana del 4 de julio.',
    },
    holiday: {
      title: 'Un viernes antes de un puente',
      narration:
        'Rapid7 dice que sus detecciones empezaron el viernes dos de julio de dos mil veintiuno. CISA, por su parte, responde junto al FBI al ataque desde ese mismo día. CyberScoop señala que ocurrió justo antes del fin de semana del cuatro de julio en Estados Unidos. Un fin de semana festivo suele significar menos personas atentas en las empresas. Las fuentes leídas no dicen que la fecha se eligiera por eso, y aquí no se afirma.',
      heading: 'Un momento delicado',
      body: 'Las fuentes no dicen que la fecha se eligiera a propósito.',
    },
    spread: {
      title: 'De proveedor a cliente',
      narration:
        'Una vulnerabilidad en el software local de Kaseya VSA permitió llegar a los proveedores y, a través de ellos, a sus clientes. Es un ataque a la cadena de suministro. Quien confía en un proveedor hereda sus riesgos. En la práctica: limita lo que una herramienta de gestión puede hacer en cada cliente.',
      note: 'Esquema ilustrativo. CISA y Rapid7. No se explica la técnica.',
      heading: 'Un solo punto, muchas víctimas',
      body: 'Quien confía en un proveedor hereda sus riesgos.',
      technical:
        'CISA: el ataque aprovechó «una vulnerabilidad en el software de los productos locales de Kaseya VSA» contra los proveedores y sus clientes. Rapid7: «las pruebas apuntan a un ataque a la cadena de suministro contra el software de gestión de parches y monitorización de Kaseya VSA».',
      defense: 'Limita lo que una herramienta de gestión puede hacer en cada cliente.',
    },
    shutdown: {
      title: 'Apagar para frenar',
      narration:
        'Kaseya apagó sus servidores en la nube y recomendó a los clientes con servidores propios que apagaran los suyos. El once de julio empezó a restaurar los servicios y publicó un parche. Apagar el servicio frenó el daño, pero dejó a clientes sin gestión remota. En la práctica: prepara un plan para apagar herramientas de gestión sin quedarte a ciegas.',
      note: 'CISA. Consola explicativa.',
      heading: 'Cortar antes de que se propague',
      body: 'Apagar el servicio frenó el daño, pero dejó a clientes sin gestión remota.',
      technical:
        'CISA: «el 2 de julio de 2021, Kaseya apagó sus servidores SaaS y recomendó a los clientes de VSA apagar los servidores locales»; «el 11 de julio de 2021 empezó la restauración de sus servidores SaaS y publicó un parche para los servidores locales». Kaseya dijo que no había pruebas de que clientes de SaaS fueran comprometidos.',
      defense: 'Prepara un plan para apagar herramientas de gestión sin quedarte a ciegas.',
    },
    shutdown2: {
      title: 'Apagar para contener',
      narration:
        'La decisión de contención fue radical. Según CISA, el dos de julio Kaseya apagó sus servidores de software como servicio y recomendó a los clientes apagar sus servidores locales. Era detener la herramienta para detener el daño, aun a costa de dejar a los clientes sin ella. El once de julio empezó la restauración de los servidores en la nube y se publicó un parche para los locales. Kaseya dijo que no había pruebas de que clientes de su servicio en la nube fueran comprometidos.',
      heading: 'Parar la herramienta',
      body: 'Nueve días entre el apagón y la restauración.',
    },
    numbers: {
      title: '¿Cuántos?',
      narration:
        'Kaseya dijo que menos de sesenta clientes suyos fueron comprometidos directamente y que menos de mil quinientas empresas sufrieron el impacto en cadena. Otras fuentes hablaron de más. Cuando la víctima es la cadena, contarlas es difícil.',
      note: 'Kaseya (vía Rapid7), CyberScoop, Bloomberg y TechCrunch. Las cifras discrepan.',
      heading: 'Una cifra, varias fuentes',
      body: 'Cuando la víctima es la cadena, contarlas es difícil.',
      technical:
        'Kaseya (6-VII, vía Rapid7): menos de 60 clientes directos y menos de 1.500 empresas en cadena. CyberScoop: Kaseya, entre 800 y 1.500; Huntress, cerca de 2.000; Sophos, 145 víctimas en EE. UU. Bloomberg: más de 1.000 organizaciones en 11 países. Responsables de incidentes: miles en más de 18 países.',
    },
    count: {
      title: 'Contar víctimas es difícil',
      narration:
        'Las cifras de afectados no cuadran. Kaseya dijo el seis de julio que menos de sesenta clientes directos y menos de mil quinientas empresas en cadena fueron afectados. CyberScoop recoge que Kaseya hablaba de entre ochocientas y mil quinientas, Huntress de cerca de dos mil y Sophos de ciento cuarenta y cinco víctimas en Estados Unidos. Bloomberg habló de más de mil organizaciones en once países, y los responsables de incidentes, de miles en más de dieciocho países. Se marcan como discrepantes.',
      heading: 'Cifras que no coinciden',
      body: 'Cada fuente cuenta de una forma distinta.',
    },
    ransom: {
      title: 'Setenta millones',
      narration:
        'Los delincuentes ofrecieron una clave única para descifrar los sistemas de todas las víctimas a cambio de setenta millones de dólares. Ofrecer una llave única a todas las víctimas era inusual por su cuantía. En la práctica: antes de pagar, consulta a las autoridades; pagar no garantiza recuperar los datos.',
      note: 'Recreación simplificada: no incluye importes de la nota real, direcciones ni datos de contacto.',
      heading: 'Un precio para todas las víctimas',
      body: 'Ofrecer una llave única a todas las víctimas era inusual por su cuantía.',
      technical:
        'Rapid7 (citando a AP): REvil ofreció un «descifrado general para todas las víctimas» a cambio de 70 millones de dólares. TechCrunch: el ataque «llevó una exigencia de 70 millones».',
      defense:
        'Antes de pagar, consulta a las autoridades; pagar no garantiza recuperar los datos.',
    },
    seventy: {
      title: 'Una petición única',
      narration:
        'Los atacantes pidieron setenta millones de dólares a cambio de una clave que sirviera para todas las víctimas. Es una forma de ransomware distinta: en lugar de negociar víctima por víctima, una sola petición para todas. Era una escala poco común, y la razón de que el caso se siguiera con tanta atención. Qué ocurrió después con la clave se cuenta en el siguiente paso, con la cautela debida.',
      heading: 'Un rescate a escala',
      body: 'Una única clave para todas las víctimas.',
    },
    key: {
      title: 'Una clave de un tercero',
      narration:
        'A finales de julio, Kaseya dijo que había obtenido una clave de descifrado de un tercero de confianza y que la repartía entre los afectados. Se negó a decir si había pagado. Emsisoft confirmó que la clave funcionaba. En la práctica: los descifradores son un último recurso, no un plan.',
      note: 'CyberScoop e ITPro.',
      heading: 'Una clave sin explicación',
      body: 'Emsisoft confirmó que la clave funcionaba.',
      technical:
        'CyberScoop (22-VII): Kaseya obtuvo una clave para «cientos de víctimas» de un «tercero de confianza» y su portavoz no quiso decir si pagó. ITPro (23-VII): «no reveló de dónde ni si hubo dinero de por medio»; Emsisoft confirmó que la clave funciona.',
      defense: 'Los descifradores son un último recurso, no un plan.',
    },
    keyq: {
      title: 'Una clave de un tercero',
      narration:
        'CyberScoop cuenta que, el veintidós de julio, Kaseya obtuvo una clave para cientos de víctimas de un tercero de confianza, y su portavoz no quiso decir si pagó. ITPro añade que no reveló de dónde venía ni si hubo dinero de por medio. Emsisoft confirmó que la clave funcionaba. Hay que ser precisos: no se afirma que Kaseya pagara, ni tampoco que lo negara; simplemente no lo dijo.',
      heading: 'Lo que no se dijo',
      body: 'No se sabe si hubo pago.',
    },
    revil: {
      title: 'El grupo se esfuma',
      narration:
        'Unos diez días después, el grupo REvil desapareció de internet. En noviembre, Estados Unidos acusó a dos personas por sus ataques. Son acusaciones, sin juicio en las fuentes leídas. Estados Unidos y Rusia dijeron no saber por qué el grupo se apagó. En la práctica: distingue una acusación de una condena.',
      note: 'ITPro, CyberScoop y TechCrunch. La nota del Departamento de Justicia no se pudo leer. Consola explicativa.',
      heading: 'Atribución y justicia a medias',
      body: 'Estados Unidos y Rusia dijeron no saber por qué el grupo se apagó.',
      technical:
        'ITPro: REvil «se desvaneció de internet» unos diez días después, con teorías de problemas internos, acción policial o una estafa de salida. CyberScoop: la Casa Blanca no atribuyó formalmente el ataque a REvil; EE. UU. y Rusia dijeron no saber por qué se apagó. TechCrunch (8-XI-2021): acusados un ucraniano de 22 años, detenido en Polonia, y un ruso; se incautaron 6,1 millones de dólares; el Departamento de Estado ofrece hasta 10 y 5 millones. Todo son acusaciones.',
      defense: 'Distingue una acusación de una condena.',
    },
    vanish: {
      title: 'Una desaparición sin explicar',
      narration:
        'ITPro cuenta que REvil se desvaneció de internet unos diez días después, con teorías de problemas internos, de acción policial o de una estafa de salida. CyberScoop añade que la Casa Blanca no atribuyó formalmente el ataque a REvil, y que Estados Unidos y Rusia dijeron no saber por qué se apagó. El ocho de noviembre de dos mil veintiuno, según TechCrunch, se acusó a un ucraniano de veintidós años, detenido en Polonia, y a un ruso; son acusaciones, sin juicio, y no se nombran.',
      heading: 'Teorías, no hechos',
      body: 'Las acusaciones no son condenas.',
    },
    timeline: {
      title: 'Cuatro meses',
      narration:
        'Del ataque a las acusaciones pasaron poco más de cuatro meses. La recuperación técnica fue mucho más rápida que la judicial. En la práctica: ensaya cómo restaurarías tus sistemas en una semana.',
      note: 'CISA, CyberScoop y TechCrunch.',
      heading: 'Cronología',
      body: 'La recuperación técnica fue mucho más rápida que la judicial.',
      technical:
        '2-VII-2021: ataque y apagado. 11-VII: restauración y parche (CISA). 22-VII: clave de un tercero (CyberScoop). 8-XI: acusaciones (TechCrunch).',
      defense: 'Ensaya cómo restaurarías tus sistemas en una semana.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Copias de seguridad aisladas, autenticación multifactor en todas las cuentas, mínimos privilegios, cuentas del proveedor fuera de los grupos de administración, red privada dedicada y registros conservados. Casi todo es básico; lo difícil es exigirlo también a los proveedores. En la práctica: pide a tu proveedor de TI que te explique cómo se protege él.',
      heading: 'Lo que recomienda CISA',
      body: 'Casi todo es básico; lo difícil es exigirlo también a los proveedores.',
      technical:
        'CISA: copias «actualizadas y aisladas de la red»; autenticación multifactor «en cada cuenta»; mínimo privilegio en cuentas de administración. Para proveedores: cuentas fuera de los grupos de administración, una VPN dedicada, verificar y desactivar cuentas de servicio cuando no se usen, y conservar los registros.',
      defense: 'Pide a tu proveedor de TI que te explique cómo se protege él.',
    },
    providers: {
      title: 'Medidas para empresas y proveedores',
      narration:
        'CISA recomienda copias actualizadas y aisladas de la red, autenticación multifactor en cada cuenta y mínimo privilegio en las cuentas de administración. Para los proveedores de servicios gestionados añade: cuentas fuera de los grupos de administración, una VPN dedicada, verificar y desactivar cuentas de servicio cuando no se usen y conservar los registros. Son medidas aplicables a cualquier organización que dependa de un tercero con acceso a sus sistemas.',
      heading: 'Confiar, pero acotando',
      body: 'Una lista de CISA, aplicable a clientes y a proveedores.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El ataque dejó cuatro lecciones. Quien confía en un proveedor hereda sus riesgos. Un viernes antes de un puente reduce la capacidad de respuesta. La clave llegó de un tercero, sin que se sepa si hubo pago. Y las acusaciones de dos mil veintiuno no son condenas.',
      heading: 'Defensa en capas',
      body: 'Copias aisladas, autenticación fuerte, mínimos privilegios y proveedores que se protejan a sí mismos.',
      defense: 'Pide a tu proveedor de TI un plan por escrito para un fin de semana de crisis.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    shut1: '2 de julio de 2021: Kaseya apaga sus servidores en la nube',
    shut2: 'Recomienda a los clientes con servidores propios que apaguen los suyos',
    shut3: '11 de julio: empieza la restauración',
    shut4: 'Se publica un parche para los servidores locales',
    dark: 'REvil desaparece de internet, unos diez días después',
    deny: 'EE. UU. y Rusia dicen no saber por qué',
    charges: '8 de noviembre de 2021: EE. UU. acusa a dos personas',
    trial: 'Son acusaciones: sin juicio en las fuentes leídas',
    x_vsa_1: 'Plataforma usada por proveedores de servicios gestionados',
    x_vsa_2: 'Instala software y tareas automatizadas (ITPro)',
    x_vsa_3: 'Administra muchos equipos desde un sitio',
    x_vsa_4: 'Vía hacia los clientes de los clientes',
    x_holiday_1: 'Viernes 2 de julio de 2021: primeras detecciones (Rapid7)',
    x_holiday_2: 'Ese día: CISA y FBI empiezan a responder',
    x_holiday_3: 'Justo antes del fin de semana del 4 de julio (CyberScoop)',
    x_holiday_4: 'No se afirma que fuera a propósito',
    x_shutdown2_1: '2 de julio: Kaseya apaga sus servidores en la nube',
    x_shutdown2_2: 'Recomienda apagar los servidores locales',
    x_shutdown2_3: '11 de julio: empieza la restauración y sale un parche',
    x_shutdown2_4: 'Sin pruebas de compromiso en clientes de la nube (Kaseya)',
    x_count_1: 'Kaseya (6-VII): <60 clientes directos y <1.500 en cadena',
    x_count_2: 'CyberScoop: Kaseya 800–1.500; Huntress ~2.000; Sophos 145 en EE. UU.',
    x_count_3: 'Bloomberg: >1.000 organizaciones en 11 países',
    x_count_4: 'Responsables de incidentes: miles en >18 países',
    x_keyq_1: '22 de julio: Kaseya obtiene una clave de un tercero de confianza',
    x_keyq_2: 'El portavoz no dice si hubo pago (CyberScoop)',
    x_keyq_3: 'Emsisoft confirma que la clave funciona',
    x_keyq_4: 'No se afirma pago ni negación',
    x_vanish_1: 'ITPro: REvil «se desvaneció de internet» unos diez días después',
    x_vanish_2: 'Teorías: problemas internos, acción policial o estafa de salida',
    x_vanish_3: 'Casa Blanca: sin atribución formal a REvil (CyberScoop)',
    x_vanish_4: '8-XI-2021: dos acusados (TechCrunch); sin juicio, sin nombrar',
    x_providers_1: 'Copias actualizadas y aisladas de la red',
    x_providers_2: 'Multifactor en cada cuenta; mínimo privilegio',
    x_providers_3: 'Proveedores: VPN dedicada y cuentas fuera de administración',
    x_providers_4: 'Desactivar cuentas de servicio sin uso; conservar registros',
  },
  ransom: {
    title: '¡Sus sistemas están cifrados!',
    body: 'Si quiere recuperarlos, debe pagar en bitcoin. (Recreación: esta pantalla no hace nada y no incluye importes ni direcciones reales).',
    pay: 'Pago en bitcoin (recreación)',
  },
  layers: {
    customers: {
      name: 'Clientes del proveedor',
      desc: 'Pequeñas empresas que subcontratan su TI.',
    },
    msp: {
      name: 'Proveedor de servicios gestionados',
      desc: 'Con permisos de administración sobre sus clientes.',
    },
    vsa: {
      name: 'Herramienta de gestión remota',
      desc: 'Instala software y tareas a distancia.',
    },
    vendor: {
      name: 'Fabricante de la herramienta',
      desc: 'Su fallo llega a toda la cadena.',
    },
    chainit: {
      name: 'Proveedores',
      desc: 'Que se protejan a sí mismos.',
    },
    weekendit: {
      name: 'Respuesta',
      desc: 'También en fines de semana.',
    },
    keyit: {
      name: 'Copias',
      desc: 'Aisladas y probadas.',
    },
    chargeit: {
      name: 'Prudencia',
      desc: 'Con acusaciones y atribuciones.',
    },
  },
  nodes: {
    vendor: 'Software comprometido',
    msp1: 'Proveedor A',
    msp2: 'Proveedor B',
    c1: 'Cliente',
    c2: 'Cliente',
    c3: 'Cliente',
    c4: 'Cliente',
  },
  cards: {
    friday: {
      kicker: 'Víspera del 4 de julio',
      main: '2 de julio de 2021',
      caption: 'Un viernes, antes de un fin de semana festivo.',
    },
    numbers: {
      kicker: 'Empresas afectadas (Kaseya)',
      main: '<1.500',
      caption: 'Otras fuentes hablan de más; las cifras discrepan.',
    },
    msp: {
      kicker: 'Una idea clave',
      main: 'Quien controla al proveedor llega a todos sus clientes',
      caption: 'Explicación general del modelo de servicios gestionados.',
    },
    seventy: {
      kicker: 'Pedido por una clave para todas las víctimas',
      main: '70 M$',
      caption: 'Una única petición, en lugar de negociar víctima por víctima.',
    },
    intro: {
      kicker: 'Kaseya',
      main: 'Julio de 2021',
      caption: 'Una herramienta de gestión como vía de entrada.',
    },
  },
  docs: {
    third: {
      title: 'La clave',
      stamp: 'CyberScoop',
      l1: 'De un «tercero de confianza».',
      l2: 'Para cientos de víctimas.',
      l3: 'Emsisoft confirmó que funciona.',
    },
    unknown: {
      title: 'Lo que no se dijo',
      stamp: 'ITPro',
      l1: 'De dónde salió.',
      l2: 'Si hubo pago.',
      l3: 'Kaseya no lo explicó.',
    },
  },
  milestones: {
    attack: '2 de julio de 2021: el ataque',
    patch: '11 de julio: restauración y parche',
    key: '22 de julio: clave de un tercero',
    charges: '8 de noviembre: acusaciones de EE. UU.',
  },
  measures: {
    detect: 'Herramienta de detección',
    backups: 'Copias aisladas',
    mfa: 'Multifactor en todas las cuentas',
    least: 'Mínimos privilegios',
    msp: 'Cuentas de proveedor controladas',
    logs: 'Conservar registros',
  },
  ending: {
    stats: {
      direct: {
        value: '<{{n, number}}',
        label: 'clientes directos comprometidos (Kaseya)',
      },
      downstream: {
        value: '<{{n, number}}',
        label: 'empresas afectadas en cadena (Kaseya)',
      },
      ransom: {
        value: '{{n, number}} M$',
        label: 'exigidos por una clave para todas las víctimas',
      },
      days: {
        value: '{{n, number}}',
        label: 'días del ataque a la restauración y el parche',
      },
    },
    lessons: {
      chain: 'Quien confía en un proveedor hereda sus riesgos.',
      weekend: 'Un viernes antes de un puente reduce la capacidad de respuesta.',
      key: 'La clave llegó de un tercero, sin que se sepa si hubo pago.',
      charge: 'Las acusaciones de 2021 no son condenas.',
    },
    protections: {
      detect: 'Usa las herramientas de detección que publique el fabricante.',
      backups: 'Ten copias aisladas y probadas.',
      mfa: 'Exige autenticación multifactor en todas las cuentas.',
      least: 'Aplica el mínimo privilegio.',
      msp: 'Controla las cuentas del proveedor y su acceso.',
      logs: 'Conserva los registros.',
    },
  },
};

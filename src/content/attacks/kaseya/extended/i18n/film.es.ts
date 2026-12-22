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
    trust: {
      title: 'Una cadena de confianza',
      narration:
        'Muchas empresas pequeñas no gestionan su propia informática: la subcontratan a proveedores de servicios gestionados. Esos proveedores usan herramientas de gestión remota, como Kaseya VSA, con permisos de administración sobre sus clientes. Si cae la herramienta del proveedor, caen los clientes del proveedor.',
      note: 'CyberScoop e ITPro. Esquema simplificado.',
      heading: 'Un permiso que se hereda',
      body: 'Si cae la herramienta del proveedor, caen los clientes del proveedor.',
      technical:
        'CyberScoop: Kaseya VSA es una plataforma «usada por proveedores de servicios gestionados» (MSP), que tienen privilegios de administración con sus clientes. ITPro: una función clave es instalar software y tareas de TI automatizadas, lo que lo convirtió en vía hacia los clientes de los clientes de Kaseya.',
      defense: 'Pregunta a tu proveedor de TI qué herramientas usa y cómo las protege.',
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
    spread: {
      title: 'De proveedor a cliente',
      narration:
        'Una vulnerabilidad en el software local de Kaseya VSA permitió llegar a los proveedores y, a través de ellos, a sus clientes. Es un ataque a la cadena de suministro. Quien confía en un proveedor hereda sus riesgos.',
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
        'Kaseya apagó sus servidores en la nube y recomendó a los clientes con servidores propios que apagaran los suyos. El once de julio empezó a restaurar los servicios y publicó un parche. Apagar el servicio frenó el daño, pero dejó a clientes sin gestión remota.',
      note: 'CISA. Consola explicativa.',
      heading: 'Cortar antes de que se propague',
      body: 'Apagar el servicio frenó el daño, pero dejó a clientes sin gestión remota.',
      technical:
        'CISA: «el 2 de julio de 2021, Kaseya apagó sus servidores SaaS y recomendó a los clientes de VSA apagar los servidores locales»; «el 11 de julio de 2021 empezó la restauración de sus servidores SaaS y publicó un parche para los servidores locales». Kaseya dijo que no había pruebas de que clientes de SaaS fueran comprometidos.',
      defense: 'Prepara un plan para apagar herramientas de gestión sin quedarte a ciegas.',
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
    ransom: {
      title: 'Setenta millones',
      narration:
        'Los delincuentes ofrecieron una clave única para descifrar los sistemas de todas las víctimas a cambio de setenta millones de dólares. Ofrecer una llave única a todas las víctimas era inusual por su cuantía.',
      note: 'Recreación simplificada: no incluye importes de la nota real, direcciones ni datos de contacto.',
      heading: 'Un precio para todas las víctimas',
      body: 'Ofrecer una llave única a todas las víctimas era inusual por su cuantía.',
      technical:
        'Rapid7 (citando a AP): REvil ofreció un «descifrado general para todas las víctimas» a cambio de 70 millones de dólares. TechCrunch: el ataque «llevó una exigencia de 70 millones».',
      defense:
        'Antes de pagar, consulta a las autoridades; pagar no garantiza recuperar los datos.',
    },
    key: {
      title: 'Una clave de un tercero',
      narration:
        'A finales de julio, Kaseya dijo que había obtenido una clave de descifrado de un tercero de confianza y que la repartía entre los afectados. Se negó a decir si había pagado. Emsisoft confirmó que la clave funcionaba.',
      note: 'CyberScoop e ITPro.',
      heading: 'Una clave sin explicación',
      body: 'Emsisoft confirmó que la clave funcionaba.',
      technical:
        'CyberScoop (22-VII): Kaseya obtuvo una clave para «cientos de víctimas» de un «tercero de confianza» y su portavoz no quiso decir si pagó. ITPro (23-VII): «no reveló de dónde ni si hubo dinero de por medio»; Emsisoft confirmó que la clave funciona.',
      defense: 'Los descifradores son un último recurso, no un plan.',
    },
    revil: {
      title: 'El grupo se esfuma',
      narration:
        'Unos diez días después, el grupo REvil desapareció de internet. En noviembre, Estados Unidos acusó a dos personas por sus ataques. Son acusaciones, sin juicio en las fuentes leídas. Estados Unidos y Rusia dijeron no saber por qué el grupo se apagó.',
      note: 'ITPro, CyberScoop y TechCrunch. La nota del Departamento de Justicia no se pudo leer. Consola explicativa.',
      heading: 'Atribución y justicia a medias',
      body: 'Estados Unidos y Rusia dijeron no saber por qué el grupo se apagó.',
      technical:
        'ITPro: REvil «se desvaneció de internet» unos diez días después, con teorías de problemas internos, acción policial o una estafa de salida. CyberScoop: la Casa Blanca no atribuyó formalmente el ataque a REvil; EE. UU. y Rusia dijeron no saber por qué se apagó. TechCrunch (8-XI-2021): acusados un ucraniano de 22 años, detenido en Polonia, y un ruso; se incautaron 6,1 millones de dólares; el Departamento de Estado ofrece hasta 10 y 5 millones. Todo son acusaciones.',
      defense: 'Distingue una acusación de una condena.',
    },
    timeline: {
      title: 'Cuatro meses',
      narration:
        'Del ataque a las acusaciones pasaron poco más de cuatro meses. La recuperación técnica fue mucho más rápida que la judicial.',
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
        'Copias de seguridad aisladas, autenticación multifactor en todas las cuentas, mínimos privilegios, cuentas del proveedor fuera de los grupos de administración, red privada dedicada y registros conservados. Casi todo es básico; lo difícil es exigirlo también a los proveedores.',
      heading: 'Lo que recomienda CISA',
      body: 'Casi todo es básico; lo difícil es exigirlo también a los proveedores.',
      technical:
        'CISA: copias «actualizadas y aisladas de la red»; autenticación multifactor «en cada cuenta»; mínimo privilegio en cuentas de administración. Para proveedores: cuentas fuera de los grupos de administración, una VPN dedicada, verificar y desactivar cuentas de servicio cuando no se usen, y conservar los registros.',
      defense: 'Pide a tu proveedor de TI que te explique cómo se protege él.',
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

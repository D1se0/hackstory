/** Textos de la cinemática de Colonial Pipeline. */
export const filmEs = {
  title: 'Colonial Pipeline',
  subtitle: 'El ransomware que dejó sin gasolina a la costa este',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y no se muestra ningún detalle técnico reproducible.',
  steps: {
    pipeline: {
      title: 'Una arteria de combustible',
      narration:
        'Colonial Pipeline mueve gasolina, diésel y combustible de aviación desde la costa del Golfo hasta el este de Estados Unidos.',
      note: 'Cifras de la prensa; el 45 % es una estimación.',
      heading: 'Más de 8.800 kilómetros de tubería',
      body: 'Es una de las mayores redes de oleoductos del país. Abastece a estaciones de servicio, depósitos y aeropuertos, y funciona sin parar.',
      technical:
        'La prensa la describe como un sistema de más de 5.500 millas (unos 8.850 km) que entrega más de cien millones de galones al día, con alrededor del 45 % del combustible de la costa este.',
      defense:
        'Cuando una empresa es una pieza de la que dependen millones de personas, su seguridad deja de ser solo suya.',
    },
    itot: {
      title: 'Dos mundos en una empresa',
      narration:
        'Como casi toda empresa industrial, tiene dos redes: la de oficina y facturación, y la que controla bombas y válvulas.',
      note: 'Esquema ilustrativo de la separación entre TI y TO.',
      heading: 'TI y TO',
      body: 'Una es la informática de siempre: correo, facturación, ordenadores. La otra gobierna equipos físicos. Deben estar separadas, aunque se necesitan entre sí.',
      technical:
        'En el argot, TI es la tecnología de la información y TO la tecnología operativa. CISA recomienda segmentarlas y probar los controles manuales.',
      defense: 'Cuanto más separadas estén, menos puede arrastrar un fallo en una a la otra.',
    },
    vpn: {
      title: 'Una cuenta olvidada',
      narration:
        'Los atacantes entran con las credenciales de una antigua conexión remota que ya no debía usarse y que no pedía un segundo factor.',
      note: 'Según el director ejecutivo ante el Senado (8-VI-2021), recogido por la prensa.',
      heading: 'Una puerta que nadie vigilaba',
      body: 'No hizo falta romper nada sofisticado: bastó una cuenta con una contraseña válida en un acceso que, al parecer, el equipo ni siquiera tenía localizado.',
      technical:
        'El director ejecutivo habló de un perfil VPN antiguo, sin autenticación multifactor. Según la prensa, ese acceso no aparecía en los análisis del equipo de TI. La empresa lo cerró después.',
      defense:
        'Exige un segundo factor en todo acceso remoto y revisa qué accesos antiguos siguen vivos.',
    },
    darkside: {
      title: 'DarkSide entra en la red',
      narration:
        'Dentro de la red, los atacantes lanzan un ransomware llamado DarkSide contra los sistemas informáticos de la empresa.',
      note: 'Consola explicativa basada en el aviso de CISA; no son órdenes reales.',
      heading: 'Un ransomware en la oficina',
      body: 'El ataque afectó a la red informática de la empresa, la que se usa para gestionar el negocio. Los sistemas que controlan el combustible no estaban, según CISA, directamente afectados.',
      technical:
        'CISA indica que se desplegó DarkSide contra la red de TI y que no había indicios de que el actor se hubiera movido a los sistemas de TO.',
      defense:
        'Tener copias de seguridad aisladas y probadas es lo que permite no depender del rescate.',
    },
    ransom: {
      title: 'La nota de rescate',
      narration: 'Aparece la exigencia: un pago en bitcoin a cambio de recuperar los sistemas.',
      note: 'Recreación simplificada: no incluye importes, direcciones ni datos reales de contacto.',
      heading: 'Una exigencia de dinero',
      body: 'Es el mensaje que ve la víctima: o paga, o sigue sin sistemas. Las notas son parecidas en casi todos los casos.',
      technical:
        'La empresa comunicó al FBI que había recibido y pagado una exigencia de unos 75 bitcoin, que equivalían a unos 4,4 millones de dólares.',
      defense:
        'Antes de pagar, consulta a las autoridades: CISA y el FBI no recomiendan pagar a los delincuentes.',
    },
    shutdown: {
      title: 'Cerrar para no propagar',
      narration:
        'Aunque los sistemas de control no estaban afectados, la empresa decide parar el oleoducto por seguridad.',
      note: 'Según CISA: desconectó de forma preventiva algunos sistemas de TO.',
      heading: 'Una decisión prudente, con coste',
      body: 'Parar era la opción segura, pero supuso detener la entrega de combustible. Una empresa con su red informática comprometida no sabe hasta dónde llegó el ataque.',
      technical:
        'CISA indica que la empresa desconectó de forma proactiva ciertos sistemas de TO para garantizar su seguridad, y que no había indicios de movimiento lateral hacia ellos.',
      defense:
        'Si no puedes separar con confianza lo comprometido de lo crítico, la única salida es parar.',
    },
    shortages: {
      title: 'Gasolineras vacías',
      narration:
        'Con el oleoducto parado y el miedo al desabastecimiento, la gente compra combustible a la desesperada. Algunas gasolineras se quedan sin existencias.',
      note: 'Esquema ilustrativo. Falta de combustible en varios estados, según la prensa.',
      heading: 'El efecto dominó',
      body: 'Para la mayoría de la gente, el ataque llegó en forma de colas y surtidores vacíos. Parte del problema vino del pánico de compra.',
      technical:
        'La prensa informó de desabastecimiento en Alabama, Florida, Georgia, Carolina del Norte y Carolina del Sur, cuando el cierre cumplía cuatro días.',
      defense: 'La información clara y a tiempo reduce el pánico y sus efectos.',
    },
    pay: {
      title: 'Pagar o no pagar',
      narration:
        'El director ejecutivo autoriza el pago de unos 75 bitcoin. Para él, era una decisión difícil, pero la consideraba necesaria para el país.',
      note: 'Según el director ejecutivo, recogido por Axios y la prensa.',
      heading: 'Una decisión incómoda',
      body: 'Pagar alimenta a los delincuentes y no garantiza nada, pero con el servicio parado la presión era enorme. Las autoridades siguen desaconsejándolo.',
      technical:
        'La exigencia fue de unos 75 bitcoin, hacia 4,4 millones de dólares al cambio de entonces. CISA y el FBI no animan a pagar un rescate a delincuentes.',
      defense:
        'Define de antemano, con asesoría legal y de seguridad, cómo se decidirá un pago, antes de estar bajo presión.',
    },
    timeline: {
      title: 'Cinco días de parada',
      narration:
        'El oleoducto se detiene el 7 de mayo y se reactiva el 12, aunque la normalidad completa tarda unos días más.',
      note: 'Fechas según la prensa y el Departamento de Justicia.',
      heading: 'Del ataque al regreso',
      body: 'El reinicio llegó cinco días después, y varios más hicieron falta para que la cadena de suministro se normalizara.',
      technical:
        'El reinicio fue hacia las 17:00 (hora del este) del 12 de mayo. El 15 de mayo todos los sistemas habían vuelto a funcionar con normalidad, según la prensa. El 7 de junio, el DOJ anunció la incautación de parte del rescate.',
      defense:
        'Calcula cuánto tarda en volver tu servicio tras un ataque, no solo cuánto tarda en pararse.',
    },
    seized: {
      title: 'Seguir el dinero',
      narration:
        'El 7 de junio el Departamento de Justicia anuncia que ha recuperado más de sesenta bitcoin del rescate, siguiendo sus movimientos.',
      note: 'Cifras del Departamento de Justicia (63,7 bitcoin, unos 2,3 millones de dólares).',
      heading: 'El dinero deja huella',
      body: 'Los bitcoin se pueden rastrear en un registro público. Las autoridades siguieron los movimientos hasta una cartera cuya clave tenían.',
      technical:
        'El DOJ incautó 63,7 bitcoin, unos 2,3 millones de dólares, de aproximadamente 75 pagados. Fue la primera gran operación de su grupo de trabajo contra el ransomware.',
      defense: 'Avisar pronto a las autoridades aumenta las posibilidades de recuperar algo.',
    },
    directive: {
      title: 'Obligar a avisar',
      narration:
        'El 27 de mayo, la TSA obliga a las empresas de oleoductos a notificar los ciberataques y a revisar sus defensas.',
      note: 'Directiva de seguridad de la TSA, según S&P Global y la prensa.',
      heading: 'La respuesta del gobierno',
      body: 'Hasta entonces, el sector solo tenía recomendaciones voluntarias. Tras el ataque, algunas medidas pasaron a ser obligatorias.',
      technical:
        'Las empresas tenían que notificar incidentes a CISA, designar un coordinador de ciberseguridad disponible las 24 horas y revisar sus prácticas, informando de carencias en 30 días.',
      defense:
        'Notificar un incidente a las autoridades ayuda a proteger también a otras empresas.',
    },
    forgotten: {
      title: 'Lo que no estaba en el inventario',
      narration:
        'El acceso por el que entraron no estaba en los análisis del equipo. Lo que no se conoce no se puede proteger.',
      note: 'Esquema ilustrativo; según Bank Info Security, el equipo de TI desconocía esa VPN.',
      heading: 'La puerta sin inventario',
      body: 'La empresa vigilaba sus accesos conocidos, y el atacante usó el que no lo era. Un inventario incompleto es un punto ciego.',
      technical:
        'Según la prensa, el equipo de TI no sabía de la existencia de la VPN que los atacantes aprovecharon. El director ejecutivo declaró que ya se había cerrado.',
      defense: 'Inventaría y revisa todos los accesos remotos, también los antiguos.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Segundo factor en los accesos remotos, un inventario completo, redes separadas y copias aisladas reducen el riesgo de un ataque así.',
      heading: 'Lo básico, bien hecho',
      body: 'Ninguna medida es magia: es la suma de segundo factor, segmentación, inventario, copias y práctica de respuesta.',
      technical:
        'CISA recomienda exigir MFA, segmentar TI y TO, mantener copias aisladas y probadas, restringir el acceso remoto y probar con regularidad los controles manuales.',
      defense: 'Revisa hoy quién puede entrar desde fuera y con qué.',
    },
  },
  nodes: {
    itsystems: 'Sistemas informáticos',
    decision: 'Decisión de parar',
    opsystems: 'Control del oleoducto',
    colonial: 'Colonial',
    wallet: 'Cartera de bitcoin',
    fbi: 'FBI',
    scan: 'Análisis de TI',
    known: 'Accesos conocidos',
    unknown: 'Acceso olvidado',
    inventory: 'Inventario',
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    inside: 'Los atacantes están dentro de la red de oficina',
    deploy: 'Lanzan el ransomware DarkSide',
    it: 'Los sistemas informáticos quedan afectados',
    ot: 'Control del oleoducto: sin indicios de afectación directa',
    decide: 'El director ejecutivo autoriza el pago',
    amount: 'Unos 75 bitcoin, hacia 4,4 millones de dólares',
    advice: 'CISA y el FBI no recomiendan pagar a los delincuentes',
    fbi: 'La empresa lo comunica al FBI',
    tsa: '27 de mayo de 2021: directiva de seguridad de la TSA',
    report: 'Notificar los incidentes a CISA',
    coordinator: 'Designar un coordinador disponible las 24 horas',
    review: 'Revisar prácticas e informar de carencias en 30 días',
  },
  counters: {
    recovered: 'bitcoin recuperados por el DOJ',
  },
  ransom: {
    title: '¡Sus sistemas están cifrados!',
    body: 'Si quiere recuperarlos, debe pagar en bitcoin. (Recreación: esta pantalla no hace nada y no incluye importes ni direcciones reales).',
    pay: 'Pago en bitcoin (recreación)',
  },
  milestones: {
    attack: '7 de mayo: el ataque',
    restart: '12 de mayo: se reanuda el servicio',
    seized: '7 de junio: el DOJ recupera parte del rescate',
  },
  measures: {
    mfa: 'Segundo factor en accesos remotos',
    inventory: 'Inventariar todos los accesos',
    segment: 'Separar TI y TO',
    backups: 'Copias aisladas y probadas',
    manual: 'Practicar los controles manuales',
    report: 'Avisar pronto a las autoridades',
  },
  ending: {
    stats: {
      miles: {
        value: '~{{n, number}}',
        label: 'millas de oleoducto (prensa)',
      },
      days: {
        value: '{{n, number}}',
        label: 'días hasta reanudar el servicio',
      },
      btc: {
        value: '~{{n, number}}',
        label: 'bitcoin pagados (unos 4,4 millones de dólares)',
      },
      recovered: {
        value: '{{n, number}}',
        label: 'bitcoin recuperados por el DOJ (unos 2,3 millones)',
      },
    },
    lessons: {
      oldaccess: 'Una cuenta antigua sin segundo factor bastó para entrar.',
      segment: 'Separar TI y TO permitió que el control del oleoducto no cayera.',
      pay: 'Pagar es una decisión terrible: prepárala antes de la crisis.',
      dependency: 'Una empresa puede ser un punto de fallo para millones de personas.',
    },
    protections: {
      mfa: 'Exige un segundo factor en todo acceso remoto.',
      inventory: 'Inventaría y cierra los accesos que ya no se usan.',
      segment: 'Segmenta la red informática de la industrial.',
      backups: 'Haz copias aisladas y pruébalas.',
      manual: 'Practica operar sin los sistemas informáticos.',
      report: 'Notifica pronto a las autoridades.',
    },
  },
  cards: {
    artery: {
      kicker: 'Una de las mayores redes de oleoductos',
      main: '8.850 km',
      caption:
        'Más de 5.500 millas según la prensa, con cerca del 45 % del combustible de la costa este (estimación).',
    },
  },
  layers: {
    it: {
      name: 'Tecnología de la información (TI)',
      desc: 'Correo, facturación y ordenadores de oficina.',
    },
    ot: {
      name: 'Tecnología operativa (TO)',
      desc: 'Equipos que gobiernan bombas y válvulas. Debe estar separada de la anterior.',
    },
  },
  flow: {
    oldvpn: {
      name: 'Un acceso antiguo',
      desc: 'Un perfil VPN sin segundo factor y que nadie tenía localizado.',
    },
    itnet: {
      name: 'La red de TI',
      desc: 'Entran con una contraseña válida.',
    },
    shut: {
      name: 'El oleoducto, parado',
      desc: 'Los sistemas de control no estaban afectados; se cierra por precaución.',
    },
  },
  grid: {
    stations: {
      title: 'Gasolineras (esquema ilustrativo)',
      ok: 'Con combustible',
      damaged: 'Sin existencias',
    },
  },
};

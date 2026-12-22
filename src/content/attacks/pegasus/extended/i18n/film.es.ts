/** Textos de la versión extendida de Pegasus. */
export const filmEs = {
  title: 'Pegasus, a fondo',
  subtitle: 'La historia completa del programa espía comercial',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo alegado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: 'Agosto de 2016',
      narration:
        'Agosto de dos mil dieciséis. Un teléfono, que llevamos siempre encima, es también la herramienta de trabajo de periodistas y activistas. Esta es la historia de un mensaje de texto que no se abrió, y de lo que reveló sobre la vigilancia comercial.',
      heading: 'El teléfono como objetivo',
      body: 'Concentra mensajes, fotos, ubicación y contactos: por eso es un blanco valioso.',
    },
    sms: {
      title: 'Un mensaje de texto',
      narration:
        'En agosto de dos mil dieciséis, un defensor de derechos humanos de los Emiratos, Ahmed Mansoor, recibe mensajes de texto que prometen nuevos secretos sobre detenidos torturados en cárceles del país, con un enlace. En lugar de pulsarlo, los reenvía a investigadores. Pulsar un enlace habría bastado para infectarlo.',
      note: 'Citizen Lab (2016). Bandeja simulada; el texto no es el real.',
      heading: 'Desconfiar salvó el teléfono',
      body: 'Pulsar un enlace habría bastado para infectarlo.',
      technical:
        'Citizen Lab: SMS del 10 y 11 de agosto de 2016 con un enlace que prometía «nuevos secretos»; Mansoor no lo pulsó y los envió al laboratorio. TechCrunch sitúa la recepción en el laboratorio el 12 de agosto: las fuentes difieren en el día.',
      defense:
        'Ante un enlace inesperado que apela a tu curiosidad, no lo pulses: reenvíalo a quien pueda analizarlo.',
    },
    trident: {
      title: 'Tres fallos desconocidos',
      narration:
        'Los investigadores descubrieron que el enlace habría encadenado tres fallos del iPhone que Apple aún no conocía, y que habría instalado un programa espía. Lo llamaron Trident. Tres vulnerabilidades desconocidas para el fabricante: no había parche posible.',
      note: 'Esquema ilustrativo. Citizen Lab y TechCrunch. No se explica el funcionamiento.',
      heading: 'Un día cero tras otro',
      body: 'Tres vulnerabilidades desconocidas para el fabricante: no había parche posible.',
      technical:
        'Citizen Lab: una cadena de tres «días cero» (tres CVE de 2016) bautizada Trident. TechCrunch: la primera estaba en Safari. Apple los corrigió en iOS 9.3.5.',
      defense: 'Instala las actualizaciones de seguridad en cuanto salgan.',
    },
    patch: {
      title: 'Apple, en diez días',
      narration:
        'Citizen Lab avisó a Apple el quince de agosto, y Apple lo corrigió en diez días con iOS nueve punto tres punto cinco. El informe se publicó a la vez que el parche. Informar primero al fabricante permitió publicar con el arreglo ya disponible.',
      note: 'Citizen Lab y TechCrunch.',
      heading: 'Divulgación coordinada',
      body: 'Informar primero al fabricante permitió publicar con el arreglo ya disponible.',
      technical:
        'TechCrunch: Citizen Lab avisó a Apple el 15 de agosto; los tres fallos se corrigieron «en los diez días» siguientes. Citizen Lab publicó el informe el 24 de agosto, coincidiendo con iOS 9.3.5. Apple: «Lo corregimos de inmediato».',
      defense: 'Aplica la actualización pendiente hoy mismo.',
    },
    vendor: {
      title: 'Una empresa y su producto',
      narration:
        'Pegasus lo desarrolla NSO Group, una empresa israelí que dice vender solo a gobiernos, para investigar delitos. Citizen Lab lo describe como un producto de interceptación legal exclusivo para gobiernos. Una herramienta pensada para investigar crímenes puede usarse contra opositores.',
      note: 'Citizen Lab y TechCrunch (declaración de NSO).',
      heading: 'Vigilancia comercial',
      body: 'Una herramienta pensada para investigar crímenes puede usarse contra opositores.',
      technical:
        'NSO (2016, vía TechCrunch): sus clientes se obligan a usarla «de forma lícita» y «solo para la prevención e investigación de delitos». Citizen Lab: la describe como un producto de «interceptación legal» exclusivo para gobiernos.',
      defense: 'Distingue lo que dice el fabricante de lo que documentan los investigadores.',
    },
    uae: {
      title: '¿Quién lo usó?',
      narration:
        'Citizen Lab concluyó que los indicios apuntaban al Gobierno de los Emiratos como probable operador, pero no lo afirmó con certeza. Mansoor ya había sido objetivo de otros programas espía. Los gobiernos no suelen reconocer estas operaciones.',
      note: 'Citizen Lab. Localización aproximada.',
      heading: 'Probable, no probado',
      body: 'Los gobiernos no suelen reconocer estas operaciones.',
      technical:
        'Citizen Lab: los indicios «apuntan al Gobierno de los Emiratos como probable operador». Mansoor ya había sido objetivo de FinFisher (2011) y Hacking Team (2012). NSO dijo que no conocía ni podía confirmar los casos concretos.',
      defense: 'La atribución en este tipo de casos es una conclusión razonada, no una sentencia.',
    },
    zeroclick: {
      title: 'Sin pulsar nada',
      narration:
        'Los llamados ataques de clic cero no necesitan que la víctima haga nada. El caso de WhatsApp, años después, mostró a un programa espía de este tipo contra más de mil cuatrocientos usuarios. Ya no basta con desconfiar del enlace.',
      note: 'Amnesty y TechCrunch. Consola explicativa. Sin detalles técnicos.',
      heading: 'El eslabón humano deja de contar',
      body: 'Ya no basta con desconfiar del enlace.',
      technical:
        'Amnesty: la demanda de WhatsApp (octubre de 2019) afecta a «más de 1.400 dispositivos». TechCrunch: WhatsApp dijo que fueron objetivo más de cien defensores de derechos humanos, periodistas y miembros de la sociedad civil, además de funcionarios y diplomáticos.',
      defense: 'Mantén el sistema y las aplicaciones al día; reinicia con regularidad.',
    },
    court: {
      title: 'Los tribunales',
      narration:
        'En dos mil veinticuatro, una jueza declaró a NSO responsable de infringir leyes de piratería informática. En dos mil veinticinco, un jurado la condenó a pagar más de ciento sesenta y siete millones de dólares. NSO dice que estudiará recurrir. La empresa niega abusos y anuncia que recurrirá.',
      note: 'TechCrunch (2024), Amnesty y Meta (2025). El desglose de la cifra no se leyó en las fuentes.',
      heading: 'Primera sentencia de este tipo',
      body: 'La empresa niega abusos y anuncia que recurrirá.',
      technical:
        'TechCrunch: el 20-XII-2024, la jueza Phyllis Hamilton declaró a NSO responsable de violar leyes federales y estatales de piratería informática y los términos de WhatsApp. Amnesty (2025): indemnización de «más de 167 millones de dólares». NSO dijo que examinaría el veredicto y estudiaría una apelación.',
      defense:
        'Los litigios pueden dar información pública que las víctimas no tendrían de otro modo.',
    },
    dispute: {
      title: 'Lo discutido',
      narration:
        'NSO sostiene que su tecnología previene delitos graves y terrorismo. Amnistía Internacional sostiene que ha estado implicada en graves violaciones de derechos humanos. Lo que se ha probado en juicio se limita al caso de WhatsApp. Los casos concretos de abuso por parte de gobiernos clientes se documentan caso a caso.',
      note: 'Amnesty (2025) y TechCrunch (2024). Consola explicativa.',
      heading: 'Dos relatos enfrentados',
      body: 'Los casos concretos de abuso por parte de gobiernos clientes se documentan caso a caso.',
      technical:
        'NSO (vía Amnesty): su tecnología previene «delitos graves y terrorismo» y los organismos gubernamentales la usan de forma responsable. Amnesty: NSO «ha estado implicada en graves violaciones de derechos humanos contra la sociedad civil». Meta: el juicio mostró que NSO «instala y extrae» los datos y que WhatsApp «no fue su único objetivo».',
      defense: 'Pide pruebas concretas cuando se habla de usos legítimos o de abusos.',
    },
    timeline: {
      title: 'Nueve años',
      narration:
        'De la primera detección pública a la condena de un jurado pasaron casi nueve años. La lucha judicial fue más lenta que la técnica.',
      note: 'Fechas aproximadas de Citizen Lab, Amnesty y Meta.',
      heading: 'Cronología',
      body: 'La lucha judicial fue más lenta que la técnica.',
      technical:
        '24-VIII-2016: informe de Citizen Lab; octubre de 2019: demanda de WhatsApp; 20-XII-2024: responsabilidad declarada; mayo de 2025: veredicto del jurado.',
      defense: 'Documenta incidentes: la evidencia útil llega años después.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Actualizar el sistema, no pulsar enlaces inesperados, reiniciar con regularidad, reducir lo que se guarda en el teléfono, informar a quien pueda analizarlo y exigir marcos legales claros. Las dos primeras medidas son las que citan las fuentes leídas.',
      heading: 'Para el usuario y para la sociedad',
      body: 'Las dos primeras medidas son las que citan las fuentes leídas.',
      technical:
        'Citizen Lab: «animamos a todos los usuarios de Apple a instalar la actualización cuanto antes». El resto son buenas prácticas generales; las fuentes leídas no mencionan Modo de aislamiento ni reinicios.',
      defense:
        'Si eres periodista o activista, contacta con organizaciones que analicen dispositivos.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El caso dejó cuatro lecciones. Desconfiar de un enlace llamativo salvó el teléfono de Mansoor. Un parche en diez días muestra el valor de la divulgación coordinada. Los ataques sin clic hacen insuficiente la cautela del usuario. Y el uso legítimo y el abuso se discuten: lo probado en juicio se limita al caso de WhatsApp.',
      heading: 'Defensa en capas',
      body: 'Actualizar, desconfiar, reducir lo que se guarda y exigir marcos legales claros.',
      defense: 'Instala hoy las actualizaciones pendientes: es lo que más protege.',
    },
  },
  inbox: {
    title: 'Mensajes',
    bait: {
      from: 'Remitente desconocido',
      subject: 'Nuevos secretos sobre los detenidos',
      preview: 'Pulsa el enlace para verlos.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    zc1: 'Mensajes de clic cero: la víctima no hace nada',
    zc2: 'Más de 1.400 dispositivos, según la demanda de WhatsApp',
    zc3: 'Entre ellos, defensores de derechos humanos y periodistas',
    nsosays: 'NSO: previene delitos graves y terrorismo',
    amnesty: 'Amnistía: implicada en graves violaciones de derechos',
    meta: 'Meta: WhatsApp no fue su único objetivo',
    unknown: 'NSO anuncia que estudiará recurrir',
  },
  flow: {
    link: {
      name: 'Enlace en un mensaje',
      desc: 'Lo que recibió la víctima.',
    },
    chain: {
      name: 'Tres fallos desconocidos',
      desc: 'Sin parche disponible.',
    },
    spy: {
      name: 'Programa espía',
      desc: 'Habría instalado Pegasus.',
    },
  },
  places: {
    abudhabi: 'Emiratos Árabes Unidos',
    toronto: 'Toronto (Citizen Lab)',
    cupertino: 'California (Apple)',
  },
  docs: {
    nso: {
      title: 'La empresa',
      stamp: 'Citizen Lab',
      l1: 'NSO Group, de Israel.',
      l2: 'Pegasus, producto de interceptación legal.',
      l3: 'Vendido solo a gobiernos, según ella.',
    },
    claims: {
      title: 'Lo que dice',
      stamp: 'TechCrunch',
      l1: 'Uso lícito, solo contra delitos.',
      l2: 'No confirma casos concretos.',
      l3: 'Los investigadores documentan abusos.',
    },
    ruling: {
      title: 'La sentencia previa',
      stamp: '20 de diciembre de 2024',
      l1: 'Responsable de violar leyes de piratería.',
      l2: 'Por infectar dispositivos mediante WhatsApp.',
      l3: 'Falta de transparencia en el proceso.',
    },
    verdict: {
      title: 'El jurado',
      stamp: 'Mayo de 2025',
      l1: 'Más de 167 millones de dólares.',
      l2: 'Cifra de Amnistía Internacional.',
      l3: 'NSO estudiará recurrir.',
    },
  },
  milestones: {
    sms: '10 de agosto de 2016: los SMS a Mansoor',
    apple: '15 de agosto: aviso a Apple',
    report: '24 de agosto: informe y parche',
    mansoor: '24 de agosto de 2016: informe de Citizen Lab',
    suit: 'Octubre de 2019: demanda de WhatsApp',
    ruling: '20 de diciembre de 2024: responsabilidad declarada',
    jury: 'Mayo de 2025: veredicto del jurado',
  },
  measures: {
    update: 'Actualizar el sistema',
    links: 'No pulsar enlaces inesperados',
    restart: 'Reiniciar con regularidad',
    minimize: 'Guardar menos en el teléfono',
    report: 'Informar a quien pueda analizarlo',
    law: 'Marcos legales claros',
  },
  cards: {
    intro: {
      kicker: 'Pegasus',
      main: 'Agosto de 2016',
      caption: 'Un mensaje de texto que no se abrió.',
    },
  },
  layers: {
    curiosit: {
      name: 'Cautela',
      desc: 'Ante enlaces inesperados.',
    },
    updateit: {
      name: 'Actualizaciones',
      desc: 'Al día, siempre.',
    },
    clicklessit: {
      name: 'Reinicios y mínimo de datos',
      desc: 'Reducen la exposición.',
    },
    limitsit: {
      name: 'Marco legal',
      desc: 'Claro y exigible.',
    },
  },
  ending: {
    stats: {
      flaws: {
        value: '{{n, number}}',
        label: 'fallos desconocidos encadenados (Citizen Lab)',
      },
      days: {
        value: '~{{n, number}}',
        label: 'días que tardó Apple en corregirlos',
      },
      users: {
        value: '>{{n, number}}',
        label: 'usuarios en la demanda de WhatsApp',
      },
      years: {
        value: '~{{n, number}}',
        label: 'años de la detección al veredicto',
      },
    },
    lessons: {
      curiosity: 'Desconfiar de un enlace llamativo salvó el teléfono de Mansoor.',
      update: 'Un parche en diez días muestra el valor de la divulgación coordinada.',
      clickless: 'Los ataques sin clic hacen insuficiente la cautela del usuario.',
      limits:
        'El uso legítimo y el abuso se discuten: lo probado en juicio se limita al caso de WhatsApp.',
    },
    protections: {
      update: 'Mantén el sistema y las aplicaciones al día.',
      links: 'No pulses enlaces inesperados.',
      restart: 'Reinicia el teléfono con regularidad.',
      minimize: 'Guarda en el teléfono solo lo necesario.',
      report: 'Informa a organizaciones que analizan dispositivos.',
      law: 'Apoya marcos legales claros para la vigilancia.',
    },
  },
};

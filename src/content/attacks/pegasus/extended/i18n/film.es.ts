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
    whatis: {
      title: 'Qué es un programa espía',
      narration:
        'Un programa espía es software que se instala en un dispositivo sin que su dueño lo sepa, para observar lo que hace. En un teléfono eso puede significar leer mensajes, ver contactos o seguir la ubicación. Pegasus es un caso comercial: lo vende una empresa a gobiernos. Lo que cambia respecto al delito común es el objetivo. No busca a miles de personas para estafarlas, sino a personas concretas, elegidas una a una, como periodistas o defensores de derechos.',
      heading: 'Vigilancia dirigida',
      body: 'Una explicación general; no describe el funcionamiento de Pegasus.',
    },
    sms: {
      title: 'Un mensaje de texto',
      narration:
        'En agosto de dos mil dieciséis, un defensor de derechos humanos de los Emiratos, Ahmed Mansoor, recibe mensajes de texto que prometen nuevos secretos sobre detenidos torturados en cárceles del país, con un enlace. En lugar de pulsarlo, los reenvía a investigadores. Pulsar un enlace habría bastado para infectarlo. En la práctica: ante un enlace inesperado que apela a tu curiosidad, no lo pulses: reenvíalo a quien pueda analizarlo.',
      note: 'Citizen Lab (2016). Bandeja simulada; el texto no es el real.',
      heading: 'Desconfiar salvó el teléfono',
      body: 'Pulsar un enlace habría bastado para infectarlo.',
      technical:
        'Citizen Lab: SMS del 10 y 11 de agosto de 2016 con un enlace que prometía «nuevos secretos»; Mansoor no lo pulsó y los envió al laboratorio. TechCrunch sitúa la recepción en el laboratorio el 12 de agosto: las fuentes difieren en el día.',
      defense:
        'Ante un enlace inesperado que apela a tu curiosidad, no lo pulses: reenvíalo a quien pueda analizarlo.',
    },
    mansoor: {
      title: 'Quién era Ahmed Mansoor',
      narration:
        'Mansoor era un defensor de derechos humanos de los Emiratos. Citizen Lab recuerda que ya había sido objetivo de otros programas espía: FinFisher en dos mil once y Hacking Team en dos mil doce. Es decir, no era la primera vez que alguien intentaba vigilarlo. Esa experiencia explica su reflejo: cuando llegó el mensaje con un enlace y una promesa de secretos, en lugar de abrirlo lo envió a investigadores.',
      heading: 'Un objetivo con experiencia',
      body: 'Mansoor ya había sido objetivo de FinFisher (2011) y Hacking Team (2012).',
    },
    trident: {
      title: 'Tres fallos desconocidos',
      narration:
        'Los investigadores descubrieron que el enlace habría encadenado tres fallos del iPhone que Apple aún no conocía, y que habría instalado un programa espía. Lo llamaron Trident. Tres vulnerabilidades desconocidas para el fabricante: no había parche posible. En la práctica: instala las actualizaciones de seguridad en cuanto salgan.',
      note: 'Esquema ilustrativo. Citizen Lab y TechCrunch. No se explica el funcionamiento.',
      heading: 'Un día cero tras otro',
      body: 'Tres vulnerabilidades desconocidas para el fabricante: no había parche posible.',
      technical:
        'Citizen Lab: una cadena de tres «días cero» (tres CVE de 2016) bautizada Trident. TechCrunch: la primera estaba en Safari. Apple los corrigió en iOS 9.3.5.',
      defense: 'Instala las actualizaciones de seguridad en cuanto salgan.',
    },
    lab: {
      title: 'El trabajo del laboratorio',
      narration:
        'Citizen Lab es un grupo de investigación de la Universidad de Toronto. Recibió los mensajes de Mansoor y los analizó en un entorno aislado. Así descubrió que el enlace conducía a una cadena de tres fallos del iPhone, tres vulnerabilidades registradas ese año. TechCrunch añade que la primera estaba en Safari. El laboratorio no explicó el funcionamiento paso a paso, y tampoco lo hacemos aquí: lo importante es el resultado, un programa espía que habría tomado el control del teléfono.',
      heading: 'Analizar sin infectar',
      body: 'Un entorno aislado permite estudiar un ataque sin sufrirlo.',
    },
    patch: {
      title: 'Apple, en diez días',
      narration:
        'Citizen Lab avisó a Apple el quince de agosto, y Apple lo corrigió en diez días con iOS nueve punto tres punto cinco. El informe se publicó a la vez que el parche. Informar primero al fabricante permitió publicar con el arreglo ya disponible. En la práctica: aplica la actualización pendiente hoy mismo.',
      note: 'Citizen Lab y TechCrunch.',
      heading: 'Divulgación coordinada',
      body: 'Informar primero al fabricante permitió publicar con el arreglo ya disponible.',
      technical:
        'TechCrunch: Citizen Lab avisó a Apple el 15 de agosto; los tres fallos se corrigieron «en los diez días» siguientes. Citizen Lab publicó el informe el 24 de agosto, coincidiendo con iOS 9.3.5. Apple: «Lo corregimos de inmediato».',
      defense: 'Aplica la actualización pendiente hoy mismo.',
    },
    zeroday: {
      title: 'Qué es un día cero',
      narration:
        'Un día cero es un fallo que el fabricante aún no conoce, así que no existe parche. Quien lo descubre primero tiene ventaja. Cuando un laboratorio avisa al fabricante antes de publicar, convierte un arma secreta en un problema resuelto.',
      heading: 'Un secreto que caduca',
      body: 'Avisar al fabricante hace que el fallo deje de servir.',
    },
    vendor: {
      title: 'Una empresa y su producto',
      narration:
        'Pegasus lo desarrolla NSO Group, una empresa israelí que dice vender solo a gobiernos, para investigar delitos. Citizen Lab lo describe como un producto de interceptación legal exclusivo para gobiernos. Una herramienta pensada para investigar crímenes puede usarse contra opositores. En la práctica: distingue lo que dice el fabricante de lo que documentan los investigadores.',
      note: 'Citizen Lab y TechCrunch (declaración de NSO).',
      heading: 'Vigilancia comercial',
      body: 'Una herramienta pensada para investigar crímenes puede usarse contra opositores.',
      technical:
        'NSO (2016, vía TechCrunch): sus clientes se obligan a usarla «de forma lícita» y «solo para la prevención e investigación de delitos». Citizen Lab: la describe como un producto de «interceptación legal» exclusivo para gobiernos.',
      defense: 'Distingue lo que dice el fabricante de lo que documentan los investigadores.',
    },
    disclosure: {
      title: 'Por qué se avisa antes de publicar',
      narration:
        'Citizen Lab avisó a Apple el quince de agosto y publicó el veinticuatro, cuando el arreglo ya estaba disponible. Es lo que se llama divulgación coordinada. Tiene un coste: hay un periodo en que solo lo saben el laboratorio y el fabricante. Pero la alternativa es peor, porque publicar un fallo sin parche daría a otros atacantes la información que no tenían. TechCrunch recoge que Apple dijo que lo corrigió de inmediato.',
      heading: 'Esperar para proteger a más gente',
      body: 'Publicar con el parche listo reduce el daño.',
    },
    uae: {
      title: '¿Quién lo usó?',
      narration:
        'Citizen Lab concluyó que los indicios apuntaban al Gobierno de los Emiratos como probable operador, pero no lo afirmó con certeza. Mansoor ya había sido objetivo de otros programas espía. Los gobiernos no suelen reconocer estas operaciones. En la práctica: la atribución en este tipo de casos es una conclusión razonada, no una sentencia.',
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
        'Los llamados ataques de clic cero no necesitan que la víctima haga nada. El caso de WhatsApp, años después, mostró a un programa espía de este tipo contra más de mil cuatrocientos usuarios. Ya no basta con desconfiar del enlace. En la práctica: mantén el sistema y las aplicaciones al día; reinicia con regularidad.',
      note: 'Amnesty y TechCrunch. Consola explicativa. Sin detalles técnicos.',
      heading: 'El eslabón humano deja de contar',
      body: 'Ya no basta con desconfiar del enlace.',
      technical:
        'Amnesty: la demanda de WhatsApp (octubre de 2019) afecta a «más de 1.400 dispositivos». TechCrunch: WhatsApp dijo que fueron objetivo más de cien defensores de derechos humanos, periodistas y miembros de la sociedad civil, además de funcionarios y diplomáticos.',
      defense: 'Mantén el sistema y las aplicaciones al día; reinicia con regularidad.',
    },
    whatsapp: {
      title: 'El caso de WhatsApp',
      narration:
        'Años después, la demanda de WhatsApp contra NSO, presentada en octubre de dos mil diecinueve, afectaba a más de mil cuatrocientos dispositivos, según Amnistía. TechCrunch cuenta que WhatsApp dijo que más de cien defensores de derechos humanos, periodistas y miembros de la sociedad civil fueron objetivo, además de funcionarios y diplomáticos. Es el único caso cuyo resultado se ha probado en un juicio; para los demás, las fuentes leídas documentan acusaciones, no sentencias.',
      heading: 'El caso que sí llegó a juicio',
      body: 'Lo probado en juicio se limita al caso de WhatsApp.',
    },
    court: {
      title: 'Los tribunales',
      narration:
        'En dos mil veinticuatro, una jueza declaró a NSO responsable de infringir leyes de piratería informática. En dos mil veinticinco, un jurado la condenó a pagar más de ciento sesenta y siete millones de dólares. NSO dice que estudiará recurrir. La empresa niega abusos y anuncia que recurrirá. En la práctica: los litigios pueden dar información pública que las víctimas no tendrían de otro modo.',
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
        'NSO sostiene que su tecnología previene delitos graves y terrorismo. Amnistía Internacional sostiene que ha estado implicada en graves violaciones de derechos humanos. Lo que se ha probado en juicio se limita al caso de WhatsApp. Los casos concretos de abuso por parte de gobiernos clientes se documentan caso a caso. En la práctica: pide pruebas concretas cuando se habla de usos legítimos o de abusos.',
      note: 'Amnesty (2025) y TechCrunch (2024). Consola explicativa.',
      heading: 'Dos relatos enfrentados',
      body: 'Los casos concretos de abuso por parte de gobiernos clientes se documentan caso a caso.',
      technical:
        'NSO (vía Amnesty): su tecnología previene «delitos graves y terrorismo» y los organismos gubernamentales la usan de forma responsable. Amnesty: NSO «ha estado implicada en graves violaciones de derechos humanos contra la sociedad civil». Meta: el juicio mostró que NSO «instala y extrae» los datos y que WhatsApp «no fue su único objetivo».',
      defense: 'Pide pruebas concretas cuando se habla de usos legítimos o de abusos.',
    },
    gaps: {
      title: 'Lo que no sabemos',
      narration:
        'Conviene decir qué falta. La página de The Hacker News dio un error de acceso, así que el desglose del veredicto entre daños compensatorios y punitivos no se leyó: solo se cita la cifra de Amnistía. No se leyó nada sobre la demanda de Apple de dos mil veintiuno ni sobre la lista de entidades del Departamento de Comercio, y no se afirman. Y el día en que los mensajes llegaron al laboratorio difiere: Citizen Lab habla del diez u once de agosto y TechCrunch del doce.',
      heading: 'Los huecos, a la vista',
      body: 'Lo no leído no se afirma.',
    },
    timeline: {
      title: 'Nueve años',
      narration:
        'De la primera detección pública a la condena de un jurado pasaron casi nueve años. La lucha judicial fue más lenta que la técnica. En la práctica: documenta incidentes: la evidencia útil llega años después.',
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
        'Actualizar el sistema, no pulsar enlaces inesperados, reiniciar con regularidad, reducir lo que se guarda en el teléfono, informar a quien pueda analizarlo y exigir marcos legales claros. Las dos primeras medidas son las que citan las fuentes leídas. En la práctica: si eres periodista o activista, contacta con organizaciones que analicen dispositivos.',
      heading: 'Para el usuario y para la sociedad',
      body: 'Las dos primeras medidas son las que citan las fuentes leídas.',
      technical:
        'Citizen Lab: «animamos a todos los usuarios de Apple a instalar la actualización cuanto antes». El resto son buenas prácticas generales; las fuentes leídas no mencionan Modo de aislamiento ni reinicios.',
      defense:
        'Si eres periodista o activista, contacta con organizaciones que analicen dispositivos.',
    },
    journalist: {
      title: 'Si eres un objetivo posible',
      narration:
        'La mayoría de la gente no será objetivo de una herramienta así, y es importante no caer en el pánico. Pero quien lo sea, por su trabajo como periodista o activista, tiene pasos útiles. Mantener el teléfono actualizado. No abrir enlaces inesperados. Guardar lo mínimo. Y contactar con organizaciones especializadas que puedan analizar el dispositivo, como hizo Mansoor al enviar los mensajes a investigadores. Las fuentes leídas solo citan explícitamente la actualización.',
      heading: 'Proporción y prudencia',
      body: 'Solo la actualización se cita explícitamente en las fuentes leídas.',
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
    x_mansoor_1: '2011: objetivo de FinFisher (Citizen Lab)',
    x_mansoor_2: '2012: objetivo de Hacking Team (Citizen Lab)',
    x_mansoor_3: 'Agosto de 2016: mensajes con un enlace y una promesa',
    x_mansoor_4: 'No lo pulsa: los envía a investigadores',
    x_lab_1: 'Mensajes recibidos por Citizen Lab (Toronto)',
    x_lab_2: 'Análisis en un entorno aislado',
    x_lab_3: 'Cadena de tres fallos de 2016, llamada Trident',
    x_lab_4: 'Se publica sin detalles reproducibles',
    x_disclosure_1: '15 de agosto: aviso a Apple',
    x_disclosure_2: 'Apple corrige en unos diez días (iOS 9.3.5)',
    x_disclosure_3: '24 de agosto: se publica el informe con el parche',
    x_disclosure_4: 'Alternativa: publicar sin parche, un riesgo mayor',
    x_whatsapp_1: 'Octubre de 2019: demanda de WhatsApp contra NSO',
    x_whatsapp_2: 'Más de 1.400 dispositivos (Amnistía)',
    x_whatsapp_3: 'Más de 100 defensores, periodistas y sociedad civil (WhatsApp)',
    x_whatsapp_4: 'Único caso con resultado probado en juicio',
    x_gaps_1: 'Desglose del veredicto: no se leyó (403)',
    x_gaps_2: 'Demanda de Apple de 2021: no se leyó, no se afirma',
    x_gaps_3: 'Lista de entidades de Comercio: no se leyó',
    x_gaps_4: 'Llegada al laboratorio: 10-11 de agosto (Citizen Lab) frente a 12 (TechCrunch)',
    x_journalist_1: 'Mantén el teléfono actualizado',
    x_journalist_2: 'No abras enlaces inesperados',
    x_journalist_3: 'Guarda en él lo mínimo',
    x_journalist_4: 'Contacta con quien pueda analizarlo',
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
    toronto: 'Toronto',
    cupertino: 'California',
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
    whatis: {
      kicker: 'Una idea clave',
      main: 'No busca a todos: busca a alguien en concreto',
      caption: 'Explicación general de la vigilancia dirigida.',
    },
    zeroday: {
      kicker: 'Un día cero',
      main: 'Un fallo que el fabricante aún no conoce: no hay parche',
      caption: 'Definición general; el informe se titula «The Million Dollar Dissident».',
    },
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

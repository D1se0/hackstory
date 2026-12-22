/** Textos de la versión extendida de Target 2013. */
export const filmEs = {
  title: 'Target 2013, a fondo',
  subtitle: 'La historia completa de la llave del proveedor de climatización',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo leído y lo informado a través de la prensa se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: 'Diciembre de 2013',
      narration:
        'Diciembre de dos mil trece. Una de las mayores cadenas de tiendas de Estados Unidos reconoce que los datos de pago de decenas de millones de clientes han sido robados. La entrada no fue por la puerta principal, sino por la de un proveedor de climatización. Esta es la historia de Target.',
      heading: 'Por la puerta de servicio',
      body: 'Los grandes ataques suelen empezar en el eslabón menos vigilado.',
    },
    thirdparty: {
      title: 'Qué es el riesgo de terceros',
      narration:
        'Ninguna empresa trabaja sola. Tiene proveedores de climatización, de limpieza, de logística, a veces con acceso a sus redes para facturar o hacer mantenimiento. Cada acceso concedido a un tercero es una puerta más, y su seguridad depende de la del proveedor, que suele ser una empresa mucho más pequeña. Eso se llama riesgo de terceros, y el caso de Target es el ejemplo más citado: no entraron por la puerta principal, sino por la de un proveedor.',
      heading: 'Una puerta más',
      body: 'Explicación general del concepto.',
    },
    season: {
      title: 'Temporada de compras de 2013',
      narration:
        'En plena temporada navideña de dos mil trece, millones de personas pagan con tarjeta en las tiendas Target. Sin que nadie lo sepa, sus datos están siendo copiados. Pagar es un acto cotidiano; que alguien lo observe, no.',
      note: 'Fecha de la intrusión según las fiscalías: en torno al 12 de noviembre de 2013.',
      heading: 'Compras de cada día, un riesgo invisible',
      body: 'Pagar es un acto cotidiano; que alguien lo observe, no.',
      technical:
        'Las fiscalías estatales sitúan el acceso inicial «en torno al 12-XI-2013»; California habla de datos de pago comprometidos durante la temporada navideña.',
    },
    vendor: {
      title: 'Un proveedor de climatización',
      narration:
        'La puerta de entrada fue un proveedor de calefacción y refrigeración con acceso remoto a la red de Target para facturar. Le robaron sus credenciales. Los atacantes no fueron a por Target: fueron a por quien tenía llave. En la práctica: exige doble factor y mínimo privilegio a todos los proveedores con acceso.',
      note: 'Informe del personal del Senado, tal como lo cuenta CBS; el informe en sí no se pudo leer.',
      heading: 'El eslabón más débil',
      body: 'Los atacantes no fueron a por Target: fueron a por quien tenía llave.',
      technical:
        'CBS: Fazio Mechanical Services, una empresa de Pensilvania con acceso remoto para facturación y gestión de proyectos; sus credenciales se robaron, según el informe, mediante correos de suplantación. Un exgerente de proveedores dijo que Target rara vez exigía doble factor a contratistas de bajo nivel.',
      defense: 'Exige doble factor y mínimo privilegio a todos los proveedores con acceso.',
    },
    stolencreds: {
      title: 'Las credenciales de un proveedor',
      narration:
        'Las fiscalías cuentan que los atacantes accedieron a un servidor de acceso de Target con credenciales robadas de un proveedor externo. El nombre del proveedor viene de CBS, no de las fiscalías. Aquí no se explica cómo se robaron las credenciales ni qué se hizo con ellas dentro. Lo que importa para el aprendizaje es la cadena: un fallo en un tercero que abre una puerta en la empresa grande, sin que nadie lo vea.',
      heading: 'Una cadena de confianza',
      body: 'El nombre del proveedor viene de CBS.',
    },
    chain: {
      title: 'De la llave al servidor',
      narration:
        'Con las credenciales del proveedor, los atacantes entraron en un servidor de acceso de Target. Desde ahí avanzaron hacia el resto de la red. Un acceso con credenciales válidas no hace saltar alarmas de intrusión, y por eso es tan peligroso. En la práctica: vigila el uso de credenciales de terceros y limítalas a lo que necesitan.',
      note: 'Esquema ilustrativo. Según las fiscalías estatales y el informe del Senado.',
      heading: 'Una llave legítima',
      body: 'Un acceso con credenciales válidas no hace saltar alarmas de intrusión, y por eso es tan peligroso.',
      technical:
        'Las fiscalías: los atacantes accedieron a un servidor de acceso de Target con credenciales robadas de un proveedor externo.',
      defense: 'Vigila el uso de credenciales de terceros y limítalas a lo que necesitan.',
    },
    segment: {
      title: 'Sin compartimentos',
      narration:
        'La red no separaba bien lo más sensible del resto. Eso permitió que un acceso de facturación acabara cerca de los terminales de cobro. Si todo está conectado, quien entra por lo pequeño llega a lo grande. En la práctica: segmenta: que los sistemas de pago no sean alcanzables desde accesos de proveedores.',
      note: 'Esquema ilustrativo. Hallazgo del informe del Senado, según CBS.',
      heading: 'Una red plana',
      body: 'Si todo está conectado, quien entra por lo pequeño llega a lo grande.',
      technical:
        'CBS, citando el informe: Target «no aisló sus activos más sensibles del resto de su red».',
      defense:
        'Segmenta: que los sistemas de pago no sean alcanzables desde accesos de proveedores.',
    },
    flatnet: {
      title: 'Una red sin compartimentos',
      narration:
        'CBS, citando el informe del Senado, recoge que Target no aisló sus activos más sensibles del resto de su red. Es decir, una vez dentro, no había paredes entre la parte menos sensible y la que guardaba datos de pago. Segmentar una red es como poner puertas cortafuegos en un edificio: un incendio en un cuarto no pasa a los demás. El acuerdo posterior exigió segmentar el entorno de datos de tarjetas.',
      heading: 'Puertas cortafuegos para una red',
      body: 'La segmentación se exigió después en el acuerdo.',
    },
    alerts: {
      title: 'Las alarmas sonaron',
      narration:
        'El sistema de detección de Target emitió avisos cuando se instaló el programa malicioso y cuando se preparaba la salida de datos. Según el informe del Senado, no se actuó. Una alerta que nadie sigue es ruido. En la práctica: define quién atiende cada alerta y en cuánto tiempo, y mídelo.',
      note: 'NBC (Reuters) y CBS. El informe del Senado no se pudo leer. Consola explicativa.',
      heading: 'Ver la alarma no es atenderla',
      body: 'Una alerta que nadie sigue es ruido.',
      technical:
        'NBC: Target «no respondió a múltiples avisos automáticos» de su programa antiintrusión sobre la instalación del programa malicioso y las vías de salida de los datos. CBS: pudo seguir las alertas o dejar que el sistema eliminara el programa automáticamente.',
      defense: 'Define quién atiende cada alerta y en cuánto tiempo, y mídelo.',
    },
    ignoredalerts: {
      title: 'Avisos que no se atendieron',
      narration:
        'NBC recoge que Target no respondió a múltiples avisos automáticos de su programa antiintrusión sobre la instalación del programa malicioso y las vías de salida de los datos. CBS añade que podía seguir las alertas o dejar que el sistema eliminara el programa automáticamente. La tecnología detectó algo; faltó actuar. Es una enseñanza clásica: tener una alarma no sirve si nadie escucha o si no se ha decidido qué hacer al oírla.',
      heading: 'Una alarma que sonó',
      body: 'Se detectó, pero no se actuó.',
    },
    exfil: {
      title: 'Los datos salen',
      narration:
        'Los datos robados se enviaron a servidores externos, al menos uno en Rusia. El informe dice que una lista de destinos permitidos habría descartado esas conexiones. Una tienda no tiene motivo para hablar con según qué servidores. En la práctica: limita el tráfico saliente a los destinos que tu negocio necesita.',
      note: 'CBS, citando el informe del Senado. Consola explicativa.',
      heading: 'Un tráfico que no debía existir',
      body: 'Una tienda no tiene motivo para hablar con según qué servidores.',
      technical:
        'CBS cita el informe: «una lista blanca podría haber descartado conexiones entre la red de Target y servidores de internet en Rusia».',
      defense: 'Limita el tráfico saliente a los destinos que tu negocio necesita.',
    },
    whitelist: {
      title: 'Una conexión a Rusia',
      narration:
        'CBS cita el informe del Senado: una lista blanca podría haber descartado conexiones entre la red de Target y servidores de internet en Rusia. Una lista blanca es una lista de destinos permitidos: lo que no está en la lista, se bloquea. Es una barrera sencilla de describir y difícil de mantener, porque una empresa grande se comunica con miles de sitios legítimos. Aun así, aquí habría marcado la diferencia, según el informe.',
      heading: 'Permitir solo lo conocido',
      body: 'Lo que dice el informe se cita a través de CBS.',
    },
    scale: {
      title: 'Más de cuarenta y un millones',
      narration:
        'Según las fiscalías, se vieron afectados más de cuarenta y un millones de cuentas de tarjeta, y los datos de contacto de más de sesenta millones de clientes. Las cifras varían según qué datos se cuenten: tarjetas o personas.',
      note: 'Cifras de las fiscalías (CT y DC). California habla de más de 40 millones de clientes.',
      heading: 'Una de las mayores filtraciones de su época',
      body: 'Las cifras varían según qué datos se cuenten: tarjetas o personas.',
      technical:
        'Fiscalías (CT, DC): más de 41 millones de cuentas de tarjeta de pago y datos de contacto de más de 60 millones de clientes. California: más de 40 millones de clientes con datos de tarjeta comprometidos.',
    },
    fortyone: {
      title: 'Dos recuentos',
      narration:
        'Las fiscalías de Connecticut y Washington D. C. hablan de más de cuarenta y un millones de cuentas de tarjeta de pago y de datos de contacto de más de sesenta millones de clientes. California dice más de cuarenta millones de clientes con datos de tarjeta comprometidos. No son cifras contradictorias: miden cosas distintas, cuentas frente a clientes y tarjetas frente a contactos. Se presentan atribuidas, y no se suman.',
      heading: 'No se suman',
      body: 'Cuentas de tarjeta y contactos son unidades distintas.',
    },
    data: {
      title: 'Qué datos',
      narration:
        'Números de tarjeta, caducidad y códigos de verificación, además de nombres, teléfonos y direcciones. También PIN de débito, aunque cifrados. Los de pago caducan; los personales, no. En la práctica: minimiza lo que guardas: lo que no tienes no te lo pueden robar.',
      note: 'Fiscalías (CT y DC).',
      heading: 'Datos para pagar y datos para identificar',
      body: 'Los de pago caducan; los personales, no.',
      technical:
        'Fiscalías: nombres, teléfonos, correos y direcciones; números de tarjeta, caducidad y códigos CVV1; PIN de débito cifrados.',
      defense: 'Minimiza lo que guardas: lo que no tienes no te lo pueden robar.',
    },
    senate: {
      title: 'El informe del Senado',
      narration:
        'En marzo de dos mil catorce, el personal del Comité de Comercio del Senado concluyó que Target dejó pasar varias oportunidades de frenar el ataque. El director financiero declaró ante el Senado. El informe no tuvo acceso a los registros internos de Target. En la práctica: aprende de los informes públicos: describen fallos que se repiten.',
      note: 'NBC (Reuters, 25-III-2014) y CBS. El informe no se pudo leer; se basa en información pública.',
      heading: 'Oportunidades perdidas',
      body: 'El informe no tuvo acceso a los registros internos de Target.',
      technical:
        'NBC: «Target dejó pasar varias oportunidades a lo largo de la cadena de ataque». CBS: el informe se basa en noticias y análisis publicados, no en datos forenses de Target, y reconoce que la historia completa puede no conocerse hasta que termine su análisis forense.',
      defense: 'Aprende de los informes públicos: describen fallos que se repiten.',
    },
    limits: {
      title: 'Un informe con límites',
      narration:
        'NBC cita el informe: Target dejó pasar varias oportunidades a lo largo de la cadena de ataque. Pero CBS señala una cautela clave: el informe se basa en noticias y análisis publicados, no en datos forenses de Target, y reconoce que la historia completa puede no conocerse hasta que termine el análisis forense. El informe del Senado en sí no se pudo leer, y lo que dice se cita a través de CBS y NBC. Es una fuente útil, pero no definitiva.',
      heading: 'Una fuente útil, no definitiva',
      body: 'El informe del Senado no se pudo leer directamente.',
    },
    settlement: {
      title: 'Un acuerdo de dieciocho millones y medio',
      narration:
        'En mayo de dos mil diecisiete, Target pagó dieciocho millones y medio de dólares en un acuerdo con cuarenta y siete estados y Washington. Se comprometió a reforzar su seguridad. Más importante que el dinero fue lo que se obligó a cambiar. En la práctica: las sanciones suelen venir con obligaciones concretas: son una lista de lo que se esperaba que hicieras.',
      note: 'Fiscalías de Connecticut, California y el Distrito de Columbia.',
      heading: 'La mayor sanción multiestatal por una filtración de datos, hasta entonces',
      body: 'Más importante que el dinero fue lo que se obligó a cambiar.',
      technical:
        'El 23-V-2017: 18,5 millones de dólares. Target debe mantener un programa de seguridad con un responsable, una evaluación independiente, segmentar el entorno de datos de tarjetas y exigir doble factor en ciertas cuentas.',
      defense:
        'Las sanciones suelen venir con obligaciones concretas: son una lista de lo que se esperaba que hicieras.',
    },
    deal: {
      title: 'Lo que firmó Target',
      narration:
        'El veintitrés de mayo de dos mil diecisiete, Target acordó pagar dieciocho millones y medio de dólares a las fiscalías. Además, debe mantener un programa de seguridad con un responsable, una evaluación independiente, segmentar el entorno de datos de tarjetas y exigir doble factor en ciertas cuentas. Lo no económico es lo más duradero: son compromisos de funcionamiento. No se halló el coste propio de Target ni procesos penales, y por eso no se citan.',
      heading: 'Un acuerdo con deberes',
      body: 'Sin coste propio de Target ni procesos penales en las fuentes.',
    },
    timeline: {
      title: 'De la intrusión al acuerdo',
      narration:
        'Cuatro meses hasta el informe del Senado, y más de tres años hasta el acuerdo con los estados. Un incidente de seguridad puede perseguir a una empresa durante años. En la práctica: documenta cada decisión durante el incidente: se te pedirá años después.',
      note: 'Fechas de las fiscalías, NBC y CBS.',
      heading: 'Cronología',
      body: 'Un incidente de seguridad puede perseguir a una empresa durante años.',
      technical:
        'Intrusión inicial, en torno al 12-XI-2013; informe del personal del Senado, 25-III-2014; acuerdo con las fiscalías, 23-V-2017.',
      defense: 'Documenta cada decisión durante el incidente: se te pedirá años después.',
    },
    unreadtg: {
      title: 'Lo que no se pudo leer',
      narration:
        'Hay límites que decir. El informe del Senado, el comunicado de Target y el artículo de Krebs dieron error de acceso y no se pudieron leer. La fecha exacta del anuncio público, el diecinueve de diciembre de dos mil trece, solo aparece en un resumen parcial, y por eso no se afirma. No hay cifra del coste propio de Target ni procesos penales en las fuentes leídas. Todo ello se mantiene visible para que cada afirmación tenga su fuente.',
      heading: 'Cada afirmación, con su fuente',
      body: 'El anuncio exacto no se afirma.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Controlar a los proveedores, doble factor, segmentar la red, atender las alertas, vigilar la salida de datos y guardar lo mínimo. Ninguna de estas medidas es nueva; lo difícil es hacerlas todas y a la vez. En la práctica: repasa qué acceso externo tiene cada proveedor y si podrías llegar a pagos desde él.',
      heading: 'Cada eslabón cuenta',
      body: 'Ninguna de estas medidas es nueva; lo difícil es hacerlas todas y a la vez.',
      technical:
        'Las medidas coinciden con lo que se obligó a Target a hacer y con lo que señala el informe del Senado.',
      defense:
        'Repasa qué acceso externo tiene cada proveedor y si podrías llegar a pagos desde él.',
    },
    hearing: {
      title: 'Dar la cara',
      narration:
        'El director financiero de Target, John Mulligan, declaró ante el Senado. Según CBS, el mes anterior ya se había disculpado ante otra comisión. La portavoz de la empresa declinó comentar el informe antes de su comparecencia.',
      note: 'CBS y NBC (Reuters). Consola explicativa.',
      heading: 'Una crisis que también es pública',
      body: 'Cuando se filtran millones de datos, la respuesta ya no es solo técnica.',
      technical:
        'NBC: el testigo fue el director financiero, John Mulligan, junto a la presidenta de la FTC; CBS: Mulligan se había disculpado el mes anterior ante el Comité Judicial del Senado.',
      defense: 'Prepara con antelación quién habla y qué se puede decir cuando ocurra.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Target dejó cuatro lecciones. La entrada fue un proveedor, no el propio sistema. Las alarmas sonaron, pero según el informe nadie actuó. Una red sin compartimentos deja llegar de lo pequeño a lo grande. Y la sanción vino con una lista de obligaciones de seguridad.',
      heading: 'Defensa en capas',
      body: 'Proveedores controlados, alertas atendidas, red segmentada y obligaciones claras.',
      defense: 'Revisa hoy qué proveedores tienen acceso remoto y con qué credenciales.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    alert1: 'Aviso al instalarse el programa malicioso',
    alert2: 'Aviso de las vías de salida de los datos',
    noreply: 'Según el informe, no se respondió',
    auto: 'Se podía dejar que el sistema lo eliminara solo',
    out1: 'Datos enviados a servidores externos',
    out2: 'Al menos uno, en Rusia',
    white: 'Una lista de destinos permitidos lo habría cortado',
    rep1: 'Marzo de 2014: informe del personal del Senado',
    rep2: '«Oportunidades perdidas» a lo largo del ataque',
    rep3: 'Basado en información pública, no en datos internos',
    rep4: 'El director financiero declara en el Senado',
    x_stolencreds_1: 'Credenciales robadas de un proveedor externo (fiscalías)',
    x_stolencreds_2: 'Acceso a un servidor de acceso de Target',
    x_stolencreds_3: 'El nombre del proveedor: CBS, no las fiscalías',
    x_stolencreds_4: 'Sin detalles de técnica',
    x_flatnet_1: 'CBS (informe del Senado): sin aislar los activos más sensibles',
    x_flatnet_2: 'Sin paredes entre lo poco sensible y los datos de pago',
    x_flatnet_3: 'Segmentar es como poner puertas cortafuegos',
    x_flatnet_4: 'El acuerdo exigió segmentar el entorno de tarjetas',
    x_ignoredalerts_1: 'NBC: no respondió a múltiples avisos automáticos',
    x_ignoredalerts_2: 'Avisos sobre el programa y las vías de salida de datos',
    x_ignoredalerts_3: 'CBS: podía seguir las alertas o dejar eliminarlo automáticamente',
    x_ignoredalerts_4: 'Una alarma sin respuesta no protege',
    x_whitelist_1: 'Informe del Senado (vía CBS): una lista blanca habría descartado conexiones',
    x_whitelist_2: 'Conexiones entre la red de Target y servidores en Rusia',
    x_whitelist_3: 'Lista blanca: solo destinos permitidos',
    x_whitelist_4: 'Sencilla de describir; difícil de mantener',
    x_limits_1: 'NBC: «dejó pasar varias oportunidades» a lo largo de la cadena',
    x_limits_2: 'CBS: basado en prensa y análisis publicados, no en datos forenses',
    x_limits_3: 'Reconoce que la historia completa puede no conocerse',
    x_limits_4: 'El informe del Senado: no se pudo leer directamente',
    x_deal_1: '23-V-2017: 18,5 millones de dólares a las fiscalías',
    x_deal_2: 'Un responsable del programa de seguridad',
    x_deal_3: 'Evaluación independiente; segmentar el entorno de tarjetas',
    x_deal_4: 'Doble factor en ciertas cuentas',
    x_unreadtg_1: 'Informe del Senado, comunicado de Target, Krebs: error de acceso',
    x_unreadtg_2: 'Anuncio público exacto: solo un resumen parcial, no se afirma',
    x_unreadtg_3: 'Coste propio de Target: no consta',
    x_unreadtg_4: 'Procesos penales: no se hallaron',
    cfo1: 'Marzo de 2014: declara el director financiero',
    cfo2: 'Un mes antes: disculpas ante otra comisión (CBS)',
    cfo3: 'La portavoz declina comentar el informe',
  },
  nodes: {
    vendorpc: 'Proveedor de climatización',
    gate: 'Servidor de acceso',
    inner: 'Red interna',
    pos1: 'Terminal de cobro',
    pos2: 'Terminal de cobro',
  },
  flow: {
    vendorcreds: {
      name: 'Credenciales de un proveedor',
      desc: 'Robadas a un contratista.',
    },
    gateway: {
      name: 'Servidor de acceso',
      desc: 'Entrada con una llave válida.',
    },
    network: {
      name: 'La red de Target',
      desc: 'Sin compartimentos suficientes.',
    },
  },
  cards: {
    season: {
      kicker: 'En torno al 12 de noviembre',
      main: 'Temporada de 2013',
      caption: 'Acceso inicial con credenciales robadas a un proveedor.',
    },
    scale: {
      kicker: 'Cuentas de tarjeta afectadas',
      main: '>41 millones',
      caption: 'Y datos de contacto de más de 60 millones de clientes (fiscalías de CT y DC).',
    },
    thirdparty: {
      kicker: 'Una idea clave',
      main: 'Cada acceso de un proveedor es una puerta más',
      caption: 'Explicación general del riesgo de terceros.',
    },
    fortyone: {
      kicker: 'Cuentas de tarjeta afectadas (fiscalías)',
      main: '>41 M',
      caption:
        'Y datos de contacto de más de 60 millones de clientes; California habla de más de 40 millones.',
    },
    intro: {
      kicker: 'Target',
      main: 'Diciembre de 2013',
      caption: 'Datos de pago de decenas de millones de clientes, robados.',
    },
  },
  docs: {
    fazio: {
      title: 'El proveedor',
      stamp: 'CBS',
      l1: 'Una empresa de climatización de Pensilvania.',
      l2: 'Acceso remoto para facturación y proyectos.',
      l3: 'Credenciales robadas, según el informe, por suplantación.',
    },
    weak: {
      title: 'La debilidad',
      stamp: 'Informe del Senado',
      l1: 'Doble factor poco exigido a contratistas.',
      l2: 'Sin vigilancia en tiempo real.',
      l3: 'Acceso a una red sin compartimentos.',
    },
    cards: {
      title: 'Datos de pago',
      stamp: 'Fiscalías',
      l1: 'Números de tarjeta y caducidad.',
      l2: 'Códigos de verificación.',
      l3: 'PIN de débito, cifrados.',
    },
    people: {
      title: 'Datos personales',
      stamp: 'Fiscalías',
      l1: 'Nombres.',
      l2: 'Teléfonos y correos.',
      l3: 'Direcciones postales.',
    },
    money: {
      title: 'El acuerdo',
      stamp: '23 de mayo de 2017',
      l1: '18,5 millones de dólares.',
      l2: '47 estados y Washington.',
      l3: 'La mayor sanción multiestatal hasta entonces.',
    },
    duty: {
      title: 'Lo que debe hacer',
      stamp: 'Fiscalías',
      l1: 'Programa de seguridad con un responsable.',
      l2: 'Evaluación independiente.',
      l3: 'Segmentar y exigir doble factor.',
    },
  },
  milestones: {
    access: '12 de noviembre de 2013: acceso inicial',
    report: '25 de marzo de 2014: informe del Senado',
    deal: '23 de mayo de 2017: acuerdo con los estados',
  },
  measures: {
    vendors: 'Controlar a los proveedores',
    twofactor: 'Doble factor',
    segment: 'Segmentar la red',
    alerts: 'Atender las alertas',
    egress: 'Vigilar la salida de datos',
    minimize: 'Guardar lo mínimo',
  },
  layers: {
    vendorit: {
      name: 'Proveedores',
      desc: 'Doble factor y mínimo privilegio.',
    },
    alertit: {
      name: 'Alertas',
      desc: 'Con responsable y plazo.',
    },
    splitit: {
      name: 'Segmentar',
      desc: 'Pagos fuera del alcance del resto.',
    },
    dutyit: {
      name: 'Obligaciones',
      desc: 'Programa, evaluación y responsable.',
    },
  },
  ending: {
    stats: {
      cards: {
        value: '>{{n, number}}',
        label: 'cuentas de tarjeta afectadas (fiscalías)',
      },
      people: {
        value: '>{{n, number}}',
        label: 'clientes con datos de contacto afectados (fiscalías)',
      },
      states: {
        value: '{{n, number}}',
        label: 'estados, más Washington, en el acuerdo de 2017',
      },
      settlement: {
        value: '{{n, number}} M$',
        label: 'del acuerdo multiestatal de 2017',
      },
    },
    lessons: {
      vendor: 'La entrada fue un proveedor, no el propio sistema.',
      alerts: 'Las alarmas sonaron, pero según el informe nadie actuó.',
      segment: 'Una red sin compartimentos deja llegar de lo pequeño a lo grande.',
      duty: 'La sanción vino con una lista de obligaciones de seguridad.',
    },
    protections: {
      vendors: 'Limita y vigila el acceso de los proveedores.',
      twofactor: 'Exige doble factor a todos con acceso remoto.',
      segment: 'Aísla los sistemas de pago.',
      alerts: 'Define quién atiende cada alerta y cuándo.',
      egress: 'Vigila el tráfico saliente.',
      minimize: 'Guarda solo los datos necesarios.',
    },
  },
};

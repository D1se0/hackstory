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
        'La puerta de entrada fue un proveedor de calefacción y refrigeración con acceso remoto a la red de Target para facturar. Le robaron sus credenciales. Los atacantes no fueron a por Target: fueron a por quien tenía llave.',
      note: 'Informe del personal del Senado, tal como lo cuenta CBS; el informe en sí no se pudo leer.',
      heading: 'El eslabón más débil',
      body: 'Los atacantes no fueron a por Target: fueron a por quien tenía llave.',
      technical:
        'CBS: Fazio Mechanical Services, una empresa de Pensilvania con acceso remoto para facturación y gestión de proyectos; sus credenciales se robaron, según el informe, mediante correos de suplantación. Un exgerente de proveedores dijo que Target rara vez exigía doble factor a contratistas de bajo nivel.',
      defense: 'Exige doble factor y mínimo privilegio a todos los proveedores con acceso.',
    },
    chain: {
      title: 'De la llave al servidor',
      narration:
        'Con las credenciales del proveedor, los atacantes entraron en un servidor de acceso de Target. Desde ahí avanzaron hacia el resto de la red. Un acceso con credenciales válidas no hace saltar alarmas de intrusión, y por eso es tan peligroso.',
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
        'La red no separaba bien lo más sensible del resto. Eso permitió que un acceso de facturación acabara cerca de los terminales de cobro. Si todo está conectado, quien entra por lo pequeño llega a lo grande.',
      note: 'Esquema ilustrativo. Hallazgo del informe del Senado, según CBS.',
      heading: 'Una red plana',
      body: 'Si todo está conectado, quien entra por lo pequeño llega a lo grande.',
      technical:
        'CBS, citando el informe: Target «no aisló sus activos más sensibles del resto de su red».',
      defense:
        'Segmenta: que los sistemas de pago no sean alcanzables desde accesos de proveedores.',
    },
    alerts: {
      title: 'Las alarmas sonaron',
      narration:
        'El sistema de detección de Target emitió avisos cuando se instaló el programa malicioso y cuando se preparaba la salida de datos. Según el informe del Senado, no se actuó. Una alerta que nadie sigue es ruido.',
      note: 'NBC (Reuters) y CBS. El informe del Senado no se pudo leer. Consola explicativa.',
      heading: 'Ver la alarma no es atenderla',
      body: 'Una alerta que nadie sigue es ruido.',
      technical:
        'NBC: Target «no respondió a múltiples avisos automáticos» de su programa antiintrusión sobre la instalación del programa malicioso y las vías de salida de los datos. CBS: pudo seguir las alertas o dejar que el sistema eliminara el programa automáticamente.',
      defense: 'Define quién atiende cada alerta y en cuánto tiempo, y mídelo.',
    },
    exfil: {
      title: 'Los datos salen',
      narration:
        'Los datos robados se enviaron a servidores externos, al menos uno en Rusia. El informe dice que una lista de destinos permitidos habría descartado esas conexiones. Una tienda no tiene motivo para hablar con según qué servidores.',
      note: 'CBS, citando el informe del Senado. Consola explicativa.',
      heading: 'Un tráfico que no debía existir',
      body: 'Una tienda no tiene motivo para hablar con según qué servidores.',
      technical:
        'CBS cita el informe: «una lista blanca podría haber descartado conexiones entre la red de Target y servidores de internet en Rusia».',
      defense: 'Limita el tráfico saliente a los destinos que tu negocio necesita.',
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
    data: {
      title: 'Qué datos',
      narration:
        'Números de tarjeta, caducidad y códigos de verificación, además de nombres, teléfonos y direcciones. También PIN de débito, aunque cifrados. Los de pago caducan; los personales, no.',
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
        'En marzo de dos mil catorce, el personal del Comité de Comercio del Senado concluyó que Target dejó pasar varias oportunidades de frenar el ataque. El director financiero declaró ante el Senado. El informe no tuvo acceso a los registros internos de Target.',
      note: 'NBC (Reuters, 25-III-2014) y CBS. El informe no se pudo leer; se basa en información pública.',
      heading: 'Oportunidades perdidas',
      body: 'El informe no tuvo acceso a los registros internos de Target.',
      technical:
        'NBC: «Target dejó pasar varias oportunidades a lo largo de la cadena de ataque». CBS: el informe se basa en noticias y análisis publicados, no en datos forenses de Target, y reconoce que la historia completa puede no conocerse hasta que termine su análisis forense.',
      defense: 'Aprende de los informes públicos: describen fallos que se repiten.',
    },
    settlement: {
      title: 'Un acuerdo de dieciocho millones y medio',
      narration:
        'En mayo de dos mil diecisiete, Target pagó dieciocho millones y medio de dólares en un acuerdo con cuarenta y siete estados y Washington. Se comprometió a reforzar su seguridad. Más importante que el dinero fue lo que se obligó a cambiar.',
      note: 'Fiscalías de Connecticut, California y el Distrito de Columbia.',
      heading: 'La mayor sanción multiestatal por una filtración de datos, hasta entonces',
      body: 'Más importante que el dinero fue lo que se obligó a cambiar.',
      technical:
        'El 23-V-2017: 18,5 millones de dólares. Target debe mantener un programa de seguridad con un responsable, una evaluación independiente, segmentar el entorno de datos de tarjetas y exigir doble factor en ciertas cuentas.',
      defense:
        'Las sanciones suelen venir con obligaciones concretas: son una lista de lo que se esperaba que hicieras.',
    },
    timeline: {
      title: 'De la intrusión al acuerdo',
      narration:
        'Cuatro meses hasta el informe del Senado, y más de tres años hasta el acuerdo con los estados. Un incidente de seguridad puede perseguir a una empresa durante años.',
      note: 'Fechas de las fiscalías, NBC y CBS.',
      heading: 'Cronología',
      body: 'Un incidente de seguridad puede perseguir a una empresa durante años.',
      technical:
        'Intrusión inicial, en torno al 12-XI-2013; informe del personal del Senado, 25-III-2014; acuerdo con las fiscalías, 23-V-2017.',
      defense: 'Documenta cada decisión durante el incidente: se te pedirá años después.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Controlar a los proveedores, doble factor, segmentar la red, atender las alertas, vigilar la salida de datos y guardar lo mínimo. Ninguna de estas medidas es nueva; lo difícil es hacerlas todas y a la vez.',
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

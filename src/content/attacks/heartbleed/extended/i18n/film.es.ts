/** Textos de la versión extendida de Heartbleed. */
export const filmEs = {
  title: 'Heartbleed, a fondo',
  subtitle: 'La historia completa del fallo que dejó leer la memoria de medio internet',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo confirmado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra cómo se aprovecha el fallo ni hay código.',
  steps: {
    april: {
      title: '7 de abril de 2014',
      narration:
        'Siete de abril de dos mil catorce. Un proyecto de software que casi nadie conoce publica un aviso urgente: una función de su biblioteca de cifrado devuelve más de lo debido. Esa biblioteca protege las conexiones de medio internet. Esta es la historia de Heartbleed, el fallo que dejó leer la memoria de los servidores.',
      heading: 'Un aviso discreto',
      body: 'No hubo explosión ni pantallas rojas. El daño de este fallo fue silencioso, y por eso difícil de medir.',
    },
    padlock: {
      title: 'El candado del navegador',
      narration:
        'Cuando ves el candado en una web, tu conexión va cifrada. Detrás de ese candado hay una biblioteca que casi nadie conoce: OpenSSL. Contraseñas, mensajes y pagos viajan protegidos gracias a software que millones de servidores comparten. Si falla, falla en todos a la vez.',
      heading: 'Cifrar sin pensar en ello',
      body: 'La seguridad que damos por supuesta descansa en piezas que casi nadie ha visto.',
      technical:
        'OpenSSL implementa TLS, el protocolo que cifra las conexiones web, el correo y muchos otros servicios.',
      defense:
        'Saber qué bibliotecas usa tu software es el primer paso para poder reaccionar cuando una falla.',
    },
    heartbeat: {
      title: '«¿Sigues ahí?»',
      narration:
        'Una función llamada heartbeat, latido, permite comprobar que el otro lado sigue conectado. Se envía un mensaje y el servidor lo devuelve igual. Es como decir «¿me oyes?» y recibir la misma frase de vuelta. Una función pequeña y útil, pensada para mantener las conexiones vivas.',
      note: 'Esquema simplificado del funcionamiento normal.',
      heading: 'Un latido para mantener la conexión',
      body: 'Nada en su diseño parece peligroso. El problema estaba en un detalle de su implementación.',
      technical:
        'Es una extensión de TLS y DTLS descrita en el RFC 6520. El mensaje de latido indica cuánto contenido lleva.',
      defense: 'Cada función extra es más código que revisar: no actives lo que no necesitas.',
    },
    flaw: {
      title: 'Devolver más de lo debido',
      narration:
        'El fallo estaba en que el servidor no comprobaba bien el tamaño de ese mensaje y devolvía de más: fragmentos de su propia memoria. Imagina decir «repite esta palabra» y que el servidor lea en voz alta lo que tiene justo detrás. Podía devolver hasta sesenta y cuatro kilobytes en cada consulta.',
      note: 'Esquema simplificado: no muestra cómo se aprovecha el fallo.',
      heading: 'Una oreja en la memoria',
      body: 'El servidor confiaba en lo que el mensaje decía sobre sí mismo, sin comprobarlo.',
      technical:
        'OpenSSL llama a esto «TLS heartbeat read overrun» (CVE-2014-0160). Revela hasta 64 KB de memoria a quien se conecte, sin necesitar contraseña.',
      defense:
        'Comprobar siempre los límites de lo que llega de fuera: la validación sencilla evita fallos graves.',
    },
    kb: {
      title: 'Sesenta y cuatro kilobytes',
      narration:
        'Sesenta y cuatro kilobytes parecen poco: lo que ocupa un texto de unas treinta páginas. Pero se podía pedir una y otra vez, y cada vez salía un fragmento distinto de memoria. Con suficientes consultas, el atacante podía reunir mucho más de lo que cabe en una sola.',
      heading: 'Poco, repetido muchas veces',
      body: 'La escala de un fallo no la da lo que filtra cada vez, sino cuántas veces se puede repetir.',
      technical:
        'La web del fallo señala que las peticiones repetidas devuelven fragmentos distintos de memoria.',
    },
    notrace: {
      title: 'Sin dejar rastro',
      narration:
        'En esa memoria podía haber contraseñas, contenidos y claves privadas. Y consultarla no dejaba huella en los registros del servidor. Como lo que salía dependía de lo que hubiera en memoria en ese instante, podía ser cualquier cosa. Y como no quedaban registros, no se podía saber a quién afectó.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'No saber qué se llevaron',
      body: 'Un robo sin huella obliga a suponer lo peor: no se puede descartar nada.',
      technical:
        'La web del fallo señala que explotarlo no deja rastro. Entre lo expuesto estaban claves privadas del servidor.',
      defense:
        'Si no puedes saber qué se filtró, asume lo peor: cambia las claves y las credenciales.',
    },
    timeline: {
      title: 'Dos años a la vista',
      narration:
        'El código con el fallo se añadió a OpenSSL a finales de dos mil once y llegó a producción en marzo de dos mil doce. Hasta abril de dos mil catorce nadie lo había avisado. Un programador escribió la función y otro la revisó; el fallo pasó los dos filtros. Sus consecuencias tardaron más de dos años en notarse.',
      note: 'Fechas: Heartbleed.com, The Register y el aviso de OpenSSL.',
      heading: 'Un error corriente, muy visible',
      body: 'Un error común en lenguajes como C, escondido a plena vista dentro de un proyecto abierto.',
      technical:
        'Según The Register, se incorporó el 31 de diciembre de 2011, y OpenSSL 1.0.1 lo llevó a producción el 14 de marzo de 2012. El aviso de OpenSSL es del 7 de abril de 2014.',
      defense:
        'La revisión de código ayuda pero no es infalible: añade pruebas automáticas y análisis.',
    },
    discovery: {
      title: 'Dos descubrimientos a la vez',
      narration:
        'A principios de abril de dos mil catorce, un investigador de Google y otro equipo de la empresa finlandesa Codenomicon lo descubren de forma independiente. Google informó a OpenSSL en privado. Codenomicon lo encontró mientras mejoraba una herramienta de pruebas y publicó el nombre y el logo del fallo, lo que ayudó a que todo el mundo se enterara.',
      note: 'Neel Mehta (Google) avisó a OpenSSL el 1 de abril; Codenomicon lo halló el 3 de abril.',
      heading: 'Quién lo vio primero',
      body: 'Dos grupos distintos encontraron el mismo fallo casi a la vez: eso sugiere que otros también podrían haberlo hecho.',
      technical:
        'El aviso de OpenSSL agradece el hallazgo a Neel Mehta, de Google Security, y la corrección a Adam Langley y Bodo Moeller.',
      defense:
        'Una buena vía para avisar de fallos evita que se conozcan primero por los atacantes.',
    },
    shared: {
      title: 'Una pieza de todos',
      narration:
        'Servidores web, correo, routers, aparatos conectados: muchos usaban la misma biblioteca. Un solo error se multiplicó por todos ellos. Cuando algo se reutiliza tanto, un fallo en esa pieza afecta a cada sitio que la usa. Y mucha gente ni sabía que dependía de ella.',
      note: 'Esquema ilustrativo de una dependencia compartida.',
      heading: 'Un error, miles de sitios',
      body: 'La reutilización es una virtud del software y, a la vez, un multiplicador de riesgos.',
      technical:
        'Afectaba a OpenSSL de la 1.0.1 a la 1.0.1f, y a la 1.0.2-beta. Las versiones 1.0.0 y 0.9.8 no estaban afectadas.',
      defense: 'Mantén un inventario de componentes de terceros: sin él, no sabrás a quién avisar.',
    },
    scale: {
      title: 'Medio millón de sitios',
      narration:
        'Netcraft estimó que alrededor del diecisiete por ciento de los servidores web seguros eran vulnerables: medio millón de certificados. No es un número de víctimas, sino de sitios que podían filtrar memoria. Cuántos fueron realmente atacados es imposible de saber.',
      note: 'Estimación de Netcraft del 7-8 de abril de 2014.',
      heading: 'Una parte enorme de la web',
      body: 'Una de cada seis puertas de la web segura tenía la cerradura defectuosa.',
      technical:
        'Netcraft indicó que alrededor del 17 % de los servidores con certificados de confianza tenían activa la extensión vulnerable, unos 500.000. Y que la mayoría usaba Apache.',
      defense: 'Escanear tu propia exposición es la forma de saber si estás en esa cifra.',
    },
    patch: {
      title: '7 de abril de 2014',
      narration:
        'OpenSSL publica el aviso y una versión corregida, la uno punto cero punto uno g. También se puede desactivar la función de latido si no se necesita. Para cada sitio, la solución era actualizar una biblioteca. Pero quedaba lo difícil: averiguar si algo se había escapado ya.',
      note: 'Consola explicativa basada en el aviso de OpenSSL.',
      heading: 'Corregir era sencillo',
      body: 'Cerrar el agujero fue fácil. Saber qué había salido por él, imposible.',
      technical:
        'El aviso indica que solo las versiones 1.0.1 y 1.0.2-beta estaban afectadas y que la 1.0.1g lo corrige. Como alternativa, se puede compilar sin la función de latido.',
      defense:
        'Actualizar sin más no basta si el fallo ya pudo haber expuesto secretos: hay que dar un paso más.',
    },
    keys: {
      title: 'Cambiar las llaves',
      narration:
        'Parchear no devuelve lo que ya se filtró. Las claves privadas que pudieron salir de la memoria había que darlas por perdidas y sustituirlas. Si alguien pudo copiar tu llave, cambiar la cerradura no sirve de nada: tienes que hacer una llave nueva. Y avisar a quien dependiera de la anterior.',
      note: 'Esquema ilustrativo de la recomendación de CISA.',
      heading: 'Arreglar la cerradura no basta',
      body: 'Es el paso que más cuesta y que más se olvida: renovar lo que ya pudo estar comprometido.',
      technical:
        'CISA recomendó considerar comprometidas las claves generadas con versiones vulnerables y volver a generarlas. También aconsejó valorar el secreto perfecto hacia delante.',
      defense:
        'Tras un fallo así, renueva certificados, claves y contraseñas, no solo el software.',
    },
    forward: {
      title: 'El secreto perfecto hacia delante',
      narration:
        'Hay una idea que ayuda a limitar el daño de una clave filtrada: el secreto perfecto hacia delante. Con él, cada conexión usa una clave temporal propia, así que robar la clave privada del servidor no permite descifrar conversaciones guardadas del pasado. CISA aconsejó valorar activarlo.',
      note: 'Esquema ilustrativo de la idea; no es una descripción técnica completa.',
      heading: 'Limitar el daño de una llave robada',
      body: 'No evita el robo, pero hace que lo robado valga menos.',
      defense: 'Activa el secreto perfecto hacia delante en tus servidores si no lo está.',
    },
    tax: {
      title: 'La agencia tributaria canadiense',
      narration:
        'La Agencia Tributaria de Canadá cierra sus servicios en línea y confirma que cerca de novecientos números de la seguridad social fueron sustraídos. Fue de los primeros daños reconocidos, a los pocos días. Un joven fue detenido y acusado de uso no autorizado de un ordenador. Es una acusación: el desenlace no consta en las fuentes consultadas.',
      note: 'Cifras de la agencia, según la prensa. Un joven fue detenido y acusado; no consta el desenlace en las fuentes.',
      heading: 'Un caso confirmado a los pocos días',
      body: 'La agencia avisó por carta certificada a los afectados.',
      technical:
        'La policía montada detuvo el 15 de abril a un joven de Ontario y le imputó uso no autorizado de un ordenador. Es una acusación, no una condena.',
      defense:
        'Un servicio público con datos sensibles debería poder desconectarse rápido ante un aviso así.',
    },
    hospitals: {
      title: 'Una cadena de hospitales',
      narration:
        'En agosto, Community Health Systems informa del robo de datos de cuatro millones y medio de pacientes. Un investigador lo vincula con Heartbleed. La empresa dijo que los atacantes entraron entre abril y junio de dos mil catorce. Según ese investigador, partió de credenciales sacadas de un equipo de acceso remoto vulnerable. Esa parte no la confirmó la empresa.',
      note: 'El vector lo cuenta un investigador (TrustedSec), con fuentes anónimas; la empresa no lo confirmó.',
      heading: 'Un caso grave, con una parte discutida',
      body: 'Lo robado y su magnitud son datos de la empresa. El vínculo con Heartbleed es una versión de un investigador.',
      technical:
        'Community Health Systems opera 206 hospitales en 29 estados de EE. UU. Se robaron nombres, fechas de nacimiento, números de la seguridad social y direcciones; no historiales ni tarjetas.',
      defense:
        'Un acceso remoto expuesto con un fallo sin corregir puede ser la puerta a toda una red.',
    },
    funding: {
      title: 'Quién mantiene lo que todos usan',
      narration:
        'OpenSSL lo mantenía un equipo pequeño, sobre todo voluntarios. Medio internet dependía de un proyecto con muy pocos recursos. Tras el fallo, grandes empresas anunciaron una iniciativa para financiar proyectos así, con dinero suficiente, según la prensa, para contratar a dos desarrolladores a tiempo completo.',
      note: 'Según The Register y Dark Reading; las cifras varían según el medio.',
      heading: 'Infraestructura sin presupuesto',
      body: 'El fallo dejó ver esa fragilidad, y cambió cómo se financia el software abierto esencial.',
      technical: 'The Register describía un equipo de cuatro voluntarios que viven de donaciones.',
      defense:
        'Si tu negocio depende de un proyecto abierto, apóyalo: dinero, tiempo o revisiones.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Heartbleed dejó cuatro lecciones. Una pieza compartida multiplica el alcance de un fallo. Sin rastro en los registros, hay que asumir lo peor. Tras un fallo así, hay que renovar también las claves y las contraseñas. Y lo que todos usan necesita que alguien lo mantenga.',
      heading: 'Defensa en capas',
      body: 'Cada lección es una capa: conocer, renovar, limitar el daño y sostener.',
      defense: 'Empieza por saber qué bibliotecas usas y quién las mantiene.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Actualizar, renovar claves y contraseñas, activar el secreto perfecto hacia delante y conocer tus dependencias limita el daño de un fallo así. Un fallo de lectura de memoria obliga a asumir que lo que estaba en memoria pudo salir. El trabajo real empieza cuando ya está el parche.',
      heading: 'Después del parche, lo difícil',
      body: 'La respuesta a un fallo así tiene dos mitades: arreglar y recuperar la confianza.',
      technical:
        'Parche, renovación de certificados y claves, cambio de contraseñas, secreto perfecto hacia delante, inventario de dependencias y apoyo a los proyectos de los que dependes.',
      defense: 'Revisa hoy qué bibliotecas de terceros usas y quién las mantiene.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    request: 'Un mensaje pequeño pide una respuesta grande',
    logs: 'El servidor no registra nada fuera de lo normal',
    repeat: 'Se puede repetir una y otra vez: cada vez, memoria distinta',
    unknown: 'Quién se llevó qué: imposible de saber',
    advisory: '7 de abril de 2014: aviso de OpenSSL',
    versions: 'Afectadas: 1.0.1 a 1.0.1f y 1.0.2-beta',
    fixed: 'Corrección: OpenSSL 1.0.1g',
    enough: 'Pero parchear no recupera lo que ya salió',
    volunteers: 'Un equipo pequeño, sobre todo voluntarios',
    everywhere: 'Y medio internet dependía de él',
    initiative: 'Abril de 2014: grandes empresas anuncian financiación',
    hire: 'Suficiente para dos desarrolladores a tiempo completo',
  },
  counters: {
    sins: 'números de la seguridad social sustraídos',
  },
  milestones: {
    introduced: 'El código con el fallo se añade a OpenSSL',
    release: 'OpenSSL 1.0.1 lo lleva a producción',
    advisory: 'Aviso y versión 1.0.1g',
  },
  measures: {
    patch: 'Actualizar OpenSSL',
    rotate: 'Renovar certificados y claves',
    passwords: 'Cambiar contraseñas',
    forward: 'Activar el secreto perfecto hacia delante',
    inventory: 'Inventariar bibliotecas de terceros',
    support: 'Apoyar a los proyectos de los que dependes',
  },
  grid: {
    sites: {
      title: 'Servidores con certificado de confianza (esquema ilustrativo, ~17 % según Netcraft)',
      ok: 'Sin la extensión vulnerable',
      infected: 'Con la extensión vulnerable activa',
    },
  },
  layers: {
    browser: {
      name: 'Tu navegador',
      desc: 'Enseña el candado: la conexión va cifrada.',
    },
    tls: {
      name: 'TLS',
      desc: 'El protocolo que cifra la web, el correo y muchos otros servicios.',
    },
    openssl: {
      name: 'OpenSSL',
      desc: 'La biblioteca que lo implementa en millones de servidores.',
    },
    pastrecords: {
      name: 'Conversaciones guardadas',
      desc: 'Tráfico cifrado que alguien pudo almacenar.',
    },
    sessionkey: {
      name: 'Clave temporal por conexión',
      desc: 'Con el secreto perfecto hacia delante, distinta cada vez.',
    },
    privatekey: {
      name: 'Clave privada del servidor',
      desc: 'Robarla ya no descifra el pasado.',
    },
    inventoryit: {
      name: 'Conocer',
      desc: 'Qué bibliotecas usas y quién las mantiene.',
    },
    rekeyit: {
      name: 'Renovar',
      desc: 'Certificados, claves y contraseñas.',
    },
    forwardit: {
      name: 'Limitar el daño',
      desc: 'Secreto perfecto hacia delante.',
    },
    supportit: {
      name: 'Sostener',
      desc: 'Financiar y revisar lo que todos usan.',
    },
  },
  flow: {
    hello: {
      name: '«¿Me oyes?»',
      desc: 'Un mensaje pequeño con una palabra.',
    },
    echo: {
      name: 'El servidor',
      desc: 'Comprueba y repite lo recibido.',
    },
    same: {
      name: 'La misma frase',
      desc: 'La conexión sigue viva.',
    },
    small: {
      name: 'Mensaje pequeño',
      desc: 'Dice que lleva mucho más de lo que lleva.',
    },
    trusted: {
      name: 'El servidor confía',
      desc: 'No comprueba el tamaño declarado.',
    },
    memoryout: {
      name: 'Devuelve memoria',
      desc: 'Hasta 64 KB de lo que tenía al lado.',
    },
    library: {
      name: 'Una biblioteca',
      desc: 'OpenSSL, de la 1.0.1 a la 1.0.1f y la 1.0.2-beta.',
    },
    servers: {
      name: 'Servidores web',
      desc: 'Muchos usaban la misma pieza.',
    },
    mailrouters: {
      name: 'Correo, routers y aparatos',
      desc: 'Un solo error se multiplicó por todos ellos.',
    },
  },
  docs: {
    rekey: {
      title: 'Arreglar la cerradura no basta',
      stamp: 'CISA',
      l1: 'Parchear no devuelve lo que ya se filtró.',
      l2: 'Considera comprometidas las claves generadas con versiones vulnerables.',
      l3: 'Vuelve a generarlas y renueva certificados y contraseñas.',
      l4: 'Valora el secreto perfecto hacia delante.',
    },
    google: {
      title: 'Google Security',
      stamp: '1 de abril',
      l1: 'Neel Mehta avisa a OpenSSL en privado.',
      l2: 'El aviso le agradece el hallazgo.',
      l3: 'La corrección, a Adam Langley y Bodo Moeller.',
    },
    codenomicon: {
      title: 'Codenomicon',
      stamp: '3 de abril',
      l1: 'Lo halla mientras mejora una herramienta de pruebas.',
      l2: 'Descubrimiento independiente del de Google.',
      l3: 'Publica el nombre y el logo del fallo.',
    },
    chs: {
      title: 'Community Health Systems',
      stamp: 'Agosto de 2014',
      l1: 'Robo de datos de unos 4,5 millones de pacientes.',
      l2: 'Nombres, fechas de nacimiento, números de la seguridad social y direcciones.',
      l3: 'La empresa dijo que entraron entre abril y junio de 2014.',
    },
    disputed: {
      title: 'La parte discutida',
      stamp: 'No confirmado',
      l1: 'Un investigador vincula el robo con Heartbleed.',
      l2: 'Cuenta que partió de credenciales de un acceso remoto vulnerable.',
      l3: 'Fuentes anónimas; la empresa no lo confirmó.',
    },
  },
  cards: {
    april: {
      kicker: 'Aviso de OpenSSL',
      main: '7 de abril de 2014',
      caption: 'Se publica la versión corregida 1.0.1g.',
    },
    kb: {
      kicker: 'Por consulta, como máximo',
      main: '64 KB',
      caption: 'Y se podía repetir una y otra vez: cada vez, memoria distinta.',
    },
    tax: {
      kicker: 'Agencia Tributaria de Canadá',
      main: '~900',
      caption:
        'Números de la seguridad social sustraídos, según la agencia. Un joven fue detenido y acusado; no consta el desenlace.',
    },
  },
  ending: {
    stats: {
      sites: {
        value: '~{{n, number}}',
        label: 'certificados en sitios vulnerables (Netcraft)',
      },
      kb: {
        value: '{{n, number}} KB',
        label: 'de memoria por consulta, como máximo',
      },
      sins: {
        value: '~{{n, number}}',
        label: 'números de la seguridad social sustraídos en Canadá',
      },
      patients: {
        value: '{{n, number}}',
        label: 'pacientes con datos robados (vector discutido)',
      },
    },
    lessons: {
      shared: 'Una pieza compartida multiplica el alcance de un fallo.',
      trace: 'Sin rastro en los registros, hay que asumir lo peor.',
      rotate: 'Tras un fallo así, renueva también las claves y contraseñas.',
      funding: 'Lo que todos usan necesita que alguien lo mantenga.',
    },
    protections: {
      patch: 'Actualiza OpenSSL y los productos que lo incluyen.',
      rotate: 'Renueva certificados y claves privadas tras un fallo así.',
      passwords: 'Cambia contraseñas y cierra sesiones activas.',
      forward: 'Activa el secreto perfecto hacia delante.',
      inventory: 'Lleva un inventario de bibliotecas y quién las mantiene.',
      support: 'Apoya a los proyectos abiertos de los que dependes.',
    },
  },
};

/** Textos de la cinemática de Heartbleed. */
export const filmEs = {
  title: 'Heartbleed',
  subtitle: 'El fallo que dejó leer la memoria de medio internet',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y no se muestra cómo se aprovecha el fallo.',
  steps: {
    padlock: {
      title: 'El candado del navegador',
      narration:
        'Cuando ves el candado en una web, tu conexión va cifrada. Detrás de ese candado hay una biblioteca que casi nadie conoce: OpenSSL.',
      heading: 'Cifrar sin pensar en ello',
      body: 'Contraseñas, mensajes y pagos viajan protegidos gracias a software que millones de servidores comparten. Si falla, falla en todos a la vez.',
      technical:
        'OpenSSL implementa TLS, el protocolo que cifra las conexiones web, el correo y muchos otros servicios.',
      defense:
        'Saber qué bibliotecas usa tu software es el primer paso para poder reaccionar cuando una falla.',
    },
    heartbeat: {
      title: '«¿Sigues ahí?»',
      narration:
        'Una función llamada heartbeat permite comprobar que el otro lado sigue conectado. Se envía un mensaje y el servidor lo devuelve igual.',
      note: 'Esquema simplificado del funcionamiento normal.',
      heading: 'Un latido para mantener la conexión',
      body: 'Es como decir «¿me oyes?» y recibir la misma frase de vuelta. Una función pequeña y útil, pensada para mantener las conexiones vivas.',
      technical:
        'Es una extensión de TLS y DTLS descrita en el RFC 6520. El mensaje de latido indica cuánto contenido lleva.',
      defense: 'Cada función extra es más código que revisar: no actives lo que no necesitas.',
    },
    flaw: {
      title: 'Devolver más de lo debido',
      narration:
        'El fallo estaba en que el servidor no comprobaba bien el tamaño de ese mensaje y devolvía de más: fragmentos de su propia memoria.',
      note: 'Esquema simplificado: no muestra cómo se aprovecha el fallo.',
      heading: 'Una oreja en la memoria',
      body: 'Imagina decir «repite esta palabra» y que el servidor lea en voz alta lo que tiene justo detrás. Podía devolver hasta 64 KB de memoria en cada consulta.',
      technical:
        'OpenSSL llama a esto «TLS heartbeat read overrun» (CVE-2014-0160). Revela hasta 64 KB de memoria a quien se conecte, sin necesitar contraseña.',
      defense:
        'Comprobar siempre los límites de lo que llega de fuera: la validación sencilla evita fallos graves.',
    },
    notrace: {
      title: 'Sin dejar rastro',
      narration:
        'En esa memoria podía haber contraseñas, contenidos y claves privadas. Y consultarla no dejaba huella en los registros del servidor.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'No saber qué se llevaron',
      body: 'Como lo que salía dependía de lo que hubiera en memoria en ese instante, podía ser cualquier cosa. Y como no quedaban registros, no se podía saber a quién afectó.',
      technical:
        'La web del fallo señala que explotarlo no deja rastro, y que las peticiones repetidas devuelven fragmentos distintos. Entre lo expuesto estaban claves privadas del servidor.',
      defense:
        'Si no puedes saber qué se filtró, asume lo peor: cambia las claves y las credenciales.',
    },
    timeline: {
      title: 'Dos años a la vista',
      narration:
        'El código con el fallo se añadió a OpenSSL a finales de 2011 y se distribuyó en marzo de 2012. Hasta abril de 2014 nadie lo había avisado.',
      note: 'Fechas: Heartbleed.com, The Register y el aviso de OpenSSL.',
      heading: 'Un error corriente, muy visible',
      body: 'Un programador escribió la función y otro la revisó; el fallo pasó los dos filtros. Sus consecuencias tardaron más de dos años en notarse.',
      technical:
        'Según The Register, se incorporó el 31 de diciembre de 2011, y OpenSSL 1.0.1 lo llevó a producción el 14 de marzo de 2012. El aviso de OpenSSL es del 7 de abril de 2014.',
      defense:
        'La revisión de código ayuda pero no es infalible: añade pruebas automáticas y análisis.',
    },
    discovery: {
      title: 'Dos descubrimientos a la vez',
      narration:
        'A principios de abril de 2014, un investigador de Google y otro equipo de la empresa finlandesa Codenomicon lo descubren de forma independiente.',
      note: 'Neel Mehta (Google) avisó a OpenSSL el 1 de abril; Codenomicon lo halló el 3 de abril.',
      heading: 'Quién lo vio primero',
      body: 'Google informó a OpenSSL en privado. Codenomicon lo encontró mientras mejoraba una herramienta de pruebas y publicó el nombre y el logo del fallo.',
      technical:
        'El aviso de OpenSSL agradece el hallazgo a Neel Mehta, de Google Security, y la corrección a Adam Langley y Bodo Moeller. Codenomicon y Google lo descubrieron de forma independiente.',
      defense:
        'Una buena vía para avisar de fallos evita que se conozcan primero por los atacantes.',
    },
    shared: {
      title: 'Una pieza de todos',
      narration:
        'Servidores web, correo, routers, aparatos conectados: muchos usaban la misma biblioteca. Un solo error se multiplicó por todos ellos.',
      note: 'Esquema ilustrativo de una dependencia compartida.',
      heading: 'Un error, miles de sitios',
      body: 'Cuando algo se reutiliza tanto, un fallo en esa pieza afecta a cada sitio que la usa. Y mucha gente ni sabía que dependía de ella.',
      technical:
        'Afectaba a OpenSSL de la 1.0.1 a la 1.0.1f, y a la 1.0.2-beta. Las versiones 1.0.0 y 0.9.8 no estaban afectadas.',
      defense: 'Mantén un inventario de componentes de terceros: sin él, no sabrás a quién avisar.',
    },
    scale: {
      title: 'Medio millón de sitios',
      narration:
        'Netcraft estimó que alrededor del diecisiete por ciento de los servidores web seguros eran vulnerables: medio millón de certificados.',
      note: 'Estimación de Netcraft del 7-8 de abril de 2014.',
      heading: 'Una parte enorme de la web',
      body: 'No es un número de víctimas, sino de sitios que podían filtrar memoria. Cuántos fueron realmente atacados es imposible de saber.',
      technical:
        'Netcraft indicó que alrededor del 17 % de los servidores con certificados de confianza tenían activa la extensión vulnerable, unos 500.000. Y que la mayoría usaba Apache.',
      defense: 'Escanear tu propia exposición es la forma de saber si estás en esa cifra.',
    },
    patch: {
      title: '7 de abril de 2014',
      narration:
        'OpenSSL publica el aviso y una versión corregida, la 1.0.1g. También se puede desactivar la función de latido si no se necesita.',
      note: 'Consola explicativa basada en el aviso de OpenSSL.',
      heading: 'Corregir era sencillo',
      body: 'Para cada sitio, la solución era actualizar una biblioteca. Pero quedaba lo difícil: averiguar si algo se había escapado ya.',
      technical:
        'El aviso indica que solo las versiones 1.0.1 y 1.0.2-beta estaban afectadas y que la 1.0.1g lo corrige. Como alternativa, se puede compilar sin la función de latido.',
      defense:
        'Actualizar sin más no basta si el fallo ya pudo haber expuesto secretos: hay que dar un paso más.',
    },
    keys: {
      title: 'Cambiar las llaves',
      narration:
        'Parchear no devuelve lo que ya se filtró. Las claves privadas que pudieron salir de la memoria había que darlas por perdidas y sustituirlas.',
      note: 'Esquema ilustrativo de la recomendación de CISA.',
      heading: 'Arreglar la cerradura no basta',
      body: 'Si alguien pudo copiar tu llave, cambiar la cerradura no sirve de nada: tienes que hacer una llave nueva. Y avisar a quien dependiera de la anterior.',
      technical:
        'CISA recomendó considerar comprometidas las claves generadas con versiones vulnerables y volver a generarlas. También aconsejó valorar el secreto perfecto hacia delante.',
      defense:
        'Tras un fallo así, renueva certificados, claves y contraseñas, no solo el software.',
    },
    tax: {
      title: 'La agencia tributaria canadiense',
      narration:
        'La Agencia Tributaria de Canadá cierra sus servicios en línea y confirma que cerca de 900 números de la seguridad social fueron sustraídos.',
      note: 'Cifras de la agencia, según la prensa. Un joven fue detenido y acusado; no consta el desenlace en las fuentes.',
      heading: 'Un caso confirmado a los pocos días',
      body: 'Fue de los primeros daños reconocidos. La agencia avisó por carta certificada a los afectados.',
      technical:
        'La agencia informó de unos 900 números sustraídos. La policía montada detuvo el 15 de abril a un joven de Ontario y le imputó uso no autorizado de un ordenador. Es una acusación, no una condena.',
      defense:
        'Un servicio público con datos sensibles debería poder desconectarse rápido ante un aviso así.',
    },
    hospitals: {
      title: 'Una cadena de hospitales',
      narration:
        'En agosto, Community Health Systems informa del robo de datos de 4,5 millones de pacientes. Un investigador lo vincula con Heartbleed.',
      note: 'El vector lo cuenta un investigador (TrustedSec), con fuentes anónimas; la empresa no lo confirmó.',
      heading: 'Un caso grave, con una parte discutida',
      body: 'La empresa dijo que los atacantes entraron entre abril y junio de 2014. Según ese investigador, partió de credenciales sacadas de un equipo de acceso remoto vulnerable.',
      technical:
        'Community Health Systems opera 206 hospitales en 29 estados de EE. UU. Se robaron nombres, fechas de nacimiento, números de la seguridad social y direcciones; no historiales ni tarjetas.',
      defense:
        'Un acceso remoto expuesto con un fallo sin corregir puede ser la puerta a toda una red.',
    },
    funding: {
      title: 'Quién mantiene lo que todos usan',
      narration:
        'OpenSSL lo mantenía un equipo pequeño, sobre todo voluntarios. Tras el fallo, grandes empresas anunciaron una iniciativa para financiar proyectos así.',
      note: 'Según The Register y Dark Reading; las cifras varían según el medio.',
      heading: 'Infraestructura sin presupuesto',
      body: 'Medio internet dependía de un proyecto con muy pocos recursos. El fallo dejó ver esa fragilidad, y cambió cómo se financia el software abierto esencial.',
      technical:
        'The Register describía un equipo de cuatro voluntarios que viven de donaciones. La iniciativa aportó financiación suficiente, según la prensa, para contratar a dos desarrolladores a tiempo completo.',
      defense:
        'Si tu negocio depende de un proyecto abierto, apóyalo: dinero, tiempo o revisiones.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Actualizar, renovar claves y contraseñas, activar el secreto perfecto hacia delante y conocer tus dependencias limita el daño de un fallo así.',
      heading: 'Después del parche, lo difícil',
      body: 'Un fallo de lectura de memoria obliga a asumir que lo que estaba en memoria pudo salir. El trabajo real empieza cuando ya está el parche.',
      technical:
        'Parche, renovación de certificados y claves, cambio de contraseñas, secreto perfecto hacia delante, inventario de dependencias y apoyo a los proyectos de los que dependes.',
      defense: 'Revisa hoy qué bibliotecas de terceros usas y quién las mantiene.',
    },
  },
  nodes: {
    client: 'Cliente',
    server: 'Servidor',
    stranger: 'Desconocido',
    secrets: 'Claves y contraseñas',
    google: 'Google Security',
    codenomicon: 'Codenomicon',
    openssl: 'OpenSSL',
    fix: 'Versión 1.0.1g',
    attacker: 'Atacante',
    portal: 'Portal de la agencia',
    taxpayers: 'Datos de contribuyentes',
    intruder: 'Intruso',
    vpn: 'Acceso remoto',
    hospitals: 'Red de hospitales',
    records: 'Datos de pacientes',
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
    kb: 'KB de memoria por consulta (máximo)',
    sins: 'números de la seguridad social sustraídos',
    patients: 'pacientes con datos robados',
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
  },
  flow: {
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
  grid: {
    sites: {
      title: 'Servidores con certificado de confianza (esquema ilustrativo, ~17 % según Netcraft)',
      ok: 'Sin la extensión vulnerable',
      infected: 'Con la extensión vulnerable activa',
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
  },
};

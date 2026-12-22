/** Textos de la versión extendida de Operación Aurora. */
export const filmEs = {
  title: 'Operación Aurora, a fondo',
  subtitle: 'La historia completa de cuando Google dijo basta',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo leído y lo informado por la prensa se distinguen en pantalla. Las imágenes son esquemas; no se explica ninguna técnica ni se muestra código.',
  steps: {
    intro: {
      title: '12 de enero de 2010',
      narration:
        'Doce de enero de dos mil diez. Una de las empresas más grandes de internet publica una entrada de blog que no es habitual: cuenta que ha sufrido un ataque sofisticado, que no ha sido la única, y que va a replantearse su negocio en un país. Esta es la historia de la Operación Aurora.',
      heading: 'Un blog que cambió una relación',
      body: 'Pocas veces un incidente de seguridad llega a la mesa de la alta dirección y a la prensa a la vez.',
    },
    detect: {
      title: 'Mediados de diciembre',
      narration:
        'A mediados de diciembre de dos mil nueve, Google detecta un ataque muy sofisticado y dirigido contra su infraestructura. Más tarde dirá que procedía de China. No hubo caída ni mensajes: lo notó un equipo que sabía qué buscar.',
      note: 'Según Google, citado por MIT Technology Review; el texto original de Google no se pudo leer.',
      heading: 'Una intrusión silenciosa',
      body: 'No hubo caída ni mensajes: lo notó un equipo que sabía qué buscar.',
      technical:
        'Technology Review recoge que Google detectó «un ataque altamente sofisticado y dirigido» en su infraestructura corporativa «originado en China», con robo de propiedad intelectual.',
    },
    lure: {
      title: 'Una persona, no un sistema',
      narration:
        'Contra los activistas se usaron engaños dirigidos y programas espía. Es el camino habitual: convencer a una persona concreta, no romper una puerta. Se eligen personas y se les prepara un mensaje que les resulte creíble.',
      note: 'Esquema ilustrativo, según lo que Google dijo a The New York Times. No se explica ninguna técnica.',
      heading: 'Ataques a medida',
      body: 'Se eligen personas y se les prepara un mensaje que les resulte creíble.',
      technical:
        'The New York Times (14-I-2010) recoge que Google habló de ataques separados con suplantación (phishing) y programas espía contra cuentas de activistas chinos y tibetanos.',
      defense:
        'Un mensaje dirigido y creíble puede engañar a cualquiera: confirma por otra vía lo inesperado.',
    },
    gmail: {
      title: 'Cuentas de activistas',
      narration:
        'Los atacantes intentaron entrar en cuentas de Gmail de activistas chinos de derechos humanos. Google creía que no lo lograron; el Times habló de cuentas comprometidas en ataques separados. El objetivo no era dinero: era saber con quién hablaban unas personas concretas.',
      note: 'Versiones distintas: Technology Review y The New York Times.',
      heading: 'Qué buscaban',
      body: 'El objetivo no era dinero: era saber con quién hablaban unas personas concretas.',
      technical:
        'Technology Review: Google cree que los intentos de acceder a Gmail no tuvieron éxito. El Times (vía Citizen Lab): cuentas de activistas chinos y tibetanos fueron comprometidas en ataques separados.',
      defense: 'Activa la verificación en dos pasos en las cuentas sensibles.',
    },
    count: {
      title: 'No solo Google',
      narration:
        'Google habló de otras veinte grandes empresas atacadas. Investigadores independientes elevaron la cifra a, al menos, treinta y cuatro. Las víctimas no suelen anunciarse: la cifra real nunca estuvo clara.',
      note: 'Las dos cifras no coinciden: se muestran ambas.',
      heading: 'Un ataque, muchas empresas',
      body: 'Las víctimas no suelen anunciarse: la cifra real nunca estuvo clara.',
      technical:
        'Technology Review: unas 20 grandes empresas de internet, finanzas, tecnología, medios y química. The New York Times: al menos 34 empresas, según investigadores independientes.',
    },
    adobe: {
      title: 'Adobe, entre los afectados',
      narration:
        'Adobe informó de un ataque coordinado contra redes corporativas suyas y de otras empresas. Dijo que lo supo el dos de enero, pero no confirmó que fuera el mismo. Es habitual que dos empresas describan incidentes parecidos sin poder afirmar que es el mismo.',
      note: 'MIT Technology Review. Consola explicativa.',
      heading: 'Sin confirmar el vínculo',
      body: 'Es habitual que dos empresas describan incidentes parecidos sin poder afirmar que es el mismo.',
      technical:
        'Adobe publicó un aviso de «un incidente de seguridad sofisticado y coordinado» contra sus redes y las de otras empresas; dijo que lo supo el 2-I-2010 y no confirmó que fuera el de Google.',
      defense: 'Comparte indicadores con otras empresas del sector: ver el patrón ayuda a todos.',
    },
    advisory: {
      title: 'Un aviso de Microsoft',
      narration:
        'El catorce de enero, Microsoft publicó un aviso sobre un fallo de Internet Explorer y habló de ataques limitados y dirigidos. El aviso no menciona a Google. Los avisos oficiales rara vez nombran a las víctimas; la prensa une los hilos después.',
      note: 'Aviso 979352 de Microsoft. Consola explicativa. No se detalla el fallo.',
      heading: 'Un parche en camino',
      body: 'Los avisos oficiales rara vez nombran a las víctimas; la prensa une los hilos después.',
      technical:
        'Aviso 979352 (14-I-2010; actualizado el 21-I): vulnerabilidad en Internet Explorer; corregida con MS10-002 (CVE-2010-0249). La versión 1.1 menciona «ataques limitados y dirigidos». El aviso no nombra a Google ni a China.',
      defense: 'Aplica las actualizaciones fuera de ciclo cuando haya ataques en curso.',
    },
    decision: {
      title: 'Dejar de censurar',
      narration:
        'Google anunció que ya no estaba dispuesto a censurar los resultados de su buscador en China, aunque eso pudiera significar cerrar Google.cn y sus oficinas allí. Un incidente de seguridad terminó convertido en un pulso político.',
      note: 'Citas de Google recogidas por Citizen Lab y Technology Review. Consola explicativa.',
      heading: 'Una decisión de negocio y de principios',
      body: 'Un incidente de seguridad terminó convertido en un pulso político.',
      technical:
        'Según Citizen Lab, Google dijo que podría «tener que cerrar Google.cn», decisión «impulsada por nuestros ejecutivos en Estados Unidos». La Casa Blanca calificó la intrusión que Google atribuía a China de «preocupante».',
      defense: 'Los incidentes de seguridad también obligan a decisiones de la alta dirección.',
    },
    attrib: {
      title: '¿Quién lo hizo?',
      narration:
        'Google situó el origen en China, pero los investigadores subrayaron que no se sabe qué relación tenían los atacantes con el Gobierno chino. Que un ataque salga de un país no prueba quién lo ordenó.',
      note: 'Citizen Lab y Technology Review. Atribución sin confirmar. Consola explicativa.',
      heading: 'Origen no es autoría',
      body: 'Que un ataque salga de un país no prueba quién lo ordenó.',
      technical:
        'Nart Villeneuve (Citizen Lab): «a menudo no sabemos su relación con el Gobierno chino». The New York Times: la atribución seguía sin estar clara.',
      defense: 'Desconfía de las atribuciones rápidas, a favor o en contra.',
    },
    timeline: {
      title: 'De la detección al anuncio',
      narration:
        'Cuatro semanas separaron la detección de la decisión pública de Google. Dos días después, Microsoft publicaba su aviso. El tiempo entre detectar y contar sirvió para avisar a otras víctimas y preparar el anuncio.',
      note: 'Fechas aproximadas: «mediados de diciembre» se sitúa a 15-XII; fechas de Adobe, Google y Microsoft de las fuentes.',
      heading: 'Cronología',
      body: 'El tiempo entre detectar y contar sirvió para avisar a otras víctimas y preparar el anuncio.',
      technical:
        'Mediados de diciembre de 2009: detección; 2-I-2010: Adobe lo supo; 12-I: anuncio de Google; 14-I: aviso 979352 de Microsoft.',
      defense: 'Define de antemano cuándo y cómo se comunica un incidente.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Verificación en dos pasos, parches al día, formación frente a engaños dirigidos, segmentar la red, compartir información y un plan de respuesta. Contra ataques dirigidos no hay una medida suficiente: se suman capas y se vigila.',
      heading: 'Frente a adversarios pacientes',
      body: 'Contra ataques dirigidos no hay una medida suficiente: se suman capas y se vigila.',
      technical:
        'Las medidas son de buenas prácticas generales; las fuentes leídas no detallan las contramedidas de Google.',
      defense: 'Pregúntate qué personas de tu organización serían un objetivo atractivo.',
    },
    others: {
      title: 'Otras empresas responden',
      narration:
        'Microsoft dijo no tener indicios de que sus servicios de correo se hubieran visto comprometidos. Yahoo declaró su apoyo a Google. Adobe confirmó un ataque sin poder afirmar que fuera el mismo. Ninguna de estas declaraciones aclaraba por sí sola el alcance total.',
      note: 'MIT Technology Review y The New York Times. Consola explicativa.',
      heading: 'Cada empresa, su parte',
      body: 'Cada empresa vio una pieza; nadie vio el conjunto.',
      technical:
        'Technology Review: Microsoft «no tiene indicios de que sus servicios de correo hayan sido comprometidos»; Yahoo «alineado con Google». The New York Times: Yahoo, según se dijo, no sufrió el mismo ataque.',
      defense: 'Comparte lo que ves: el conjunto solo se ve entre varios.',
    },
    ghostnet: {
      title: 'Un contexto: GhostNet',
      narration:
        'Citizen Lab situó el caso entre otras campañas de espionaje que habían descubierto. Citó GhostNet, con más de mil doscientos noventa y cinco ordenadores infectados en ciento tres países. Para sus investigadores, censura, vigilancia y programas maliciosos formaban un sistema conectado.',
      note: 'Citizen Lab, 13-I-2010. El análisis es de esa organización; no se afirma que las campañas estén relacionadas.',
      heading: 'Un patrón más grande',
      body: 'Un incidente aislado rara vez lo es.',
      technical: 'Citizen Lab cita GhostNet: más de 1.295 ordenadores infectados en 103 países.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Aurora dejó cuatro lecciones. Los ataques dirigidos van a por personas concretas. Las víctimas rara vez se anuncian y las cifras discrepan. Origen no es autoría. Y un incidente de seguridad puede obligar a decisiones de la alta dirección.',
      heading: 'Defensa en capas',
      body: 'Proteger a las personas, compartir, ser prudentes al atribuir y preparar a la dirección.',
      defense:
        'Identifica quién en tu organización sería un blanco atractivo y protégelo con prioridad.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    adobe1: 'Adobe: ataque coordinado contra sus redes y otras',
    adobe2: 'Dice que lo supo el 2 de enero',
    adobe3: 'No confirma que sea el mismo ataque que el de Google',
    msadv: '14 de enero: aviso 979352 de Microsoft',
    msref: 'Corregido con MS10-002',
    mslimited: 'Menciona «ataques limitados y dirigidos»',
    msname: 'No nombra a Google ni a China',
    censor: 'Google: no más censura en Google.cn',
    shut: 'Podría cerrar Google.cn y sus oficinas allí',
    execs: 'Decisión «impulsada por los ejecutivos en EE. UU.»',
    wh: 'Casa Blanca: «preocupante»',
    orig: 'Google sitúa el origen en China',
    unclear: 'Relación con el Gobierno chino: se desconoce',
    nogov: 'Atribución sin confirmar',
    msmail: 'Microsoft: sin indicios de compromiso de su correo',
    yahoo: 'Yahoo: alineado con Google',
    nolink: 'Nadie confirmó el alcance total',
  },
  flow: {
    lure: {
      name: 'Un mensaje a medida',
      desc: 'Dirigido a una persona concreta.',
    },
    install: {
      name: 'Programa espía',
      desc: 'Se instala sin que la víctima lo note.',
    },
    access: {
      name: 'Acceso a la cuenta',
      desc: 'Se ve con quién habla.',
    },
  },
  cards: {
    detect: {
      kicker: 'Google detecta la intrusión',
      main: 'Mediados de diciembre de 2009',
      caption: 'La detección es de Google, citada por MIT Technology Review.',
    },
    intro: {
      kicker: 'Google anuncia',
      main: '12 de enero de 2010',
      caption: 'Un ataque sofisticado, y no solo contra ella.',
    },
    ghostnet: {
      kicker: 'GhostNet, según Citizen Lab',
      main: '1.295',
      caption: 'Ordenadores infectados en 103 países; contexto, no el mismo caso.',
    },
  },
  docs: {
    goal: {
      title: 'El objetivo',
      stamp: 'Google',
      l1: 'Cuentas de Gmail de activistas chinos.',
      l2: 'Propiedad intelectual de la empresa.',
      l3: '«Altamente sofisticado y dirigido».',
    },
    result: {
      title: 'El resultado',
      stamp: 'Versiones',
      l1: 'Technology Review: Google cree que no lo lograron.',
      l2: 'The New York Times: cuentas comprometidas en ataques separados.',
      l3: 'Las dos versiones se muestran.',
    },
    google: {
      title: 'La cifra de Google',
      stamp: 'Technology Review',
      l1: 'Otras 20 grandes empresas.',
      l2: 'Internet, finanzas, tecnología, medios y química.',
      l3: 'Según las pruebas de Google.',
    },
    experts: {
      title: 'La de los expertos',
      stamp: 'The New York Times',
      l1: 'Al menos 34 empresas.',
      l2: 'Según investigadores independientes.',
      l3: 'Las cifras no coinciden.',
    },
  },
  milestones: {
    detect: 'Mediados de diciembre de 2009: Google lo detecta',
    adobe: '2 de enero de 2010: Adobe lo supo',
    google: '12 de enero: anuncio de Google',
    ms: '14 de enero: aviso de Microsoft',
  },
  measures: {
    mfa: 'Verificación en dos pasos',
    patch: 'Parches al día',
    training: 'Formación frente a engaños',
    segment: 'Segmentar la red',
    share: 'Compartir información',
    plan: 'Plan de respuesta',
  },
  layers: {
    personit: {
      name: 'Personas',
      desc: 'Proteger primero a quien es blanco.',
    },
    shareit: {
      name: 'Compartir',
      desc: 'El conjunto se ve entre varios.',
    },
    cautionit: {
      name: 'Prudencia',
      desc: 'No atribuir sin pruebas.',
    },
    leadit: {
      name: 'Dirección',
      desc: 'Preparada para decidir.',
    },
  },
  ending: {
    stats: {
      google: {
        value: '~{{n, number}}',
        label: 'otras empresas atacadas, según Google',
      },
      experts: {
        value: '≥{{n, number}}',
        label: 'empresas, según investigadores independientes',
      },
      weeks: {
        value: '~{{n, number}}',
        label: 'semanas entre la detección y el anuncio',
      },
      days: {
        value: '{{n, number}}',
        label: 'días entre el anuncio y el aviso de Microsoft',
      },
    },
    lessons: {
      targeted: 'Los ataques dirigidos van a por personas concretas, no a por el sistema.',
      count: 'Las víctimas rara vez se anuncian: las cifras discrepan.',
      attrib: 'Origen no es autoría: la atribución al Gobierno chino sigue sin confirmar.',
      decision: 'Un incidente de seguridad puede obligar a decisiones de la alta dirección.',
    },
    protections: {
      mfa: 'Activa la verificación en dos pasos.',
      patch: 'Aplica las actualizaciones, también las urgentes.',
      training: 'Forma a las personas objetivo contra engaños a medida.',
      segment: 'Segmenta la red.',
      share: 'Comparte información con otras empresas.',
      plan: 'Ten un plan de respuesta y de comunicación.',
    },
  },
};

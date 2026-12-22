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
    targeted: {
      title: 'Qué es un ataque dirigido',
      narration:
        'No todos los ataques buscan a cualquiera. Un ataque dirigido elige a una organización o a una persona concreta y se prepara para ella, a menudo durante semanas. Suele empezar con un mensaje hecho a medida para que alguien lo abra. A diferencia de un gusano que se propaga solo, aquí hay un objetivo, un interés y mucha paciencia. Operación Aurora es el nombre con el que se conoció una de las campañas más comentadas de este tipo.',
      heading: 'Un objetivo, una preparación',
      body: 'Explicación general; sin detalles técnicos.',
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
    wording: {
      title: 'Lo que dijo Google, con cuidado',
      narration:
        'Conviene distinguir lo que Google dijo de lo que se infirió. Según Technology Review, Google detectó un ataque altamente sofisticado y dirigido contra su infraestructura corporativa, originado en China, con robo de propiedad intelectual. El texto original de Google no se pudo leer; lo que depende de él se cita a través de la prensa. Y que el origen estuviera en China no equivale, como veremos, a que el Gobierno chino estuviera detrás.',
      heading: 'Origen y autoría no son lo mismo',
      body: 'El texto original de Google no se pudo leer.',
    },
    lure: {
      title: 'Una persona, no un sistema',
      narration:
        'Contra los activistas se usaron engaños dirigidos y programas espía. Es el camino habitual: convencer a una persona concreta, no romper una puerta. Se eligen personas y se les prepara un mensaje que les resulte creíble. En la práctica: un mensaje dirigido y creíble puede engañar a cualquiera: confirma por otra vía lo inesperado.',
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
        'Los atacantes intentaron entrar en cuentas de Gmail de activistas chinos de derechos humanos. Google creía que no lo lograron; el Times habló de cuentas comprometidas en ataques separados. El objetivo no era dinero: era saber con quién hablaban unas personas concretas. En la práctica: activa la verificación en dos pasos en las cuentas sensibles.',
      note: 'Versiones distintas: Technology Review y The New York Times.',
      heading: 'Qué buscaban',
      body: 'El objetivo no era dinero: era saber con quién hablaban unas personas concretas.',
      technical:
        'Technology Review: Google cree que los intentos de acceder a Gmail no tuvieron éxito. El Times (vía Citizen Lab): cuentas de activistas chinos y tibetanos fueron comprometidas en ataques separados.',
      defense: 'Activa la verificación en dos pasos en las cuentas sensibles.',
    },
    activists: {
      title: 'Los activistas y Gmail',
      narration:
        'Technology Review recoge que Google cree que los intentos de acceder a Gmail no tuvieron éxito. Pero The New York Times, a través de Citizen Lab, cuenta que cuentas de activistas chinos y tibetanos sí fueron comprometidas, en ataques separados. Son dos afirmaciones distintas y no se contradicen: una habla de intentos dirigidos a ciertas cuentas dentro del ataque a Google, y la otra de otros ataques contra personas que defendían derechos humanos.',
      heading: 'Dos afirmaciones, no una contradicción',
      body: 'Hay que leer cada fuente con su alcance.',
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
    twentyvs34: {
      title: 'Veinte o treinta y cuatro',
      narration:
        'Google habló de unas veinte grandes empresas de internet, finanzas, tecnología, medios y química, según Technology Review. The New York Times, con investigadores independientes, elevó la cifra a al menos treinta y cuatro. No se sabe cuál es la correcta, y las fuentes leídas no permiten decidirlo. Un número depende de quién cuenta y qué cuenta como víctima. Por eso se presentan ambas, atribuidas, sin quedarse con la más llamativa.',
      heading: 'Dos recuentos, una duda',
      body: 'Las cifras discrepan: 20 frente a ≥34.',
    },
    adobe: {
      title: 'Adobe, entre los afectados',
      narration:
        'Adobe informó de un ataque coordinado contra redes corporativas suyas y de otras empresas. Dijo que lo supo el dos de enero, pero no confirmó que fuera el mismo. Es habitual que dos empresas describan incidentes parecidos sin poder afirmar que es el mismo. En la práctica: comparte indicadores con otras empresas del sector: ver el patrón ayuda a todos.',
      note: 'MIT Technology Review. Consola explicativa.',
      heading: 'Sin confirmar el vínculo',
      body: 'Es habitual que dos empresas describan incidentes parecidos sin poder afirmar que es el mismo.',
      technical:
        'Adobe publicó un aviso de «un incidente de seguridad sofisticado y coordinado» contra sus redes y las de otras empresas; dijo que lo supo el 2-I-2010 y no confirmó que fuera el de Google.',
      defense: 'Comparte indicadores con otras empresas del sector: ver el patrón ayuda a todos.',
    },
    adobeknew: {
      title: 'Adobe lo supo el dos de enero',
      narration:
        'Según la cronología reunida, Adobe supo de la intrusión el dos de enero de dos mil diez, diez días antes de que Google hiciera público su caso. Esa diferencia muestra algo habitual: las empresas afectadas no siempre lo cuentan de inmediato, y cada una decide cuándo y cómo. Las fuentes leídas no explican qué motivó el calendario de cada empresa, y aquí no se especula.',
      heading: 'Cada empresa, su calendario',
      body: 'Las fuentes no explican el calendario de cada empresa.',
    },
    advisory: {
      title: 'Un aviso de Microsoft',
      narration:
        'El catorce de enero, Microsoft publicó un aviso sobre un fallo de Internet Explorer y habló de ataques limitados y dirigidos. El aviso no menciona a Google. Los avisos oficiales rara vez nombran a las víctimas; la prensa une los hilos después. En la práctica: aplica las actualizaciones fuera de ciclo cuando haya ataques en curso.',
      note: 'Aviso 979352 de Microsoft. Consola explicativa. No se detalla el fallo.',
      heading: 'Un parche en camino',
      body: 'Los avisos oficiales rara vez nombran a las víctimas; la prensa une los hilos después.',
      technical:
        'Aviso 979352 (14-I-2010; actualizado el 21-I): vulnerabilidad en Internet Explorer; corregida con MS10-002 (CVE-2010-0249). La versión 1.1 menciona «ataques limitados y dirigidos». El aviso no nombra a Google ni a China.',
      defense: 'Aplica las actualizaciones fuera de ciclo cuando haya ataques en curso.',
    },
    ie: {
      title: 'El aviso de Microsoft',
      narration:
        'El aviso de seguridad novecientos setenta y nueve mil trescientos cincuenta y dos de Microsoft, del catorce de enero, describe una vulnerabilidad en Internet Explorer. Se corrigió con la actualización MS10-002, el identificador CVE dos mil diez cero dos cuatro nueve. La versión uno punto uno menciona ataques limitados y dirigidos. Lo notable es lo que no dice: el aviso no nombra a Google ni a China. Es una lección de lectura: un documento técnico habla de sistemas, no de culpables.',
      heading: 'Un aviso técnico, sin nombres',
      body: 'El aviso no nombra a Google ni a China.',
    },
    decision: {
      title: 'Dejar de censurar',
      narration:
        'Google anunció que ya no estaba dispuesto a censurar los resultados de su buscador en China, aunque eso pudiera significar cerrar Google.cn y sus oficinas allí. Un incidente de seguridad terminó convertido en un pulso político. En la práctica: los incidentes de seguridad también obligan a decisiones de la alta dirección.',
      note: 'Citas de Google recogidas por Citizen Lab y Technology Review. Consola explicativa.',
      heading: 'Una decisión de negocio y de principios',
      body: 'Un incidente de seguridad terminó convertido en un pulso político.',
      technical:
        'Según Citizen Lab, Google dijo que podría «tener que cerrar Google.cn», decisión «impulsada por nuestros ejecutivos en Estados Unidos». La Casa Blanca calificó la intrusión que Google atribuía a China de «preocupante».',
      defense: 'Los incidentes de seguridad también obligan a decisiones de la alta dirección.',
    },
    googlecn: {
      title: 'Una decisión empresarial',
      narration:
        'Según Citizen Lab, Google dijo que podría tener que cerrar Google punto cn, y que la decisión estaba impulsada por sus ejecutivos en Estados Unidos. Era una decisión empresarial con consecuencias políticas. La Casa Blanca calificó de preocupante la intrusión que Google atribuía a China. Es una reacción sobria: no atribuye ni acusa, solo expresa inquietud. Las fuentes leídas no dicen más sobre lo que ocurrió después con la presencia de Google en ese país.',
      heading: 'Un gesto con peso político',
      body: 'Qué ocurrió después con Google.cn no consta en las fuentes leídas.',
    },
    attrib: {
      title: '¿Quién lo hizo?',
      narration:
        'Google situó el origen en China, pero los investigadores subrayaron que no se sabe qué relación tenían los atacantes con el Gobierno chino. Que un ataque salga de un país no prueba quién lo ordenó. En la práctica: desconfía de las atribuciones rápidas, a favor o en contra.',
      note: 'Citizen Lab y Technology Review. Atribución sin confirmar. Consola explicativa.',
      heading: 'Origen no es autoría',
      body: 'Que un ataque salga de un país no prueba quién lo ordenó.',
      technical:
        'Nart Villeneuve (Citizen Lab): «a menudo no sabemos su relación con el Gobierno chino». The New York Times: la atribución seguía sin estar clara.',
      defense: 'Desconfía de las atribuciones rápidas, a favor o en contra.',
    },
    villeneuve: {
      title: 'La cautela de los investigadores',
      narration:
        'Nart Villeneuve, de Citizen Lab, escribió que a menudo no se sabe cuál es la relación de los atacantes con el Gobierno chino. The New York Times señaló que la atribución seguía sin estar clara. Estas frases son importantes por su humildad: quien conoce el terreno admite los límites. Que un ataque venga de direcciones en un país no prueba quién lo ordenó. Por eso, aquí, la atribución a un Gobierno se presenta como sin confirmar.',
      heading: 'Admitir lo que no se sabe',
      body: 'La atribución al Gobierno chino está sin confirmar.',
    },
    timeline: {
      title: 'De la detección al anuncio',
      narration:
        'Cuatro semanas separaron la detección de la decisión pública de Google. Dos días después, Microsoft publicaba su aviso. El tiempo entre detectar y contar sirvió para avisar a otras víctimas y preparar el anuncio. En la práctica: define de antemano cuándo y cómo se comunica un incidente.',
      note: 'Fechas aproximadas: «mediados de diciembre» se sitúa a 15-XII; fechas de Adobe, Google y Microsoft de las fuentes.',
      heading: 'Cronología',
      body: 'El tiempo entre detectar y contar sirvió para avisar a otras víctimas y preparar el anuncio.',
      technical:
        'Mediados de diciembre de 2009: detección; 2-I-2010: Adobe lo supo; 12-I: anuncio de Google; 14-I: aviso 979352 de Microsoft.',
      defense: 'Define de antemano cuándo y cómo se comunica un incidente.',
    },
    gaps: {
      title: 'Los textos que faltan',
      narration:
        'Hay huecos que conviene decir. No se pudo leer el texto original de Google del doce de enero, ni su actualización de marzo, ni el informe de McAfee. Lo que depende de ellos se cita a través de la prensa. Y las fuentes leídas no detallan las contramedidas de Google. Con esas limitaciones, la historia es sólida en su estructura y prudente en los detalles, que es como debe contarse un caso donde mucha información no es pública.',
      heading: 'Lo no leído no se afirma',
      body: 'Google, su actualización de marzo y McAfee no se pudieron leer.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Verificación en dos pasos, parches al día, formación frente a engaños dirigidos, segmentar la red, compartir información y un plan de respuesta. Contra ataques dirigidos no hay una medida suficiente: se suman capas y se vigila. En la práctica: pregúntate qué personas de tu organización serían un objetivo atractivo.',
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
    x_wording_1: 'Technology Review: ataque «altamente sofisticado y dirigido»',
    x_wording_2: 'Contra la infraestructura corporativa de Google',
    x_wording_3: '«Originado en China»; robo de propiedad intelectual',
    x_wording_4: 'Texto original de Google: no se pudo leer',
    x_activists_1: 'Technology Review: Google cree que los intentos sobre Gmail fallaron',
    x_activists_2: 'El Times (vía Citizen Lab): cuentas de activistas, comprometidas',
    x_activists_3: 'Eran ataques separados',
    x_activists_4: 'Dos alcances distintos, no una contradicción',
    x_adobeknew_1: 'Mediados de diciembre de 2009: Google detecta',
    x_adobeknew_2: '2 de enero de 2010: Adobe lo supo',
    x_adobeknew_3: '12 de enero: Google lo hace público',
    x_adobeknew_4: 'Las fuentes no explican cada calendario',
    x_ie_1: 'Aviso 979352 (14 de enero; actualizado el 21)',
    x_ie_2: 'Vulnerabilidad en Internet Explorer; corregida con MS10-002',
    x_ie_3: 'Versión 1.1: «ataques limitados y dirigidos»',
    x_ie_4: 'No nombra a Google ni a China',
    x_googlecn_1: 'Google: podría «tener que cerrar Google.cn»',
    x_googlecn_2: 'Decisión «impulsada por nuestros ejecutivos en EE. UU.»',
    x_googlecn_3: 'La Casa Blanca: la intrusión atribuida a China, «preocupante»',
    x_googlecn_4: 'Lo posterior no consta en las fuentes leídas',
    x_villeneuve_1: 'Villeneuve (Citizen Lab): a menudo no sabemos su relación con el Gobierno',
    x_villeneuve_2: 'The New York Times: atribución sin clarificar',
    x_villeneuve_3: 'Direcciones en un país no prueban quién lo ordenó',
    x_villeneuve_4: 'Atribución al Gobierno chino: sin confirmar',
    x_gaps_1: 'Texto original de Google (12 de enero): no se pudo leer',
    x_gaps_2: 'Su actualización de marzo: no se pudo leer',
    x_gaps_3: 'Informe de McAfee: no se pudo leer',
    x_gaps_4: 'Contramedidas de Google: no detalladas',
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
      main: 'Diciembre de 2009',
      caption: 'La detección es de Google, citada por MIT Technology Review.',
    },
    targeted: {
      kicker: 'Una idea clave',
      main: 'Aquí no se busca a cualquiera: se elige a alguien',
      caption: 'Explicación general del ataque dirigido.',
    },
    twentyvs34: {
      kicker: 'Empresas atacadas, según Google',
      main: '~20',
      caption: 'Investigadores independientes elevan la cifra a al menos 34 (The New York Times).',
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

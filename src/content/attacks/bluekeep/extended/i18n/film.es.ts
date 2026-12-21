/** Textos de la versión extendida de BlueKeep. */
export const filmEs = {
  title: 'BlueKeep, a fondo',
  subtitle: 'La historia completa del gusano que todos temían y que nunca llegó',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: los escenarios de contagio masivo son hipotéticos, porque BlueKeep no provocó un gusano. Las imágenes son esquemas; no hay código ni órdenes reales.',
  steps: {
    spring: {
      title: 'Mayo de 2019',
      narration:
        'Mayo de dos mil diecinueve. Microsoft publica una corrección para un fallo que, según sus propias palabras, podría convertirse en un gusano como el de WannaCry. Durante meses, medio mundo contiene la respiración. Esta es la historia de BlueKeep, el gusano que todos temían y que, al menos hasta ahora, nunca llegó.',
      heading: 'Una amenaza que no llegó',
      body: 'Es una historia poco habitual: la de un desastre anunciado que no se produjo, y de lo que podemos aprender precisamente de eso.',
    },
    rdp: {
      title: 'Manejar un PC desde lejos',
      narration:
        'El Escritorio remoto de Windows permite manejar un ordenador desde otro sitio. Administradores y proveedores de soporte lo usan a diario para trabajar sin desplazarse. Es muy práctico, y por eso muchas empresas lo dejan abierto a internet. Pero un servicio abierto a internet está al alcance de cualquiera que lo busque.',
      heading: 'Una puerta muy práctica',
      body: 'Lo cómodo y lo seguro no siempre coinciden. Cada comodidad abierta al exterior es también una oportunidad para otros.',
      technical: 'Se conoce como RDP y escucha en el puerto 3389.',
      defense:
        'Un servicio de administración remota no debería estar expuesto directamente a internet: mejor detrás de una VPN.',
    },
    port: {
      title: 'El puerto 3389',
      narration:
        'Cada servicio de red escucha en un puerto, como un buzón con número. El del escritorio remoto es el tres mil trescientos ochenta y nueve. Antes de BlueKeep ya era una vía de entrada habitual para los atacantes, normalmente adivinando contraseñas. Buscar equipos con ese puerto abierto es algo que se hace constantemente en internet.',
      heading: 'Un buzón conocido',
      body: 'Que un puerto sea conocido no es un fallo: lo es dejarlo abierto sin necesidad.',
      technical:
        'Antes de BlueKeep ya era una vía de entrada habitual para los atacantes, normalmente adivinando contraseñas.',
      defense: 'Si no necesitas el servicio desde fuera, ciérralo.',
    },
    exposure: {
      title: 'Una puerta hacia dentro',
      narration:
        'Visto en capas: dentro está la oficina con sus equipos y datos. En medio, el servicio de escritorio remoto. Y fuera, internet entero. Si el servicio está abierto, no hay nada más entre el exterior y el interior. Todo depende de que ese servicio no tenga fallos, y de que nadie adivine las contraseñas.',
      heading: 'Una única barrera',
      body: 'Cuando un servicio es la única protección, cualquier fallo suyo es un fallo de todo el sistema.',
      defense: 'Añade capas: VPN, autenticación fuerte y red separada.',
    },
    flaw: {
      title: 'Un fallo antes del inicio de sesión',
      narration:
        'En dos mil diecinueve se descubre un fallo en ese servicio. Un desconocido puede aprovecharlo sin contraseña y sin que nadie haga clic en nada. Normalmente hay que identificarse para llegar a un equipo. Aquí el fallo estaba antes de ese paso: el servidor podía ser atacado por quien llamara a su puerta.',
      note: 'Esquema simplificado: no muestra cómo se aprovecha el fallo.',
      heading: 'CVE-2019-0708, «BlueKeep»',
      body: 'Es como un portero que, antes de pedir la identificación, ya se deja influir por quien se acerca.',
      technical:
        'Microsoft lo describe como un fallo de ejecución remota de código sin autenticación y sin interacción del usuario.',
      defense:
        'Exigir autenticación antes de que el servicio procese nada (NLA) cierra este tipo de ataques.',
    },
    affected: {
      title: 'Quién estaba afectado',
      narration:
        'El fallo afectaba a Windows 7, Windows Server 2008 y 2008 R2, y también a XP y Server 2003, que ya no recibían soporte. Windows 8 y las versiones posteriores no estaban afectadas. Es decir: el problema se concentraba en sistemas ya veteranos, justo los que más cuesta actualizar en entornos industriales y empresariales.',
      heading: 'Lo veterano, en el punto de mira',
      body: 'Los sistemas antiguos acumulan fallos conocidos y, cuando salen de soporte, dejan de recibir arreglos.',
      technical:
        'Según Microsoft: Windows 7, Server 2008 y 2008 R2, además de XP y Server 2003. Windows 8 y posteriores no están afectados.',
      defense:
        'Planifica la retirada de los sistemas sin soporte antes de que lo exija una crisis.',
    },
    wormgrid: {
      title: 'El miedo: un gusano',
      narration:
        'Si un equipo infectado puede atacar solo a otros equipos vulnerables, el contagio se vuelve imparable. Es lo que Microsoft temía. Como BlueKeep no pedía contraseña ni clic, podía servir de base para un gusano, como ya hizo EternalBlue con WannaCry. Lo que ves es un escenario hipotético: no es lo que ocurrió.',
      note: 'Escenario hipotético: no es lo que ocurrió.',
      heading: 'Qué significa «wormable»',
      body: 'Un gusano salta de equipo en equipo sin ayuda de nadie. La velocidad de un gusano supera la de cualquier respuesta humana.',
      technical:
        'Microsoft advirtió de que el fallo podía convertirse en un gusano y pidió actualizar cuanto antes. Que sea posible en teoría no significa que ocurriera: ese ataque masivo no se produjo.',
      defense: 'Cuando un fallo permite contagio automático, el parche es urgente, no rutinario.',
    },
    patch: {
      title: '14 de mayo de 2019',
      narration:
        'El catorce de mayo, Microsoft publica la corrección y, algo poco habitual, también para Windows XP y Server 2003, que ya no recibían soporte. Los sistemas con soporte y actualizaciones automáticas quedaron protegidos solos. Para los demás, Microsoft publicó los parches y pidió instalarlos.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'Un parche que llega a lo antiguo',
      body: 'Que se arreglen sistemas sin soporte es una excepción. Conviene no contar con ello.',
      technical:
        'La actualización para XP y Server 2003 es la KB4500331. Quedaban sin proteger los equipos que nadie actualizaba.',
      defense:
        'Activa las actualizaciones automáticas y retira los sistemas sin soporte o aíslalos de internet.',
    },
    scan: {
      title: 'Casi un millón expuestos',
      narration:
        'Dos semanas después, un investigador busca por internet y encuentra unos novecientos cincuenta mil equipos vulnerables, abiertos a cualquiera. Ya había parche, pero cientos de miles de equipos seguían sin aplicarlo. Y eso solo cuenta los que se veían desde internet: dentro de las redes internas, el número podía ser mucho mayor.',
      note: 'Cifra de Robert Graham (Errata Security), estimada tras repetir el escaneo.',
      heading: 'La ventana sigue abierta',
      body: 'Un parche publicado no es un parche aplicado. La diferencia entre ambos es el riesgo.',
      technical:
        'Graham buscó equipos con el puerto 3389 abierto y comprobó cuáles eran vulnerables: unos 950.000 tras repetir el escaneo.',
      defense:
        'Mide tu propia exposición: saber qué servicios se ven desde internet es el primer paso.',
    },
    caveats: {
      title: 'Una cifra con matices',
      narration:
        'Conviene leer esa cifra con cuidado. Es una estimación. Algunos de los equipos que respondieron podían ser señuelos puestos por investigadores. Y otros más de un millón doscientos mil exigían autenticación previa, así que no se pudieron comprobar: podían ser vulnerables o no. Las cifras de exposición son una orientación, no un censo.',
      note: 'Según el análisis de Errata Security.',
      heading: 'Medir con humildad',
      body: 'Una buena cifra viene con sus límites. Ocultarlos hace más daño que no tener cifra.',
      technical:
        'En el análisis de Graham, 1.235.448 equipos exigían NLA y no se pudieron comprobar.',
      defense: 'Cuando cites una estimación, cita también su margen de error.',
    },
    warnings: {
      title: 'Avisos y más avisos',
      narration:
        'Microsoft, investigadores y la propia NSA piden actualizar. Los avisos se suceden durante semanas: el parche el catorce de mayo, el escaneo del veintiocho, el aviso de la NSA el cuatro de junio. Que una agencia como la NSA publique un aviso para parchear un fallo concreto no es frecuente. Se hizo porque el riesgo de un gusano era real.',
      note: 'Fechas: Microsoft, Errata Security y NSA.',
      heading: 'Una alarma poco habitual',
      body: 'Cuando varias fuentes distintas dicen lo mismo, conviene escuchar.',
      technical:
        'La NSA publicó su aviso el 4 de junio de 2019 y pidió, además, activar NLA o desactivar el servicio si no hace falta. CISA se hizo eco ese mismo día.',
      defense: 'Hacer caso a un aviso a tiempo es lo más barato que puede hacer una organización.',
    },
    module: {
      title: 'Una herramienta pública',
      narration:
        'El seis de septiembre aparece un módulo público para aprovechar el fallo. Los cierres del servicio de escritorio remoto se disparan. Tener una herramienta pública acerca el ataque a mucha más gente. Pero la primera versión era poco fiable: más que infectar, a menudo bloqueaba el equipo.',
      note: 'Cifras de Microsoft (informe de noviembre de 2019).',
      heading: 'Cuando hay herramientas, hay intentos',
      body: 'Un exploit público inestable ya es un riesgo: un equipo bloqueado también es una avería.',
      technical:
        'Microsoft señala que los cierres del servicio pasaron de 10 a 100 diarios desde el 6 de septiembre y que el módulo «parece inestable».',
      defense: 'Vigila reinicios y bloqueos inesperados en los servidores con escritorio remoto.',
    },
    crashes: {
      title: 'Diez, cien',
      narration:
        'La señal se ve en una sola gráfica: antes del seis de septiembre, unos diez cierres del servicio al día; después, cien. Es una multiplicación por diez que no se debe a un ataque exitoso, sino a muchos intentos fallidos. Que el módulo fuera inestable fue, en cierto modo, una suerte para las víctimas.',
      note: 'Gráfica ilustrativa; los dos valores marcados son cifras de Microsoft.',
      heading: 'Un indicio, no una infección',
      body: 'Los fallos de un ataque dejan rastro. Esos rastros son oro para quien vigila.',
      technical:
        'Microsoft: de 10 a 100 cierres diarios del servicio desde el 6 de septiembre de 2019.',
    },
    first: {
      title: '2 de noviembre',
      narration:
        'Dos de noviembre de dos mil diecinueve. Un investigador ve que sus señuelos se reinician sin parar. Alguien intenta atacar masivamente, pero no con un gusano. Los atacantes recorrían una lista de equipos con el escritorio remoto expuesto e intentaban entrar en ellos. Donde lo lograban, instalaban un programa para minar criptomonedas.',
      note: 'Basado en el informe de Microsoft y en la prensa especializada.',
      heading: 'Los primeros ataques reales',
      body: 'Lo que llegó no fue una epidemia, sino un ataque dirigido a una lista.',
      technical:
        'Kevin Beaumont avisó el 2 de noviembre de 2019 de las caídas de su señuelo. Según Microsoft, eran operadores humanos y el mismo grupo había lanzado antes campañas de minería sin BlueKeep.',
      defense: 'Un servicio expuesto y sin parchear acaba siendo encontrado por quien lo busca.',
    },
    operator: {
      title: 'Un operador y una lista',
      narration:
        'El esquema era sencillo. Un operador humano tenía una lista de direcciones con el escritorio remoto expuesto. Un servidor las recorría una por una, intentando aprovechar el fallo. Donde funcionaba, instalaba un programa de minería de criptomonedas. No había propagación automática: cada equipo atacado lo era porque estaba en la lista.',
      note: 'Esquema de alto nivel basado en el informe de Microsoft.',
      heading: 'Mineros, no ransomware',
      body: 'El objetivo era ganar dinero con la potencia de cálculo de los equipos ajenos, de forma discreta.',
      technical:
        'Microsoft los describe como operadores humanos; el mismo grupo había lanzado antes campañas de minería sin BlueKeep.',
      defense:
        'Un equipo que de repente va lento y con la CPU al máximo puede estar minando para otro.',
    },
    noworm: {
      title: 'No se propagaba solo',
      narration:
        'Los equipos infectados no atacaban a otros por su cuenta: todo dependía de la lista de un operador. Sin propagación automática, el daño quedó limitado a los equipos de la lista y no se produjo la epidemia que se temía. Por qué no se llegó a un gusano no está establecido en las fuentes consultadas.',
      note: 'Análisis de investigadores recogido por BleepingComputer.',
      heading: 'Un ataque, no un gusano',
      body: 'La diferencia entre ambos es enorme: un ataque se mide en equipos; un gusano, en proporciones.',
      technical:
        'El análisis del tráfico no mostró autopropagación: el servidor que atacaba tomaba las direcciones de una lista.',
      defense: 'No dependas de que un fallo «grave» nunca se aproveche: la suerte no es un plan.',
    },
    forgotten: {
      title: 'Equipos olvidados',
      narration:
        'Entre los vulnerables había aparatos colocados por proveedores y terceros que nadie vigilaba. La empresa actualizaba sus equipos. Pero un servidor instalado por un proveedor, y olvidado, seguía abierto y sin parchear. Un inventario completo de lo que se ve desde internet es lo único que lo descubre.',
      note: 'Esquema ilustrativo basado en el informe de Microsoft.',
      heading: 'El PC que no figura en el inventario',
      body: 'El riesgo no estaba donde todos miraban, sino en el rincón que nadie recordaba.',
      technical:
        'Microsoft señala que muchos equipos sin parchear podían ser dispositivos de escritorio remoto «sin supervisión» colocados por proveedores. Y que BlueKeep puede aprovecharse sin dejar rastros evidentes.',
      defense:
        'Mantén un inventario de todo lo que se ve desde internet, también lo que instalan otros.',
    },
    nla: {
      title: 'Pedir la identidad antes',
      narration:
        'Con la autenticación a nivel de red, NLA, el atacante tiene que identificarse antes de llegar al servicio vulnerable. NLA mueve el control de identidad al principio. Quien no tiene credenciales ni llega a hablar con la parte débil del servicio. La NSA la recomendó como medida provisional hasta aplicar el parche.',
      heading: 'Una barrera sencilla',
      body: 'Poner el control de identidad primero es un principio general: lo que no se puede tocar, no se puede romper.',
      technical:
        'En el análisis de Graham, 1.235.448 equipos exigían NLA y no se pudieron comprobar.',
      defense:
        'Activa NLA, restringe el acceso al escritorio remoto y aplica el parche: son capas, no alternativas.',
    },
    window: {
      title: '172 días',
      narration:
        'Entre el parche y los primeros ataques masivos pasaron casi seis meses: ciento setenta y dos días. Quien actualizó en ese tiempo, se libró. Esta vez hubo tiempo. No siempre lo hay: en otros casos, los ataques llegan en horas o días tras publicarse el fallo.',
      note: 'Días entre el 14 de mayo y el 2 de noviembre de 2019.',
      heading: 'La ventana de oportunidad',
      body: 'Cada día sin aplicar el parche es margen que se regala.',
      technical:
        'El 14 de mayo, el parche. El 6 de septiembre, un módulo público. El 2 de noviembre, el primer ataque masivo observado.',
      defense: 'Cuenta los días desde que sale el parche.',
    },
    warning: {
      title: 'Una advertencia, no el final',
      narration:
        'Microsoft avisó de que, con el tiempo, el fallo podría usarse para cosas peores que minar criptomonedas. A fecha del informe de Microsoft, no había ataques verificados con ransomware u otros programas dañinos. La advertencia seguía en pie: que hasta hoy haya habido poco daño no es motivo para dejar un fallo grave sin corregir.',
      note: 'Estado en noviembre de 2019, según Microsoft.',
      heading: 'Lo que no ocurrió, todavía',
      body: 'La ausencia de catástrofe no demuestra ausencia de riesgo.',
      technical:
        'Microsoft escribe que el exploit «probablemente se use para entregar cargas más dañinas que los mineros» y que no se podían descartar mejoras que lo hicieran más eficaz.',
      defense: 'Corrige los fallos graves aunque aún no hayan causado daño.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'BlueKeep dejó cuatro lecciones. El tiempo entre el parche y el ataque es margen: úsalo. Un servicio de administración abierto a internet es una puerta abierta. Lo olvidado o antiguo es por donde se entra. Y que no ocurriera lo peor no quiere decir que fuera imposible.',
      heading: 'Defensa en capas',
      body: 'Ninguna medida basta sola. Juntas, hacen que un fallo grave no se convierta en una crisis.',
      defense: 'Parchear, activar NLA, no exponer el servicio y saber qué tienes.',
    },
    defense: {
      title: 'Cómo se evita',
      narration:
        'Actualizar, activar NLA, no exponer el servicio y saber qué equipos tienes cierra la puerta a este tipo de fallos. Retirar los sistemas sin soporte y vigilar los accesos extraños completan el cuadro. BlueKeep no fue una catástrofe, pero fue un ensayo: muestra que el mundo sabe lo que hay que hacer, y a veces no llega a hacerlo del todo.',
      heading: 'Menos puertas, mejor vigiladas',
      body: 'No hay una medida mágica. Es la suma de parchear, restringir, inventariar y vigilar.',
      technical:
        'Las medidas que recomendaron Microsoft y la NSA fueron aplicar el parche, activar NLA y desactivar el servicio si no hace falta.',
      defense: 'Revisa hoy qué escritorios remotos tienes abiertos a internet.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    date: '14 de mayo de 2019: Microsoft publica la corrección',
    legacy: 'También para Windows XP y Server 2003, ya sin soporte',
    unaffected: 'Windows 8 y posteriores no están afectados',
    auto: 'Con actualizaciones automáticas, quedas protegido',
    rest: 'Quien no actualiza, sigue expuesto',
    tool: '6 de septiembre de 2019: aparece un módulo público',
    crashes: 'Los cierres del servicio pasan de 10 a 100 al día',
    unstable: 'El módulo es inestable: a menudo solo bloquea el equipo',
    waiting: 'Aún no hay ataque masivo fiable',
    miners: 'Los primeros ataques instalan mineros de criptomonedas',
    noransom: 'Sin ransomware verificado hasta noviembre',
    worse: 'Microsoft avisa: podría usarse para algo peor',
    traces: 'Y se puede aprovechar sin dejar rastros evidentes',
  },
  counters: {
    days: 'días entre el parche y los primeros ataques masivos',
  },
  milestones: {
    patch: 'Microsoft publica el parche',
    scan: 'Casi un millón de equipos expuestos',
    nsa: 'Aviso de la NSA',
    module: 'Módulo público',
    attacks: 'Primeros ataques masivos',
  },
  measures: {
    patch: 'Aplicar el parche',
    nla: 'Activar NLA',
    exposure: 'No exponer el escritorio remoto',
    inventory: 'Inventariar lo que se ve desde internet',
    legacy: 'Retirar sistemas sin soporte',
    monitor: 'Vigilar accesos y bloqueos extraños',
  },
  grid: {
    hypo: {
      title: 'Escenario hipotético de un gusano (no ocurrió)',
      ok: 'Sin tocar',
      infected: 'Infectado (hipotético)',
    },
    inventory: {
      title: 'Equipos de una empresa (esquema ilustrativo)',
      ok: 'En el inventario',
      isolated: 'Olvidado: instalado por un tercero',
    },
  },
  layers: {
    office: {
      name: 'La oficina',
      desc: 'Equipos y datos de la organización.',
    },
    rdpservice: {
      name: 'Escritorio remoto',
      desc: 'El servicio que permite entrar desde fuera.',
    },
    wild: {
      name: 'Internet',
      desc: 'Cualquiera puede llamar a la puerta.',
    },
    patchit: {
      name: 'Parchear',
      desc: 'Cuanto antes: cada día cuenta.',
    },
    nlaon: {
      name: 'Activar NLA',
      desc: 'Identidad primero, servicio después.',
    },
    hide: {
      name: 'No exponer el servicio',
      desc: 'Detrás de una VPN, no en internet.',
    },
    know: {
      name: 'Saber qué tienes',
      desc: 'Inventario de lo que se ve desde fuera.',
    },
  },
  flow: {
    stranger: {
      name: 'Un desconocido',
      desc: 'Sin contraseña ni clic de nadie.',
    },
    prelogin: {
      name: 'Antes del inicio de sesión',
      desc: 'El fallo está antes de pedir la identidad.',
    },
    server: {
      name: 'El servidor',
      desc: 'Puede acabar ejecutando lo que el atacante quiera.',
    },
    oplist: {
      name: 'La lista del operador',
      desc: 'Direcciones con el escritorio remoto expuesto.',
    },
    oprun: {
      name: 'El servidor del ataque',
      desc: 'Recorre la lista una por una.',
    },
    opminer: {
      name: 'Minero de criptomonedas',
      desc: 'Donde funciona, instala un programa que mina.',
    },
    intruder: {
      name: 'Un atacante',
      desc: 'Sin credenciales válidas.',
    },
    gate: {
      name: 'NLA',
      desc: 'Pide la identidad antes de dejar pasar.',
    },
    service: {
      name: 'El servicio vulnerable',
      desc: 'Ni siquiera llega a hablar con quien no se ha identificado.',
    },
  },
  docs: {
    remote: {
      title: 'Escritorio remoto',
      stamp: 'RDP',
      l1: 'Manejar un ordenador desde otro sitio.',
      l2: 'Se usa a diario para trabajar sin desplazarse.',
      l3: 'Muchas empresas lo dejan abierto a internet.',
    },
    usage: {
      title: 'Quién lo usa',
      stamp: 'Uso',
      l1: 'Administradores de sistemas.',
      l2: 'Proveedores de soporte.',
      l3: 'Y, antes de BlueKeep, quienes adivinaban contraseñas.',
    },
    versions: {
      title: 'Versiones afectadas',
      stamp: 'Microsoft',
      l1: 'Windows 7, Server 2008 y 2008 R2.',
      l2: 'También XP y Server 2003, sin soporte.',
      l3: 'Un parche excepcional los cubrió.',
    },
    notaffected: {
      title: 'No afectadas',
      stamp: 'Protegidas',
      l1: 'Windows 8 y posteriores.',
      l2: 'Con actualizaciones automáticas, quedaron protegidos solos.',
      l3: 'Los demás debían instalar el parche.',
    },
    decoys: {
      title: 'Los señuelos',
      stamp: 'Cautela',
      l1: 'Una estimación: unos 950.000 equipos.',
      l2: 'Algunos podían ser señuelos de investigadores.',
      l3: 'Otros no se podían comprobar.',
    },
    nlacount: {
      title: 'Los que exigían NLA',
      stamp: 'Sin comprobar',
      l1: '1.235.448 equipos exigían autenticación previa.',
      l2: 'No se pudo saber si eran vulnerables.',
      l3: 'Una cifra orientativa, no un censo.',
    },
    analysis: {
      title: 'Un ataque, no un gusano',
      stamp: 'Análisis',
      l1: 'El tráfico no mostró autopropagación.',
      l2: 'El servidor que atacaba tomaba las direcciones de una lista.',
      l3: 'Por qué no se llegó a un gusano no está establecido en las fuentes consultadas.',
    },
    unknown: {
      title: 'Lo que no se sabe',
      stamp: 'Abierto',
      l1: 'Por qué no apareció un gusano.',
      l2: 'Si en el futuro podría usarse para algo peor.',
      l3: 'Microsoft no lo descarta.',
    },
  },
  cards: {
    spring: {
      kicker: 'Primavera',
      main: '14 de mayo de 2019',
      caption: 'Microsoft publica la corrección de BlueKeep.',
    },
    port: {
      kicker: 'El puerto del escritorio remoto',
      main: '3389',
      caption:
        'Se conoce como RDP. Antes de BlueKeep ya era una vía de entrada habitual para los atacantes, normalmente adivinando contraseñas.',
    },
    exposed: {
      kicker: 'Equipos vulnerables a la vista',
      main: '950.000',
      caption:
        'Estimación de Robert Graham (Errata Security) tras repetir el escaneo. Algunos podían ser señuelos, y los que exigían NLA no se podían comprobar.',
    },
    first: {
      kicker: 'Primeros ataques masivos',
      main: '2 de noviembre de 2019',
      caption: 'Un investigador ve caer sus señuelos: alguien ataca una lista de equipos.',
    },
  },
  charts: {
    crashes: {
      title: 'Cierres diarios del servicio de escritorio remoto (valores de Microsoft)',
      from: 'Antes del 6 de septiembre',
      to: 'Después',
      before: '~10 al día',
      after: '~100 al día',
    },
  },
  ending: {
    stats: {
      exposed: {
        value: '~{{n, number}}',
        label: 'equipos vulnerables vistos desde internet',
      },
      days: {
        value: '{{n, number}}',
        label: 'días entre el parche y el primer ataque masivo',
      },
      crashes: {
        value: '{{n, number}}',
        label: 'cierres diarios del servicio tras el módulo público',
      },
      nla: {
        value: '{{n, number}}',
        label: 'equipos con NLA, que no se pudieron comprobar',
      },
    },
    lessons: {
      window: 'El tiempo entre el parche y el ataque es margen: úsalo.',
      exposure: 'Un servicio de administración abierto a internet es una puerta abierta.',
      legacy: 'Lo olvidado o antiguo es por donde se entra.',
      luck: 'Que no ocurriera lo peor no quiere decir que fuera imposible.',
    },
    protections: {
      patch: 'Aplica los parches de seguridad en cuanto salgan.',
      nla: 'Activa NLA en el escritorio remoto.',
      close: 'No expongas RDP a internet: usa una VPN.',
      inventory: 'Mantén un inventario de lo que se ve desde fuera.',
      replace: 'Sustituye o aísla los sistemas sin soporte.',
      watch: 'Vigila reinicios, bloqueos y accesos anómalos.',
    },
  },
};

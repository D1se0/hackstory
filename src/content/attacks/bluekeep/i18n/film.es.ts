/** Textos de la cinemática de BlueKeep. */
export const filmEs = {
  title: 'BlueKeep',
  subtitle: 'El gusano que todos temían y que nunca llegó',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas, los tiempos están comprimidos y los escenarios de contagio masivo son hipotéticos: BlueKeep no provocó un gusano.',
  steps: {
    context: {
      title: 'Manejar un PC desde lejos',
      narration:
        'El Escritorio remoto de Windows permite manejar un ordenador desde otro sitio. Muchas empresas lo dejan abierto a internet.',
      heading: 'Una puerta muy práctica',
      body: 'Administradores y proveedores de soporte lo usan a diario para trabajar sin desplazarse. Pero un servicio abierto a internet está al alcance de cualquiera que lo busque.',
      technical:
        'Se conoce como RDP y escucha en el puerto 3389. Antes de BlueKeep ya era una vía de entrada habitual para los atacantes, normalmente adivinando contraseñas.',
      defense:
        'Un servicio de administración remota no debería estar expuesto directamente a internet: mejor detrás de una VPN.',
    },
    flaw: {
      title: 'Un fallo antes del inicio de sesión',
      narration:
        'En 2019 se descubre un fallo en ese servicio. Un desconocido puede aprovecharlo sin contraseña y sin que nadie haga clic en nada.',
      note: 'Esquema simplificado: no muestra cómo se aprovecha el fallo.',
      heading: 'CVE-2019-0708, «BlueKeep»',
      body: 'Normalmente hay que identificarse para llegar a un equipo. Aquí el fallo estaba antes de ese paso: el servidor podía ser atacado por quien llamara a su puerta.',
      technical:
        'Microsoft lo describe como un fallo de ejecución remota de código sin autenticación y sin interacción del usuario, en Windows 7, Windows Server 2008 y 2008 R2, y también en XP y Server 2003. Windows 8 y posteriores no están afectados.',
      defense:
        'Exigir autenticación antes de que el servicio procese nada (NLA) cierra este tipo de ataques.',
    },
    worm: {
      title: 'El miedo: un gusano',
      narration:
        'Si un equipo infectado puede atacar solo a otros equipos vulnerables, el contagio se vuelve imparable. Es lo que Microsoft temía.',
      note: 'Escenario hipotético: no es lo que ocurrió.',
      heading: 'Qué significa «wormable»',
      body: 'Un gusano salta de equipo en equipo sin ayuda de nadie. Como BlueKeep no pedía contraseña ni clic, podía servir de base para uno, como ya hizo EternalBlue con WannaCry.',
      technical:
        'Microsoft advirtió de que el fallo podía convertirse en un gusano y pidió actualizar cuanto antes. Que sea posible en teoría no significa que ocurriera: ese ataque masivo no se produjo.',
      defense: 'Cuando un fallo permite contagio automático, el parche es urgente, no rutinario.',
    },
    patch: {
      title: '14 de mayo de 2019',
      narration:
        'Microsoft publica la corrección y, algo poco habitual, también para Windows XP y Server 2003, que ya no recibían soporte.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'Un parche que llega a lo antiguo',
      body: 'Los sistemas con soporte y actualizaciones automáticas quedaron protegidos solos. Para los demás, Microsoft publicó los parches y pidió instalarlos.',
      technical:
        'La actualización para XP y Server 2003 es la KB4500331. Quedaban sin proteger los equipos que nadie actualizaba.',
      defense:
        'Activa las actualizaciones automáticas y retira los sistemas sin soporte o aíslalos de internet.',
    },
    scan: {
      title: 'Casi un millón expuestos',
      narration:
        'Dos semanas después, un investigador busca por internet y encuentra unos 950.000 equipos vulnerables, abiertos a cualquiera.',
      note: 'Cifra de Robert Graham (Errata Security), estimada tras repetir el escaneo.',
      heading: 'La ventana sigue abierta',
      body: 'Ya había parche, pero cientos de miles de equipos seguían sin aplicarlo. Y eso solo cuenta los que se veían desde internet.',
      technical:
        'Graham buscó equipos con el puerto 3389 abierto y comprobó cuáles eran vulnerables: unos 950.000 tras repetir el escaneo. Algunos podían ser señuelos, y los que exigían NLA no se podían comprobar.',
      defense:
        'Mide tu propia exposición: saber qué servicios se ven desde internet es el primer paso.',
    },
    warnings: {
      title: 'Avisos y más avisos',
      narration:
        'Microsoft, investigadores y la propia NSA piden actualizar. Los avisos se suceden durante semanas.',
      note: 'Fechas: Microsoft, Errata Security y NSA.',
      heading: 'Una alarma poco habitual',
      body: 'Que una agencia como la NSA publique un aviso para parchear un fallo concreto no es frecuente. Se hizo porque el riesgo de un gusano era real.',
      technical:
        'La NSA publicó su aviso el 4 de junio de 2019 y pidió, además, activar NLA o desactivar el servicio si no hace falta. CISA se hizo eco ese mismo día.',
      defense: 'Hacer caso a un aviso a tiempo es lo más barato que puede hacer una organización.',
    },
    module: {
      title: 'Una herramienta pública',
      narration:
        'El 6 de septiembre aparece un módulo público para aprovechar el fallo. Los cierres del servicio de escritorio remoto se disparan.',
      note: 'Cifras de Microsoft (informe de noviembre de 2019).',
      heading: 'Cuando hay herramientas, hay intentos',
      body: 'Tener una herramienta pública acerca el ataque a mucha más gente. Pero la primera versión era poco fiable: más que infectar, a menudo bloqueaba el equipo.',
      technical:
        'Microsoft señala que los cierres del servicio pasaron de 10 a 100 diarios desde el 6 de septiembre y que el módulo «parece inestable».',
      defense:
        'Un exploit público inestable ya es un riesgo: un equipo bloqueado también es una avería.',
    },
    first: {
      title: '2 de noviembre',
      narration:
        'Un investigador ve que sus señuelos se reinician sin parar. Alguien intenta atacar masivamente, pero no con un gusano.',
      note: 'Basado en el informe de Microsoft y en la prensa especializada.',
      heading: 'Los primeros ataques reales',
      body: 'Los atacantes recorrían una lista de equipos con el escritorio remoto expuesto e intentaban entrar en ellos. Donde lo lograban, instalaban un programa para minar criptomonedas.',
      technical:
        'Kevin Beaumont avisó el 2 de noviembre de 2019 de las caídas de su señuelo. Según Microsoft, eran operadores humanos y el mismo grupo había lanzado antes campañas de minería sin BlueKeep.',
      defense: 'Un servicio expuesto y sin parchear acaba siendo encontrado por quien lo busca.',
    },
    noworm: {
      title: 'No se propagaba solo',
      narration:
        'Los equipos infectados no atacaban a otros por su cuenta: todo dependía de la lista de un operador.',
      note: 'Análisis de investigadores recogido por BleepingComputer.',
      heading: 'Un ataque, no un gusano',
      body: 'Sin propagación automática, el daño quedó limitado a los equipos de la lista y no se produjo la epidemia que se temía.',
      technical:
        'El análisis del tráfico no mostró autopropagación: el servidor que atacaba tomaba las direcciones de una lista. Por qué no se llegó a un gusano no está establecido en las fuentes consultadas.',
      defense: 'No dependas de que un fallo «grave» nunca se aproveche: la suerte no es un plan.',
    },
    forgotten: {
      title: 'Equipos olvidados',
      narration:
        'Entre los vulnerables había aparatos colocados por proveedores y terceros que nadie vigilaba.',
      note: 'Esquema ilustrativo basado en el informe de Microsoft.',
      heading: 'El PC que no figura en el inventario',
      body: 'La empresa actualizaba sus equipos. Pero un servidor instalado por un proveedor, y olvidado, seguía abierto y sin parchear.',
      technical:
        'Microsoft señala que muchos equipos sin parchear podían ser dispositivos de escritorio remoto «sin supervisión» colocados por proveedores. Y que BlueKeep puede aprovecharse sin dejar rastros evidentes.',
      defense:
        'Mantén un inventario de todo lo que se ve desde internet, también lo que instalan otros.',
    },
    nla: {
      title: 'Pedir la identidad antes',
      narration:
        'Con la autenticación a nivel de red (NLA), el atacante tiene que identificarse antes de llegar al servicio vulnerable.',
      heading: 'Una barrera sencilla',
      body: 'NLA mueve el control de identidad al principio. Quien no tiene credenciales ni llega a hablar con la parte débil del servicio.',
      technical:
        'En el análisis de Graham, 1.235.448 equipos exigían NLA y no se pudieron comprobar. La NSA recomendó activarla como medida provisional hasta aplicar el parche.',
      defense:
        'Activa NLA, restringe el acceso al escritorio remoto y aplica el parche: son capas, no alternativas.',
    },
    window: {
      title: '172 días',
      narration:
        'Entre el parche y los primeros ataques masivos pasaron casi seis meses. Quien actualizó en ese tiempo, se libró.',
      note: 'Días entre el 14 de mayo y el 2 de noviembre de 2019.',
      heading: 'La ventana de oportunidad',
      body: 'Esta vez hubo tiempo. No siempre lo hay: en otros casos, los ataques llegan en horas o días tras publicarse el fallo.',
      technical:
        'El 14 de mayo, el parche. El 6 de septiembre, un módulo público. El 2 de noviembre, el primer ataque masivo observado. Quienes habían parcheado quedaron al margen.',
      defense:
        'Cuenta los días desde que sale el parche: cada día sin aplicarlo es margen que se regala.',
    },
    warning: {
      title: 'Una advertencia, no el final',
      narration:
        'Microsoft avisó de que, con el tiempo, el fallo podría usarse para cosas peores que minar criptomonedas.',
      note: 'Estado en noviembre de 2019, según Microsoft.',
      heading: 'Lo que no ocurrió, todavía',
      body: 'A fecha del informe de Microsoft, no había ataques verificados con ransomware u otros programas dañinos. La advertencia seguía en pie.',
      technical:
        'Microsoft escribe que el exploit «probablemente se use para entregar cargas más dañinas que los mineros» y que no se podían descartar mejoras que lo hicieran más eficaz.',
      defense:
        'Que hasta hoy haya habido poco daño no es motivo para dejar un fallo grave sin corregir.',
    },
    defense: {
      title: 'Cómo se evita',
      narration:
        'Actualizar, activar NLA, no exponer el servicio y saber qué equipos tienes cierra la puerta a este tipo de fallos.',
      heading: 'Menos puertas, mejor vigiladas',
      body: 'BlueKeep no fue una catástrofe, pero fue un ensayo: muestra que el mundo sabe lo que hay que hacer, y a veces no llega a hacerlo del todo.',
      technical:
        'Las medidas que recomendaron Microsoft y la NSA fueron aplicar el parche, activar NLA y desactivar el servicio si no hace falta.',
      defense: 'Revisa hoy qué escritorios remotos tienes abiertos a internet.',
    },
  },
  nodes: {
    internet: 'Internet',
    stranger: 'Desconocido',
    login: 'Inicio de sesión',
    server: 'Servidor remoto',
    first: 'Primer servidor',
    pc1: 'Equipo A',
    pc2: 'Equipo B',
    pc3: 'Equipo C',
    pc4: 'Equipo D',
    pc5: 'Equipo E',
    operator: 'Operador del ataque',
    list: 'Lista de equipos',
    target1: 'Equipo de la lista',
    target2: 'Equipo de la lista',
    target3: 'Equipo de la lista',
    company: 'Empresa',
    patched: 'Servidor parcheado',
    box: 'Equipo olvidado',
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
  cards: {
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
  },
  docs: {
    analysis: {
      title: 'Un ataque, no un gusano',
      stamp: 'Análisis',
      l1: 'El tráfico no mostró autopropagación.',
      l2: 'El servidor que atacaba tomaba las direcciones de una lista.',
      l3: 'Por qué no se llegó a un gusano no está establecido en las fuentes consultadas.',
    },
  },
  flow: {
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
};

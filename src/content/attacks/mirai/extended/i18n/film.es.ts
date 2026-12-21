/** Textos de la versión extendida de Mirai. */
export const filmEs = {
  title: 'Mirai, a fondo',
  subtitle: 'La historia completa del ejército de cámaras y routers que tumbó medio internet',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo confirmado, lo informado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no hay código ni órdenes reales.',
  steps: {
    summer: {
      title: 'Verano de 2016',
      narration:
        'Verano de dos mil dieciséis. En casas y empresas hay cámaras, grabadores de vídeo y routers conectados a internet que casi nadie vigila. Dentro de unas semanas, cientos de miles de ellos obedecerán las mismas órdenes sin que sus dueños lo sepan, y uno de los mayores ataques de la historia dejará sin conexión a medio internet. Esta es la historia de Mirai.',
      heading: 'Aparatos que nadie mira',
      body: 'Son pequeños, baratos y se instalan para olvidarse. Eso, justamente, es lo que los hizo tan útiles para un atacante.',
    },
    things: {
      title: 'Cosas conectadas',
      narration:
        'En dos mil dieciséis hay cámaras, grabadores de vídeo y routers conectados a internet en casas y empresas. Son aparatos que se instalan y se olvidan: no tienen pantalla, nadie los actualiza y muchos siguen con la contraseña con la que salieron de la fábrica. Cada uno parece inofensivo. Juntos, son un recurso enorme.',
      note: 'Esquema ilustrativo: cada celda es un aparato, no hay cifras reales.',
      heading: 'El internet de las cosas',
      body: 'Un aparato sin pantalla no avisa cuando algo va mal. Por eso la contraseña de fábrica puede durar años.',
      technical:
        'CISA señalaba que muchos de estos dispositivos están sin proteger o mal protegidos, y que eso bastaba para controlar cientos de miles.',
      defense:
        'Si un aparato se conecta a internet, cámbiale la contraseña antes de usarlo, aunque no tenga pantalla.',
    },
    factory: {
      title: 'La contraseña de fábrica',
      narration:
        '¿Por qué eran tan fáciles de controlar? Porque salían de fábrica con un usuario y una contraseña conocidos, y casi nadie los cambiaba. Además, muchos tenían abierto el acceso remoto, pensado para que el técnico pudiera entrar. Un acceso útil para el instalador es, para un atacante, una puerta con la llave puesta.',
      heading: 'Comodidad contra seguridad',
      body: 'Una contraseña igual en miles de aparatos no es una contraseña: es un dato público.',
      technical:
        'CISA describe dispositivos con credenciales por defecto y acceso remoto expuesto como la base del problema.',
      defense:
        'Cambia la contraseña y cierra el acceso remoto que no uses: con eso, Mirai no tiene por dónde entrar.',
    },
    scan: {
      title: 'Buscar y entrar',
      narration:
        'Mirai recorre internet buscando aparatos con acceso remoto abierto y prueba una corta lista de contraseñas de fábrica. No usa fallos sofisticados. Llama a la puerta de millones de direcciones y, si el aparato responde con su contraseña de siempre, entra. Una vez dentro, se queda en la memoria y se pone a buscar más.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'Un gusano muy simple',
      body: 'No necesita ser listo: necesita ser constante. Con millones de intentos, basta que algunos aparatos sigan con su clave de fábrica.',
      technical:
        'CISA habla de una lista corta de 62 combinaciones de usuario y contraseña habituales. Según CISA, Mirai vive en la memoria: al reiniciar el aparato desaparece, pero si sigue con la misma contraseña vuelve a caer enseguida.',
      defense: 'Desactiva el acceso remoto que no uses y cambia las contraseñas de fábrica.',
    },
    sixtytwo: {
      title: 'Sesenta y dos combinaciones',
      narration:
        'Según CISA, la lista que usaba Mirai era corta: sesenta y dos combinaciones de usuario y contraseña habituales. No hace falta más cuando miles de fabricantes usan los mismos valores. Es una de las lecciones más incómodas del caso: la sofisticación no era el problema, sino la falta de lo más básico.',
      heading: 'Lo básico, ausente',
      body: 'Un ataque tan sencillo solo funciona si hay muchísimos aparatos sin proteger.',
      technical:
        'La cifra de 62 combinaciones es la que recoge CISA en su alerta de 14 de octubre de 2016.',
    },
    memory: {
      title: 'Limpio, pero no a salvo',
      narration:
        'Un detalle curioso: Mirai vive solo en la memoria del aparato. Si lo reinicias, desaparece. Pero si sigue con la misma contraseña, vuelve a caer en cuestión de minutos, porque otros aparatos infectados siguen buscando. Reiniciar sin cambiar la contraseña es como cerrar una puerta sin echar la llave.',
      heading: 'El reinicio no basta',
      body: 'Quitar el síntoma sin cerrar la entrada solo da unos minutos de respiro.',
      technical:
        'Según CISA, Mirai no persiste al reinicio; el aparato queda expuesto de nuevo si conserva la contraseña.',
      defense: 'Reinicia el aparato y, antes de reconectarlo, cambia la contraseña.',
    },
    spread: {
      title: 'Un contagio muy rápido',
      narration:
        'El uno de agosto de dos mil dieciséis empieza a buscar. Cada aparato infectado se pone a buscar más víctimas, así que el contagio crece solo. Según el estudio de dos mil diecisiete, en diez minutos había once mil infectados, y en veinte horas, sesenta y cuatro mil quinientos.',
      note: 'Recreación: las posiciones de los dispositivos son ilustrativas.',
      heading: 'Cada aparato busca otros',
      body: 'Un crecimiento que se alimenta de sí mismo es lento al principio y vertiginoso después.',
      technical:
        'El estudio de USENIX midió el primer rastro el 1 de agosto de 2016: en 10 minutos había 11.000 infectados y, en 20 horas, 64.500.',
      defense:
        'Reiniciar un aparato infectado lo limpia, pero solo sirve si después le cambias la contraseña.',
    },
    growth: {
      title: 'La curva del contagio',
      narration:
        'Mirado como gráfica, el patrón es claro. Diez minutos después del primer rastro, once mil aparatos. Veinte horas después, sesenta y cuatro mil quinientos. La curva es ilustrativa, pero los dos puntos marcados son reales, según el estudio de USENIX. Es lo que ocurre cuando cada víctima se convierte en atacante.',
      note: 'Curva ilustrativa; los dos puntos marcados son cifras del estudio de USENIX.',
      heading: 'Dos puntos fiables',
      body: 'Entre ellos solo se puede dibujar una tendencia: el estudio no publica cada minuto.',
      technical:
        'Estudio de USENIX: 11.000 infectados a los 10 minutos y 64.500 a las 20 horas del primer rastro.',
    },
    where: {
      title: 'Una botnet sin fronteras',
      narration:
        'Los aparatos infectados estaban sobre todo en Brasil, Colombia, Vietnam, China y Corea del Sur, muy lejos de sus víctimas. Los dueños de esas cámaras no sabían que su aparato atacaba a alguien al otro lado del mundo. Mirai usaba aparatos de cientos de miles de personas sin su conocimiento.',
      note: 'Reparto de infecciones medido el 21 de septiembre de 2016.',
      heading: 'Atacantes lejos de las víctimas',
      body: 'Cada aparato inseguro no solo expone a su dueño: puede usarse contra terceros en cualquier lugar.',
      technical:
        'Ese día, Brasil sumaba el 15 % de las infecciones, Colombia el 14 %, Vietnam el 12,5 %, China el 6,5 % y Corea del Sur el 6 %. Dependía del fabricante y del mercado de cada país.',
      defense: 'Cada aparato inseguro puede usarse contra terceros: protege el tuyo por los demás.',
    },
    control: {
      title: 'Aparatos a las órdenes',
      narration:
        'Los aparatos infectados esperan órdenes de un servidor de control. Cuando llega una, todos atacan a la vez al mismo objetivo. Un servidor manda y miles de aparatos obedecen. Ninguno hace mucho por sí solo, pero juntos envían tanto tráfico que la víctima no puede atender a nadie más.',
      heading: 'Un ejército de aparatos',
      body: 'La fuerza no está en cada pieza, sino en que todas empujen a la vez.',
      technical:
        'Es un ataque de denegación de servicio distribuida (DDoS): inundar de peticiones un servicio hasta que no puede responder a las legítimas.',
      defense:
        'Las empresas se defienden con servicios de mitigación que absorben el tráfico basura; para un particular, la defensa es no ser parte del ejército.',
    },
    crowd: {
      title: 'Una tienda con demasiada gente',
      narration:
        'Imagina una tienda con una sola puerta. Si de repente entran diez mil personas que no van a comprar nada, los clientes de verdad no pueden pasar. La tienda no está rota: sigue abierta, pero nadie puede ser atendido. Eso es una denegación de servicio distribuida: tanta gente falsa que no cabe la verdadera.',
      heading: 'La metáfora de la puerta',
      body: 'Lo difícil no es detectar que algo va mal, sino distinguir a los clientes de la multitud sin cerrar la puerta a todos.',
      technical:
        'Los atacantes no necesitan entrar en el servicio: les basta con agotar su capacidad.',
      defense:
        'Absorber el tráfico en una red grande y filtrar el sobrante es la defensa habitual.',
    },
    krebs: {
      title: 'KrebsOnSecurity',
      narration:
        'En septiembre de dos mil dieciséis, una botnet de este tipo ataca la web del periodista de seguridad Brian Krebs con más de seiscientos veinte gigabits por segundo. Era una escala enorme para la época. Un ataque así no se frena con un cortafuegos propio: hace falta una red de reparto de tráfico preparada para absorberlo.',
      note: 'Cifra de CISA. La gráfica es una recreación.',
      heading: 'Una escala enorme',
      body: 'Cuando el tráfico basura supera lo que cualquier servidor puede recibir, la defensa no puede estar en el servidor.',
      technical: 'CISA cifra el ataque en más de 620 Gbps.',
      defense: 'Un ataque de esta escala exige mitigación a gran escala, no un cortafuegos propio.',
    },
    claim: {
      title: 'Lo que se sabe y lo que se dice',
      narration:
        'CISA atribuye a Mirai los ataques contra Krebs y contra OVH. El supuesto autor presumió de haber usado más de trescientos ochenta mil aparatos. Pero es una afirmación suya, y no está comprobada. Conviene separar lo que miden las fuentes técnicas de lo que presumen los atacantes: no tienen por qué coincidir.',
      note: 'La cifra de 380.000 aparatos es una afirmación del supuesto autor, no verificada.',
      heading: 'Separar datos de presunción',
      body: 'Los atacantes buscan notoriedad. Sus cifras sirven como pista, pero no como prueba.',
      technical:
        'CISA atribuye a Mirai los ataques contra Krebs y OVH. La cifra de 380.000 es una afirmación, no una medición.',
      defense: 'En un informe de incidente, distingue siempre lo medido de lo declarado.',
    },
    ovh: {
      title: 'OVH, en Francia',
      narration:
        'Ese mismo mes, el proveedor francés OVH sufre un ataque aún mayor: al menos un coma uno terabits por segundo, y posiblemente uno coma cinco. OVH es un proveedor de alojamiento web, así que un ataque contra él puede afectar a muchos clientes a la vez. Los proveedores grandes ya invierten en capacidad extra para absorber ataques así.',
      note: 'Cifra de CISA («al menos 1,1 Tbps, posiblemente 1,5»).',
      heading: 'Todavía más grande',
      body: 'Cuando el objetivo es un proveedor, el daño se multiplica: cada cliente depende de él.',
      technical:
        'CISA atribuye a Mirai los ataques contra Krebs y OVH. Para OVH da una cifra de al menos 1,1 Tbps, que podría llegar a 1,5.',
      defense: 'Los proveedores grandes ya invierten en capacidad extra para absorber ataques así.',
    },
    release: {
      title: 'El código, a la calle',
      narration:
        'El treinta de septiembre alguien publica el código de Mirai en un foro. Desde ese día, cualquiera puede construir su propia botnet. Dos semanas después, CISA publica su alerta. Y una semana más tarde llega el ataque más famoso. La secuencia es una lección: cuando el código es público, las defensas tienen que centrarse en lo que lo hace posible.',
      note: 'Fechas: estudio de USENIX (2017) y alerta de CISA.',
      heading: 'Cuando el arma es pública',
      body: 'Con el código a la vista de todos, cualquiera podía montar su propia botnet. Y el ataque más famoso aún estaba por llegar.',
      technical:
        'El código se publicó el 30 de septiembre de 2016 en el foro Hackforums, según el estudio de USENIX. CISA publicó su alerta el 14 de octubre.',
      defense: 'Aquí, lo que lo hace posible son las contraseñas y los accesos expuestos.',
    },
    dns: {
      title: 'La agenda de internet',
      narration:
        'Para entrar en una web, tu navegador pregunta antes a un servicio de nombres, el DNS, dónde está. Si ese servicio no responde, nadie encuentra nada. Los sitios web no se caen: siguen funcionando. Pero sin la agenda que traduce su nombre en una dirección, nadie sabe cómo llegar.',
      note: 'Esquema simplificado.',
      heading: 'Un punto del que dependen muchos',
      body: 'Una avería en una pieza común se nota en cientos de sitios a la vez.',
      technical:
        'Dyn era uno de los proveedores de DNS a los que muchas webs importantes delegaban su nombre. Inundarlo impedía a los usuarios resolver esas direcciones.',
      defense:
        'Las empresas pueden usar más de un proveedor de DNS para que el fallo de uno no deje su web inalcanzable.',
    },
    dyn: {
      title: '21 de octubre',
      narration:
        'Esa mañana, Mirai inunda los servidores de Dyn, en Manchester, Nuevo Hampshire. No fue un único golpe sino dos oleadas. Tras la primera, el servicio se recuperó; la segunda volvió a tumbarlo. El estudio de dos mil diecisiete contó unas ciento siete mil quinientas direcciones atacantes.',
      note: 'Recreación: los tiempos están comprimidos.',
      heading: 'El ataque que lo cambió todo',
      body: 'Una oleada seguida de otra obliga al defensor a empezar de nuevo cuando creía haber ganado.',
      technical:
        'Un conjunto de 107.500 direcciones aportado por Dyn coincidía en un 71 % con las que escaneaban para Mirai.',
      defense:
        'Un proveedor ante una oleada puede enrutar y filtrar tráfico, pero hay un límite: la capacidad.',
    },
    dynfacts: {
      title: 'Lo confirmado y lo dudoso',
      narration:
        'Dyn confirmó que Mirai fue la principal fuente del tráfico, con inundaciones por el puerto de nombres. El conjunto de direcciones que aportó coincidía en un setenta y uno por ciento con las que escaneaban para Mirai. También se habló de uno coma dos terabits por segundo, una cifra que Dyn dijo no poder verificar. Distinguir lo uno de lo otro es parte del trabajo.',
      note: 'Según Computerworld, el estudio de USENIX y la propia Dyn.',
      heading: 'Cifras con cautela',
      body: 'En los primeros días de un incidente circulan muchas cifras. Las que luego se confirman suelen ser menos espectaculares.',
      technical:
        'Dyn confirmó a Mirai como la principal fuente del tráfico, con inundaciones por el puerto 53. La cifra de 1,2 Tbps no se pudo verificar.',
    },
    outage: {
      title: 'Medio internet, sin conexión',
      narration:
        'Para muchos usuarios, Twitter, Netflix, PayPal y otras webs dejan de cargar durante horas, aunque seguían funcionando. Dyn describe ataques entre las once y diez y las trece y veinte, hora universal, y entre las quince y cincuenta y las diecisiete. Para los usuarios, parecía que internet se rompía. En realidad, el problema era una sola pieza.',
      note: 'Horas en UTC. Lista de webs según la prensa y el estudio de USENIX.',
      heading: 'Una avería en la agenda',
      body: 'El efecto fue desproporcionado: una pieza pequeña, decenas de servicios afectados.',
      technical:
        'Dyn describe ataques entre las 11:10 y las 13:20 UTC y entre las 15:50 y las 17:00 UTC. El estudio de USENIX contó 23 órdenes de ataque contra Dyn entre las 11:07 y las 16:55 UTC.',
      defense: 'Conviene saber de qué proveedores externos depende tu servicio.',
    },
    authors: {
      title: 'Quién y por qué',
      narration:
        'Tres personas se declararon culpables de crear y gestionar Mirai. Admitieron haber creado y gestionado la botnet, y recibieron libertad condicional y la obligación de colaborar con el FBI. Pero sobre quién atacó a Dyn, las fuentes consultadas no dicen nada. Las condenas son por la botnet, no por ese ataque.',
      note: 'Las condenas son por la botnet; no constan en las fuentes consultadas por el ataque a Dyn.',
      heading: 'Condenas sin cárcel',
      body: 'Una condena por crear una herramienta no equivale a una condena por cada uso que se le dio después.',
      technical:
        'Se declararon culpables el 8 de diciembre de 2017 y fueron sentenciados en Alaska en septiembre de 2018. Algunas fuentes dan otra fecha para el fallo.',
      defense:
        'Aunque el código sea público y haya condenas, la defensa sigue siendo la de siempre.',
    },
    sentence: {
      title: 'Las penas y las preguntas abiertas',
      narration:
        'La sentencia fue de cinco años de libertad condicional, dos mil quinientas horas de servicio comunitario y ciento veintisiete mil dólares de indemnización, por su cooperación con el FBI. Sobre el ataque a Dyn, el estudio de USENIX observó órdenes contra Dyn y contra servidores de PlayStation, y plantea que el objetivo pudo ser un juego en línea. Es una hipótesis.',
      note: 'La hipótesis del juego en línea es del estudio de USENIX; no está confirmada.',
      heading: 'Una hipótesis, no un veredicto',
      body: 'Que una teoría sea razonable no la convierte en un hecho. Aquí no hay atribución del ataque a Dyn.',
      technical: 'Las fuentes consultadas no atribuyen el ataque a Dyn a ninguna persona concreta.',
    },
    variants: {
      title: 'Una plaga de copias',
      narration:
        'Con el código público aparecen variantes y muchas botnets distintas. El estudio contó cuatrocientos ochenta y cuatro servidores de control distintos y unas sesenta y cuatro mil órdenes de ataque en seis meses. La telefónica de Liberia, Lonestar Cell, fue su víctima más atacada. Mirai dejó de ser un ataque concreto para convertirse en una familia.',
      note: 'Datos del estudio de USENIX (agosto de 2016 – febrero de 2017).',
      heading: 'No fue el final',
      body: 'Cuando una herramienta se copia, ya no se puede detener quitando a su autor.',
      technical:
        'El estudio detectó 484 servidores de control distintos y unas 64.000 órdenes de ataque en seis meses.',
      defense:
        'La mejor defensa sigue siendo la misma: que los aparatos no salgan de fábrica con contraseñas conocidas.',
    },
    peak: {
      title: 'Seiscientas mil infecciones',
      narration:
        'En el punto más alto, a finales de noviembre de dos mil dieciséis, el estudio contó seiscientas mil infecciones. Es la cifra que da una idea de hasta dónde llegó el problema: no un ataque, sino un ecosistema entero de aparatos comprometidos, apuntando a quien alguien decidiera.',
      note: 'Estudio de USENIX (2017).',
      heading: 'El pico',
      body: 'Esa cifra no es el número de aparatos en un solo ataque, sino el pico de infecciones medido.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Mirai dejó cuatro lecciones. Una contraseña de fábrica es una puerta abierta. Millones de aparatos modestos suman un arma enorme. Si muchos dependen de una sola pieza, esa pieza es el objetivo. Y publicar el código de un ataque multiplica las copias. Ninguna requiere tecnología nueva: requieren cuidado con lo cotidiano.',
      heading: 'Defensa en capas',
      body: 'Cada medida es pequeña. Juntas, impiden que un aparato olvidado se convierta en parte de un ejército.',
      technical:
        'Si un aparato ya está infectado, CISA aconseja desconectarlo, reiniciarlo y cambiar la contraseña antes de volver a conectarlo.',
      defense: 'Cambiar, cerrar, actualizar y separar.',
    },
    defense: {
      title: 'Cómo se evita',
      narration:
        'Cambiar las contraseñas, cerrar accesos que no uses y actualizar los aparatos corta de raíz la forma en que Mirai se propaga. Desactivar UPnP en el router, reiniciar y cambiar la clave si un aparato se infecta, y elegir fabricantes que cuiden la seguridad completan el cuadro. Mirai no necesitó nada sofisticado, y tampoco lo necesita la defensa.',
      heading: 'Lo básico lo cambia casi todo',
      body: 'Con las medidas básicas, cada aparato deja de ser una pieza del ejército.',
      technical:
        'La defensa más eficaz es la que evita que haya millones de aparatos con la misma clave.',
      defense: 'Revisa hoy qué aparatos de tu casa están conectados y qué contraseña tienen.',
    },
  },
  places: {
    brazil: 'Brasil',
    colombia: 'Colombia',
    vietnam: 'Vietnam',
    china: 'China',
    korea: 'Corea del Sur',
    ovh: 'OVH (Francia)',
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    seek: 'Busca aparatos con acceso remoto abierto',
    try: 'Prueba una lista corta de contraseñas de fábrica',
    enter: 'La contraseña es la de fábrica: entra',
    hide: 'Se queda en memoria y oculta su proceso',
    again: 'Se pone a buscar más aparatos',
    public: 'El código de Mirai es público desde el 30 de septiembre de 2016',
    variants: 'Aparecen variantes y botnets distintas',
    servers: '484 servidores de control en seis meses (estudio de USENIX)',
    liberia: 'La telefónica de Liberia Lonestar Cell, la más atacada',
    still: 'Algunas variantes añaden fallos de routers',
  },
  progress: {
    infect: 'Aparatos infectados',
  },
  counters: {
    devices: 'dispositivos infectados',
    gbps: 'gigabits por segundo',
    ips: 'direcciones atacando a Dyn',
  },
  botnet: {
    target: 'Objetivo',
    normal: 'Funciona',
    saturated: 'Saturado',
    recovered: 'Recuperado',
  },
  milestones: {
    start: 'Mirai empieza a buscar aparatos',
    krebs: 'Ataque a KrebsOnSecurity',
    source: 'Se publica el código',
    alert: 'Alerta de CISA',
    dyn: 'Ataque a Dyn',
    wave1: 'Primera oleada · 11:10–13:20 UTC',
    twitter: 'Twitter',
    netflix: 'Netflix',
    paypal: 'PayPal',
    wave2: 'Segunda oleada · 15:50–17:00 UTC',
    code: 'El código se publica en un foro',
    plea: 'Se declaran culpables',
    sentence: 'Libertad condicional y colaborar con el FBI',
    unknown: 'Quién atacó a Dyn: sin atribuir',
  },
  measures: {
    password: 'Cambiar la contraseña de fábrica',
    remote: 'Cerrar el acceso remoto que no uses',
    updates: 'Actualizar el aparato',
    upnp: 'Desactivar UPnP en el router',
    reboot: 'Reiniciar y cambiar la contraseña si se infecta',
    vendors: 'Elegir fabricantes que cuiden la seguridad',
  },
  grid: {
    devices: {
      title: 'Cámaras, grabadores y routers conectados (esquema ilustrativo)',
      ok: 'Contraseña cambiada',
      infected: 'Contraseña de fábrica',
    },
  },
  layers: {
    c2: {
      name: 'Servidor de control',
      desc: 'Da una orden.',
    },
    swarm: {
      name: 'Miles de aparatos',
      desc: 'Ninguno hace mucho por sí solo.',
    },
    victim: {
      name: 'El objetivo',
      desc: 'Recibe tanto tráfico que no puede atender a nadie más.',
    },
    change: {
      name: 'Cambiar la contraseña',
      desc: 'Antes de usar cualquier aparato conectado.',
    },
    closeaccess: {
      name: 'Cerrar accesos',
      desc: 'El acceso remoto y UPnP que no se usen.',
    },
    updatefw: {
      name: 'Actualizar',
      desc: 'Cuando el fabricante publica un parche.',
    },
    separate: {
      name: 'Red aparte',
      desc: 'Los aparatos «inteligentes» lejos de lo importante.',
    },
  },
  flow: {
    browser: {
      name: 'Tu navegador',
      desc: 'Pregunta dónde está la web que quieres.',
    },
    names: {
      name: 'Servicio de nombres (DNS)',
      desc: 'Traduce el nombre en una dirección. Dyn era uno de ellos.',
    },
    site: {
      name: 'La web',
      desc: 'Sigue funcionando, pero si el servicio de nombres cae, nadie llega.',
    },
    found: {
      name: 'Aparato encontrado',
      desc: 'Responde con su contraseña de fábrica.',
    },
    inmem: {
      name: 'Vive en memoria',
      desc: 'No se queda grabado en el aparato.',
    },
    reboot: {
      name: 'Reinicio',
      desc: 'Lo limpia durante un rato.',
    },
    again: {
      name: 'Vuelve a caer',
      desc: 'Si conserva la contraseña, otros aparatos lo reinfectan.',
    },
  },
  docs: {
    forgotten: {
      title: 'Aparatos olvidados',
      stamp: 'CISA',
      l1: 'Cámaras, grabadores y routers.',
      l2: 'Se instalan y se olvidan: sin pantalla, sin actualizaciones.',
      l3: 'Muchos, sin proteger o mal protegidos.',
    },
    defaults: {
      title: 'Valores de fábrica',
      stamp: 'Riesgo',
      l1: 'Usuario y contraseña conocidos.',
      l2: 'Acceso remoto abierto para el técnico.',
      l3: 'Una puerta con la llave puesta.',
    },
    shop: {
      title: 'La tienda',
      stamp: 'Metáfora',
      l1: 'Una tienda con una sola puerta.',
      l2: 'Entran diez mil personas que no van a comprar.',
      l3: 'Los clientes de verdad no pueden pasar.',
    },
    queue: {
      title: 'Denegación de servicio',
      stamp: 'DDoS',
      l1: 'El servicio no está roto: está lleno.',
      l2: 'Nadie puede ser atendido.',
      l3: 'La defensa es absorber y filtrar.',
    },
    cisaattr: {
      title: 'Lo que dice CISA',
      stamp: 'Atribuido',
      l1: 'Los ataques contra Krebs y OVH se atribuyen a Mirai.',
      l2: 'Más de 620 Gbps contra Krebs.',
      l3: 'Al menos 1,1 Tbps contra OVH.',
    },
    boast: {
      title: 'Lo que se presume',
      stamp: 'No verificado',
      l1: 'El supuesto autor dijo haber usado más de 380.000 aparatos.',
      l2: 'Es una afirmación suya.',
      l3: 'No está comprobada.',
    },
    confirmed: {
      title: 'Lo confirmado',
      stamp: 'Dyn',
      l1: 'Mirai fue la principal fuente del tráfico.',
      l2: 'Inundaciones por el puerto de nombres (53).',
      l3: '107.500 direcciones; coincidencia del 71 % con las de Mirai.',
    },
    unverified: {
      title: 'Lo que no se pudo verificar',
      stamp: 'Dudoso',
      l1: 'Se habló de 1,2 Tbps.',
      l2: 'Dyn dijo no poder verificar esa cifra.',
      l3: 'Conviene tratarla con cautela.',
    },
    terms: {
      title: 'La sentencia',
      stamp: '2018',
      l1: 'Cinco años de libertad condicional.',
      l2: '2.500 horas de servicio comunitario y 127.000 dólares.',
      l3: 'Por su cooperación con el FBI.',
    },
    hypo: {
      title: 'Una hipótesis',
      stamp: 'USENIX',
      l1: 'Órdenes contra Dyn y contra servidores de PlayStation.',
      l2: 'El objetivo pudo ser un juego en línea.',
      l3: 'No está confirmado: no hay atribución.',
    },
  },
  cards: {
    summer: {
      kicker: 'Agosto',
      main: '1 de agosto de 2016',
      caption: 'Mirai empieza a buscar aparatos con la contraseña de fábrica.',
    },
    sixtytwo: {
      kicker: 'CISA',
      main: '62',
      caption: 'Combinaciones de usuario y contraseña habituales. No hacía falta más.',
    },
    peak: {
      kicker: 'Estudio de USENIX',
      main: '600.000',
      caption: 'Infecciones en su pico, a finales de noviembre de 2016.',
    },
  },
  charts: {
    growth: {
      title: 'Aparatos infectados tras el primer rastro (curva ilustrativa)',
      from: 'Primer rastro',
      to: '20 horas',
      ten: '10 minutos · 11.000 (USENIX)',
      twenty: '20 horas · 64.500 (USENIX)',
    },
  },
  ending: {
    stats: {
      peak: {
        value: '{{n, number}}',
        label: 'infecciones en su pico, a finales de 2016',
      },
      krebs: {
        value: '+{{n, number}} Gbps',
        label: 'contra KrebsOnSecurity (CISA)',
      },
      ovh: {
        value: '+{{n, number}} Gbps',
        label: 'al menos, contra OVH (CISA)',
      },
      dyn: {
        value: '{{n, number}}',
        label: 'direcciones atacando a Dyn (estudio de USENIX)',
      },
    },
    lessons: {
      password: 'Una contraseña de fábrica es una puerta abierta.',
      scale: 'Millones de aparatos modestos suman un arma enorme.',
      single: 'Si muchos dependen de una sola pieza, esa pieza es el objetivo.',
      public: 'Publicar el código de un ataque multiplica las copias.',
    },
    protections: {
      change: 'Cambia la contraseña de cada aparato antes de usarlo.',
      remote: 'Cierra el acceso remoto que no necesites.',
      update: 'Actualiza el firmware cuando haya parche.',
      upnp: 'Desactiva UPnP en el router si no lo necesitas.',
      segment: 'Pon los aparatos «inteligentes» en una red aparte.',
      buy: 'Compra a fabricantes que publiquen actualizaciones.',
    },
  },
};

/** Textos de la cinemática de Mirai. */
export const filmEs = {
  title: 'Mirai',
  subtitle: 'El ejército de cámaras y routers que tumbó medio internet',
  intro:
    'Recreación educativa basada en las fuentes citadas al final. Las pantallas son simuladas y los tiempos están comprimidos.',
  steps: {
    things: {
      title: 'Cosas conectadas',
      narration:
        'En 2016 hay cámaras, grabadores de vídeo y routers conectados a internet en casas y empresas. Casi nadie cambia su contraseña de fábrica.',
      heading: 'El internet de las cosas',
      body: 'Son aparatos pequeños que se instalan y se olvidan: no tienen pantalla, nadie los actualiza y muchos siguen con la contraseña con la que salieron de la fábrica.',
      technical:
        'CISA señalaba que muchos de estos dispositivos están sin proteger o mal protegidos, y que eso bastaba para controlar cientos de miles.',
      defense:
        'Si un aparato se conecta a internet, cámbiale la contraseña antes de usarlo, aunque no tenga pantalla.',
    },
    scan: {
      title: 'Buscar y entrar',
      narration:
        'Mirai recorre internet buscando aparatos con acceso remoto abierto y prueba una corta lista de contraseñas de fábrica.',
      note: 'Consola explicativa: describe lo que ocurre, no son órdenes reales.',
      heading: 'Un gusano muy simple',
      body: 'No usa fallos sofisticados. Llama a la puerta de millones de direcciones y, si el aparato responde con su contraseña de siempre, entra.',
      technical:
        'CISA habla de una lista corta de 62 combinaciones de usuario y contraseña habituales. Según CISA, Mirai vive en la memoria: al reiniciar el aparato desaparece, pero si sigue con la misma contraseña vuelve a caer enseguida.',
      defense:
        'Desactiva el acceso remoto que no uses y cambia las contraseñas de fábrica: con eso, Mirai no tiene por dónde entrar.',
    },
    spread: {
      title: 'Un contagio muy rápido',
      narration:
        'El 1 de agosto de 2016 empieza a buscar. En veinte horas ya ha infectado a decenas de miles de aparatos.',
      note: 'Recreación: las posiciones de los dispositivos son ilustrativas.',
      heading: 'Cada aparato busca otros',
      body: 'Cada dispositivo infectado se pone a buscar más víctimas, así que el contagio crece solo.',
      technical:
        'El estudio de 2017 midió el primer rastro el 1 de agosto de 2016: en 10 minutos había 11.000 infectados y, en 20 horas, 64.500.',
      defense:
        'Reiniciar un aparato infectado lo limpia, pero solo sirve si después le cambias la contraseña.',
    },
    where: {
      title: 'Una botnet sin fronteras',
      narration:
        'Los aparatos infectados estaban sobre todo en Brasil, Colombia, Vietnam, China y Corea del Sur, muy lejos de sus víctimas.',
      note: 'Reparto de infecciones medido el 21 de septiembre de 2016.',
      heading: 'Atacantes lejos de las víctimas',
      body: 'Los dueños de esas cámaras no sabían que su aparato atacaba a alguien al otro lado del mundo. Mirai usaba aparatos de cientos de miles de personas sin su conocimiento.',
      technical:
        'Ese día, Brasil sumaba el 15 % de las infecciones, Colombia el 14 %, Vietnam el 12,5 %, China el 6,5 % y Corea del Sur el 6 %. Dependía del fabricante y del mercado de cada país.',
      defense:
        'Cada aparato inseguro no solo expone a su dueño: puede usarse contra terceros en cualquier lugar.',
    },
    control: {
      title: 'Aparatos a las órdenes',
      narration:
        'Los aparatos infectados esperan órdenes de un servidor de control. Cuando llega una, todos atacan a la vez al mismo objetivo.',
      heading: 'Un ejército de aparatos',
      body: 'Un servidor de control manda y miles de aparatos obedecen. Ninguno hace mucho por sí solo, pero juntos envían tanto tráfico que la víctima no puede atender a nadie más.',
      technical:
        'Es un ataque de denegación de servicio distribuida (DDoS): inundar de peticiones un servicio hasta que no puede responder a las legítimas.',
      defense:
        'Las empresas se defienden con servicios de mitigación que absorben el tráfico basura; para un particular, la defensa es no ser parte del ejército.',
    },
    krebs: {
      title: 'KrebsOnSecurity',
      narration:
        'En septiembre de 2016 una botnet de este tipo ataca la web de un periodista de seguridad con más de 620 gigabits por segundo.',
      note: 'Cifra de CISA. La gráfica es una recreación.',
      heading: 'Una escala enorme',
      body: 'La web del periodista de seguridad Brian Krebs recibió un ataque de una escala enorme para la época.',
      technical:
        'CISA cifra el ataque en más de 620 Gbps. El supuesto autor presumió de haber usado más de 380.000 aparatos; es una afirmación suya, no está comprobada.',
      defense:
        'Un ataque de esta escala no se frena con un cortafuegos propio: hace falta una red de reparto de tráfico preparada para absorberlo.',
    },
    ovh: {
      title: 'OVH, en Francia',
      narration:
        'Ese mismo mes, el proveedor francés OVH sufre un ataque aún mayor, de al menos 1,1 terabits por segundo.',
      note: 'Cifra de CISA («al menos 1,1 Tbps, posiblemente 1,5»).',
      heading: 'Todavía más grande',
      body: 'OVH es un proveedor de alojamiento web: un ataque contra él puede afectar a muchos clientes a la vez.',
      technical:
        'CISA atribuye a Mirai los ataques contra Krebs y OVH. Para OVH da una cifra de al menos 1,1 Tbps, que podría llegar a 1,5.',
      defense: 'Los proveedores grandes ya invierten en capacidad extra para absorber ataques así.',
    },
    release: {
      title: 'El código, a la calle',
      narration:
        'El 30 de septiembre alguien publica el código de Mirai en un foro. Desde ese día, cualquiera puede construir su propia botnet.',
      note: 'Fechas: estudio de USENIX (2017) y alerta de CISA.',
      heading: 'Cuando el arma es pública',
      body: 'Con el código a la vista de todos, cualquiera podía montar su propia botnet. Y el ataque más famoso aún estaba por llegar.',
      technical:
        'El código se publicó el 30 de septiembre de 2016 en el foro Hackforums, según el estudio de USENIX. CISA publicó su alerta el 14 de octubre.',
      defense:
        'Cuando el código de una amenaza es público, las defensas tienen que centrarse en lo que la hace posible: aquí, contraseñas y accesos expuestos.',
    },
    dns: {
      title: 'La agenda de internet',
      narration:
        'Para entrar en una web, tu navegador pregunta antes a un servicio de nombres (DNS) dónde está. Si ese servicio no responde, nadie encuentra nada.',
      note: 'Esquema simplificado.',
      heading: 'Un punto del que dependen muchos',
      body: 'Los sitios web no se caen: siguen funcionando. Pero sin la «agenda» que traduce su nombre en una dirección, nadie sabe cómo llegar.',
      technical:
        'Dyn era uno de los proveedores de DNS a los que muchas webs importantes delegaban su nombre. Inundarlo impedía a los usuarios resolver esas direcciones.',
      defense:
        'Las empresas pueden usar más de un proveedor de DNS para que el fallo de uno no deje su web inalcanzable.',
    },
    dyn: {
      title: '21 de octubre',
      narration:
        'Esa mañana, Mirai inunda los servidores de Dyn, en Manchester (Nuevo Hampshire). Llegan dos oleadas, con unas 107.000 direcciones atacantes.',
      note: 'Recreación: los tiempos están comprimidos.',
      heading: 'El ataque que lo cambió todo',
      body: 'No fue un único golpe sino dos oleadas. Tras la primera, el servicio se recuperó; la segunda volvió a tumbarlo.',
      technical:
        'Dyn confirmó a Mirai como la principal fuente del tráfico, con inundaciones por el puerto 53. Un conjunto de 107.500 direcciones aportado por Dyn coincidía en un 71 % con las que escaneaban para Mirai. También se habló de 1,2 Tbps, una cifra que Dyn dijo no poder verificar.',
      defense:
        'Un proveedor ante una oleada puede enrutar y filtrar tráfico, pero hay un límite: la capacidad.',
    },
    outage: {
      title: 'Medio internet, sin conexión',
      narration:
        'Para muchos usuarios, Twitter, Netflix, PayPal y otras webs dejan de cargar durante horas, aunque seguían funcionando.',
      note: 'Horas en UTC. Lista de webs según la prensa y el estudio de USENIX.',
      heading: 'Una avería en la agenda',
      body: 'Para los usuarios, parecía que internet se rompía. En realidad, el problema era una sola pieza de la que dependían muchos sitios.',
      technical:
        'Dyn describe ataques entre las 11:10 y las 13:20 UTC y entre las 15:50 y las 17:00 UTC. El estudio de USENIX contó 23 órdenes de ataque contra Dyn entre las 11:07 y las 16:55 UTC.',
      defense: 'Conviene saber de qué proveedores externos depende tu servicio.',
    },
    authors: {
      title: 'Quién y por qué',
      narration:
        'Tres personas se declararon culpables de crear y gestionar Mirai. Sobre quién atacó a Dyn, las fuentes consultadas no dicen nada.',
      note: 'Las condenas son por la botnet; no constan en las fuentes consultadas por el ataque a Dyn.',
      heading: 'Condenas sin cárcel',
      body: 'Admitieron haber creado y gestionado la botnet. Recibieron libertad condicional, horas de servicio comunitario y la obligación de colaborar con el FBI.',
      technical:
        'Sobre el ataque a Dyn, el estudio de USENIX observó órdenes contra Dyn y contra servidores de PlayStation, y plantea que el objetivo pudo ser un juego en línea: es una hipótesis. Se declararon culpables el 8 de diciembre de 2017 y fueron sentenciados en Alaska en septiembre de 2018: cinco años de libertad condicional, 2.500 horas de servicio comunitario y 127.000 dólares de indemnización, por su cooperación con el FBI. Algunas fuentes dan otra fecha para el fallo.',
      defense:
        'Aunque el código sea público y haya condenas, la defensa sigue siendo la de siempre: aparatos sin contraseñas de fábrica.',
    },
    variants: {
      title: 'Una plaga de copias',
      narration: 'Con el código público aparecen variantes y muchas botnets distintas.',
      note: 'Datos del estudio de USENIX (agosto de 2016 – febrero de 2017).',
      heading: 'No fue el final',
      body: 'Mirai dejó de ser un ataque concreto para convertirse en una familia de botnets.',
      technical:
        'El estudio detectó 484 servidores de control distintos y unas 64.000 órdenes de ataque en seis meses. La telefónica de Liberia Lonestar Cell fue su víctima más atacada. Un pico de 600.000 infecciones, a finales de noviembre de 2016.',
      defense:
        'La mejor defensa sigue siendo la misma: que los aparatos no salgan de fábrica con contraseñas conocidas.',
    },
    defense: {
      title: 'Cómo se evita',
      narration:
        'Cambiar las contraseñas, cerrar accesos que no uses y actualizar los aparatos corta de raíz la forma en que Mirai se propaga.',
      heading: 'Lo básico lo cambia casi todo',
      body: 'Mirai no necesitó nada sofisticado. Con las medidas básicas, cada aparato deja de ser una pieza del ejército.',
      technical:
        'Si un aparato ya está infectado, CISA aconseja desconectarlo, reiniciarlo y cambiar la contraseña antes de volver a conectarlo.',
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
  },
};

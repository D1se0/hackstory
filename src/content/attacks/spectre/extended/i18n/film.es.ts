/** Textos de la versión extendida de Spectre y Meltdown 2018. */
export const filmEs = {
  title: 'Spectre y Meltdown 2018, a fondo',
  subtitle: 'La historia completa de los fallos de los procesadores',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo desconocido y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: '3 de enero de 2018',
      narration:
        'Tres de enero de dos mil dieciocho. Se hace público que un truco que llevaba décadas haciendo más rápidos a los procesadores abre una vía para leer datos que los programas no deberían ver. Esta es la historia de Meltdown y Spectre.',
      heading: 'Un fallo en el cimiento',
      body: 'No estaba en un programa, sino en la forma en que funcionan los procesadores.',
    },
    guess: {
      title: 'Adivinar para ir más rápido',
      narration:
        'Para ir más deprisa, los procesadores modernos adivinan qué instrucciones vendrán y las ejecutan por adelantado. Si aciertan, ganan tiempo. Si fallan, descartan el resultado. Pero algo queda: huellas en la memoria caché. Descartar el resultado no borra todo rastro de lo que se hizo.',
      note: 'CERT y Malwarebytes. Esquema simplificado.',
      heading: 'Un truco de velocidad con un efecto secundario',
      body: 'Descartar el resultado no borra todo rastro de lo que se hizo.',
      technical:
        'CERT: ambos fallos aprovechan la posibilidad de extraer información de instrucciones ejecutadas en la CPU usando la caché como canal lateral. Malwarebytes: cuando la CPU se equivoca, esos datos «se guardan en la caché, incluso si vienen de la rama inválida».',
    },
    names: {
      title: 'Dos nombres, tres variantes',
      narration:
        'Se bautizaron Meltdown y Spectre. Hay tres variantes principales: dos de Spectre y una de Meltdown. La causa común es la especulación. No está en el software que ejecutas, sino en cómo funciona el procesador.',
      note: 'CERT (VU#584653).',
      heading: 'Un fallo de diseño, no de programa',
      body: 'No está en el software que ejecutas, sino en cómo funciona el procesador.',
      technical:
        'CERT: variante 1 (Spectre, CVE-2017-5753), variante 2 (Spectre, CVE-2017-5715) y variante 3 (Meltdown, CVE-2017-5754). spectreattack.com: «El nombre se basa en la causa raíz, la ejecución especulativa».',
    },
    found: {
      title: 'Descubrimientos independientes',
      narration:
        'Equipos distintos, de forma independiente, hallaron los fallos: investigadores de Google Project Zero, de la Universidad Tecnológica de Graz, de Cyberus Technology y de Rambus, entre otros. Que varios equipos lleguen al mismo sitio sugiere que el problema estaba a la vista.',
      note: 'spectreattack.com. Localización aproximada.',
      heading: 'Varias personas, la misma idea',
      body: 'Que varios equipos lleguen al mismo sitio sugiere que el problema estaba a la vista.',
      technical:
        'spectreattack.com: Meltdown, hallado de forma independiente por Jann Horn (Project Zero), Werner Haas y Thomas Prescher (Cyberus) y el equipo de Graz (Gruss, Lipp, Mangard, Schwarz). Spectre, por Jann Horn y por Paul Kocher con Genkin, Hamburg (Rambus), Lipp y Yarom.',
    },
    disclosure: {
      title: 'Siete meses de secreto',
      narration:
        'Project Zero avisó a Intel, AMD y ARM el uno de junio de dos mil diecisiete. Los fallos se hicieron públicos el tres de enero de dos mil dieciocho. Algunos proveedores se enteraron al mismo tiempo que el público.',
      note: 'Project Zero y CERT. No se leyó el motivo por el que la fecha prevista era otra.',
      heading: 'Una divulgación coordinada, a medias',
      body: 'Algunos proveedores se enteraron al mismo tiempo que el público.',
      technical:
        'Project Zero: «avisamos a Intel, AMD y ARM el 2017-06-01». CERT: fecha pública 2018-01-03. Malwarebytes: Amazon y Microsoft tuvieron acceso anticipado, pero otros proveedores se enteraron «a la vez que la divulgación del 3 de enero».',
      defense: 'Aplica los parches publicados por el fabricante de tu sistema.',
    },
    affected: {
      title: 'A quién afectaba',
      narration:
        'Meltdown afectaba a casi todos los procesadores Intel de las últimas décadas. Spectre, a casi todo tipo de sistemas: Intel, AMD, ARM y otros. Las fuentes no dan una cifra de equipos afectados.',
      note: 'spectreattack.com y CERT.',
      heading: 'Miles de millones de dispositivos',
      body: 'Las fuentes no dan una cifra de equipos afectados.',
      technical:
        'spectreattack.com: Meltdown «afecta potencialmente a todo procesador Intel con ejecución fuera de orden»; «según ARM, algunos de sus procesadores también»; con AMD, «no está claro». Spectre: «casi todos los sistemas», verificado en Intel, AMD y ARM. CERT: la mayoría de proveedores sin declaración.',
    },
    wild: {
      title: '¿Se usó de verdad?',
      narration:
        'Los investigadores reconocieron que no sabían si se habían usado en ataques reales, y que probablemente no dejarían rastros en los registros tradicionales. La falta de pruebas de uso no es una prueba de que no se usara.',
      note: 'spectreattack.com y Project Zero. Consola explicativa.',
      heading: 'Un riesgo difícil de medir',
      body: 'La falta de pruebas de uso no es una prueba de que no se usara.',
      technical:
        'spectreattack.com: «¿Se ha abusado de Meltdown o Spectre en la práctica?» «No lo sabemos». Detectar el abuso: «probablemente no; la explotación no deja rastros en los registros tradicionales». Project Zero: no identificó «instancias existentes explotables» del patrón de la variante 1 en código existente.',
      defense: 'Aplica los parches aunque no haya noticias de ataques.',
    },
    patches: {
      title: 'Parches en varias capas',
      narration:
        'La respuesta llegó en capas: cambios en los sistemas operativos, actualizaciones del microcódigo del procesador y ajustes en los navegadores. Cada variante pide una mitigación distinta.',
      note: 'CERT, spectreattack.com y Malwarebytes.',
      heading: 'No hay un único arreglo',
      body: 'Cada variante pide una mitigación distinta.',
      technical:
        'spectreattack.com: contra Meltdown, KPTI en Linux y parches para Windows y OS X. CERT: la mitigación de software de la variante 2 requiere actualizar el microcódigo; la variante 1, cambios de compiladores y navegadores. Malwarebytes: Firefox 57.0.4 redujo la precisión del temporizador.',
      defense: 'Actualiza sistema operativo, firmware y navegador.',
    },
    cost: {
      title: 'El precio de los parches',
      narration:
        'Los parches costaron rendimiento, aunque cuánto depende del equipo y del uso. Hubo también problemas: algunos ordenadores con AMD dejaron de arrancar tras una actualización. La solución de fondo requiere cambiar el diseño del hardware.',
      note: 'CERT y Malwarebytes. Consola explicativa. La cifra viene de los servidores de una sola empresa.',
      heading: 'Seguridad con coste',
      body: 'La solución de fondo requiere cambiar el diseño del hardware.',
      technical:
        'CERT: en muchos casos, las soluciones de software tendrán «un efecto negativo en el rendimiento». Malwarebytes: «un 10 a 15 por ciento más de uso de CPU» en sus propios servidores, «no es una prueba comparativa». Tras un parche de Microsoft, usuarios con procesadores AMD informaron de equipos que no arrancaban; Microsoft detuvo su entrega.',
      defense:
        'Prueba las actualizaciones en un entorno controlado cuando gestiones muchos equipos.',
    },
    risk: {
      title: 'Dónde importa más',
      narration:
        'El riesgo era mayor en sistemas compartidos, como los de la nube, y en equipos donde se navega por sitios arbitrarios. Era menor en equipos de un solo usuario donde nadie ajeno puede ejecutar código. La separación entre programas es lo que el fallo ponía en duda.',
      note: 'CERT.',
      heading: 'Compartir procesador es compartir riesgo',
      body: 'La separación entre programas es lo que el fallo ponía en duda.',
      technical:
        'CERT: mayor riesgo en «sistemas multiusuario y multiinquilino» y en «sistemas usados para navegar por sitios web arbitrarios»; los equipos de un solo usuario sin manera de que un atacante ejecute código local «afrontan un riesgo significativamente menor».',
      defense: 'En entornos compartidos, aísla cargas de trabajo de distinta confianza.',
    },
    after: {
      title: 'Una familia que sigue creciendo',
      narration:
        'Spectre abrió una línea de investigación que sigue activa. Las instrucciones actuales de Linux advierten de que no hay garantía de que todos los vectores de la variante uno estén cubiertos. Se descubrieron después otras variantes relacionadas.',
      note: 'Documentación del núcleo de Linux (versión actual). Consola explicativa.',
      heading: 'Un problema que no se cierra',
      body: 'Se descubrieron después otras variantes relacionadas.',
      technical:
        'Documentación de kernel.org (actual): «no hay garantía de que todos los posibles vectores de ataque de Spectre variante 1 estén cubiertos». Lista un CVE posterior (CVE-2019-1125), añadido después de 2018.',
      defense: 'Mantén al día el firmware y el sistema, no solo en 2018.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Actualizar sistema, firmware y navegador, aislar cargas de trabajo en entornos compartidos, probar los parches antes de desplegarlos y esperar rediseños de hardware. CERT y los descubridores insisten en actualizar; el rediseño de hardware llegará en futuras generaciones.',
      heading: 'Lo que recomiendan las fuentes',
      body: 'CERT y los descubridores insisten en actualizar; el rediseño de hardware llegará en futuras generaciones.',
      technical:
        'CERT y spectreattack.com: aplicar actualizaciones de sistema operativo, microcódigo y aplicaciones. Malwarebytes: «cabe esperar cambios de hardware en futuras generaciones, pero no hay una solución rápida y fácil por ahora».',
      defense: 'Comprueba que el firmware de tus equipos se actualiza.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El caso dejó cuatro lecciones. El fallo estaba en el diseño del procesador, no en un programa. El riesgo era mayor donde se comparte hardware. No se sabe si se abusó de ellos, porque no deja rastros. Y los parches llegaron en capas y con coste de rendimiento.',
      heading: 'Defensa en capas',
      body: 'Actualizar, aislar, probar y esperar mejores diseños.',
      defense: 'Actualiza hoy el firmware y el sistema, aunque no haya noticias de ataques.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    wild1: '¿Se ha abusado en la práctica? «No lo sabemos»',
    wild2: 'La explotación no deja rastros en los registros tradicionales',
    wild3: 'Project Zero: sin instancias explotables identificadas del patrón 1',
    wild4: 'Aplicar los parches, aunque no haya noticias de ataques',
    perf1: 'Pérdida de rendimiento: depende del equipo y del uso',
    perf2: 'Malwarebytes: 10-15 % más de CPU en sus servidores (no es una prueba comparativa)',
    amd: 'Equipos con AMD que no arrancan tras un parche de Microsoft',
    hw: 'La solución de fondo: rediseño del hardware',
    after1: 'El estudio de Spectre sigue activo',
    after2: '«No hay garantía de que todos los vectores estén cubiertos» (Linux)',
    after3: 'Más variantes se descubrieron después',
  },
  layers: {
    program: {
      name: 'El programa',
      desc: 'Lo que el procesador debe ejecutar.',
    },
    guess: {
      name: 'La especulación',
      desc: 'El procesador adelanta trabajo adivinando.',
    },
    cache: {
      name: 'La memoria caché',
      desc: 'Guarda huellas incluso de lo descartado.',
    },
    undo: {
      name: 'El descarte',
      desc: 'Deshace el resultado, no todas las huellas.',
    },
    designit: {
      name: 'Actualizaciones',
      desc: 'Sistema, firmware y navegador.',
    },
    sharedit: {
      name: 'Aislamiento',
      desc: 'De cargas de distinta confianza.',
    },
    unknownit: {
      name: 'Pruebas',
      desc: 'Antes de desplegar parches.',
    },
    layersit: {
      name: 'Hardware futuro',
      desc: 'Rediseños en próximas generaciones.',
    },
  },
  flow: {
    os: {
      name: 'Sistema operativo',
      desc: 'Cambios contra Meltdown y Spectre.',
    },
    microcode: {
      name: 'Microcódigo',
      desc: 'Actualización del procesador.',
    },
    browser: {
      name: 'Navegador',
      desc: 'Menos precisión en el reloj.',
    },
  },
  places: {
    graz: 'Graz (Austria)',
    california: 'California (EE. UU.)',
  },
  cards: {
    names: {
      kicker: 'Meltdown y Spectre',
      main: '3 variantes',
      caption: 'CVE-2017-5753, -5715 y -5754.',
    },
    intro: {
      kicker: 'Meltdown y Spectre',
      main: '3 de enero de 2018',
      caption: 'Un truco de velocidad que abre una vía para filtrar datos.',
    },
  },
  docs: {
    meltdown: {
      title: 'Meltdown',
      stamp: 'spectreattack.com',
      l1: 'Casi todos los procesadores Intel recientes.',
      l2: 'Algunos de ARM, según ARM.',
      l3: 'AMD: no está claro.',
    },
    spectre: {
      title: 'Spectre',
      stamp: 'spectreattack.com',
      l1: 'Casi todos los sistemas.',
      l2: 'Verificado en Intel, AMD y ARM.',
      l3: 'Más difícil de mitigar.',
    },
    highrisk: {
      title: 'Más riesgo',
      stamp: 'CERT',
      l1: 'Sistemas multiusuario y multiinquilino.',
      l2: 'Equipos que navegan por sitios arbitrarios.',
      l3: 'Entornos compartidos de la nube.',
    },
    lowrisk: {
      title: 'Menos riesgo',
      stamp: 'CERT',
      l1: 'Equipos de un solo usuario.',
      l2: 'Sin vía para ejecutar código ajeno.',
      l3: 'Riesgo «significativamente menor».',
    },
  },
  milestones: {
    report: '1 de junio de 2017: aviso a Intel, AMD y ARM',
    public: '3 de enero de 2018: se hacen públicos',
    patchfall: '11 de enero de 2018: problemas con los parches',
  },
  measures: {
    os: 'Actualizar el sistema',
    microcode: 'Actualizar el firmware',
    browser: 'Actualizar el navegador',
    isolate: 'Aislar cargas de trabajo',
    patchtest: 'Probar antes de desplegar',
    hardware: 'Rediseño de hardware',
  },
  ending: {
    stats: {
      variants: {
        value: '{{n, number}}',
        label: 'variantes principales (CERT)',
      },
      teams: {
        value: '≥{{n, number}}',
        label: 'equipos que lo hallaron de forma independiente',
      },
      months: {
        value: '~{{n, number}}',
        label: 'meses entre el aviso y la divulgación',
      },
      cpu: {
        value: '10–{{n, number}} %',
        label: 'más de CPU en los servidores de una empresa (no es una prueba comparativa)',
      },
    },
    lessons: {
      design: 'El fallo estaba en el diseño del procesador, no en un programa.',
      shared: 'El riesgo era mayor donde se comparte hardware.',
      unknown: 'No se sabe si se abusó de ellos: no deja rastros.',
      layers: 'Los parches llegaron en capas y con coste de rendimiento.',
    },
    protections: {
      os: 'Actualiza el sistema operativo.',
      microcode: 'Actualiza el firmware.',
      browser: 'Actualiza el navegador.',
      isolate: 'Aísla cargas de trabajo de distinta confianza.',
      patchtest: 'Prueba los parches antes de desplegarlos.',
      hardware: 'Espera rediseños en futuras generaciones.',
    },
  },
};

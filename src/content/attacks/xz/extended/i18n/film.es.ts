/** Textos de la versión extendida de XZ Utils 2024. */
export const filmEs = {
  title: 'XZ Utils 2024, a fondo',
  subtitle: 'La historia completa de la puerta trasera descubierta por casualidad',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo supuesto y lo desconocido se distinguen en pantalla. Las imágenes son esquemas; no se muestra código ni técnica alguna.',
  steps: {
    intro: {
      title: '29 de marzo de 2024',
      narration:
        'Veintinueve de marzo de dos mil veinticuatro. Un ingeniero se pregunta por qué los inicios de sesión de un servidor tardan unas décimas de segundo más de lo normal. Lo que encontró al investigarlo fue una de las amenazas a la cadena de suministro más sofisticadas conocidas. Esta es la historia de XZ Utils.',
      heading: 'Una casualidad que salvó a muchos',
      body: 'Una pequeña molestia de rendimiento destapó un plan de años.',
    },
    hidden: {
      title: 'Una pieza que casi nadie ve',
      narration:
        'Bajo muchos servidores de Linux hay una librería de compresión llamada XZ Utils, mantenida por muy pocas personas, a menudo voluntarias. Casi nadie piensa en ella, y por eso es un buen sitio donde esconderse. Programas muy usados dependen de otros que casi nadie revisa.',
      note: 'CISA y Snyk. Esquema simplificado.',
      heading: 'La infraestructura invisible',
      body: 'Programas muy usados dependen de otros que casi nadie revisa.',
      technical:
        'CISA: aviso sobre un compromiso en la cadena de suministro que afecta a la biblioteca de compresión XZ Utils (CVE-2024-3094). Snyk: la historia muestra la fragilidad de depender de proyectos de código abierto mantenidos por pocas personas.',
      defense: 'Conoce de qué componentes depende tu software y quién los mantiene.',
    },
    account: {
      title: 'Dos años de confianza',
      narration:
        'Una cuenta, llamada Jia Tan, empezó a colaborar con el proyecto casi dos años antes. Fue ganando confianza, hasta obtener permisos de publicación. Otras cuentas presionaban al mantenedor original para que cediera control. La confianza lleva años; romperla, un solo cambio.',
      note: 'Akamai y Snyk. Es lo que cuentan los análisis: la identidad real es desconocida.',
      heading: 'Paciencia como método',
      body: 'La confianza lleva años; romperla, un solo cambio.',
      technical:
        'Akamai: «Jia Tan» se unió casi dos años antes de la divulgación, envió peticiones de cambios, luego obtuvo permisos de confirmación y, después, de publicación; «parece que» cuentas falsas presionaron al mantenedor original, lo que llevó a incorporar a otro. Snyk: el manejador de GitHub JiaT75; también se mencionan actividades sospechosas previas en otros proyectos.',
      defense: 'Revisa con más cuidado los cambios de nuevos colaboradores con permisos amplios.',
    },
    release: {
      title: 'Cinco semanas',
      narration:
        'La versión cinco punto seis punto cero, con el código oculto, se publicó el veinticuatro de febrero de dos mil veinticuatro. La cinco punto seis punto uno, el nueve de marzo. El veintinueve de marzo se descubrió. Llegó a versiones de desarrollo de varias distribuciones, no a las estables en su mayoría.',
      note: 'Snyk, CISA y Openwall.',
      heading: 'Entre la publicación y el descubrimiento',
      body: 'Llegó a versiones de desarrollo de varias distribuciones, no a las estables en su mayoría.',
      technical:
        'Snyk: la 5.6.0 se publicó el 24 de febrero de 2024 y la 5.6.1 el 9 de marzo. CISA, Openwall y Qualys: el descubrimiento se difundió el 29 de marzo; el CNCF dice que el 28. Snyk: «la mayoría de las distribuciones con protocolo de versiones estables se libraron».',
      defense:
        'Retrasar la adopción de versiones recién publicadas da tiempo para que otros las revisen.',
    },
    tarball: {
      title: 'Lo que no estaba en el repositorio',
      narration:
        'El código oculto aparecía en los paquetes de publicación, no en el repositorio abierto. Quien revisaba el repositorio no veía lo que se acababa instalando. La diferencia entre repositorio y paquete de publicación pasó desapercibida.',
      note: 'Akamai, Qualys y Openwall. Esquema ilustrativo. No se explica el funcionamiento.',
      heading: 'Lo que se revisa no es lo que se instala',
      body: 'La diferencia entre repositorio y paquete de publicación pasó desapercibida.',
      technical:
        'Akamai: «el mantenedor malicioso solo lo incluyó en los paquetes de código fuente de las versiones». Qualys y Openwall coinciden: la carga solo estaba en los paquetes de publicación. Ninguna de las páginas leídas recomienda explícitamente construir desde el repositorio.',
      defense: 'Verifica que lo que instalas coincide con lo que se ha revisado.',
    },
    slow: {
      title: 'Un inicio de sesión lento',
      narration:
        'Andres Freund, que investigaba un consumo de procesador anómalo, notó que iniciar sesión por SSH tardaba más de lo normal. Siguió el rastro hasta la librería de compresión. Medio segundo de más fue la pista.',
      note: 'Openwall y Akamai. Consola explicativa. Se omite cualquier detalle técnico.',
      heading: 'Un detalle de rendimiento',
      body: 'Medio segundo de más fue la pista.',
      technical:
        'Freund (Openwall): inicios de sesión SSH que consumían mucha CPU y errores de valgrind; su prueba pasó de unos 0,30 s a unos 0,81 s por inicio de sesión. Akamai: una latencia de unos 500 ms tras una actualización lo llevó a xz. Las páginas leídas no indican su empleador.',
      defense: 'Investiga las anomalías de rendimiento: pueden ser algo más que una molestia.',
    },
    lucky: {
      title: 'Tuvimos suerte',
      narration:
        'Los analistas coinciden en que fue suerte. Si un ingeniero curioso no lo hubiera notado, nadie sabe cuánto tiempo habría seguido activo. Una sola persona detuvo el avance.',
      note: 'Akamai. Cita traducida.',
      heading: 'La seguridad no debería depender de la suerte',
      body: 'Una sola persona detuvo el avance.',
      technical:
        'Akamai: «Tuvimos suerte»; «Solo una cosa evitó que ocurriera: Andres Freund»; «si un ingeniero curioso no lo hubiera detectado, ¿cuánto tiempo habría permanecido activo?». Red Hat: las versiones de Fedora 40 «no han demostrado estar comprometidas».',
    },
    impact: {
      title: 'Qué habría permitido',
      narration:
        'Las fuentes dicen que habría permitido saltarse la autenticación de SSH y, según un análisis posterior, ejecutar código antes de autenticarse. Ninguna reporta explotación real. Se detectó antes de llegar a las versiones estables más extendidas.',
      note: 'Red Hat, Akamai y CISA. Gravedad: 10 sobre 10, según Qualys y Snyk.',
      heading: 'Un acceso por la puerta de atrás',
      body: 'Se detectó antes de llegar a las versiones estables más extendidas.',
      technical:
        'Red Hat: la compilación «interfiere con la autenticación en sshd a través de systemd». Akamai: primero se informó como elusión de autenticación; análisis posteriores indican ejecución remota de código previa a la autenticación. CISA: puede permitir «acceso no autorizado». Ninguna de las siete páginas leídas informa de explotación confirmada.',
      defense: 'Si usas una versión afectada, actualiza o vuelve a una anterior.',
    },
    who: {
      title: '¿Quién?',
      narration:
        'Nadie ha confirmado quién estaba detrás. Se ha especulado con un actor respaldado por un Estado, pero es una conjetura. Tampoco consta si hubo mala intención desde el principio o una cuenta comprometida. Las fuentes leídas no aportan pruebas ni atribución.',
      note: 'Akamai, Snyk y Openwall. Consola explicativa.',
      heading: 'Una identidad sin resolver',
      body: 'Las fuentes leídas no aportan pruebas ni atribución.',
      technical:
        'Akamai: «no existe una atribución específica»; las operaciones a largo plazo «suelen ser cosa de actores patrocinados por Estados»: observación general, no atribución. Snyk: la identidad real «aún está por determinar». Openwall: el autor «o bien está directamente implicado o hubo un compromiso muy grave de su sistema».',
      defense: 'No des por cierta una atribución que las fuentes no confirman.',
    },
    response: {
      title: 'La respuesta',
      narration:
        'CISA recomendó volver a una versión anterior y buscar actividad maliciosa. Las distribuciones afectadas retiraron las versiones comprometidas. Las ediciones estables estaban en su mayoría a salvo. Un descubrimiento público rápido limitó el alcance.',
      note: 'CISA, Red Hat y Qualys. Consola explicativa.',
      heading: 'Una reacción en horas',
      body: 'Un descubrimiento público rápido limitó el alcance.',
      technical:
        'CISA: volver a la 5.4.6 estable, buscar actividad maliciosa y comunicar los hallazgos. Qualys y Red Hat: afectadas versiones en desarrollo de Fedora, Debian (testing e inestable), Kali, openSUSE Tumbleweed y Arch; no afectadas Red Hat Enterprise Linux, Ubuntu y Amazon Linux. Las páginas se contradicen en algún detalle, como si era Fedora 40 o 41.',
      defense: 'Ten un proceso para saber qué paquetes tienes instalados y retirarlos rápido.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Apoyar a quienes mantienen el software abierto, revisar con más rigor las contribuciones, no adoptar versiones recién publicadas, mantener un inventario de componentes y vigilar comportamientos anómalos. Snyk insiste en la financiación y el escrutinio; Akamai, en la detección de comportamiento.',
      heading: 'Lo que recomiendan las fuentes',
      body: 'Snyk insiste en la financiación y el escrutinio; Akamai, en la detección de comportamiento.',
      technical:
        'Snyk: SBOM y escaneo de dependencias, «procesos de verificación más sólidos para los mantenedores», «mayor escrutinio de las contribuciones» y «modelos de financiación sostenibles» para el código abierto. Akamai: detección de comportamientos anómalos, como que sshd lance órdenes. Construir desde el repositorio y las compilaciones reproducibles no los recomienda explícitamente ninguna de las páginas leídas.',
      defense: 'Pregunta quién mantiene lo que más usas y cómo puedes ayudarlo.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'El caso dejó cuatro lecciones. El software que todos usan depende de piezas que casi nadie mira. La confianza ganada durante años puede usarse como arma. Un ingeniero curioso lo encontró: es suerte, no un sistema. Y la identidad de los responsables sigue sin confirmarse.',
      heading: 'Defensa en capas',
      body: 'Apoyar a los mantenedores, revisar contribuciones, inventariar componentes y vigilar anomalías.',
      defense: 'Empieza por saber qué librerías usa tu software y quién las mantiene.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    slow1: 'Inicios de sesión por SSH, más lentos de lo normal',
    slow2: 'Mucho consumo de procesador sin motivo claro',
    slow3: 'Se sigue el rastro hasta la librería de compresión',
    slow4: '29 de marzo de 2024: se avisa a la comunidad',
    noid: 'Sin identidad confirmada',
    state: 'Hay quien especula con un Estado: es solo una conjetura',
    intent: 'No se sabe si hubo mala intención o una cuenta comprometida',
    open: 'Las fuentes no aportan pruebas de atribución',
    cisa: 'CISA: volver a una versión estable anterior',
    fedora: 'Fedora y Rawhide retiran las versiones afectadas',
    debian: 'Debian testing e inestable, Kali, openSUSE y Arch, afectadas',
    stable: 'RHEL, Ubuntu y Amazon Linux, no afectadas',
  },
  layers: {
    server: {
      name: 'El servidor',
      desc: 'Lo que alguien administra a distancia.',
    },
    ssh: {
      name: 'El acceso remoto',
      desc: 'Quien puede entrar y cómo.',
    },
    lib: {
      name: 'Una librería de compresión',
      desc: 'Una dependencia casi invisible.',
    },
    volunteer: {
      name: 'Su mantenedor',
      desc: 'Una persona, a menudo voluntaria.',
    },
    invisibleit: {
      name: 'Inventario',
      desc: 'De componentes y mantenedores.',
    },
    trustit: {
      name: 'Revisión',
      desc: 'Más rigor con quien tiene permisos.',
    },
    luckit: {
      name: 'Detección',
      desc: 'No depender de la suerte.',
    },
    unknownit: {
      name: 'Prudencia',
      desc: 'Sin atribuciones sin pruebas.',
    },
  },
  flow: {
    repo: {
      name: 'Repositorio abierto',
      desc: 'Lo que se revisa.',
    },
    tarball: {
      name: 'Paquete de publicación',
      desc: 'Lo que se distribuye.',
    },
    build: {
      name: 'Compilación en la distribución',
      desc: 'Lo que se instala.',
    },
  },
  cards: {
    lucky: {
      kicker: 'Akamai',
      main: '«Tuvimos suerte»',
      caption: '«Solo una cosa evitó que ocurriera: Andres Freund».',
    },
    intro: {
      kicker: 'XZ Utils',
      main: '29 de marzo de 2024',
      caption: 'Un inicio de sesión lento destapó una puerta trasera.',
    },
  },
  docs: {
    joined: {
      title: 'La cuenta',
      stamp: 'Akamai',
      l1: 'Casi dos años antes de la divulgación.',
      l2: 'Peticiones de cambios, luego permisos.',
      l3: 'Al final, permisos de publicación.',
    },
    pressure: {
      title: 'La presión',
      stamp: 'Akamai · Snyk',
      l1: 'Cuentas falsas pedían más funciones.',
      l2: 'Se incorporó otro mantenedor.',
      l3: '«Parece que»: no está confirmado.',
    },
    enabled: {
      title: 'Lo que habilitaba',
      stamp: 'Red Hat · Akamai',
      l1: 'Saltarse la autenticación de SSH.',
      l2: 'Según análisis posterior, ejecutar código antes de autenticarse.',
      l3: 'Gravedad 10 sobre 10.',
    },
    notseen: {
      title: 'Lo que no se vio',
      stamp: 'Siete fuentes',
      l1: 'Ninguna informa de explotación real.',
      l2: 'Se detectó antes de las versiones estables extendidas.',
      l3: 'Los atacantes «casi lo lograron».',
    },
  },
  milestones: {
    v560: '24 de febrero de 2024: versión 5.6.0',
    v561: '9 de marzo: versión 5.6.1',
    found: '29 de marzo: se descubre',
  },
  measures: {
    support: 'Apoyar a los mantenedores',
    review: 'Revisar contribuciones',
    delay: 'No adoptar lo recién publicado',
    sbom: 'Inventario de componentes',
    hunt: 'Vigilar comportamientos anómalos',
    inventory: 'Conocer qué tienes instalado',
  },
  ending: {
    stats: {
      score: {
        value: '{{n, number}}/10',
        label: 'gravedad (Qualys, Snyk)',
      },
      weeks: {
        value: '~{{n, number}}',
        label: 'semanas entre la publicación y el descubrimiento',
      },
      years: {
        value: '~{{n, number}}',
        label: 'años de contribuciones de la cuenta, según Akamai',
      },
      real: {
        value: '{{n, number}}',
        label: 'explotaciones reales confirmadas en las fuentes leídas',
      },
    },
    lessons: {
      invisible: 'El software que todos usan depende de piezas que casi nadie mira.',
      trust: 'La confianza ganada durante años puede usarse como arma.',
      luck: 'Un ingeniero curioso lo encontró: es suerte, no un sistema.',
      unknown: 'La identidad de los responsables sigue sin confirmarse.',
    },
    protections: {
      support: 'Apoya a los mantenedores del código abierto que usas.',
      review: 'Revisa con rigor las contribuciones nuevas.',
      delay: 'No adoptes de inmediato versiones recién publicadas.',
      sbom: 'Mantén un inventario de componentes.',
      hunt: 'Vigila comportamientos anómalos.',
      inventory: 'Sabe qué paquetes tienes y cómo retirarlos rápido.',
    },
  },
};

export const es = {
  title: 'Gusano «Eco»',
  subtitle: 'Demostración del motor con un ataque inventado',
  intro: 'Ninguna organización, fecha ni cifra de esta historia es real.',
  steps: {
    outbreak: {
      title: 'El brote',
      narration:
        'Un programa malicioso inventado, «Eco», salta de un laboratorio ficticio a cuatro sedes.',
      heading: 'Qué es un gusano',
      body: 'Un gusano es un programa malicioso que se copia solo de un equipo a otro. No necesita que nadie abra un archivo: aprovecha las conexiones entre máquinas.',
      technical:
        'La propagación autónoma suele crecer muy deprisa al principio, porque cada equipo infectado busca nuevos objetivos en paralelo.',
    },
    scan: {
      title: 'Buscando puertas abiertas',
      narration: 'Eco recorre la red buscando equipos que no se hayan actualizado.',
      heading: 'Reconocimiento automático',
      body: 'Antes de saltar, el gusano pregunta a los equipos cercanos qué servicios ofrecen y se fija en los que parecen descuidados.',
      technical:
        'Lo que ves en la terminal es una simulación: no son órdenes reales ni sirven fuera de esta historia.',
      defense:
        'Inventariar los equipos y cerrar los servicios que no se usan reduce las puertas disponibles.',
    },
    spread: {
      title: 'Contagio en la red',
      narration:
        'Basta un equipo vulnerable para que la infección alcance al resto. La copia de seguridad aislada resiste.',
      heading: 'Movimiento lateral',
      body: 'Una vez dentro, el gusano pasa de un equipo a otro por la red local. Si todo está conectado con todo, nada lo frena.',
      technical:
        'Una red «plana», sin separación entre departamentos, permite que un solo punto de entrada comprometa sistemas críticos.',
      defense: 'Segmentar la red y limitar qué equipos pueden hablar entre sí contiene el daño.',
    },
    encrypt: {
      title: 'Dentro de un equipo',
      narration: 'En cada máquina, los archivos se cifran uno a uno hasta quedar ilegibles.',
      heading: 'Cifrado de archivos',
      body: 'El ransomware transforma los documentos con una clave que la víctima no tiene. Los archivos siguen ahí, pero no se pueden abrir.',
      technical:
        'Suele combinarse un cifrado simétrico, rápido, para los archivos con uno asimétrico para proteger esas claves.',
      defense:
        'Las copias de seguridad desconectadas permiten recuperar los datos sin depender del atacante.',
    },
    ransom: {
      title: 'La exigencia',
      narration: 'Aparece la nota de rescate, con una cuenta atrás pensada para meter prisa.',
      heading: 'Extorsión',
      body: 'La cuenta atrás busca que la víctima decida con miedo. Pagar no garantiza recuperar nada y financia nuevos ataques.',
      defense: 'Tener un plan de respuesta ensayado evita decidir a la desesperada.',
    },
    response: {
      title: 'La reacción',
      narration: 'El parche existía semanas antes. La respuesta llega paso a paso.',
      heading: 'Cronología ficticia',
      body: 'La ventana entre que se publica una corrección y se instala es el momento que aprovechan muchos ataques.',
    },
    defense: {
      title: 'Cómo se detiene',
      narration: 'Cuatro medidas sencillas habrían dejado a Eco sin camino.',
      heading: 'Defensa en capas',
      body: 'Ninguna medida es infalible por sí sola. Combinadas, hacen que un fallo aislado no se convierta en un desastre.',
      technical:
        'La detección temprana en los equipos permite aislar el primero antes de que haya un segundo.',
      defense: 'Actualizar, separar, copiar y vigilar: en ese orden de urgencia.',
    },
  },
  places: {
    lab: 'Laboratorio ficticio',
    north: 'Sede Norte',
    south: 'Sede Sur',
    east: 'Sede Este',
    west: 'Sede Oeste',
  },
  nodes: {
    internet: 'Internet',
    router: 'Router',
    reception: 'Recepción',
    office: 'Oficina',
    lab: 'Análisis',
    files: 'Archivos',
    clinic: 'Clínica',
    backup: 'Copia aislada',
  },
  terminal: { title: 'eco — consola simulada' },
  lines: {
    start: 'despertar módulo-eco --historia-inventada',
    loaded: 'Módulo cargado (nada de esto es real)',
    look: 'mirar vecinos del barrio digital',
    found: '12 equipos responden al saludo',
    weak: '4 llevan meses sin actualizarse',
    spread: 'enviar copia a los descuidados',
    done: 'Contagio en marcha',
  },
  progress: { sweep: 'Explorando la red simulada', encrypting: 'Cifrando archivos' },
  counters: { sites: 'sedes afectadas', devices: 'equipos infectados', files: 'archivos cifrados' },
  processes: { system: 'sistema', browser: 'navegador', eco: 'eco.proceso' },
  files: {
    report: 'informe',
    budget: 'presupuesto',
    photo: 'foto_equipo',
    agenda: 'agenda',
    patients: 'pacientes',
    notes: 'notas',
    plans: 'planes',
    video: 'formacion',
  },
  ransom: {
    title: 'Tus archivos están cifrados',
    body: 'Eco ha bloqueado tus documentos. Esta pantalla es una recreación: nadie te pide dinero y a tu equipo no le pasa nada.',
    timer: 'Tiempo restante',
    pay: 'Pagar (botón de mentira)',
  },
  milestones: {
    patch: 'Se publica el parche',
    outbreak: 'Estalla el brote',
    sinkhole: 'Se corta el canal del gusano',
    recovery: 'Sistemas restaurados desde las copias',
  },
  measures: {
    patching: 'Aplicar parches',
    segmentation: 'Segmentar la red',
    backups: 'Copias desconectadas',
    monitoring: 'Vigilar y aislar',
  },
  ending: {
    stats: {
      sites: { value: '{{n, number}}', label: 'sedes ficticias afectadas' },
      devices: { value: '{{n, number}}', label: 'equipos infectados' },
      files: { value: '{{n, number}}', label: 'archivos cifrados en pantalla' },
    },
    lessons: {
      patch: 'Un parche sin instalar no protege a nadie.',
      flat: 'Una red sin separaciones convierte un fallo en muchos.',
      backup: 'La copia que el atacante no alcanza es la que salva.',
    },
    protections: {
      update: 'Activa las actualizaciones automáticas.',
      segment: 'Separa los equipos críticos del resto.',
      offline: 'Guarda copias desconectadas y prueba a restaurarlas.',
      watch: 'Vigila comportamientos extraños y ten un plan de respuesta.',
    },
  },
  sources: { cisa: 'CISA — Guía #StopRansomware (recomendaciones reales)' },
};

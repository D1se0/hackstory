import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 3 de enero de 2018 se hicieron públicos Meltdown y Spectre, fallos del diseño de los procesadores ligados a la ejecución especulativa. Project Zero había avisado a Intel, AMD y ARM el 1 de junio de 2017.',
    outbreak:
      'Meltdown afectaba a casi todos los procesadores Intel recientes y a algunos de ARM; Spectre, a casi todos los sistemas. Equipos de Google, la Universidad de Graz, Cyberus y Rambus los hallaron de forma independiente. No se sabe si se abusó de ellos.',
    aftermath:
      'Los parches llegaron en capas (sistema, microcódigo y navegador), con coste de rendimiento y algunos problemas; el arreglo de fondo pide rediseñar el hardware. La documentación actual de Linux advierte de que no hay garantía de cubrir todos los vectores.',
  },
  affected: {
    graz: 'Austria · Universidad Tecnológica de Graz, uno de los equipos descubridores',
    california: 'EE. UU. · Google Project Zero y buena parte de la industria de procesadores',
  },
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
  sources: {
    cert: 'CERT/CC — VU#584653: los procesadores filtran datos mediante ejecución especulativa (2018)',
    projectzero:
      'Google Project Zero — Lectura de memoria privilegiada con un canal lateral (3 de enero de 2018)',
    spectre: 'Spectre Attack — Sitio de los descubridores (2018)',
    meltdown: 'Meltdown Attack — Sitio de los descubridores (2018)',
    malwarebytes:
      'Malwarebytes — Meltdown y Spectre: persisten los problemas con los parches (11 de enero de 2018)',
    kernel: 'Núcleo de Linux — Documentación sobre Spectre (versión actual)',
  },
};

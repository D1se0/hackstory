import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 2 de julio de 2021, antes del fin de semana festivo del 4 de julio en EE. UU., una vulnerabilidad en el software local Kaseya VSA permitió llegar a proveedores de servicios gestionados y, a través de ellos, a sus clientes.',
    outbreak:
      'Kaseya dijo que menos de 60 clientes directos y menos de 1.500 empresas en cadena fueron afectados; otras fuentes hablan de más. Los delincuentes pidieron 70 millones de dólares por una clave para todas las víctimas.',
    aftermath:
      'Kaseya apagó sus servidores y publicó un parche el 11 de julio; a finales de mes obtuvo una clave de un tercero sin decir si pagó. REvil desapareció y en noviembre EE. UU. acusó a dos personas; son acusaciones, sin juicio en las fuentes leídas.',
  },
  affected: {
    miami: 'EE. UU. · Kaseya, con sede en Florida, y muchos de sus clientes',
    world: 'Varios países · cientos o miles de empresas, según la fuente',
  },
  stats: {
    direct: {
      value: '<{{n, number}}',
      label: 'clientes directos comprometidos (Kaseya)',
    },
    downstream: {
      value: '<{{n, number}}',
      label: 'empresas afectadas en cadena (Kaseya)',
    },
    ransom: {
      value: '{{n, number}} M$',
      label: 'exigidos por una clave para todas las víctimas',
    },
    days: {
      value: '{{n, number}}',
      label: 'días del ataque a la restauración y el parche',
    },
  },
  sources: {
    cisa1:
      'CISA — Ataque de ransomware a la cadena de suministro de Kaseya VSA (2 de julio de 2021)',
    cisa2: 'CISA — Guía para proveedores y clientes afectados por Kaseya (12 de julio de 2021)',
    rapid7:
      'Rapid7 — Proveedores de servicios gestionados usados en un ataque masivo coordinado (13 de julio de 2021)',
    cyberscoop: 'CyberScoop — Kaseya, ransomware, Rusia y REvil (22 de julio de 2021)',
    itpro: 'ITPro — Kaseya obtiene la clave maestra de un tercero (23 de julio de 2021)',
    techcrunch:
      'TechCrunch — EE. UU. acusa al hacker de Kaseya e incauta 6 millones a REvil (8 de noviembre de 2021)',
  },
};

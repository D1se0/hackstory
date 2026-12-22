import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 15 de agosto de 2012 un programa destructivo borró datos de unos 30.000 ordenadores de Saudi Aramco, según la propia empresa. Un grupo que se llamó Espada Cortante de la Justicia reivindicó el ataque.',
    outbreak:
      'Aramco apagó su red corporativa y dijo que la producción no se vio afectada, porque dependía de sistemas aislados. A finales de agosto afirmó haber restaurado los principales servicios internos.',
    aftermath:
      'La atribución a Irán se apoya en fuentes de inteligencia estadounidenses sin pruebas públicas. En 2016 apareció Shamoon 2, que borró datos en organizaciones saudíes con credenciales de administrador robadas.',
  },
  affected: {
    dhahran: 'Arabia Saudí · Saudi Aramco, Dhahran',
    ras: 'Catar · RasGas, sin conexión según CFR',
    riyadh: 'Arabia Saudí · organizaciones afectadas por Shamoon 2',
  },
  stats: {
    computers: {
      value: '~{{n, number}}',
      label: 'equipos infectados en 2012, según Aramco (NBC)',
    },
    days: {
      value: '{{n, number}}',
      label: 'días hasta la confirmación pública de Aramco',
    },
    years: {
      value: '{{n, number}}',
      label: 'años hasta la reaparición de Shamoon (2016)',
    },
    orgs: {
      value: '{{n, number}}',
      label: 'organizaciones saudíes en las dos primeras olas de Shamoon 2',
    },
  },
  sources: {
    ccdcoe: 'CCDCOE — Shamoon (2012), Cyber Law Toolkit',
    nbc: 'NBC News — Una petrolera admite el ataque a 30.000 ordenadores (28 de agosto de 2012)',
    cfr: 'CFR — Intrusión en Saudi Aramco y RasGas (Cyber Operations Tracker)',
    unit42a:
      'Unit 42 (Palo Alto Networks) — Shamoon 2: el regreso del borrador Disttrack (30 de noviembre de 2016)',
    unit42b:
      'Unit 42 (Palo Alto Networks) — Identificada la segunda ola de Shamoon 2 (9 de enero de 2017)',
  },
};

import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    library:
      'Log4j es una biblioteca de código abierto, escrita en Java, que registra lo que hacen los programas. En 2021 estaba incorporada en miles de productos y la mantenía, en buena medida, un equipo con pocos recursos.',
    discovery:
      'El 24 de noviembre de 2021 un investigador de Alibaba Cloud avisó a Apache de un fallo grave, registrado como CVE-2021-44228. Se hizo público hacia el 9 de diciembre y empezó una carrera mundial por parchear.',
    aftermath:
      'La primera corrección fue incompleta y hubo otras versiones. CISA emitió el 17 de diciembre una directiva de emergencia. El CSRB lo calificó de vulnerabilidad endémica que podría durar una década o más.',
  },
  affected: {
    hangzhou: 'China · Alibaba Cloud (Hangzhou), donde se descubrió',
    world: 'Todo el mundo · miles de productos con la biblioteca',
  },
  stats: {
    days: { value: '~{{n, number}}', label: 'días entre el aviso a Apache y su publicación' },
    recommendations: { value: '{{n, number}}', label: 'recomendaciones del CSRB' },
    organizations: {
      value: '~{{n, number}}',
      label: 'organizaciones y personas entrevistadas por el CSRB',
    },
    years: { value: '{{n, number}}+', label: 'años de riesgo previstos por el CSRB' },
  },
  sources: {
    csrb: 'CISA — CSRB: resumen del informe sobre el evento Log4j de diciembre de 2021 (2022)',
    ed: 'CISA — Directiva de Emergencia 22-02: mitigar la vulnerabilidad de Apache Log4j (2021)',
    advisory: 'CISA — Aviso AA21-356A: mitigar Log4Shell y otras vulnerabilidades de Log4j (2021)',
    apache: 'Fundación Apache — Los CVE de Apache Log4j (14 de diciembre de 2021)',
    infoworld: 'InfoWorld — Cómo se apresuraron los desarrolladores a corregir el fallo de Log4j',
  },
};

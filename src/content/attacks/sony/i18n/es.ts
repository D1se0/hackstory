import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 24 de noviembre de 2014, Sony Pictures vio sus ordenadores inutilizados y su red desconectada. Un grupo que se hacía llamar «Guardians of Peace» se atribuyó el ataque.',
    outbreak:
      'Se filtraron salarios, datos de empleados, correos y películas sin estrenar. Tras amenazas contra los cines, Sony retiró el estreno de «The Interview» el 17 de diciembre y luego la estrenó en algunos cines y en línea.',
    aftermath:
      'El FBI concluyó el 19 de diciembre que el Gobierno norcoreano era responsable; Corea del Norte lo negó y algunos expertos dudaron. EE. UU. impuso sanciones y en 2018 acusó a un programador norcoreano, sin juicio.',
  },
  affected: {
    culver: 'Estados Unidos · Sony Pictures, Culver City',
    korea: 'Corea del Norte · atribuido por EE. UU.; lo niega',
    world: 'Estados Unidos · cines y empleados afectados',
  },
  stats: {
    days: {
      value: '{{n, number}}',
      label: 'días del ataque a la atribución del FBI',
    },
    employees: {
      value: '>{{n, number}}',
      label: 'empleados con salarios filtrados (RTÉ)',
    },
    executives: {
      value: '{{n, number}}',
      label: 'altos cargos con salarios filtrados',
    },
    years: {
      value: '~{{n, number}}',
      label: 'años hasta una acusación formal contra una persona',
    },
  },
  sources: {
    techcrunch:
      'TechCrunch — El FBI culpa a Corea del Norte del ataque a Sony (19 de diciembre de 2014; cita la declaración del FBI)',
    cbs: 'CBS News — FBI: el Gobierno norcoreano está detrás del ataque a Sony Pictures (19 de diciembre de 2014)',
    rte: 'RTÉ — Ciberataque a Sony: los hechos clave (18 de diciembre de 2014)',
    cfr: 'CFR — Los cinco hechos de política cibernética de 2014: Sony y Corea del Norte (7 de enero de 2015)',
    treasury:
      'Tesoro de EE. UU. — Sanciones contra el Gobierno de Corea del Norte (2 de enero de 2015)',
    pbs: 'PBS NewsHour (AP) — Programador norcoreano acusado por el ataque a Sony y WannaCry (6 de septiembre de 2018)',
  },
};

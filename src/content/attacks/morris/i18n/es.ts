import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    internet:
      'En 1988 internet conectaba unos sesenta mil ordenadores de universidades, laboratorios y agencias. Se confiaba en la buena fe de quienes la usaban y nadie tenía la responsabilidad de gestionarla en conjunto.',
    worm: 'El 2 de noviembre de 1988, un estudiante de Cornell lanzó desde el MIT un programa experimental que se copiaba solo. Un error hizo que se replicara de más. En pocas horas había infectado, según se informó, hasta 6.000 ordenadores y saturado muchos centros de investigación.',
    aftermath:
      'En dos días quedó erradicado en la mayoría de los sitios, sobre todo gracias a expertos universitarios. Según la GAO no hubo daño permanente. Morris fue condenado y se crearon centros de respuesta a emergencias informáticas.',
  },
  affected: {
    mit: 'Estados Unidos · MIT (Cambridge)',
    usa: 'Estados Unidos · universidades, laboratorios y agencias',
  },
  stats: {
    computers: { value: '~{{n, number}}', label: 'ordenadores conectados a internet (GAO)' },
    infected: {
      value: 'hasta {{n, number}}',
      label: 'ordenadores infectados en pocas horas (GAO)',
    },
    days: {
      value: '{{n, number}}',
      label: 'días hasta erradicarlo en la mayoría de los sitios (GAO)',
    },
    hours: {
      value: '{{n, number}}',
      label: 'horas de servicio a la comunidad en la condena (Kehoe)',
    },
  },
  sources: {
    gao: 'GAO — Seguridad informática: el virus subraya la necesidad de gestionar mejor internet (1989)',
    kehoe:
      'Brendan Kehoe — Zen y el arte de internet: el gusano de Robert Morris (texto alojado por el MIT)',
    cert: 'SEI de Carnegie Mellon — División CERT',
  },
};

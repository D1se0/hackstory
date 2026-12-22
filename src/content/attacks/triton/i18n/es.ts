import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'En junio y agosto de 2017, el sistema de seguridad de una planta de Oriente Medio paró la instalación. La investigación halló un programa diseñado para interactuar con controladores de seguridad Triconex, llamado Triton, Trisis o HatMan.',
    outbreak:
      'Según las fuentes, un error de los atacantes activó la protección y los delató; su objetivo a largo plazo podría haber sido causar daño físico (confianza moderada). La prensa habla de una petroquímica en Arabia Saudí; ninguna fuente nombra a la empresa.',
    aftermath:
      'En 2018, FireEye vinculó un instituto científico de Moscú, sin pruebas concluyentes. En 2022, EE. UU. acusó a un empleado del instituto; es una acusación, sin juicio.',
  },
  affected: {
    gulf: 'Oriente Medio · planta no nombrada; la prensa habla de Arabia Saudí',
  },
  stats: {
    months: {
      value: '{{n, number}}',
      label: 'paradas en 2017 (junio y agosto)',
    },
    since: {
      value: '{{n}}',
      label: 'año desde el que, según MIT, estaban en la red corporativa',
    },
    second: {
      value: '{{n, number}}',
      label: 'instalaciones afectadas conocidas (la segunda, sin nombre)',
    },
    rewards: {
      value: '{{n, number}} M$',
      label: 'de recompensa de EE. UU. (CISA, 2022)',
    },
  },
  sources: {
    mandiant:
      'Google Cloud/Mandiant — Nuevo marco de ataque industrial: TRITON (14 de diciembre de 2017)',
    mit: 'MIT Technology Review — El malware Triton y las infraestructuras críticas (5 de marzo de 2019)',
    canada:
      'Centro Canadiense de Ciberseguridad — Alerta AL17-015 sobre el código dañino contra Triconex (21 de diciembre de 2017)',
    cso: 'CSO — El grupo detrás de Triton hizo más víctimas (10 de abril de 2019)',
    cisa: 'CISA — Aviso AA22-083A sobre actores rusos acusados contra el sector energético (24 de marzo de 2022)',
  },
};

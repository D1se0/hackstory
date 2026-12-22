import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 23 de diciembre de 2015, atacantes externos operaron a distancia los interruptores de subestaciones de tres eléctricas regionales del oeste de Ucrania. CISA cree que habían obtenido credenciales legítimas antes.',
    outbreak:
      'Unos 225.000 clientes se quedaron sin luz, hasta seis horas en algunas zonas. Se saturaron los teléfonos de atención y se dañaron dispositivos y datos para dificultar la recuperación.',
    aftermath:
      'Los operadores restauraron el servicio a mano. Ucrania culpó a Rusia y, en 2021, EE. UU. atribuyó la actividad a actores rusos; CISA reconoció en 2016 que no pudo revisar la evidencia técnica por sí misma.',
  },
  affected: {
    ivano: 'Ucrania · Ivano-Frankivsk, la zona más afectada',
    kyiv: 'Ucrania · Kiev, centro de la respuesta del Gobierno',
  },
  stats: {
    customers: {
      value: '~{{n, number}}',
      label: 'clientes sin luz (CISA)',
    },
    utilities: {
      value: '{{n, number}}',
      label: 'empresas eléctricas regionales afectadas',
    },
    minutes: {
      value: '<{{n, number}}',
      label: 'minutos entre los ataques a cada empresa',
    },
    hours: {
      value: '≤{{n, number}}',
      label: 'horas de corte en algunas zonas (CFR)',
    },
  },
  sources: {
    cisa: 'CISA — Alerta IR-ALERT-H-16-056-01: ciberataque contra empresas eléctricas ucranianas (2016; actualizada en 2021)',
    ccdcoe: 'CCDCOE — Ciberataque a la red eléctrica de Ucrania (2015), Cyber Law Toolkit',
    cfr: 'CFR — Intrusión en una red eléctrica de Ucrania (Cyber Operations Tracker)',
    fortune1:
      'Fortune (Reuters) — Ucrania culpa a Rusia del ciberataque a la red eléctrica (31 de diciembre de 2015)',
    fortune2:
      'Fortune (Reuters) — El ciberataque a la eléctrica ucraniana, más amplio de lo informado (5 de enero de 2016)',
  },
};

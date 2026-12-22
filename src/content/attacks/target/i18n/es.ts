import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'En torno al 12 de noviembre de 2013, atacantes entraron en la red de Target con credenciales robadas a un proveedor de climatización. La red no separaba bien los sistemas más sensibles.',
    outbreak:
      'Las fiscalías cifran el robo en más de 41 millones de cuentas de tarjeta y datos de contacto de más de 60 millones de clientes. Según el informe del Senado, hubo avisos automáticos que no se atendieron.',
    aftermath:
      'En 2017 Target pagó 18,5 millones de dólares a 47 estados y Washington y se obligó a reforzar su seguridad, entre otras cosas con segmentación y doble factor.',
  },
  affected: {
    minneapolis: 'Estados Unidos · Minneapolis, sede de Target',
    pennsylvania: 'Estados Unidos · Pensilvania, el proveedor de climatización',
    world: 'Estados Unidos · clientes de todo el país',
  },
  stats: {
    cards: {
      value: '>{{n, number}}',
      label: 'cuentas de tarjeta afectadas (fiscalías)',
    },
    people: {
      value: '>{{n, number}}',
      label: 'clientes con datos de contacto afectados (fiscalías)',
    },
    states: {
      value: '{{n, number}}',
      label: 'estados, más Washington, en el acuerdo de 2017',
    },
    settlement: {
      value: '{{n, number}} M$',
      label: 'del acuerdo multiestatal de 2017',
    },
  },
  sources: {
    ct: 'Fiscalía de Connecticut — Acuerdo de 18,5 millones con Target (23 de mayo de 2017)',
    ca: 'Fiscalía de California — Target acuerda un caso récord de 18,5 millones (2017)',
    dc: 'Fiscalía de Washington D. C. — Acuerdo multiestatal con Target (2017)',
    cbs: 'CBS News — Un informe del Senado detalla las oportunidades perdidas por Target (25 de marzo de 2014)',
    nbc: 'NBC News (Reuters) — Target ignoró muchas señales, según un informe del Senado (25 de marzo de 2014)',
  },
};

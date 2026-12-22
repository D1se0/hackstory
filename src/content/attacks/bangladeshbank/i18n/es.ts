import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 4 de febrero de 2016, órdenes de pago fraudulentas enviadas por SWIFT desde el banco central de Bangladés intentaron sacar unos 951 millones de dólares de su cuenta en la Reserva Federal de Nueva York.',
    outbreak:
      'Treinta de las 35 órdenes se bloquearon y 20 millones enviados a Sri Lanka se devolvieron, pero 81 millones llegaron a cuentas de un banco de Manila y pasaron a casinos.',
    aftermath:
      'Se recuperaron unos 15 millones. La directora de una sucursal fue condenada por blanqueo; una demanda alega hackers norcoreanos, sin pruebas públicas en las fuentes leídas. La demanda de Bangladés se desestimó en 2020.',
  },
  affected: {
    dhaka: 'Bangladés · Daca, sede del banco central',
    manila: 'Filipinas · Manila, donde llegaron 81 millones',
    newyork: 'EE. UU. · Nueva York, cuenta en la Reserva Federal',
  },
  stats: {
    orders: {
      value: '{{n, number}}',
      label: 'órdenes de pago enviadas',
    },
    attempted: {
      value: '~{{n, number}} M$',
      label: 'dólares intentados (PCIJ)',
    },
    stolen: {
      value: '{{n, number}} M$',
      label: 'llegaron a Filipinas',
    },
    recovered: {
      value: '~{{n, number}} M$',
      label: 'recuperados',
    },
  },
  sources: {
    fortune1:
      'Fortune (Reuters) — Los ladrones informáticos que llegaron al corazón del sistema financiero (25 de abril de 2016)',
    fortune2:
      'Fortune (Reuters) — Bangladés y la Reserva Federal de Nueva York (3 de mayo de 2016)',
    fortune3:
      'Fortune (Reuters) — Aviso de SWIFT sobre el caso del banco de Bangladés (20 de marzo de 2016)',
    fortune4:
      'Fortune (Reuters) — El banco filipino dice que no tuvo papel en el robo (13 de diciembre de 2016)',
    rfa: 'RFA/BenarNews — Bangladés demanda a un banco filipino por el robo de 81 millones (4 de febrero de 2019)',
    pcij: 'PCIJ — Lo que pasó antes del robo al banco de Bangladés (21 de septiembre de 2020)',
  },
};

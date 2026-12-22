import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'En julio de 2019, Capital One anunció que alguien había accedido a datos de unos 100 millones de clientes y solicitantes de tarjetas en EE. UU. y unos 6 millones en Canadá, tras trasladar sistemas a la nube.',
    outbreak:
      'Según Banking Dive, el acceso se logró por una configuración equivocada de un cortafuegos; la acusada, antigua empleada de AWS, fue detenida en julio de 2019. Entre los datos había unos 140.000 números de la seguridad social y unos 80.000 de cuentas bancarias.',
    aftermath:
      'En 2020, el regulador multó al banco con 80 millones de dólares por su gestión de riesgos. En 2022, según Banking Dive, un jurado declaró culpable a la acusada; el banco acordó pagar 190 millones en una demanda colectiva, sin admitir responsabilidad.',
  },
  affected: {
    usa: 'EE. UU. · sede de Capital One, unos 100 millones de afectados',
    canada: 'Canadá · unos 6 millones de afectados',
  },
  stats: {
    people: {
      value: '~{{n, number}} M',
      label: 'personas afectadas (CyberScoop)',
    },
    ssn: {
      value: '~{{n, number}}',
      label: 'números de la seguridad social (AP)',
    },
    fine: {
      value: '{{n, number}} M$',
      label: 'de sanción del regulador (2020)',
    },
    class: {
      value: '{{n, number}} M$',
      label: 'de acuerdo en la demanda colectiva (Banking Dive)',
    },
  },
  sources: {
    cbs: 'CBS News — Capital One pagará 80 millones por el hackeo de 2019 (6 de agosto de 2020)',
    ap: 'Fortune (AP) — Capital One, multado con 80 millones por la filtración (7 de agosto de 2020)',
    cyberscoop: 'CyberScoop — La sanción de la OCC a Capital One (6 de agosto de 2020)',
    bankingdive: 'Banking Dive — La OCC termina la orden a Capital One (19 de septiembre de 2022)',
    cfo: 'CFO — Capital One, multado con 80 millones por el hackeo de 2019 (7 de agosto de 2020)',
  },
};

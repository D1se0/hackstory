import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'En agosto de 2016, Citizen Lab analizó mensajes de texto con enlace recibidos por el defensor de derechos humanos Ahmed Mansoor y halló una cadena de tres fallos desconocidos del iPhone ligada al programa espía Pegasus, de NSO Group.',
    outbreak:
      'Apple los corrigió en unos diez días con iOS 9.3.5. Citizen Lab apuntó al Gobierno de los Emiratos como probable operador, sin certeza. NSO dice vender solo a gobiernos para investigar delitos.',
    aftermath:
      'En 2024 una jueza declaró a NSO responsable de infringir leyes de piratería informática por atacar a usuarios de WhatsApp; en 2025 un jurado fijó una indemnización de más de 167 millones de dólares, según Amnistía. NSO estudia recurrir.',
  },
  affected: {
    abudhabi: 'Emiratos Árabes Unidos · el defensor de derechos humanos Ahmed Mansoor',
    toronto: 'Canadá · Citizen Lab, que analizó el caso',
    cupertino: 'EE. UU. · Apple y los tribunales de California',
  },
  stats: {
    flaws: {
      value: '{{n, number}}',
      label: 'fallos desconocidos encadenados (Citizen Lab)',
    },
    days: {
      value: '~{{n, number}}',
      label: 'días que tardó Apple en corregirlos',
    },
    users: {
      value: '>{{n, number}}',
      label: 'usuarios en la demanda de WhatsApp',
    },
    years: {
      value: '~{{n, number}}',
      label: 'años de la detección al veredicto',
    },
  },
  sources: {
    citizenlab: 'Citizen Lab — The Million Dollar Dissident (24 de agosto de 2016)',
    tc2016:
      'TechCrunch — Los días cero de Apple marcan una nueva era del hackeo móvil (25 de agosto de 2016)',
    tc2024:
      'TechCrunch — WhatsApp logra una victoria histórica contra NSO Group (23 de diciembre de 2024)',
    amnesty:
      'Amnistía Internacional — La sentencia contra NSO Group en el caso de WhatsApp (mayo de 2025)',
    meta: 'Meta — Ganar la lucha contra el programa espía de NSO (6 de mayo de 2025)',
  },
};

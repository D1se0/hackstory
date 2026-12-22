import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'A mediados de diciembre de 2009, Google detectó una intrusión sofisticada y dirigida que, según la empresa, procedía de China. Se intentó entrar en cuentas de Gmail de activistas chinos de derechos humanos.',
    outbreak:
      'El 12 de enero de 2010 Google lo hizo público y habló de otras 20 empresas; investigadores independientes elevaron la cifra a, al menos, 34. Adobe informó de un incidente coordinado y Microsoft publicó un aviso sobre Internet Explorer el 14 de enero.',
    aftermath:
      'Google dijo que dejaría de censurar su buscador en China, aunque tuviera que cerrar Google.cn. La atribución al Gobierno chino no está confirmada.',
  },
  affected: {
    mountainview: 'Estados Unidos · Google, Mountain View',
    sanjose: 'Estados Unidos · Adobe, San José',
    china: 'China · origen indicado por Google; atribución sin confirmar',
  },
  stats: {
    google: {
      value: '~{{n, number}}',
      label: 'otras empresas atacadas, según Google',
    },
    experts: {
      value: '≥{{n, number}}',
      label: 'empresas, según investigadores independientes',
    },
    weeks: {
      value: '~{{n, number}}',
      label: 'semanas entre la detección y el anuncio',
    },
    days: {
      value: '{{n, number}}',
      label: 'días entre el anuncio y el aviso de Microsoft',
    },
  },
  sources: {
    techreview: 'MIT Technology Review — Google revela un espionaje chino (13 de enero de 2010)',
    citizen1: 'Citizen Lab — El nuevo enfoque de Google (13 de enero de 2010)',
    citizen2:
      'Citizen Lab (reproduce The New York Times) — En un reproche a China, el foco cae en la ciberseguridad (14 de enero de 2010)',
    ms979352:
      'Microsoft — Aviso de seguridad 979352: vulnerabilidad en Internet Explorer (14 de enero de 2010)',
  },
};

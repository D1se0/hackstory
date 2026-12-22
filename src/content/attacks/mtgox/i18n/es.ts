import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'En 2014, la casa de cambio de bitcoin Mt. Gox anunció que habían desaparecido 850.000 bitcoin, cerca del 7 % de los existentes, y pidió protección por quiebra.',
    outbreak:
      'Se hallaron después 200.000 en un archivo antiguo; los 650.000 restantes se dieron por robados. Un análisis de la cadena de bloques indicó que había perdido todo hacia mediados de 2013.',
    aftermath:
      'Un tribunal de Tokio pasó la quiebra a rehabilitación civil en 2018. En 2019 su director fue declarado culpable de manipular datos y absuelto de malversación; quién robó los bitcoin sigue sin condena.',
  },
  affected: {
    tokyo: 'Japón · Tokio, sede de Mt. Gox y de su proceso',
    world: 'Todo el mundo · unos 24.000 acreedores',
  },
  stats: {
    lost: {
      value: '{{n, number}}',
      label: 'bitcoin desaparecidos (Fortune)',
    },
    found: {
      value: '{{n, number}}',
      label: 'bitcoin hallados después',
    },
    creditors: {
      value: '~{{n, number}}',
      label: 'acreedores (Cointelegraph)',
    },
    years: {
      value: '{{n, number}}',
      label: 'años del hallazgo de 200.000 bitcoin a la sentencia',
    },
  },
  sources: {
    fortune: 'Fortune — El hackeo de Mt. Gox (19 de abril de 2018)',
    fortune2: 'Fortune — Mt. Gox pasa a rehabilitación civil (22 de junio de 2018)',
    nbc: 'NBC News (Reuters) — Un tribunal japonés condena al fundador de Mt. Gox a 2,5 años en suspenso (15 de marzo de 2019)',
    itpro: 'ITPro — El jefe de Mt. Gox, culpable de manipular datos (15 de marzo de 2019)',
    cointelegraph:
      'Cointelegraph — Un veredicto, acreedores impacientes y un movimiento que resurge (2 de abril de 2019)',
  },
};

import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    pipeline:
      'Colonial Pipeline opera uno de los mayores oleoductos de combustible de Estados Unidos, con más de 5.500 millas entre el Golfo de México y el este del país. Según la prensa, abastece a cerca del 45 % del combustible de la costa este.',
    attack:
      'El 7 de mayo de 2021 un ransomware llamado DarkSide cifró sistemas informáticos de la empresa. Según el director ejecutivo, los atacantes entraron por una antigua cuenta de acceso remoto sin segundo factor. La empresa paró el oleoducto por prevención.',
    aftermath:
      'El servicio se reanudó el 12 de mayo y hubo desabastecimiento en varios estados. La empresa pagó unos 75 bitcoin; el Departamento de Justicia recuperó 63,7 el 7 de junio. La TSA impuso obligaciones de notificación a los oleoductos.',
  },
  affected: {
    georgia: 'Estados Unidos · Colonial Pipeline (Alpharetta)',
    eastcoast: 'Costa este de EE. UU. · gasolineras y aeropuertos',
  },
  stats: {
    miles: { value: '~{{n, number}}', label: 'millas de oleoducto (prensa)' },
    days: { value: '{{n, number}}', label: 'días hasta reanudar el servicio' },
    btc: { value: '~{{n, number}}', label: 'bitcoin pagados (unos 4,4 millones de dólares)' },
    recovered: { value: '{{n, number}}', label: 'bitcoin recuperados por el DOJ' },
  },
  sources: {
    cisa: 'CISA — Aviso AA21-131A: el ransomware DarkSide (2021)',
    vpn: 'Dark Reading — El director ejecutivo de Colonial: el ataque empezó por una VPN antigua (2021)',
    ransom: 'Axios — Colonial pagó 4,4 millones de dólares al grupo de ransomware (2021)',
    doj: 'Departamento de Justicia de EE. UU. — Incautación de 2,3 millones de dólares en criptomonedas (7 de junio de 2021)',
    tsa: 'S&P Global — Los oleoductos deberán notificar ciberataques, ordena la TSA (2021)',
    explained: 'TechTarget — El ataque a Colonial Pipeline, explicado',
    restart: 'NBC News — Colonial anuncia que reanuda el servicio (2021)',
  },
};

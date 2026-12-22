import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 27 de abril de 2007, tras el traslado de un monumento soviético en Tallin, empezó una campaña de denegación de servicio contra Estonia que duró entre tres y cuatro semanas.',
    outbreak:
      'Cayeron las webs del primer ministro y del parlamento, ministerios, bancos, operadoras y medios. Los mayores picos fueron de 90 Mbit/s durante hasta 10 horas, según ASERT; el ministro de Defensa habló de casi un millón de ordenadores.',
    aftermath:
      'Estonia bloqueó el tráfico exterior para defenderse. La atribución sigue discutida: Rusia lo niega y la investigación no halló vínculo con el Kremlin. Las fuentes leídas no recogen condenas por los ataques.',
  },
  affected: {
    tallinn: 'Estonia · Tallin, instituciones y bancos',
    moscow: 'Rusia · de donde se publicaron direcciones; lo niega el Gobierno',
    world: 'Todo el mundo · ordenadores usados sin saberlo',
  },
  stats: {
    days: {
      value: '{{n, number}}',
      label: 'días de ataques, con intensidad variable (ERR)',
    },
    mbps: {
      value: '{{n, number}}',
      label: 'Mbit/s en los mayores picos (ASERT)',
    },
    hours: {
      value: '≤{{n, number}}',
      label: 'horas de duración de cada gran ataque',
    },
    machines: {
      value: '~{{n, number}}',
      label: 'ordenadores controlados, según el ministro de Defensa',
    },
  },
  sources: {
    ccdcoe: 'CCDCOE — Ciberataques contra Estonia (2007), Cyber Law Toolkit',
    cable:
      'Computerworld — Estonia culpó a Rusia, según un cable filtrado (9 de diciembre de 2010)',
    trials:
      'Computerworld — Con el inicio de los juicios, otro ciberataque en Estonia (16 de enero de 2008)',
    err: 'ERR News — Estonia sufre ciberataques extensos tras retirar los tanques (2022)',
  },
};

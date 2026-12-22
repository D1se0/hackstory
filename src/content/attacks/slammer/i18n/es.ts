import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'El 25 de enero de 2003, poco antes de las 05:30 UTC, un gusano de 376 bytes empezó a lanzar un único paquete contra direcciones al azar. Aprovechaba un fallo de SQL Server corregido seis meses antes.',
    outbreak:
      'Según CAIDA, el número de infectados se duplicaba cada 8,5 segundos y en 10 minutos alcanzó a más del 90 % de los servidores vulnerables, al menos 75.000. No tenía carga destructiva: el daño fue la saturación de las redes.',
    aftermath:
      'InfoWorld cita fallos en los cajeros de Bank of America y vuelos cancelados por Continental. En 2010, el SANS aún detectaba unos 200 equipos infectados al día.',
  },
  affected: {
    seoul: 'Corea del Sur · 11,82 % de las víctimas observadas por CAIDA',
    charlotte: 'Estados Unidos · cajeros de Bank of America, según InfoWorld',
    houston: 'Estados Unidos · Continental Airlines canceló vuelos, según InfoWorld',
    world: 'Todo el mundo · servidores SQL sin parchear',
  },
  stats: {
    seconds: {
      value: '{{n, number}} s',
      label: 'en duplicarse el número de infectados (CAIDA)',
    },
    minutes: {
      value: '{{n, number}} min',
      label: 'para infectar a más del 90 % de los servidores vulnerables',
    },
    hosts: {
      value: '≥{{n, number}}',
      label: 'equipos infectados, como mínimo (CAIDA)',
    },
    bytes: {
      value: '{{n, number}}',
      label: 'bytes: lo que medía el gusano',
    },
  },
  sources: {
    caida: 'CAIDA — La propagación del gusano Sapphire/Slammer (informe técnico, enero de 2003)',
    ms02039:
      'Microsoft — Boletín de seguridad MS02-039 (24 de julio de 2002; actualizado el 31 de enero de 2003)',
    infoworld: 'InfoWorld — El fantasma de Slammer (21 de octubre de 2010)',
  },
};

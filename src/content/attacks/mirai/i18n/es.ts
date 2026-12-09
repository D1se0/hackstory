import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    iot: 'En 2016 había cientos de miles de cámaras, grabadores de vídeo y routers conectados a internet con la contraseña de fábrica. Un programa llamado Mirai los recorría buscando los que seguían así y los convertía en una botnet: una red de aparatos infectados que obedecen órdenes.',
    attacks:
      'En septiembre de 2016 usó esa red para atacar la web del periodista Brian Krebs y al proveedor francés OVH, con ataques de cientos de gigabits por segundo. Al publicarse su código, aparecieron otras botnets. El 21 de octubre, un ataque contra el proveedor de DNS Dyn dejó sin conexión durante horas a webs como Twitter, Netflix o PayPal.',
    aftermath:
      'Tres personas admitieron haber creado y gestionado Mirai y fueron condenados en 2018 a libertad condicional y a colaborar con el FBI. Quién atacó a Dyn el 21 de octubre no consta en las fuentes consultadas.',
  },
  affected: {
    usa: 'Estados Unidos · Dyn (Nuevo Hampshire)',
    france: 'Francia · OVH',
    liberia: 'Liberia · Lonestar Cell',
    brazil: 'Brasil · muchos aparatos infectados',
    colombia: 'Colombia · muchos aparatos infectados',
    vietnam: 'Vietnam · muchos aparatos infectados',
  },
  stats: {
    peak: { value: '{{n, number}}', label: 'infecciones en su pico (estudio de USENIX)' },
    krebs: { value: '+{{n, number}} Gbps', label: 'contra KrebsOnSecurity (CISA)' },
    ovh: { value: '+{{n, number}} Gbps', label: 'al menos, contra OVH (CISA)' },
    dyn: { value: '{{n, number}}', label: 'direcciones atacantes contra Dyn (estudio de USENIX)' },
  },
  sources: {
    cisa: 'CISA — Mayor amenaza de DDoS de Mirai y otras botnets (2016)',
    usenix: 'USENIX Security 2017 — Understanding the Mirai Botnet',
    dyn: 'Computerworld — Dyn confirma que Mirai fue la fuente principal (2016)',
    monitor:
      'Christian Science Monitor — Cómo el ataque dejó sin Netflix, Twitter y Spotify (2016)',
    sei: 'Carnegie Mellon (SEI) — El ataque a Dyn: quién participó y a quién afectó',
    sentence: 'SC Media — Los creadores de Mirai, a libertad condicional (2018)',
  },
};

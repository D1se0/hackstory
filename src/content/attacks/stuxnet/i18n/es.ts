import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    target:
      'Irán enriquecía uranio en Natanz con miles de centrifugadoras: máquinas que giran a enorme velocidad y las controlan autómatas industriales. Esa red no estaba pensada para conectarse a internet.',
    worm: 'Stuxnet era un gusano para Windows que viajaba en memorias USB y por redes locales, usando cuatro fallos desconocidos hasta entonces. En la mayoría de los equipos no saboteaba nada: buscaba una instalación industrial muy concreta y, al encontrarla, alteraba el funcionamiento de las máquinas.',
    discovery:
      'En junio de 2010 la empresa bielorrusa VirusBlokAda dio la alarma. El análisis posterior reveló la primera arma informática conocida hecha para causar daño físico. Según el New York Times, fue obra de Estados Unidos e Israel; ninguno lo ha reconocido oficialmente.',
  },
  affected: {
    iran: 'Irán · cerca del 60 % de los equipos infectados',
    indonesia: 'Indonesia · alrededor del 18 %',
    india: 'India · alrededor del 10 %',
    azerbaijan: 'Azerbaiyán · alrededor del 3 %',
    pakistan: 'Pakistán · alrededor del 1 %',
    malaysia: 'Malasia · alrededor del 1 %',
  },
  stats: {
    zerodays: { value: '{{n}}', label: 'vulnerabilidades desconocidas (día cero) aprovechadas' },
    hosts: { value: '~{{n}}', label: 'equipos infectados a finales de septiembre de 2010' },
    iran: { value: '~{{n}} %', label: 'de esos equipos estaban en Irán' },
    centrifuges: { value: '~{{n}}', label: 'centrifugadoras sustituidas (estimación del ISIS)' },
  },
  sources: {
    symantec: 'Symantec — W32.Stuxnet Dossier, versión 1.4 (2011)',
    langner: 'Ralph Langner — To Kill a Centrifuge (2013)',
    isis: 'Institute for Science and International Security — ¿Destruyó Stuxnet 1.000 centrifugadoras?',
    microsoft: 'Microsoft — Boletín de seguridad MS10-046',
    cisa: 'CISA — Aviso principal sobre Stuxnet (ICSA-10-272-01)',
    olympic: 'Wikipedia — Operación Olympic Games (resume la investigación del New York Times)',
    securityweek:
      'SecurityWeek — La investigación de De Volkskrant sobre un agente neerlandés (2024)',
    nist: 'NIST SP 800-82 — Seguridad de la tecnología operativa',
  },
};

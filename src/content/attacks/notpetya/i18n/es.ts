import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    supply:
      'M.E.Doc era un programa de contabilidad e impuestos muy usado en Ucrania. Los atacantes entraron en la empresa que lo desarrollaba y escondieron una puerta trasera en sus actualizaciones. El 27 de junio de 2017, por esa vía llegó NotPetya.',
    wiper:
      'Una vez dentro, saltaba de equipo en equipo robando contraseñas y aprovechando EternalBlue. Mostraba una nota de rescate, pero no había forma de recuperar los datos: era un programa de destrucción disfrazado de ransomware.',
    aftermath:
      'Paralizó a empresas de todo el mundo, como la naviera Maersk o la farmacéutica Merck. Estados Unidos y el Reino Unido lo atribuyeron al ejército ruso; Rusia lo niega. Una evaluación de la Casa Blanca cifró los daños en más de 10.000 millones de dólares.',
  },
  affected: {
    ukraine: 'Ucrania · bancos, aeropuerto e instituciones',
    denmark: 'Dinamarca · Maersk',
    usa: 'Estados Unidos · Merck, Mondelēz',
    netherlands: 'Países Bajos · TNT Express (FedEx)',
    russia: 'Rusia · Rosneft',
  },
  stats: {
    countries: { value: '+{{n}}', label: 'países afectados además de Ucrania (Microsoft)' },
    machines: { value: '+{{n}}', label: 'equipos afectados en Ucrania el primer día' },
    damage: {
      value: '+{{n}} M$',
      label: 'millones de dólares en daños (evaluación de la Casa Blanca)',
    },
    maersk: { value: '{{n}}', label: 'ordenadores que Maersk tuvo que reinstalar' },
  },
  sources: {
    cisa: 'CISA — Alerta sobre el ransomware Petya',
    microsoft: 'Microsoft — Nuevo ransomware, viejas técnicas (27 de junio de 2017)',
    talos: 'Cisco Talos — La variante «Nyetya»',
    medoc: 'Cisco Talos — La conexión con M.E.Doc',
    eset: 'ESET — La puerta trasera de TeleBots en M.E.Doc',
    sipa: 'Universidad de Columbia (SIPA) — Estudio del caso NotPetya y Maersk',
    chernobyl: 'Reuters (vía The Star) — Controles de radiación a mano en Chernóbil',
    whitehouse: 'Casa Blanca — Comunicado de atribución (2018)',
    uk: 'Gobierno del Reino Unido — Condena a Rusia por NotPetya (2018)',
    kremlin: 'TASS — El Kremlin rechaza las acusaciones (2018)',
    lawfare: 'Lawfare — Resumen de los cargos contra seis oficiales del GRU (2020)',
    merck: 'Insurance Journal — Merck y la exclusión de guerra de sus seguros (2023)',
  },
};

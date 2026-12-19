import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    trust:
      'SolarWinds fabrica Orion, un programa que supervisa redes y que utilizan empresas y organismos públicos. Como ocurre con cualquier proveedor, sus actualizaciones se instalan por confianza.',
    attack:
      'Un intruso accedió al entorno donde SolarWinds compilaba el programa y, entre marzo y junio de 2020, hizo que varias versiones salieran modificadas. Hasta 18.000 clientes pudieron descargarlas, aunque la empresa estima que menos de 100 fueron comprometidos.',
    aftermath:
      'FireEye destapó el caso el 8 de diciembre de 2020. La Casa Blanca habló después de unas cien empresas y nueve agencias federales. EE. UU. atribuye el ataque al SVR ruso; Rusia lo niega.',
  },
  affected: {
    usa: 'Estados Unidos · SolarWinds (Austin)',
    world: 'Mundo · clientes de Orion',
  },
  stats: {
    downloads: {
      value: '{{n, number}}',
      label: 'descargas posibles de la actualización (SolarWinds)',
    },
    hacked: { value: '<{{n, number}}', label: 'clientes comprometidos, según SolarWinds' },
    agencies: {
      value: '{{n, number}}',
      label: 'agencias federales comprometidas (Casa Blanca, prensa)',
    },
    months: {
      value: '{{n, number}}+',
      label: 'meses de acceso previos a la prueba de octubre de 2019',
    },
  },
  sources: {
    solarwinds: 'SolarWinds — Una actualización de la investigación del ciberataque (mayo de 2021)',
    cisa: 'CISA — Directiva de emergencia 21-01: mitigar el compromiso de Orion',
    sunburst: 'CISA — Informe de análisis de malware sobre SUNBURST (2021)',
    sunspot: 'CrowdStrike — SUNSPOT: un implante en el proceso de compilación (enero de 2021)',
    ucg: 'FBI, CISA y ODNI — Comunicado conjunto (16 de diciembre de 2020)',
    microsoft:
      'Microsoft — Cómo ayudamos a los clientes frente al ataque (13 de diciembre de 2020)',
    briefing: 'TechTarget — La Casa Blanca: 100 empresas afectadas por el ataque (febrero de 2021)',
    fireeye: 'FireEye — Formulario 8-K a la SEC (8 de diciembre de 2020)',
  },
};

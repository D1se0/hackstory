import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  sources: {
    cisa: 'CISA — Indicadores asociados a WannaCry (12-V-2017)',
    microsoft: 'Microsoft — Boletín MS17-010 (marzo de 2017)',
    nao: 'NAO — Investigación del ciberataque WannaCry y el NHS (27-X-2017)',
    talos: 'Cisco Talos — «Say Hello to WannaCry» (12-V-2017)',
    sophos: 'SecureWorks CTU — Análisis del ransomware WCry (alojado por Sophos)',
    whitehouse: 'Casa Blanca — Rueda de prensa sobre la atribución a Corea del Norte (19-XII-2017)',
    checkpoint: 'Check Point Research — Las herramientas filtradas de la NSA',
    malwaretech:
      'MalwareTech — Cómo detener un ciberataque global por accidente (no se pudo leer en esta revisión)',
    doj: 'Departamento de Justicia de EE. UU. — Cargos contra Park Jin Hyok (página no legible en esta revisión)',
  },
};

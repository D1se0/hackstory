import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'En mayo de 2000 un gusano llamado ILOVEYOU empezó a llegar por correo electrónico con el asunto «ILOVEYOU» y un archivo adjunto que parecía un texto. Al abrirlo, se enviaba a todos los contactos del usuario.',
    outbreak:
      'El 4 de mayo CERT/CC ya contaba más de 300.000 sistemas afectados y el GAO, más de 420.000 equipos conectados a internet. Alcanzó a la mayoría de las agencias federales de Estados Unidos y obligó a apagar el correo.',
    aftermath:
      'Las estimaciones de daños van de 100 millones a más de 10.000 millones de dólares, sin cifra fiable. Un estudiante de Manila fue el principal sospechoso, pero la justicia filipina retiró los cargos el 21 de agosto de 2000.',
  },
  affected: {
    manila: 'Filipinas · Manila, donde se investigó el origen',
    washington: 'Estados Unidos · agencias federales',
    world: 'Todo el mundo · empresas, hogares y organismos públicos',
  },
  stats: {
    hosts: { value: '>{{n, number}}', label: 'equipos conectados a internet (GAO, 4 de mayo)' },
    reports: { value: '>{{n, number}}', label: 'informes directos a CERT/CC el primer día' },
    agencies: { value: '≥{{n, number}}', label: 'agencias federales, según informes (GAO)' },
    messages: {
      value: '{{n, number}}',
      label: 'mensajes recibidos por un solo organismo (hasta el 10 de mayo)',
    },
  },
  sources: {
    cert: 'CERT/CC — Aviso CA-2000-04: el gusano Love Letter (4 de mayo de 2000, copia en Attrition)',
    gao181:
      'GAO — «ILOVEYOU» y la protección de infraestructuras críticas (Senado, 18 de mayo de 2000)',
    gao171:
      'GAO — «ILOVEYOU» subraya la necesidad de seguridad de la información (Cámara, 10 de mayo de 2000)',
    cbs: 'CBS News / AP — El sospechoso del Love Bug, libre de cargos (21 de agosto de 2000)',
    computerworld:
      'Computerworld — Se retiran los cargos por el virus Love Bug (21 de agosto de 2000)',
  },
};

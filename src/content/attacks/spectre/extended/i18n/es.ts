import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  sources: {
    cert: 'CERT/CC — VU#584653: los procesadores filtran datos mediante ejecución especulativa (2018)',
    projectzero:
      'Google Project Zero — Lectura de memoria privilegiada con un canal lateral (3 de enero de 2018)',
    spectre: 'Spectre Attack — Sitio de los descubridores (2018)',
    meltdown: 'Meltdown Attack — Sitio de los descubridores (2018)',
    malwarebytes:
      'Malwarebytes — Meltdown y Spectre: persisten los problemas con los parches (11 de enero de 2018)',
    kernel: 'Núcleo de Linux — Documentación sobre Spectre (versión actual)',
  },
};

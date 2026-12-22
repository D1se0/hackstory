import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  sources: {
    cert: 'CERT/CC — VU#584653: CPU hardware vulnerable to side-channel attacks (2018)',
    projectzero:
      'Google Project Zero — Reading privileged memory with a side-channel (3 January 2018)',
    spectre: 'Spectre Attack — The discoverers’ site (2018)',
    meltdown: 'Meltdown Attack — The discoverers’ site (2018)',
    malwarebytes:
      'Malwarebytes — Meltdown and Spectre fallout: patching problems persist (11 January 2018)',
    kernel: 'Linux kernel — Spectre documentation (current version)',
  },
};

import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 3 January 2018, Meltdown and Spectre were made public: processor design flaws tied to speculative execution. Project Zero had warned Intel, AMD and ARM on 1 June 2017.',
    outbreak:
      'Meltdown affected almost every recent Intel processor and some ARM; Spectre, almost every system. Teams at Google, Graz University, Cyberus and Rambus found them independently. Whether they were abused is unknown.',
    aftermath:
      'Patches came in layers (system, microcode and browser), with a performance cost and some problems; the deep fix calls for redesigning hardware. Current Linux documentation warns there is no guarantee of covering every vector.',
  },
  affected: {
    graz: 'Austria · Graz University of Technology, one of the discovering teams',
    california: 'USA · Google Project Zero and much of the processor industry',
  },
  stats: {
    variants: {
      value: '{{n, number}}',
      label: 'main variants (CERT)',
    },
    teams: {
      value: '≥{{n, number}}',
      label: 'teams that found it independently',
    },
    months: {
      value: '~{{n, number}}',
      label: 'months between warning and disclosure',
    },
    cpu: {
      value: '10–{{n, number}}%',
      label: 'more CPU on one company’s servers (not a benchmark)',
    },
  },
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

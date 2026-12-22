import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'In June and August 2017, the safety system of a Middle East plant halted the facility. The investigation found a program designed to interact with Triconex safety controllers, called Triton, Trisis or HatMan.',
    outbreak:
      'According to the sources, an attacker error triggered the protection and gave them away; their long-term goal may have been to cause physical damage (moderate confidence). The press speaks of a petrochemical plant in Saudi Arabia; no source names the company.',
    aftermath:
      'In 2018, FireEye linked a Moscow scientific institute, without conclusive proof. In 2022, the US charged an employee of the institute; it is a charge, without trial.',
  },
  affected: {
    gulf: 'Middle East · unnamed plant; the press speaks of Saudi Arabia',
  },
  stats: {
    months: {
      value: '{{n, number}}',
      label: 'shutdowns in 2017 (June and August)',
    },
    since: {
      value: '{{n}}',
      label: 'year since which, per MIT, they were in the corporate network',
    },
    second: {
      value: '{{n, number}}',
      label: 'known facilities affected (the second, unnamed)',
    },
    rewards: {
      value: '${{n, number}}M',
      label: 'US reward offered (CISA, 2022)',
    },
  },
  sources: {
    mandiant:
      'Google Cloud/Mandiant — Attackers deploy new ICS attack framework TRITON (14 December 2017)',
    mit: 'MIT Technology Review — Triton malware and critical infrastructure (5 March 2019)',
    canada:
      'Canadian Centre for Cyber Security — Alert AL17-015 on malcode affecting Triconex (21 December 2017)',
    cso: 'CSO — Group behind Triton industrial sabotage malware made more victims (10 April 2019)',
    cisa: 'CISA — Advisory AA22-083A on indicted Russian actors targeting the energy sector (24 March 2022)',
  },
};

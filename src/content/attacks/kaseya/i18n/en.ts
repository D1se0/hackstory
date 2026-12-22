import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 2 July 2021, before the US Fourth of July holiday weekend, a vulnerability in Kaseya VSA’s on-premises software made it possible to reach managed service providers and, through them, their customers.',
    outbreak:
      'Kaseya said fewer than 60 direct customers and fewer than 1,500 downstream businesses were affected; other sources say more. The criminals demanded $70 million for a key for all victims.',
    aftermath:
      'Kaseya shut down its servers and released a patch on 11 July; by month’s end it obtained a key from a third party without saying whether it paid. REvil vanished and in November the US charged two people; these are charges, without trial in the sources read.',
  },
  affected: {
    miami: 'USA · Kaseya, based in Florida, and many of its customers',
    world: 'Several countries · hundreds or thousands of businesses, depending on the source',
  },
  stats: {
    direct: {
      value: '<{{n, number}}',
      label: 'direct customers compromised (Kaseya)',
    },
    downstream: {
      value: '<{{n, number}}',
      label: 'downstream businesses affected (Kaseya)',
    },
    ransom: {
      value: '${{n, number}}M',
      label: 'demanded for a key for all victims',
    },
    days: {
      value: '{{n, number}}',
      label: 'days from the attack to restoration and patch',
    },
  },
  sources: {
    cisa1: 'CISA — Kaseya VSA supply-chain ransomware attack (2 July 2021)',
    cisa2: 'CISA — Guidance for affected MSPs and their customers (12 July 2021)',
    rapid7:
      'Rapid7 — Managed service providers used in coordinated mass ransomware attack (13 July 2021)',
    cyberscoop: 'CyberScoop — Kaseya, ransomware, Russia and REvil (22 July 2021)',
    itpro: 'ITPro — Kaseya obtains master decryptor from third party (23 July 2021)',
    techcrunch: 'TechCrunch — US charges Kaseya hacker and seizes $6M from REvil (8 November 2021)',
  },
};

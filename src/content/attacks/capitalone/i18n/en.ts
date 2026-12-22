import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'In July 2019, Capital One announced that someone had accessed data on about 100 million card customers and applicants in the US and about 6 million in Canada, after moving systems to the cloud.',
    outbreak:
      'Per Banking Dive, access came through a misconfigured firewall; the accused, a former AWS employee, was arrested in July 2019. The data included about 140,000 Social Security numbers and about 80,000 bank account numbers.',
    aftermath:
      'In 2020, the regulator fined the bank $80 million for its risk management. In 2022, per Banking Dive, a jury found the accused guilty; the bank agreed to pay $190 million in a class action, denying liability.',
  },
  affected: {
    usa: 'USA · Capital One’s base, about 100 million affected',
    canada: 'Canada · about 6 million affected',
  },
  stats: {
    people: {
      value: '~{{n, number}} M',
      label: 'people affected (CyberScoop)',
    },
    ssn: {
      value: '~{{n, number}}',
      label: 'Social Security numbers (AP)',
    },
    fine: {
      value: '${{n, number}}M',
      label: 'regulator’s penalty (2020)',
    },
    class: {
      value: '${{n, number}}M',
      label: 'class action settlement (Banking Dive)',
    },
  },
  sources: {
    cbs: 'CBS News — Capital One to pay $80 million fine for 2019 hack (6 August 2020)',
    ap: 'Fortune (AP) — Capital One fined $80 million over data breach (7 August 2020)',
    cyberscoop: 'CyberScoop — Capital One breach penalty from the OCC (6 August 2020)',
    bankingdive: 'Banking Dive — OCC terminates Capital One consent order (19 September 2022)',
    cfo: 'CFO — Capital One fined $80 million over 2019 hack (7 August 2020)',
  },
};

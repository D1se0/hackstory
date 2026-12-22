import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'In August 2016, Citizen Lab analysed link-bearing text messages received by human rights defender Ahmed Mansoor and found a chain of three unknown iPhone flaws tied to NSO Group’s Pegasus spyware.',
    outbreak:
      'Apple fixed them in about ten days with iOS 9.3.5. Citizen Lab pointed to the UAE government as the likely operator, without certainty. NSO says it sells only to governments to investigate crime.',
    aftermath:
      'In 2024 a judge held NSO liable for violating hacking laws by targeting WhatsApp users; in 2025 a jury set damages of more than $167 million, per Amnesty. NSO is considering an appeal.',
  },
  affected: {
    abudhabi: 'United Arab Emirates · human rights defender Ahmed Mansoor',
    toronto: 'Canada · Citizen Lab, which analysed the case',
    cupertino: 'USA · Apple and the California courts',
  },
  stats: {
    flaws: {
      value: '{{n, number}}',
      label: 'unknown flaws chained (Citizen Lab)',
    },
    days: {
      value: '~{{n, number}}',
      label: 'days Apple took to fix them',
    },
    users: {
      value: '>{{n, number}}',
      label: 'users in the WhatsApp suit',
    },
    years: {
      value: '~{{n, number}}',
      label: 'years from detection to verdict',
    },
  },
  sources: {
    citizenlab: 'Citizen Lab — The Million Dollar Dissident (24 August 2016)',
    tc2016: 'TechCrunch — Apple zero-days mark a new era of mobile hacking (25 August 2016)',
    tc2024: 'TechCrunch — WhatsApp scores historic victory against NSO Group (23 December 2024)',
    amnesty: 'Amnesty International — Ruling against NSO Group in WhatsApp case (May 2025)',
    meta: 'Meta — Winning the fight against spyware merchant NSO (6 May 2025)',
  },
};

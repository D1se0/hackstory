import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'On 24 November 2014, Sony Pictures saw its computers disabled and its network disconnected. A group calling itself “Guardians of Peace” claimed the attack.',
    outbreak:
      'Salaries, employee data, emails and unreleased films leaked. After threats against cinemas, Sony pulled “The Interview” on 17 December and later released it in some cinemas and online.',
    aftermath:
      'On 19 December the FBI concluded the North Korean government was responsible; North Korea denied it and some experts doubted. The US imposed sanctions and in 2018 charged a North Korean programmer, without trial.',
  },
  affected: {
    culver: 'United States · Sony Pictures, Culver City',
    korea: 'North Korea · attributed by the US; it denies it',
    world: 'United States · cinemas and employees affected',
  },
  stats: {
    days: {
      value: '{{n, number}}',
      label: 'days from the attack to the FBI attribution',
    },
    employees: {
      value: '>{{n, number}}',
      label: 'employees with salaries leaked (RTÉ)',
    },
    executives: {
      value: '{{n, number}}',
      label: 'top executives with salaries leaked',
    },
    years: {
      value: '~{{n, number}}',
      label: 'years to a formal charge against a person',
    },
  },
  sources: {
    techcrunch:
      'TechCrunch — The FBI blames North Korea for Sony hack (19 December 2014; quotes the FBI statement)',
    cbs: 'CBS News — FBI: North Korean government behind Sony Pictures hack (19 December 2014)',
    rte: 'RTÉ — Sony cyber attack: key events (18 December 2014)',
    cfr: 'CFR — Top five cyber policy developments of 2014: Sony and North Korea (7 January 2015)',
    treasury: 'US Treasury — Sanctions against the Government of the DPRK (2 January 2015)',
    pbs: 'PBS NewsHour (AP) — North Korean programmer charged in Sony hack, WannaCry attack (6 September 2018)',
  },
};

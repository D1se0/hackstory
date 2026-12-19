import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    trust:
      'SolarWinds makes Orion, a program that supervises networks and is used by companies and public bodies. As with any supplier, its updates are installed on trust.',
    attack:
      'An intruder reached the environment where SolarWinds built the program and, between March and June 2020, made several releases come out modified. Up to 18,000 customers could have downloaded them, though the company estimates fewer than 100 were compromised.',
    aftermath:
      'FireEye uncovered the case on 8 December 2020. The White House later spoke of about a hundred companies and nine federal agencies. The US attributes the attack to Russia’s SVR; Russia denies it.',
  },
  affected: {
    usa: 'United States · SolarWinds (Austin)',
    world: 'World · Orion customers',
  },
  stats: {
    downloads: { value: '{{n, number}}', label: 'possible downloads of the update (SolarWinds)' },
    hacked: { value: '<{{n, number}}', label: 'customers compromised, according to SolarWinds' },
    agencies: {
      value: '{{n, number}}',
      label: 'federal agencies compromised (White House, press)',
    },
    months: { value: '{{n, number}}+', label: 'months of access before the October 2019 test' },
  },
  sources: {
    solarwinds: 'SolarWinds — An investigative update of the cyberattack (May 2021)',
    cisa: 'CISA — Emergency Directive 21-01: mitigate SolarWinds Orion code compromise',
    sunburst: 'CISA — Malware analysis report on SUNBURST (2021)',
    sunspot: 'CrowdStrike — SUNSPOT: an implant in the build process (January 2021)',
    ucg: 'FBI, CISA and ODNI — Joint statement (16 December 2020)',
    microsoft: 'Microsoft — How we are helping customers against the attack (13 December 2020)',
    briefing: 'TechTarget — White House: 100 companies compromised in the attack (February 2021)',
    fireeye: 'FireEye — Form 8-K filed with the SEC (8 December 2020)',
  },
};

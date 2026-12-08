import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    supply:
      'M.E.Doc was a tax and accounting program widely used in Ukraine. Attackers broke into the company that made it and hid a backdoor in its updates. On 27 June 2017, NotPetya arrived that way.',
    wiper:
      'Once inside, it jumped from computer to computer by stealing passwords and using EternalBlue. It showed a ransom note, but there was no way to get the data back: it was destructive software dressed up as ransomware.',
    aftermath:
      'It paralysed companies around the world, such as shipping giant Maersk and drug maker Merck. The United States and the United Kingdom attributed it to the Russian military; Russia denies it. A White House assessment put the damage at more than 10 billion dollars.',
  },
  affected: {
    ukraine: 'Ukraine · banks, airport and institutions',
    denmark: 'Denmark · Maersk',
    usa: 'United States · Merck, Mondelēz',
    netherlands: 'Netherlands · TNT Express (FedEx)',
    russia: 'Russia · Rosneft',
  },
  stats: {
    countries: { value: '+{{n}}', label: 'countries hit besides Ukraine (Microsoft)' },
    machines: { value: '+{{n}}', label: 'computers hit in Ukraine on the first day' },
    damage: { value: '+${{n}}M', label: 'million dollars in damage (White House assessment)' },
    maersk: { value: '{{n}}', label: 'computers Maersk had to reinstall' },
  },
  sources: {
    cisa: 'CISA — Alert on the Petya ransomware',
    microsoft: 'Microsoft — New ransomware, old techniques (27 June 2017)',
    talos: 'Cisco Talos — The “Nyetya” variant',
    medoc: 'Cisco Talos — The MeDoc connection',
    eset: 'ESET — TeleBots’ backdoor in M.E.Doc',
    sipa: 'Columbia University (SIPA) — Case study on NotPetya and Maersk',
    chernobyl: 'Reuters (via The Star) — Manual radiation checks at Chernobyl',
    whitehouse: 'White House — Attribution statement (2018)',
    uk: 'UK Government — Russia condemned for NotPetya (2018)',
    kremlin: 'TASS — The Kremlin rejects the accusations (2018)',
    lawfare: 'Lawfare — Summary of the charges against six GRU officers (2020)',
    merck: 'Insurance Journal — Merck and the war exclusion in its insurance (2023)',
  },
};

import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    flaw: 'BlueKeep (CVE-2019-0708) is a flaw in the Windows Remote Desktop service that allowed running code without a password and without anyone clicking. It could be the basis for a worm, a program that jumps from computer to computer by itself, as happened with WannaCry.',
    warnings:
      'Microsoft released the fix on 14 May 2019, also for unsupported systems such as Windows XP. A researcher found about 950,000 exposed, vulnerable computers two weeks later, and the NSA issued an unusual advisory urging people to update.',
    aftermath:
      'The first mass attack observed came on 2 November 2019, almost six months later, and installed cryptocurrency miners. According to analyses, it did not spread on its own. Microsoft warned it could be used for something worse.',
  },
  affected: {
    usa: 'United States · Microsoft (Redmond)',
    world: 'World · computers with remote desktop exposed',
  },
  stats: {
    exposed: {
      value: '~{{n, number}}',
      label: 'vulnerable computers seen from the internet (Errata Security)',
    },
    days: { value: '{{n, number}}', label: 'days between the patch and the first mass attack' },
    crashes: {
      value: '{{n, number}}',
      label: 'daily service crashes after the public module (Microsoft)',
    },
    nla: { value: '{{n, number}}', label: 'computers with NLA, not checkable (Errata Security)' },
  },
  sources: {
    msrc: 'Microsoft — Prevent a worm by updating Remote Desktop Services (2019)',
    nsa: 'NSA — Advisory: patch Remote Desktop Services on legacy versions (2019)',
    graham: 'Errata Security — Almost one million vulnerable to BlueKeep (2019)',
    register: 'The Register — A million boxes still vulnerable two weeks on (2019)',
    attacks: 'Microsoft — The new CVE-2019-0708 RDP exploit attacks, explained (November 2019)',
    bleeping: 'BleepingComputer — BlueKeep exploited en masse (2019)',
  },
};

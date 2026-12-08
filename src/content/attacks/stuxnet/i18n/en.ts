import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    target:
      'Iran was enriching uranium at Natanz with thousands of centrifuges: machines spinning at enormous speed under the control of industrial controllers. That network was not meant to be connected to the internet.',
    worm: 'Stuxnet was a Windows worm that travelled on USB sticks and across local networks, using four flaws nobody knew about. On most computers it sabotaged nothing: it was looking for one very specific industrial installation and, once there, tampered with how the machines ran.',
    discovery:
      'In June 2010 the Belarusian firm VirusBlokAda raised the alarm. Later analysis revealed the first known cyber weapon built to cause physical damage. According to the New York Times it was the work of the United States and Israel; neither has officially acknowledged it.',
  },
  affected: {
    iran: 'Iran · close to 60% of infected computers',
    indonesia: 'Indonesia · around 18%',
    india: 'India · around 10%',
    azerbaijan: 'Azerbaijan · around 3%',
    pakistan: 'Pakistan · around 1%',
    malaysia: 'Malaysia · around 1%',
  },
  stats: {
    zerodays: { value: '{{n}}', label: 'previously unknown (zero-day) vulnerabilities used' },
    hosts: { value: '~{{n}}', label: 'computers infected by late September 2010' },
    iran: { value: '~{{n}}%', label: 'of those computers were in Iran' },
    centrifuges: { value: '~{{n}}', label: 'centrifuges replaced (ISIS estimate)' },
  },
  sources: {
    symantec: 'Symantec — W32.Stuxnet Dossier, version 1.4 (2011)',
    langner: 'Ralph Langner — To Kill a Centrifuge (2013)',
    isis: 'Institute for Science and International Security — Did Stuxnet take out 1,000 centrifuges?',
    microsoft: 'Microsoft — Security Bulletin MS10-046',
    cisa: 'CISA — Primary Stuxnet Advisory (ICSA-10-272-01)',
    olympic: 'Wikipedia — Operation Olympic Games (summarising the New York Times reporting)',
    securityweek: 'SecurityWeek — De Volkskrant’s investigation into a Dutch agent (2024)',
    nist: 'NIST SP 800-82 — Guide to Operational Technology Security',
  },
};

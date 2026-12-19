import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    pipeline:
      'Colonial Pipeline operates one of the largest fuel pipelines in the United States, with more than 5,500 miles between the Gulf of Mexico and the eastern part of the country. According to the press, it supplies about 45% of the East Coast’s fuel.',
    attack:
      'On 7 May 2021 a ransomware called DarkSide encrypted the company’s IT systems. According to the CEO, the attackers got in through an old remote-access account with no second factor. The company stopped the pipeline as a precaution.',
    aftermath:
      'Service resumed on 12 May and there were shortages in several states. The company paid about 75 bitcoin; the Department of Justice recovered 63.7 on 7 June. The TSA imposed reporting obligations on pipelines.',
  },
  affected: {
    georgia: 'United States · Colonial Pipeline (Alpharetta)',
    eastcoast: 'US East Coast · gas stations and airports',
  },
  stats: {
    miles: { value: '~{{n, number}}', label: 'miles of pipeline (press)' },
    days: { value: '{{n, number}}', label: 'days until service resumed' },
    btc: { value: '~{{n, number}}', label: 'bitcoin paid (about 4.4 million dollars)' },
    recovered: { value: '{{n, number}}', label: 'bitcoin recovered by the DOJ' },
  },
  sources: {
    cisa: 'CISA — Advisory AA21-131A: DarkSide ransomware (2021)',
    vpn: 'Dark Reading — Colonial CEO: the attack started via a legacy VPN (2021)',
    ransom: 'Axios — Colonial paid hackers 4.4 million dollars (2021)',
    doj: 'US Department of Justice — Seizure of 2.3 million dollars in cryptocurrency (7 June 2021)',
    tsa: 'S&P Global — Pipeline operators must report cyberattacks, TSA orders (2021)',
    explained: 'TechTarget — The Colonial Pipeline hack, explained',
    restart: 'NBC News — Colonial announces restart (2021)',
  },
};

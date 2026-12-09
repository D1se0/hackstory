import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    iot: 'In 2016 hundreds of thousands of cameras, video recorders and routers were online with their factory password. A program called Mirai swept the internet for the ones still set that way and turned them into a botnet: a network of infected devices that obey orders.',
    attacks:
      'In September 2016 it used that network to attack the website of journalist Brian Krebs and French provider OVH, with attacks of hundreds of gigabits per second. Once its code was published, other botnets appeared. On 21 October, an attack on DNS provider Dyn knocked sites such as Twitter, Netflix and PayPal offline for hours.',
    aftermath:
      'Three people admitted creating and running Mirai and were sentenced in 2018 to probation and cooperating with the FBI. Who attacked Dyn on 21 October is not stated in the sources consulted.',
  },
  affected: {
    usa: 'United States · Dyn (New Hampshire)',
    france: 'France · OVH',
    liberia: 'Liberia · Lonestar Cell',
    brazil: 'Brazil · many infected devices',
    colombia: 'Colombia · many infected devices',
    vietnam: 'Vietnam · many infected devices',
  },
  stats: {
    peak: { value: '{{n, number}}', label: 'infections at its peak (USENIX study)' },
    krebs: { value: '+{{n, number}} Gbps', label: 'against KrebsOnSecurity (CISA)' },
    ovh: { value: '+{{n, number}} Gbps', label: 'at least, against OVH (CISA)' },
    dyn: { value: '{{n, number}}', label: 'attacking addresses against Dyn (USENIX study)' },
  },
  sources: {
    cisa: 'CISA — Heightened DDoS Threat Posed by Mirai and Other Botnets (2016)',
    usenix: 'USENIX Security 2017 — Understanding the Mirai Botnet',
    dyn: 'Computerworld — Dyn says Mirai was the primary source (2016)',
    monitor:
      'Christian Science Monitor — How the attack shut down Netflix, Twitter and Spotify (2016)',
    sei: 'Carnegie Mellon (SEI) — The Dyn Attack: Who Participated? Who Was Impacted?',
    sentence: 'SC Media — Mirai creators sentenced to probation (2018)',
  },
};

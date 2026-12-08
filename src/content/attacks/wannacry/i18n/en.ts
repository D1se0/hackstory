import { filmEn } from './film.en';
import type { es } from './es';

export const en: typeof es = {
  ...filmEn,
  history: {
    flaw: 'In March 2017 Microsoft fixed a serious flaw in SMBv1, the protocol Windows uses to share files over a network (bulletin MS17-010). A month later a group calling itself The Shadow Brokers leaked EternalBlue, a tool that exploited it and which, as widely reported, came from the NSA.',
    outbreak:
      'On 12 May, WannaCry combined EternalBlue with ransomware that behaved like a worm: it encrypted files, demanded a bitcoin ransom and jumped on its own to other unpatched computers, with no click required.',
    killswitch:
      'That same day, the researcher known as MalwareTech (Marcus Hutchins) registered a domain the malware was looking up. Once the domain answered, new copies stopped. It slowed the spread but did not recover files already encrypted. In December 2017 the United States and several allies attributed the attack to North Korea, which has denied it.',
  },
  affected: {
    uk: 'United Kingdom · NHS hospitals',
    spain: 'Spain · Telefónica',
    france: 'France · Renault',
    germany: 'Germany · Deutsche Bahn',
    russia: 'Russia · Interior Ministry',
    china: 'China · universities',
    japan: 'Japan · Hitachi',
    usa: 'United States · FedEx',
  },
  stats: {
    computers: { value: '{{n}}+', label: 'computers affected (estimates reach 300,000)' },
    countries: { value: '~{{n}}', label: 'countries' },
    appointments: { value: '{{n}}+', label: 'NHS appointments cancelled (estimate)' },
    patch: { value: '{{n}} days', label: 'the patch had been available when it broke out' },
  },
  sources: {
    cisa: 'CISA — Indicators associated with WannaCry ransomware',
    microsoft: 'Microsoft — Security Bulletin MS17-010',
    europol: 'Europol — The WannaCry cyber attack',
    fortune: 'Fortune — WannaCry’s global reach and victims',
    nao: 'National Audit Office — WannaCry and the NHS',
    malwaretech: 'MalwareTech — How to accidentally stop a global cyber attack',
    whitehouse: 'White House — Press briefing on attribution (2017)',
    checkpoint: 'Check Point — Tools leaked by The Shadow Brokers',
    talos: 'Cisco Talos — WannaCry analysis',
    sophos: 'Sophos — WCry ransomware analysis',
    cso: 'CSO — Why paying the WannaCry ransom will probably get you nothing',
    certeu: 'CERT-EU — Security advisory 2017-012',
    doj: 'US Department of Justice — 2018 charges',
  },
};

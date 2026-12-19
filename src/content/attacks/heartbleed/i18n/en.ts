import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    library:
      'OpenSSL is a free-software library that encrypts the connections of millions of websites, mail servers and devices. Almost nobody knew it, but almost everyone depended on it.',
    flaw: 'Heartbleed (CVE-2014-0160) lay in OpenSSL’s heartbeat feature: it allowed reading up to 64 KB of server memory on each request, with no password and no trace. It was present from March 2012 until April 2014.',
    aftermath:
      'It was discovered independently at Google and at Codenomicon (Finland). There was confirmed harm, such as at the Canadian tax agency, and disputed cases. The flaw put the spotlight on funding essential open projects.',
  },
  affected: {
    finland: 'Finland · Codenomicon (Oulu)',
    world: 'World · servers running vulnerable OpenSSL',
  },
  stats: {
    sites: { value: '~{{n, number}}', label: 'certificates on vulnerable sites (Netcraft)' },
    kb: { value: '{{n, number}} KB', label: 'of memory per request, at most' },
    sins: { value: '~{{n, number}}', label: 'social insurance numbers stolen (Canada)' },
    patients: { value: '{{n, number}}', label: 'patients with stolen data (vector disputed)' },
  },
  sources: {
    site: 'Codenomicon — The Heartbleed bug (heartbleed.com)',
    advisory: 'OpenSSL — Security advisory: TLS heartbeat read overrun (7 April 2014)',
    cisa: 'CISA — Alert TA14-098A: OpenSSL Heartbleed vulnerability (2014)',
    netcraft: 'Netcraft — Half a million widely trusted websites vulnerable (2014)',
    register: 'The Register — The author of the Heartbleed code (2014)',
    cra: 'SecurityWeek — Canada police nab young man over data theft (2014)',
    chs: 'CBC — Heartbleed and the Community Health Systems data theft (2014)',
    funding: 'Dark Reading — After Heartbleed, tech giants fund open source security (2014)',
  },
};

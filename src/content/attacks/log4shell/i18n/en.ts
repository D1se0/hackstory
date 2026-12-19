import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    library:
      'Log4j is an open-source library, written in Java, that records what programs do. By 2021 it was built into thousands of products and was maintained, largely, by a thinly resourced team.',
    discovery:
      'On 24 November 2021 an Alibaba Cloud researcher warned Apache of a serious flaw, registered as CVE-2021-44228. It became public around 9 December and a worldwide race to patch began.',
    aftermath:
      'The first fix was incomplete and further versions followed. On 17 December CISA issued an emergency directive. The CSRB called it an endemic vulnerability that could last a decade or longer.',
  },
  affected: {
    hangzhou: 'China · Alibaba Cloud (Hangzhou), where it was discovered',
    world: 'Worldwide · thousands of products containing the library',
  },
  stats: {
    days: { value: '~{{n, number}}', label: 'days between the report to Apache and publication' },
    recommendations: { value: '{{n, number}}', label: 'CSRB recommendations' },
    organizations: {
      value: '~{{n, number}}',
      label: 'organizations and individuals interviewed by the CSRB',
    },
    years: { value: '{{n, number}}+', label: 'years of risk foreseen by the CSRB' },
  },
  sources: {
    csrb: 'CISA — CSRB: summary of the report on the December 2021 Log4j event (2022)',
    ed: 'CISA — Emergency Directive 22-02: Mitigate Apache Log4j Vulnerability (2021)',
    advisory:
      'CISA — Advisory AA21-356A: Mitigating Log4Shell and Other Log4j-Related Vulnerabilities (2021)',
    apache: 'Apache Software Foundation — Apache Log4j CVEs (14 December 2021)',
    infoworld: 'InfoWorld — How developers scrambled to secure the Log4j vulnerability',
  },
};

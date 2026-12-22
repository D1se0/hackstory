import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'In March 2024, Andres Freund discovered hidden code in versions 5.6.0 and 5.6.1 of XZ Utils, a Linux compression library, released on 24 February and 9 March.',
    outbreak:
      'The code was in the release packages, not the repository, and would have allowed bypassing SSH authentication. It reached development versions of several distributions; none of the sources read reports real exploitation.',
    aftermath:
      'Analyses point to years of patience by an account that won the project’s trust. The identity is not confirmed and sources called the discovery luck; CISA recommended rolling back to an earlier version.',
  },
  affected: {
    world: 'Worldwide · Linux distributions with affected versions',
  },
  stats: {
    score: {
      value: '{{n, number}}/10',
      label: 'severity (Qualys, Snyk)',
    },
    weeks: {
      value: '~{{n, number}}',
      label: 'weeks between release and discovery',
    },
    years: {
      value: '~{{n, number}}',
      label: 'years of the account’s contributions, per Akamai',
    },
    real: {
      value: '{{n, number}}',
      label: 'confirmed real exploitations in the sources read',
    },
  },
  sources: {
    cisa: 'CISA — Reported supply chain compromise affecting XZ Utils, CVE-2024-3094 (29 March 2024)',
    redhat: 'Red Hat — Urgent security alert for Fedora users (29 March 2024)',
    openwall: 'Andres Freund — Original oss-security post (29 March 2024)',
    cncf: 'CNCF TAG Security — Catalog of compromises: XZ (2024)',
    akamai: 'Akamai — Critical Linux backdoor in XZ Utils: what to know (2024)',
    qualys: 'Qualys — XZ Utils sshd backdoor (29 March 2024)',
    snyk: 'Snyk — The XZ backdoor, CVE-2024-3094 (2024)',
  },
};

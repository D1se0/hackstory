import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    spread:
      'In May 2000 a worm called ILOVEYOU began arriving by email with the subject “ILOVEYOU” and an attachment that looked like a text file. Once opened, it sent itself to all the user’s contacts.',
    outbreak:
      'On 4 May CERT/CC already counted over 300,000 affected systems and the GAO over 420,000 internet hosts. It reached most US federal agencies and forced email to be shut down.',
    aftermath:
      'Damage estimates range from 100 million to over 10 billion dollars, with no reliable figure. A student in Manila was the main suspect, but Philippine prosecutors dropped the charges on 21 August 2000.',
  },
  affected: {
    manila: 'Philippines · Manila, where the origin was investigated',
    washington: 'United States · federal agencies',
    world: 'Worldwide · companies, homes and public bodies',
  },
  stats: {
    hosts: { value: '>{{n, number}}', label: 'internet hosts (GAO, 4 May)' },
    reports: { value: '>{{n, number}}', label: 'direct reports to CERT/CC on day one' },
    agencies: { value: '≥{{n, number}}', label: 'federal agencies, reportedly (GAO)' },
    messages: {
      value: '{{n, number}}',
      label: 'messages received by a single body (to 10 May)',
    },
  },
  sources: {
    cert: 'CERT/CC — Advisory CA-2000-04: Love Letter Worm (4 May 2000, copy on Attrition)',
    gao181: 'GAO — “ILOVEYOU” and critical infrastructure protection (Senate, 18 May 2000)',
    gao171: 'GAO — “ILOVEYOU” emphasizes the need for information security (House, 10 May 2000)',
    cbs: 'CBS News / AP — Love Bug suspect off the hook (21 August 2000)',
    computerworld: 'Computerworld — Love Bug virus charges reportedly dropped (21 August 2000)',
  },
};

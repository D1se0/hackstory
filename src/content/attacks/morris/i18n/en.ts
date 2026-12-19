import { filmEn } from './film.en';

export const en = {
  ...filmEn,
  history: {
    internet:
      'In 1988 the internet connected about sixty thousand computers at universities, labs and agencies. It relied on the good faith of its users, and nobody was responsible for managing it as a whole.',
    worm: 'On 2 November 1988 a Cornell student launched from MIT an experimental program that copied itself. A bug made it replicate too much. Within hours it had reportedly infected up to 6,000 computers and clogged many research centres.',
    aftermath:
      'In two days it was eradicated at most sites, largely thanks to university experts. According to the GAO there was no permanent damage. Morris was convicted and computer emergency response centres were created.',
  },
  affected: {
    mit: 'United States · MIT (Cambridge)',
    usa: 'United States · universities, labs and agencies',
  },
  stats: {
    computers: { value: '~{{n, number}}', label: 'computers connected to the internet (GAO)' },
    infected: { value: 'up to {{n, number}}', label: 'computers infected within hours (GAO)' },
    days: { value: '{{n, number}}', label: 'days to eradicate it at most sites (GAO)' },
    hours: { value: '{{n, number}}', label: 'hours of community service in the sentence (Kehoe)' },
  },
  sources: {
    gao: 'GAO — Computer security: virus highlights need for improved internet management (1989)',
    kehoe:
      'Brendan Kehoe — Zen and the Art of the Internet: the Robert Morris worm (text hosted by MIT)',
    cert: 'Carnegie Mellon SEI — CERT Division',
  },
};

import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    spread:
      'En marzo de 2024, Andres Freund descubrió código oculto en las versiones 5.6.0 y 5.6.1 de XZ Utils, una librería de compresión de Linux, publicadas el 24 de febrero y el 9 de marzo.',
    outbreak:
      'El código estaba en los paquetes de publicación, no en el repositorio, y habría permitido saltarse la autenticación de SSH. Llegó a versiones de desarrollo de varias distribuciones; ninguna de las fuentes leídas informa de explotación real.',
    aftermath:
      'Los análisis apuntan a años de paciencia de una cuenta que ganó la confianza del proyecto. La identidad no está confirmada y las fuentes calificaron el descubrimiento de suerte; CISA recomendó volver a una versión anterior.',
  },
  affected: {
    world: 'Todo el mundo · distribuciones de Linux con versiones afectadas',
  },
  stats: {
    score: {
      value: '{{n, number}}/10',
      label: 'gravedad (Qualys, Snyk)',
    },
    weeks: {
      value: '~{{n, number}}',
      label: 'semanas entre la publicación y el descubrimiento',
    },
    years: {
      value: '~{{n, number}}',
      label: 'años de contribuciones de la cuenta, según Akamai',
    },
    real: {
      value: '{{n, number}}',
      label: 'explotaciones reales confirmadas en las fuentes leídas',
    },
  },
  sources: {
    cisa: 'CISA — Compromiso de la cadena de suministro de XZ Utils, CVE-2024-3094 (29 de marzo de 2024)',
    redhat: 'Red Hat — Alerta urgente para usuarios de Fedora (29 de marzo de 2024)',
    openwall: 'Andres Freund — Aviso original en la lista oss-security (29 de marzo de 2024)',
    cncf: 'CNCF TAG Security — Catálogo de compromisos: XZ (2024)',
    akamai: 'Akamai — Puerta trasera crítica en XZ Utils: qué hay que saber (2024)',
    qualys: 'Qualys — La puerta trasera de sshd en XZ Utils (29 de marzo de 2024)',
    snyk: 'Snyk — La puerta trasera de XZ, CVE-2024-3094 (2024)',
  },
};

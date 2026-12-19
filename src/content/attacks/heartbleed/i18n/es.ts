import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    library:
      'OpenSSL es una biblioteca de software libre que cifra las conexiones de millones de sitios web, servidores de correo y dispositivos. Casi nadie la conocía, pero casi todos dependían de ella.',
    flaw: 'Heartbleed (CVE-2014-0160) estaba en la función de latido de OpenSSL: permitía leer hasta 64 KB de la memoria del servidor en cada consulta, sin contraseña y sin dejar rastro. Estuvo presente desde marzo de 2012 hasta abril de 2014.',
    aftermath:
      'Se descubrió de forma independiente en Google y en Codenomicon (Finlandia). Hubo daños confirmados, como los de la agencia tributaria canadiense, y otros discutidos. El fallo puso el foco en la financiación de proyectos abiertos esenciales.',
  },
  affected: {
    finland: 'Finlandia · Codenomicon (Oulu)',
    world: 'Mundo · servidores con OpenSSL vulnerable',
  },
  stats: {
    sites: { value: '~{{n, number}}', label: 'certificados en sitios vulnerables (Netcraft)' },
    kb: { value: '{{n, number}} KB', label: 'de memoria por consulta, como máximo' },
    sins: { value: '~{{n, number}}', label: 'números de la seguridad social sustraídos (Canadá)' },
    patients: { value: '{{n, number}}', label: 'pacientes con datos robados (vector discutido)' },
  },
  sources: {
    site: 'Codenomicon — El fallo Heartbleed (heartbleed.com)',
    advisory: 'OpenSSL — Aviso de seguridad: TLS heartbeat read overrun (7 de abril de 2014)',
    cisa: 'CISA — Alerta TA14-098A: vulnerabilidad Heartbleed de OpenSSL (2014)',
    netcraft: 'Netcraft — Medio millón de sitios de confianza vulnerables (2014)',
    register: 'The Register — El autor del código de Heartbleed (2014)',
    cra: 'SecurityWeek — Policía de Canadá detiene a un joven por el robo de datos (2014)',
    chs: 'CBC — Heartbleed y el robo de datos de Community Health Systems (2014)',
    funding:
      'Dark Reading — Tras Heartbleed, grandes empresas financian la seguridad abierta (2014)',
  },
};

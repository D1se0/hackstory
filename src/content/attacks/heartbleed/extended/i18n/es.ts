import { filmEs } from './film.es';

export const es = {
  ...filmEs,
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

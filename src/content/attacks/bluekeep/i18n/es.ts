import { filmEs } from './film.es';

export const es = {
  ...filmEs,
  history: {
    flaw: 'BlueKeep (CVE-2019-0708) es un fallo en el servicio de Escritorio remoto de Windows que permitía ejecutar código sin contraseña y sin que nadie hiciera clic. Podía servir de base para un gusano, un programa que salta solo de equipo en equipo, como ya ocurrió con WannaCry.',
    warnings:
      'Microsoft publicó la corrección el 14 de mayo de 2019, también para sistemas sin soporte como Windows XP. Un investigador encontró unos 950.000 equipos expuestos y vulnerables dos semanas después, y la NSA publicó un aviso inusual pidiendo actualizar.',
    aftermath:
      'El primer ataque masivo observado llegó el 2 de noviembre de 2019, casi seis meses después, e instalaba mineros de criptomonedas. Según los análisis, no se propagaba solo. Microsoft advirtió de que podía usarse para algo peor.',
  },
  affected: {
    usa: 'Estados Unidos · Microsoft (Redmond)',
    world: 'Mundo · equipos con escritorio remoto expuesto',
  },
  stats: {
    exposed: {
      value: '~{{n, number}}',
      label: 'equipos vulnerables vistos desde internet (Errata Security)',
    },
    days: { value: '{{n, number}}', label: 'días entre el parche y el primer ataque masivo' },
    crashes: {
      value: '{{n, number}}',
      label: 'cierres diarios del servicio tras el módulo público (Microsoft)',
    },
    nla: { value: '{{n, number}}', label: 'equipos con NLA, no comprobables (Errata Security)' },
  },
  sources: {
    msrc: 'Microsoft — Prevenir un gusano actualizando los Servicios de Escritorio remoto (2019)',
    nsa: 'NSA — Aviso: parchear los Servicios de Escritorio remoto en versiones antiguas (2019)',
    graham: 'Errata Security — Casi un millón de equipos vulnerables a BlueKeep (2019)',
    register: 'The Register — Un millón de equipos siguen vulnerables dos semanas después (2019)',
    attacks: 'Microsoft — Los nuevos ataques al fallo de RDP, explicados (noviembre de 2019)',
    bleeping: 'BleepingComputer — BlueKeep, explotado en masa (2019)',
  },
};

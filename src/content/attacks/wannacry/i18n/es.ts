import { filmEs } from './film.es';
export const es = {
  ...filmEs,
  history: {
    flaw: 'En marzo de 2017 Microsoft corrigió un grave fallo en SMBv1, el protocolo con el que Windows comparte archivos en red (boletín MS17-010). Un mes después, el grupo The Shadow Brokers filtró EternalBlue, una herramienta que lo aprovechaba y que, según se ha informado ampliamente, procedía de la NSA.',
    outbreak:
      'El 12 de mayo, WannaCry unió EternalBlue a un ransomware con capacidad de gusano: cifraba los archivos, pedía un rescate en bitcoin y saltaba solo a otros equipos sin parchear, sin que nadie tuviera que hacer clic.',
    killswitch:
      'Ese mismo día, el investigador conocido como MalwareTech (Marcus Hutchins) registró un dominio que el malware consultaba. Al responder el dominio, las nuevas copias se detenían. Frenó la expansión, pero no recuperó los archivos ya cifrados. En diciembre de 2017, Estados Unidos y varios aliados atribuyeron el ataque a Corea del Norte, que lo ha negado.',
  },
  affected: {
    uk: 'Reino Unido · hospitales del NHS',
    spain: 'España · Telefónica',
    france: 'Francia · Renault',
    germany: 'Alemania · Deutsche Bahn',
    russia: 'Rusia · Ministerio del Interior',
    china: 'China · universidades',
    japan: 'Japón · Hitachi',
    usa: 'Estados Unidos · FedEx',
  },
  stats: {
    computers: {
      value: '+{{n}}',
      label: 'equipos afectados (las estimaciones llegan hasta 300.000)',
    },
    countries: { value: '~{{n}}', label: 'países' },
    appointments: { value: '+{{n}}', label: 'citas del NHS canceladas (estimación)' },
    patch: { value: '{{n}} días', label: 'llevaba publicado el parche cuando estalló' },
  },
  sources: {
    cisa: 'CISA — Indicadores asociados al ransomware WannaCry',
    microsoft: 'Microsoft — Boletín de seguridad MS17-010',
    europol: 'Europol — El ciberataque WannaCry',
    fortune: 'Fortune — Alcance mundial y víctimas de WannaCry',
    nao: 'National Audit Office — WannaCry y el NHS',
    malwaretech: 'MalwareTech — Cómo detener por accidente un ciberataque global',
    whitehouse: 'Casa Blanca — Comparecencia sobre la atribución (2017)',
    checkpoint: 'Check Point — Las herramientas filtradas por The Shadow Brokers',
    talos: 'Cisco Talos — Análisis de WannaCry',
    sophos: 'Sophos — Análisis del ransomware WCry',
    cso: 'CSO — Por qué pagar el rescate de WannaCry probablemente no sirva',
    certeu: 'CERT-EU — Aviso de seguridad 2017-012',
    doj: 'Departamento de Justicia de EE. UU. — Cargos de 2018',
  },
};

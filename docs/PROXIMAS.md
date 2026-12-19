# Próximas historias

Casos ya presentes en el atlas como «Próximamente» (sin `load` en `src/content/attacks/catalog.ts`).
Cada uno se convertirá en una fase siguiendo `src/content/attacks/_template/README.md`.

> Los resúmenes del catálogo son de **conocimiento general**: hay que verificar cada dato con fuentes
> antes de publicar la cinemática (y anotar en `docs/DECISIONES.md` lo que no se pueda leer).

| Id               | Año  | Categoría      | Por qué es interesante                                                              | Qué verificar / fuentes a buscar                                                        |
| ---------------- | ---- | -------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `log4shell`      | 2021 | Vulnerabilidad | Una librería de registro presente en infinidad de aplicaciones Java.                | Aviso de Apache, CISA, informes de Cloudflare y de Microsoft sobre explotación.         |
| `iloveyou`       | 2000 | Gusano         | El gusano por correo que llegó a millones de ordenadores en horas.                  | Cifras de afectados (CERT), autoría y desenlace judicial en Filipinas.                  |
| `slammer`        | 2003 | Gusano         | Se propagó en minutos; dejó sin servicio a bancos y a buena parte de Corea del Sur. | Estudio de CAIDA/Moore et al. sobre su velocidad.                                       |
| `estonia`        | 2007 | Botnet         | Primer gran ataque de denegación de servicio a un país.                             | Informes de la OTAN CCDCOE y de CERT-EE; atribución discutida.                          |
| `aurora`         | 2010 | Espionaje      | Google y otras empresas, objetivo de intrusiones dirigidas.                         | Comunicado de Google (enero de 2010), informe de McAfee.                                |
| `shamoon`        | 2012 | Sabotaje       | Borró los datos de decenas de miles de ordenadores de Aramco.                       | Declaración de Aramco; análisis posteriores (Shamoon 2).                                |
| `target`         | 2013 | Filtración     | Entraron por las credenciales de un proveedor de climatización.                     | Informe del Senado de EE. UU. (2014); acuerdos con fiscales.                            |
| `sony`           | 2014 | Sabotaje       | Ataque destructivo y filtraciones; EE. UU. lo atribuyó a Corea del Norte.           | Comunicado del FBI; denuncia del Departamento de Justicia (2018).                       |
| `mtgox`          | 2014 | Fraude         | La mayor casa de cambio de bitcoin quiebra tras perder cientos de miles de bitcoin. | Documentos del proceso concursal; análisis de Chainalysis.                              |
| `ukrainegrid`    | 2015 | Sabotaje       | Uno de los primeros apagones causados por un ciberataque.                           | Informe del E-ISAC/SANS (2016); CISA.                                                   |
| `bangladeshbank` | 2016 | Fraude         | Transferencias fraudulentas por SWIFT; ~81 M$ robados de 951 M$ intentados.         | Informes del banco central de Bangladés, Reuters, SWIFT.                                |
| `pegasus`        | 2016 | Espionaje      | Programa espía comercial, a veces sin que la víctima haga clic.                     | Citizen Lab, Amnesty Tech, informes de Apple/WhatsApp; el fabricante lo niega en parte. |
| `triton`         | 2017 | Sabotaje       | Llegó a los sistemas de seguridad de una planta petroquímica.                       | Informes de Mandiant y Dragos; atribución discutida.                                    |
| `capitalone`     | 2019 | Filtración     | Mala configuración en la nube; más de cien millones de personas.                    | Denuncia del Departamento de Justicia, sanción de la OCC, sentencia.                    |
| `spectre`        | 2018 | Vulnerabilidad | Fallos en el diseño de los procesadores, no en el software.                         | Publicaciones originales (Project Zero, TU Graz) y parches.                             |
| `kaseya`         | 2021 | Ransomware     | Ransomware repartido a más de mil empresas a través de proveedores de TI.           | Comunicados de Kaseya y CISA; acciones judiciales contra REvil.                         |
| `xz`             | 2024 | Vulnerabilidad | Puerta trasera escondida en una librería de Linux, descubierta por casualidad.      | Aviso de Red Hat/CISA, hilo de Andres Freund, análisis de la comunidad.                 |

## Otras ideas

- Yahoo (2013-2014), Equifax (2017), Change Healthcare (2024), Conficker (2008), Shadow Brokers (2016),
  Lazarus/Bybit (2025), Sandworm/NotPetya ya publicado. Las posiciones del globo evitan solapes: antes de
  añadir un caso, comprobar que su marcador no cae a menos de ~1° de otro.

/** Textos de la versión extendida de Mt. Gox. */
export const filmEs = {
  title: 'Mt. Gox, a fondo',
  subtitle: 'La historia completa de la casa de cambio que perdió 850.000 bitcoin',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo probado, lo acusado y lo especulado se distinguen en pantalla. Las imágenes son esquemas; no se muestra ninguna técnica.',
  steps: {
    intro: {
      title: 'Febrero de 2014',
      narration:
        'Febrero de dos mil catorce. La casa de cambio de bitcoin más conocida del momento deja de funcionar y poco después reconoce que ha perdido cientos de miles de monedas de sus clientes. Esta es la historia de Mt. Gox.',
      heading: 'Cuando se rompe una promesa',
      body: 'Muchos creyeron que sus monedas estaban a salvo porque alguien serio las guardaba.',
    },
    collapse: {
      title: 'Ochocientos cincuenta mil bitcoin',
      narration:
        'En dos mil catorce, la casa de cambio de bitcoin Mt. Gox anuncia que han desaparecido ochocientos cincuenta mil bitcoin, cerca del siete por ciento de los que existían, y pide la protección de la quiebra. Una plataforma que guardaba monedas de miles de personas se quedó sin ellas.',
      note: 'Fortune (2018). El valor, unos 473 millones de dólares, es el de entonces.',
      heading: 'Una pérdida que no se esperaba',
      body: 'Una plataforma que guardaba monedas de miles de personas se quedó sin ellas.',
      technical:
        'Fortune: 850.000 bitcoin, unos 473 millones de dólares entonces y el 7 % de todos los existentes, «habían desaparecido de algún modo».',
    },
    custody: {
      title: 'Quien guarda la llave',
      narration:
        'En una casa de cambio, los clientes dejan sus monedas a su cuidado. Si quien las guarda pierde las claves, o las claves se copian, las monedas se van. Un bitcoin lo controla quien tiene la clave; no hay oficina a la que reclamar.',
      note: 'Esquema ilustrativo, sin detalles técnicos. Según Fortune, la hipótesis es el robo de claves de una cartera conectada.',
      heading: 'Confiar la llave a otro',
      body: 'Un bitcoin lo controla quien tiene la clave; no hay oficina a la que reclamar.',
      technical:
        'Fortune describe, a alto nivel, el robo y copia de las claves de una cartera conectada («hot wallet»).',
      defense: 'No dejes en una plataforma más de lo que puedas permitirte perder.',
    },
    late: {
      title: 'Perdidas mucho antes',
      narration:
        'Un análisis de la cadena de bloques indicó que Mt. Gox había perdido todos sus bitcoin hacia mediados de dos mil trece, ocho meses antes de decirlo. Un negocio sin reservas puede seguir aparentando normalidad hasta que alguien pide retirar.',
      note: 'Fortune (2018), a partir del análisis de la cadena de bloques.',
      heading: 'Seguir funcionando sin monedas',
      body: 'Un negocio sin reservas puede seguir aparentando normalidad hasta que alguien pide retirar.',
      technical:
        'Fortune: el análisis mostró que Mt. Gox «ya había perdido todos sus bitcoin» ocho meses antes de que se hiciera público.',
      defense: 'Pide pruebas de reservas: que las cuentas cuadren a la vista de todos.',
    },
    found: {
      title: 'Doscientos mil aparecen',
      narration:
        'Días después, la empresa halló doscientos mil bitcoin en un archivo antiguo. El resto, unos seiscientos cincuenta mil, se dio por robado. Lo recuperado dio esperanza a los acreedores, no certeza.',
      note: 'Fortune y Cointelegraph. Una fuente habla de un archivo en la nube y otra de una cartera fría.',
      heading: 'Un hallazgo que no lo arregla todo',
      body: 'Lo recuperado dio esperanza a los acreedores, no certeza.',
      technical:
        'Fortune: 200.000 bitcoin en un archivo antiguo, hallados el 7-III-2014; los 650.000 restantes, según el artículo, fueron robados por «varios hackers».',
    },
    thieves: {
      title: '¿Quién se lo llevó?',
      narration:
        'Fiscales de Estados Unidos acusaron a un hombre de blanquear medio millón de bitcoin robados a Mt. Gox, pero no de robarlos, y él lo niega. Seguir el dinero no siempre lleva a quien lo robó.',
      note: 'Fortune (2018). Es una acusación, no una condena. Consola explicativa.',
      heading: 'Un robo sin autor claro',
      body: 'Seguir el dinero no siempre lleva a quien lo robó.',
      technical:
        'Fortune: Alexander Vinnik fue acusado por fiscales federales de blanquear 530.000 bitcoin de Mt. Gox; lo niega y no se le acusa de robar a Mt. Gox.',
      defense: 'Un rastro en una cadena pública ayuda, pero no sustituye a una investigación.',
    },
    willy: {
      title: 'Una hipótesis incómoda',
      narration:
        'Unos registros filtrados sugerían que una cuenta interna inflaba artificialmente su saldo. Algunos críticos especularon con que hubo un fraude, aunque no está probado. Una pérdida enorme admite varias explicaciones; solo una investigación las separa.',
      note: 'Fortune (2018). Es especulación, no una conclusión. Consola explicativa.',
      heading: 'Entre el fallo y el fraude',
      body: 'Una pérdida enorme admite varias explicaciones; solo una investigación las separa.',
      technical:
        'Fortune: registros filtrados de operaciones sugerían que una cuenta interna «inflaba artificialmente su saldo»; «los críticos especulan con que fue un ejercicio fraudulento, aunque fallido». No hay conclusión probada.',
      defense: 'Separa quién custodia de quién opera, y audítalo.',
    },
    creditors: {
      title: 'Miles de acreedores',
      narration:
        'La quiebra dejó unos veinticuatro mil acreedores. En junio de dos mil dieciocho, un tribunal de Tokio pasó el caso de quiebra a un proceso de rehabilitación civil. El plan permitió devolver bitcoin en vez de dinero, con el valor de entonces como referencia.',
      note: 'Cointelegraph y Fortune.',
      heading: 'Cobrar, si se puede, en bitcoin',
      body: 'El plan permitió devolver bitcoin en vez de dinero, con el valor de entonces como referencia.',
      technical:
        'Cointelegraph: unos 24.000 acreedores. Fortune (22-VI-2018): el tribunal de Tokio detuvo la quiebra y abrió la rehabilitación civil; el patrimonio rondaba los 170.000 bitcoin y otros tantos Bitcoin Cash.',
    },
    arrest: {
      title: 'El director, ante el tribunal',
      narration:
        'El director de Mt. Gox, Mark Karpelès, fue detenido en dos mil quince y juzgado por manipulación de datos y malversación. Dijo ser también una víctima. Las acusaciones no eran por los bitcoin desaparecidos, sino por su gestión.',
      note: 'Fortune (2018). Consola explicativa.',
      heading: 'Una versión frente a otra',
      body: 'Las acusaciones no eran por los bitcoin desaparecidos, sino por su gestión.',
      technical:
        'Fortune: detenido en agosto de 2015; casi un año preso; el juicio era por malversación y abuso de confianza, «sin relación con los bitcoin desaparecidos». Él dijo: «Yo también soy una víctima».',
      defense:
        'Las responsabilidades de gestión y los robos externos son cosas distintas: distínguelas.',
    },
    verdict: {
      title: 'La sentencia',
      narration:
        'El quince de marzo de dos mil diecinueve, un tribunal de Tokio lo halló culpable de manipular datos y lo absolvió de malversación. Dos años y medio, suspendidos durante cuatro. No se pudo determinar que se apropiara de fondos de clientes, porque faltaba un sistema contable adecuado.',
      note: 'NBC (Reuters), ITPro y Cointelegraph. Él recurrió; la fiscalía, según una fuente, retiró su recurso.',
      heading: 'Culpable de una cosa, inocente de otra',
      body: 'No se pudo determinar que se apropiara de fondos de clientes, porque faltaba un sistema contable adecuado.',
      technical:
        'NBC: pena de 2,5 años suspendida durante 4; culpable de manipulación de datos, inocente de malversación. ITPro: el tribunal no pudo determinar la malversación por falta de un sistema contable adecuado; la fiscalía pedía 10 años.',
      defense: 'La contabilidad clara protege tanto a los clientes como a quien administra.',
    },
    timeline: {
      title: 'De la quiebra al veredicto',
      narration:
        'Del hallazgo de los doscientos mil bitcoin al veredicto pasaron cinco años, y los acreedores aún esperaban. Una quiebra de este tipo se mide en años, no en meses.',
      note: 'Fechas de Fortune, NBC y Cointelegraph.',
      heading: 'Cronología',
      body: 'Una quiebra de este tipo se mide en años, no en meses.',
      technical:
        '7-III-2014: aparecen 200.000 bitcoin; 22-VI-2018: rehabilitación civil; 15-III-2019: sentencia.',
      defense: 'Un plan de contingencia debe contar con meses o años de resolución.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Claves bien custodiadas, pruebas de reservas, separar fondos de clientes, auditorías, no dejar más de lo asumible y marcos de supervisión. Cuando las monedas las guarda otro, la seguridad depende de él.',
      heading: 'Más confianza no es más seguridad',
      body: 'Cuando las monedas las guarda otro, la seguridad depende de él.',
      technical:
        'Las medidas son de buenas prácticas generales; las fuentes leídas no detallan cómo debía haberse evitado.',
      defense:
        'Si dependes de un tercero para custodiar valor, exige transparencia y verificación.',
    },
    lessons: {
      title: 'Lo que enseñó',
      narration:
        'Mt. Gox dejó cuatro lecciones. Confiar tu llave a otro es confiar en que la guarde bien. La plataforma siguió operando meses sin reservas. Quién robó los bitcoin sigue sin condena. Y sin contabilidad clara, es difícil probar quién se apropió de qué.',
      heading: 'Defensa en capas',
      body: 'Custodia verificable, pruebas de reservas, cuentas claras y prudencia con lo que se deja en manos de otros.',
      defense:
        'Si dependes de una plataforma, pregúntate cómo demostraría que tiene lo que dice tener.',
    },
  },
  terminal: {
    title: 'consola explicativa',
  },
  lines: {
    who1: 'Fiscales de EE. UU. acusan a un hombre de blanquear 530.000 bitcoin',
    vinnik: 'No se le acusa de robarlos a Mt. Gox',
    denied: 'Él lo niega',
    unknown: 'Quién robó los 650.000: sin condena',
    bot1: 'Registros filtrados de operaciones',
    bot2: 'Una cuenta interna inflaba su saldo, según los registros',
    bot3: 'Especulación: no hay conclusión probada',
    arrest1: 'Agosto de 2015: detenido el director',
    arrest2: 'Casi un año preso; juicio por malversación y abuso de confianza',
    victim: '«Yo también soy una víctima»',
  },
  flow: {
    deposit: {
      name: 'Clientes depositan monedas',
      desc: 'En la casa de cambio.',
    },
    hotwallet: {
      name: 'Cartera conectada',
      desc: 'Con claves accesibles.',
    },
    gone: {
      name: 'Las monedas desaparecen',
      desc: 'Sin nadie a quien reclamar.',
    },
  },
  cards: {
    collapse: {
      kicker: 'Bitcoin desaparecidos',
      main: '850.000',
      caption: 'Cerca del 7 % de los existentes, unos 473 millones de dólares entonces (Fortune).',
    },
    found: {
      kicker: 'Hallados más tarde',
      main: '200.000',
      caption: 'El resto, unos 650.000, se dio por robado.',
    },
    intro: {
      kicker: 'Mt. Gox',
      main: 'Febrero de 2014',
      caption: 'Una casa de cambio reconoce haber perdido cientos de miles de bitcoin.',
    },
  },
  docs: {
    mid2013: {
      title: 'Mediados de 2013',
      stamp: 'Fortune',
      l1: 'Sin bitcoin, según la cadena de bloques.',
      l2: 'Ocho meses antes de decirlo.',
      l3: 'La plataforma siguió operando.',
    },
    told: {
      title: 'Lo que se dijo',
      stamp: 'Fortune',
      l1: 'Se hizo público en 2014.',
      l2: 'Quiebra y liquidación.',
      l3: 'Sin explicación completa.',
    },
    many: {
      title: 'Los afectados',
      stamp: 'Cointelegraph',
      l1: 'Unos 24.000 acreedores.',
      l2: 'Reclamaciones en bitcoin.',
      l3: 'Años de espera.',
    },
    court: {
      title: 'El tribunal',
      stamp: 'Fortune',
      l1: 'Tokio, 22 de junio de 2018.',
      l2: 'Rehabilitación civil en vez de quiebra.',
      l3: 'Devolución en bitcoin.',
    },
    guilty: {
      title: 'Culpable',
      stamp: '15 de marzo de 2019',
      l1: 'Manipulación de datos.',
      l2: 'Dos años y medio.',
      l3: 'Suspendidos durante cuatro.',
    },
    acquitted: {
      title: 'Absuelto',
      stamp: 'Malversación',
      l1: 'No se pudo determinar la apropiación.',
      l2: 'Faltaba un sistema contable adecuado.',
      l3: 'La fiscalía pedía diez años.',
    },
  },
  milestones: {
    found: '7 de marzo de 2014: aparecen 200.000 bitcoin',
    rehab: '22 de junio de 2018: rehabilitación civil',
    verdict: '15 de marzo de 2019: sentencia',
  },
  measures: {
    keys: 'Claves bien custodiadas',
    reserves: 'Pruebas de reservas',
    segregate: 'Separar fondos de clientes',
    audit: 'Auditorías',
    limit: 'No dejar más de lo asumible',
    regulation: 'Supervisión',
  },
  layers: {
    holdit: {
      name: 'Custodia',
      desc: 'Verificable, no solo prometida.',
    },
    proofit: {
      name: 'Reservas',
      desc: 'Pruebas a la vista de todos.',
    },
    booksit: {
      name: 'Cuentas',
      desc: 'Un sistema contable que cuadre.',
    },
    limitit: {
      name: 'Límites',
      desc: 'No dejar más de lo asumible.',
    },
  },
  ending: {
    stats: {
      lost: {
        value: '{{n, number}}',
        label: 'bitcoin desaparecidos (Fortune)',
      },
      found: {
        value: '{{n, number}}',
        label: 'bitcoin hallados después',
      },
      creditors: {
        value: '~{{n, number}}',
        label: 'acreedores (Cointelegraph)',
      },
      years: {
        value: '{{n, number}}',
        label: 'años del hallazgo de 200.000 bitcoin a la sentencia',
      },
    },
    lessons: {
      custody: 'Confiar tu llave a otro es confiar en que la guarde bien.',
      late: 'La plataforma siguió operando meses sin reservas, según el análisis de la cadena de bloques.',
      unknown: 'Quién robó los bitcoin sigue sin condena.',
      books: 'Sin contabilidad clara, es difícil probar quién se apropió de qué.',
    },
    protections: {
      keys: 'Guarda tus claves tú o en custodia verificable.',
      reserves: 'Exige pruebas de reservas.',
      segregate: 'Separa los fondos de clientes.',
      audit: 'Audita cuentas y custodia.',
      limit: 'No dejes más de lo que puedas perder.',
      regulation: 'Prefiere plataformas supervisadas.',
    },
  },
};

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
    keys: {
      title: 'Cómo se guarda un bitcoin',
      narration:
        'Antes de seguir, una idea clave. Un bitcoin no está guardado en un banco ni en un archivo concreto: lo controla quien tiene la clave privada que permite moverlo. Una casa de cambio custodia las claves de miles de clientes. Puede tenerlas en carteras conectadas a internet, que son cómodas pero más expuestas, o en almacenamiento frío, desconectado. Si alguien copia una clave, puede mover las monedas, y la cadena de bloques no permite deshacerlo. Por eso, en este negocio, la custodia lo es todo.',
      heading: 'Quien tiene la clave tiene las monedas',
      body: 'Una explicación general; no describe ningún detalle técnico de Mt. Gox.',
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
    worth: {
      title: 'Cuánto valía aquello',
      narration:
        'Conviene entender las cifras. Cuando se anunció la pérdida, los ochocientos cincuenta mil bitcoin valían unos cuatrocientos setenta y tres millones de dólares, y eran el siete por ciento de todos los que existían. Pero el valor del bitcoin cambió mucho después. En junio de dos mil dieciocho, lo que quedaba en manos de la empresa, unos ciento setenta mil bitcoin y otros tantos Bitcoin Cash, valía unos mil doscientos millones a los precios de ese día. Por eso la forma de repagar a los acreedores era tan importante.',
      heading: 'Una cifra que depende del día',
      body: 'El mismo patrimonio valía cosas muy distintas según el momento elegido.',
      note: 'Fortune (22-VI-2018).',
    },
    custody: {
      title: 'Quien guarda la llave',
      narration:
        'En una casa de cambio, los clientes dejan sus monedas a su cuidado. Si quien las guarda pierde las claves, o las claves se copian, las monedas se van. Un bitcoin lo controla quien tiene la clave; no hay oficina a la que reclamar. En la práctica: no dejes en una plataforma más de lo que puedas permitirte perder.',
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
        'Un análisis de la cadena de bloques indicó que Mt. Gox había perdido todos sus bitcoin hacia mediados de dos mil trece, ocho meses antes de decirlo. Un negocio sin reservas puede seguir aparentando normalidad hasta que alguien pide retirar. En la práctica: pide pruebas de reservas: que las cuentas cuadren a la vista de todos.',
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
    finder: {
      title: 'Quién halló las monedas',
      narration:
        'Fortune cuenta que fue el propio Karpelès quien encontró esos doscientos mil bitcoin, el siete de marzo de dos mil catorce, tras analizar la cadena de bloques. Estaban en un archivo antiguo. Otras fuentes hablan de una cartera fría, y las versiones no coinciden en el detalle. Lo que sí está claro es la consecuencia: eran la única esperanza de los clientes de recuperar algo, y el resto, unos seiscientos cincuenta mil, se dio por robado.',
      heading: 'Un hallazgo con versiones distintas',
      body: 'Archivo en la nube o cartera fría: las fuentes difieren.',
    },
    thieves: {
      title: '¿Quién se lo llevó?',
      narration:
        'Fiscales de Estados Unidos acusaron a un hombre de blanquear medio millón de bitcoin robados a Mt. Gox, pero no de robarlos, y él lo niega. Seguir el dinero no siempre lleva a quien lo robó. En la práctica: un rastro en una cadena pública ayuda, pero no sustituye a una investigación.',
      note: 'Fortune (2018). Es una acusación, no una condena. Consola explicativa.',
      heading: 'Un robo sin autor claro',
      body: 'Seguir el dinero no siempre lleva a quien lo robó.',
      technical:
        'Fortune: Alexander Vinnik fue acusado por fiscales federales de blanquear 530.000 bitcoin de Mt. Gox; lo niega y no se le acusa de robar a Mt. Gox.',
      defense: 'Un rastro en una cadena pública ayuda, pero no sustituye a una investigación.',
    },
    vinnik: {
      title: 'El rastro del dinero',
      narration:
        'Fortune explica que la empresa de análisis Chainalysis, contratada por el administrador de la quiebra, investigó el rastro de las monedas. Su responsable dijo que las ganancias de los atacantes fueron de solo unos veinte millones de dólares. Un investigador, Kim Nilsson, estimó que había vínculos con cien mil bitcoin más de los que alegaban los fiscales. Son estimaciones de terceros, no hechos probados, y el acusado de blanquear medio millón de bitcoin lo niega.',
      heading: 'Seguir el dinero no basta',
      body: 'Estimaciones de terceros frente a una acusación no probada.',
    },
    willy: {
      title: 'Una hipótesis incómoda',
      narration:
        'Unos registros filtrados sugerían que una cuenta interna inflaba artificialmente su saldo. Algunos críticos especularon con que hubo un fraude, aunque no está probado. Una pérdida enorme admite varias explicaciones; solo una investigación las separa. En la práctica: separa quién custodia de quién opera, y audítalo.',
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
    trustee: {
      title: 'Un proceso que dura años',
      narration:
        'El proceso fue largo. El administrador mantenía a finales de mayo de dos mil dieciocho algo más de doscientos mil bitcoin. La petición de rehabilitación civil se presentó en noviembre de dos mil diecisiete, un examinador la recomendó en febrero y el tribunal la aprobó el veintidós de junio de dos mil dieciocho. El administrador dijo que no pensaba reabrir la casa de cambio, y avisó de que el plan de reparto podía tardar un año o más en ser definitivo.',
      heading: 'La justicia, a otro ritmo',
      body: 'Años entre la quiebra y los primeros pagos.',
    },
    arrest: {
      title: 'El director, ante el tribunal',
      narration:
        'El director de Mt. Gox, Mark Karpelès, fue detenido en dos mil quince y juzgado por manipulación de datos y malversación. Dijo ser también una víctima. Las acusaciones no eran por los bitcoin desaparecidos, sino por su gestión. En la práctica: las responsabilidades de gestión y los robos externos son cosas distintas: distínguelas.',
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
        'El quince de marzo de dos mil diecinueve, un tribunal de Tokio lo halló culpable de manipular datos y lo absolvió de malversación. Dos años y medio, suspendidos durante cuatro. No se pudo determinar que se apropiara de fondos de clientes, porque faltaba un sistema contable adecuado. En la práctica: la contabilidad clara protege tanto a los clientes como a quien administra.',
      note: 'NBC (Reuters), ITPro y Cointelegraph. Él recurrió; la fiscalía, según una fuente, retiró su recurso.',
      heading: 'Culpable de una cosa, inocente de otra',
      body: 'No se pudo determinar que se apropiara de fondos de clientes, porque faltaba un sistema contable adecuado.',
      technical:
        'NBC: pena de 2,5 años suspendida durante 4; culpable de manipulación de datos, inocente de malversación. ITPro: el tribunal no pudo determinar la malversación por falta de un sistema contable adecuado; la fiscalía pedía 10 años.',
      defense: 'La contabilidad clara protege tanto a los clientes como a quien administra.',
    },
    court: {
      title: 'Lo que dijo la sentencia',
      narration:
        'Según ITPro, el tribunal consideró probado que se transfirieron unos treinta y tres millones y medio de dólares a una cuenta de una casa de cambio de Dallas, en veintiún pagos, en contra de los intereses de la empresa, y que se manipularon registros. No pudo determinar la malversación, porque no había un sistema contable adecuado. La fiscalía pedía diez años; se suspendió la pena cuatro años porque no tenía antecedentes. Karpelès anunció que recurriría su condena.',
      heading: 'Lo probado y lo no probado',
      body: 'Una absolución por falta de contabilidad, no por pruebas de inocencia.',
    },
    timeline: {
      title: 'De la quiebra al veredicto',
      narration:
        'Del hallazgo de los doscientos mil bitcoin al veredicto pasaron cinco años, y los acreedores aún esperaban. Una quiebra de este tipo se mide en años, no en meses. En la práctica: un plan de contingencia debe contar con meses o años de resolución.',
      note: 'Fechas de Fortune, NBC y Cointelegraph.',
      heading: 'Cronología',
      body: 'Una quiebra de este tipo se mide en años, no en meses.',
      technical:
        '7-III-2014: aparecen 200.000 bitcoin; 22-VI-2018: rehabilitación civil; 15-III-2019: sentencia.',
      defense: 'Un plan de contingencia debe contar con meses o años de resolución.',
    },
    unknowns: {
      title: 'Lo que no sabemos',
      narration:
        'Es honesto señalar los huecos. Las fuentes no distinguen entre bitcoin de clientes y bitcoin propios de la empresa. No hay condena por el robo de los seiscientos cincuenta mil. La idea de un fraude interno es solo una hipótesis de críticos. La noticia de CNN no se pudo leer, bloqueada por motivos legales. Y la cifra de cuánto se repagó, o cuándo, no consta en estas fuentes.',
      heading: 'Un caso con muchas preguntas abiertas',
      body: 'Lo no confirmado se marca como tal.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Claves bien custodiadas, pruebas de reservas, separar fondos de clientes, auditorías, no dejar más de lo asumible y marcos de supervisión. Cuando las monedas las guarda otro, la seguridad depende de él. En la práctica: si dependes de un tercero para custodiar valor, exige transparencia y verificación.',
      heading: 'Más confianza no es más seguridad',
      body: 'Cuando las monedas las guarda otro, la seguridad depende de él.',
      technical:
        'Las medidas son de buenas prácticas generales; las fuentes leídas no detallan cómo debía haberse evitado.',
      defense:
        'Si dependes de un tercero para custodiar valor, exige transparencia y verificación.',
    },
    whatnow: {
      title: 'Qué hacer con tus monedas',
      narration:
        'Si tienes criptomonedas, hay decisiones prácticas. No dejes en una plataforma más de lo que puedas permitirte perder. Pregunta cómo guarda las claves y si publica pruebas de sus reservas. Valora guardar tú mismo lo que no necesites mover, sabiendo que entonces la responsabilidad es tuya. Y desconfía de cualquier negocio que no pueda explicar con claridad dónde están tus fondos, porque en este caso nadie lo supo explicar a tiempo.',
      heading: 'Custodia y prudencia',
      body: 'Ninguna opción es gratis: custodiar tú mismo también tiene riesgos.',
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
    x_finder_1: '7 de marzo de 2014: se hallan 200.000 bitcoin',
    x_finder_2: 'Fortune: en un archivo antiguo, tras analizar la cadena',
    x_finder_3: 'Cointelegraph y otras fuentes: una cartera fría',
    x_finder_4: 'Los 650.000 restantes se dan por robados',
    x_vinnik_1: 'Chainalysis, contratada por el administrador',
    x_vinnik_2: 'Ganancias de los atacantes: unos 20 millones de dólares, según su responsable',
    x_vinnik_3: 'Nilsson: vínculos con 100.000 bitcoin más que los alegados',
    x_vinnik_4: 'Son estimaciones, no hechos probados',
    x_trustee_1: 'Noviembre de 2017: petición de rehabilitación civil',
    x_trustee_2: 'Febrero de 2018: un examinador la recomienda',
    x_trustee_3: '22 de junio de 2018: el tribunal de Tokio la aprueba',
    x_trustee_4: 'Sin planes de reabrir la casa de cambio',
    x_court_1:
      'Transferencias a una cuenta en Dallas: ~33,5 M$ en 21 pagos (Japan Times, vía ITPro)',
    x_court_2: 'Registros manipulados: probado',
    x_court_3: 'Malversación: no se pudo determinar (sin contabilidad adecuada)',
    x_court_4: 'Pena: 2,5 años, suspendidos 4',
    x_unknowns_1: 'Bitcoin de clientes y propios: sin distinguir',
    x_unknowns_2: 'Robo de los 650.000: sin condena',
    x_unknowns_3: 'Fraude interno: solo hipótesis de críticos',
    x_unknowns_4: 'CNN: no se pudo leer (451)',
    x_whatnow_1: 'No dejes en una plataforma más de lo que puedas perder',
    x_whatnow_2: 'Pregunta cómo guarda las claves',
    x_whatnow_3: 'Pide pruebas de reservas',
    x_whatnow_4: 'Guardar tú mismo también tiene riesgos',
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
    keys: {
      kicker: 'Una idea clave',
      main: 'Quien tiene la clave, tiene las monedas',
      caption: 'Explicación general, no un detalle técnico de Mt. Gox.',
    },
    worth: {
      kicker: 'Patrimonio de Mt. Gox en junio de 2018',
      main: '~1.200 M$',
      caption:
        'Casi 170.000 bitcoin y otros tantos Bitcoin Cash, a precios de aquel día (Fortune).',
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

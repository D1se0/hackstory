/** Textos de la versión extendida de Stuxnet. */
export const filmEs = {
  title: 'Stuxnet, a fondo',
  subtitle: 'La historia completa del arma que rompió máquinas',
  intro:
    'Versión extendida y documental, de unos dieciséis minutos. Recreación educativa basada en las fuentes citadas al final: lo confirmado, lo informado por la prensa y lo discutido se distinguen en pantalla. Las imágenes son esquemas, no hay código ni órdenes reales.',
  steps: {
    revealed: {
      title: 'Agosto de 2002',
      narration:
        'Agosto de 2002. Un grupo de oposición iraní revela que, en pleno desierto, cerca de la ciudad de Natanz, Irán está levantando una gran instalación para enriquecer uranio. Hasta entonces, casi nadie fuera del país lo sabía. Es el comienzo de una historia que acabará en el primer ciberataque conocido contra máquinas industriales.',
      note: 'Fecha y origen según Wikipedia; las páginas consultadas discrepan sobre el nombre del grupo.',
      heading: 'Un secreto en el desierto',
      body: 'Enriquecer uranio sirve para fabricar combustible de centrales y, llevado mucho más lejos, para armas. Irán afirmaba que su programa era civil; muchos países no se fiaban.',
      technical:
        'En febrero de 2003, el director del OIEA visitó la planta: había 160 centrifugadoras terminadas y unas 1.000 más en construcción (Wikipedia, citando al OIEA).',
    },
    world: {
      title: 'Un conflicto con muchos escenarios',
      narration:
        'Natanz está en el desierto, al sur de Teherán. Desde Viena, el Organismo Internacional de la Energía Atómica inspecciona. Desde Nueva York, el Consejo de Seguridad impone sanciones: en 2010 son ya cuatro rondas. Irán sostiene que su programa es pacífico. Parar Natanz a bombazos significaría una guerra.',
      note: 'Cuatro rondas de sanciones de la ONU, según CBS/AP (noviembre de 2010).',
      heading: 'Presión diplomática y vigilancia',
      body: 'Inspecciones, sanciones y negociaciones llevaban años en marcha. Una opción militar era arriesgadísima. Alguien buscó una tercera vía: sabotear sin disparar.',
      technical:
        'Irán suspendió el enriquecimiento en 2004 durante negociaciones con la UE. El 10 de enero de 2006 retiró los precintos del OIEA y lo reanudó.',
      defense:
        'Cuando un conflicto político se traslada a las infraestructuras, la defensa deja de ser solo técnica.',
    },
    cascade: {
      title: 'Una cascada de máquinas frágiles',
      narration:
        'Una centrifugadora es un cilindro que gira a una velocidad vertiginosa para separar el uranio. Se agrupan en cascadas: en Natanz, de ciento sesenta y cuatro máquinas. Fíjate en los puntos grises: son máquinas aisladas porque algo ha fallado. Irán convivía con ese goteo de averías desde el primer día.',
      note: 'Esquema ilustrativo: la disposición real de las máquinas es otra.',
      heading: 'Un bosque de rotores',
      body: 'Cada punto es una máquina. Cuando una se estropea se aísla y la cascada sigue funcionando. Esa tolerancia a los fallos es la clave de cómo Irán sostenía su programa.',
      technical:
        'El modelo es la IR-1, de un diseño europeo de los años sesenta y setenta que llegó a Irán por la red de A. Q. Khan. Según Langner rinde, en el mejor de los casos, la mitad de lo teórico, y hasta 2012 se usaron cascadas de 164 máquinas.',
      defense:
        'Un sistema que cuenta con averías constantes necesita sus propias protecciones, y esas protecciones también son superficie de ataque.',
    },
    rpm: {
      title: 'Sesenta y tres mil vueltas',
      narration:
        'Sesenta y tres mil vueltas por minuto. A esa velocidad, un rotor metálico es una pieza extremadamente delicada: un poco de presión de más, o un giro más rápido de lo debido, y se estropea. Esa fragilidad física será la verdadera diana del ataque. No el ordenador: la máquina.',
      note: 'Dato de Khan citado por Langner.',
      heading: 'La debilidad está en la física',
      body: 'Un ataque que quiera romper algo necesita conocer cómo se rompe. Aquí, la debilidad no era un programa mal escrito sino un rotor que no perdona excesos.',
      technical:
        'La tensión en la pared del rotor depende de la velocidad y de la presión del gas. A temperatura ambiente, el hexafluoruro de uranio solidifica hacia los 100 milibares (Langner).',
      defense:
        'Conocer las debilidades físicas de lo que controlas importa tanto como conocer las del software.',
    },
    layers: {
      title: 'Tres capas',
      narration:
        'Para entender el ataque hay que ver tres capas. Arriba, los ordenadores con Windows. En medio, los controladores industriales, que dan órdenes en tiempo real. Abajo, la física: válvulas, motores y rotores. Un ataque ciberfísico necesita las tres: una para entrar, otra para manipular y la última para dañar.',
      note: 'Esquema de Langner.',
      heading: 'Del bit al rotor',
      body: 'Un fallo informático normal acaba en una pantalla. Aquí, cada capa abre la siguiente, hasta llegar a algo que se rompe de verdad.',
      technical:
        'Langner distingue la capa informática (propagación), la de sistemas de control (manipulación del proceso) y la física (daño aprovechando una fragilidad física).',
      defense: 'Defender solo la capa informática deja abiertas las otras dos.',
    },
    protection: {
      title: 'La protección que se convirtió en puerta',
      narration:
        'Irán diseñó un sistema de protección propio para aguantar las averías. Tres válvulas rápidas por centrifugadora aíslan la que vibra. Además, una válvula de escape por etapa suelta la presión sobrante a un sistema de vaciado. Una solución sobre otra solución: funcional, pero con un punto débil que alguien supo ver.',
      note: 'Según el análisis de Langner.',
      heading: 'Un parche sobre un parche',
      body: 'Cuando varias máquinas se aíslan en la misma etapa, el gas sube de presión. La solución fue una válvula de escape. Todo depende de que los sensores de presión digan la verdad.',
      technical:
        'Cada controlador Siemens S7-417 de este sistema gobierna hasta seis cascadas (984 centrifugadoras), según Langner.',
      defense: 'Una protección demasiado ingeniosa concentra el riesgo en pocos componentes.',
    },
    olympic: {
      title: 'Juegos Olímpicos',
      narration:
        'Según la prensa, Estados Unidos e Israel eligieron otro camino: una operación secreta llamada Juegos Olímpicos, empezada en tiempos de Bush y ampliada por Obama. Ningún gobierno la ha confirmado de forma oficial. Lo que sigue cuenta lo que se sabe del arma; de sus autores, solo lo que se ha informado.',
      note: 'Atribución según la prensa (vía Wikipedia): ningún gobierno la ha confirmado.',
      heading: 'Sabotear sin disparar',
      body: 'La idea era retrasar el programa nuclear sin una guerra. Sabotear equipos con piezas manipuladas ya se había hecho; Stuxnet llevó esa idea al mundo digital.',
      technical:
        'El New York Times (junio de 2012) atribuyó la operación a Estados Unidos con la colaboración de Israel. Wikipedia sitúa el inicio en 2006. Ni EE. UU. ni Israel la han reconocido abiertamente.',
      defense:
        'Atribuir un ataque exige cautela: los indicios técnicos rara vez prueban quién lo ordenó.',
    },
    versions: {
      title: 'Una familia de armas',
      narration:
        'El arma tuvo varias versiones. La más antigua conocida es una muestra enviada en 2007 a un servicio de análisis colectivo, que nadie entendió. Hay otra compilada en junio de 2009, otra en marzo de 2010 y una última en abril. Esta es la que acabaría llamando la atención de medio mundo.',
      note: 'Fechas de compilación según Symantec; la muestra de 2007, según Langner.',
      heading: 'Tres versiones y una pista antigua',
      body: 'Cada versión cambia el modo de entrar y de actuar. La primera era discreta; la última, mucho más ruidosa, y por eso se descubrió.',
      technical:
        'Symantec analizó 3.280 muestras y halló tres variantes. La de marzo de 2010 causó el 69 % de las infecciones. La de abril es casi idéntica.',
      defense:
        'Conserva las muestras que tus herramientas dejaron sin clasificar: pueden guardar pistas años después.',
    },
    twoattacks: {
      title: 'Dos ataques en uno',
      narration:
        'Dentro del programa hay dos ataques distintos. El primero, mucho más complejo, buscaba sobrecargar la presión de las máquinas. El segundo, más sencillo y más ruidoso, cambiaba la velocidad de giro. Durante años, casi todo el mundo habló solo del segundo.',
      note: 'Según Langner (2013).',
      heading: 'Presión y velocidad',
      body: 'Los dos buscan lo mismo, un rotor estropeado, por caminos distintos. Y atacan componentes diferentes de la planta.',
      technical:
        'No hay coordinación entre ambos en el código: son independientes. En la versión de 2009 el de presión sigue en el programa, pero ya no se ejecuta.',
      defense:
        'Un arma con dos tácticas obliga a revisar todos los controladores, no solo los que ya levantaron sospechas.',
    },
    sealed: {
      title: 'Cerrar las salidas',
      narration:
        'Así funciona, en esencia, el ataque de presión. El programa cierra las salidas de gas de la cascada, de forma que el gas entra pero no sale. La presión sube en las máquinas que siguen conectadas y el rotor sufre. Los atacantes vigilaban de cerca para parar a tiempo: buscaban desgaste, no una explosión.',
      note: 'Esquema ilustrativo del análisis de Langner.',
      heading: 'Estrés en lugar de estallido',
      body: 'Provocar una avería espectacular habría delatado el sabotaje. Un desgaste lento parece un fallo normal de unas máquinas ya poco fiables.',
      technical:
        'Para que el sistema de protección no lo corrigiera, el programa alteraba lo que los sensores de presión indicaban; según Langner, con cierta incertidumbre.',
      defense:
        'Las lecturas de un sensor no son la realidad: contrástalas con medidas independientes.',
    },
    loop: {
      title: 'El bucle de veintiún segundos',
      narration:
        'Mientras tanto, la sala de control veía otra cosa. El programa grababa veintiún segundos de lecturas normales y los repetía en bucle sobre las pantallas, de modo que ni los operadores ni las alarmas notaban nada. Es el truco del ladrón de película: el vigilante mira un vídeo de la sala vacía.',
      note: 'Solo el ataque de presión repetía lecturas grabadas; el de velocidad no (Langner).',
      heading: 'La pantalla que miente',
      body: 'Cuando la pantalla y la realidad se separan, nadie reacciona a tiempo. A la izquierda, lo que pasa de verdad; a la derecha, lo que ve el operador.',
      technical:
        'Según Langner, se grababan 21 segundos de señales de entrada y se repetían mientras duraba el ataque. El código legítimo seguía funcionando con valores falsos.',
      defense: 'La pantalla del operador debe poder contrastarse con una medida independiente.',
    },
    speed: {
      title: 'Un motor fuera de control',
      narration:
        'En la versión posterior, el truco cambia: se manipulan los motores. Se aumenta la velocidad de giro hasta unas ochenta y cuatro mil seiscientas vueltas durante quince minutos y, en otra ejecución, se frena casi del todo y se vuelve a acelerar. El ataque se repetía más o menos una vez al mes.',
      note: 'Valores de Langner; la gráfica usa la frecuencia de los motores, no las rpm.',
      heading: 'Acelerar, frenar, esperar',
      body: 'Un rotor que pasa por ciertas velocidades críticas sufre mucho. El ataque lo hacía a propósito, con calma, para no levantar sospechas.',
      technical:
        'El programa subía el giro de 63.000 a unas 84.600 rpm durante quince minutos, y en otra ejecución lo llevaba casi a cero. El efecto no es determinista: da buenas probabilidades de dañar, no certeza (Langner).',
      defense:
        'Los límites físicos de seguridad deben estar en el propio equipo, fuera del alcance del software que lo controla.',
    },
    lowyield: {
      title: 'Un arma de bajo rendimiento',
      narration:
        'Para Langner, esto no fue un golpe para destruir Natanz de una vez. Irán tenía miles de centrifugadoras de reserva, así que una destrucción masiva no habría frenado su programa mucho más. Lo que hacía el arma era desgastar máquinas poco a poco y desesperar a los ingenieros: un arma de bajo rendimiento, por diseño.',
      note: 'Interpretación de Langner: ni los atacantes ni Irán la han confirmado.',
      heading: 'Estrangular, no matar',
      body: 'En 2010 Irán tenía operativas unas cuatro mil centrifugadoras y unas cinco mil en reserva. Un golpe único se habría repuesto. Un desgaste continuo, además, hacía parecer incompetentes a sus ingenieros.',
      technical:
        'Langner estima el retraso causado en unos dos años; es su propia estimación. ISIS (Albright) es más cauto sobre el efecto global.',
      defense:
        'Un ataque que se parece a una avería normal es mucho más difícil de detectar que uno espectacular.',
    },
    airgap: {
      title: 'Aislada de internet',
      narration:
        'La red de Natanz está aislada de internet: a ese aislamiento se le llama hueco de aire. Los ordenadores de ingeniería, con el software de Siemens, programan los controladores, que a su vez mueven las máquinas. Desde fuera no hay un camino directo: tendrá que cruzarlo alguien desde dentro, sin saberlo.',
      note: 'Esquema ilustrativo.',
      heading: 'El «hueco de aire»',
      body: 'Separar físicamente una red de internet es una buena protección, pero no absoluta: los programas y los datos tienen que entrar de alguna manera.',
      technical:
        'Los ordenadores de ingeniería son Windows corrientes con el programa del fabricante. Muchos controladores solo se configuran en local, por eso los portátiles son tan habituales (Langner).',
      defense: 'Un aislamiento sin control de lo que entra es una puerta que nadie vigila.',
    },
    crossing: {
      title: 'Cómo cruzó el hueco',
      narration:
        'Nadie sabe con certeza cómo cruzó el hueco. Se barajan tres hipótesis: el portátil de un contratista, una memoria USB o un agente infiltrado. De la última informó la prensa neerlandesa en 2024, con una fuente anónima. No está confirmada, y otros expertos la ponen en duda.',
      note: 'Ninguna de las tres hipótesis está confirmada.',
      heading: 'Tres hipótesis, ninguna probada',
      body: 'Los investigadores creen que llegó a través de terceros con acceso a la planta. Es la explicación más aceptada, no un hecho probado.',
      technical:
        'Symantec rastreó las infecciones hasta cinco organizaciones (una inferencia a partir de nombres de dominio). La primera versión debía instalarse físicamente y no se propagaba sin el software de ingeniería.',
      defense:
        'Los proveedores y contratistas forman parte de tu red aunque no estén dentro. Revisa sus equipos antes de conectarlos.',
    },
    signed: {
      title: 'Con firma de confianza',
      narration:
        'Para que Windows lo aceptara, parte del programa iba firmada con certificados digitales de dos empresas reales: Realtek y JMicron. Una firma válida es como un uniforme: abre puertas. Los certificados se revocaron en julio de 2010, pero cómo se obtuvieron sus claves sigue sin explicarse en público.',
      note: 'Fechas de revocación: Symantec. Que los certificados fueran «robados» es una inferencia.',
      heading: 'El uniforme robado',
      body: 'Una firma dice «esto lo hizo esta empresa y nadie lo ha cambiado». Con las claves de la empresa, el malware parecía un controlador legítimo.',
      technical:
        'El certificado de Realtek se revocó el 16 de julio de 2010 y el de JMicron el 22. Symantec trata la obtención de ambos como especulación.',
      defense:
        'Una firma válida no garantiza que algo sea bueno. Las claves de firma deben guardarse en dispositivos protegidos.',
    },
    fiveorgs: {
      title: 'Cinco organizaciones',
      narration:
        'Symantec reconstruyó el principio de la epidemia. Casi doce mil infecciones remontaban a solo diez infecciones iniciales en cinco organizaciones. Eso sugiere un ataque dirigido, no una explosión al azar. Pero es una deducción a partir de los nombres de los equipos, y la propia Symantec pide cautela con las conclusiones.',
      note: 'Inferencia de Symantec a partir de nombres de dominio; no confirmada.',
      heading: 'El rastro de las primeras víctimas',
      body: 'Siguiendo el rastro hacia atrás, casi todo salía de unas pocas organizaciones. Eso apunta a un objetivo concreto, aunque no dice quién estaba detrás.',
      technical:
        'Symantec registró unos 1.800 nombres de dominio. Advierte que los tiempos pueden fallar por zonas horarias o relojes mal ajustados, y desaconseja sacar conclusiones de atribución.',
      defense: 'Cuantas menos organizaciones compartan acceso, menos canales hay para un contagio.',
    },
    trusted: {
      title: 'No se escapó: viajó',
      narration:
        'Una leyenda dice que escapó por un error y se coló en internet. Según Langner, no pudo ser así: un controlador infectado no contiene el programa que infecta ordenadores. Lo más probable es que viajara en el portátil de un contratista que trabajaba para otros clientes y, por redes de confianza y conexiones remotas, diera la vuelta al mundo.',
      note: 'Análisis de Langner. La versión de un «error» la cuenta la prensa (vía Wikipedia).',
      heading: 'Las redes de confianza también viajan',
      body: 'Los contratistas trabajan para varios clientes. Cada portátil infectado es un puente. Y muchas conexiones remotas extienden una «red local» por continentes.',
      technical:
        'El programa informaba de direcciones y nombres de equipos infectados a sus servidores de mando: los atacantes parecían esperar y aceptar el contagio de equipos ajenos (Langner).',
      defense:
        'Las conexiones de confianza, como VPN o carpetas compartidas, también propagan lo malo.',
    },
    hosts: {
      title: 'Cien mil equipos',
      narration:
        'A finales de septiembre de 2010, Symantec contaba unos cien mil equipos infectados. Cerca del sesenta por ciento estaba en Irán. Fuera de allí, el programa apenas hacía nada: se limitaba a copiarse. Solo actuaba si encontraba el software y la configuración exactos de su objetivo.',
      note: 'Cuadrícula ilustrativa: cada celda no es un equipo real. Datos de Symantec.',
      heading: 'Mucho contagio, poco daño',
      body: 'La infección no mide el impacto. Casi todos los equipos infectados quedaron intactos, porque no eran el objetivo.',
      technical:
        'Los recuentos salen de las conexiones a los servidores de mando, así que solo cuentan equipos que pudieron conectarse. Symantec atribuye la caída en Irán del 22 de agosto a que Irán bloqueó conexiones.',
      defense:
        'Un programa muy específico puede infectar mucho y dañar poco: infectar no es lo mismo que atacar.',
    },
    spreadmap: {
      title: 'Un contagio global',
      narration:
        'El contagio llegó a muchos países. Según el análisis de Cert-IST de septiembre de 2010, los más afectados, en proporción, eran Irán, Indonesia e India. Symantec detectó conexiones desde más de ciento cincuenta y cinco países. Para la mayoría de las víctimas, Stuxnet fue un programa raro que no llegó a hacer nada.',
      note: 'No se pudo leer el reparto exacto por país.',
      heading: 'Daños colaterales de un arma precisa',
      body: 'Un arma dirigida contra una planta acabó en miles de ordenadores ajenos. Es el riesgo de usar un programa que se copia solo.',
      technical:
        'Symantec: más de 40.000 direcciones externas desde más de 155 países. Cert-IST: Irán, Indonesia e India fueron los más afectados en porcentaje.',
      defense: 'Una herramienta de ataque que se copia a sí misma no distingue entre objetivos.',
    },
    expiry: {
      title: 'Un arma con reloj',
      narration:
        'El arma llevaba un reloj. Según Symantec, tras el veinticuatro de junio de dos mil doce dejaba de infectar, y su propagación por memorias USB tenía otros límites: no infectaba desde una memoria con una infección de más de veintiún días. Un arma con fecha de caducidad, que aun así sus autores no podían recoger de vuelta.',
      note: 'Datos de Symantec y de Langner.',
      heading: 'Precisa, pero fuera de control',
      body: 'Los límites de fecha y de tiempo hacían la propagación más controlada. Pero una vez suelta, no había botón de parada.',
      technical:
        'Langner: los atacantes no tenían forma técnica de detener la campaña; el control remoto se perdió en agosto de 2010, cuando Irán bloqueó las comunicaciones con los servidores de mando.',
      defense: 'Que un programa caduque no te protege mientras está activo.',
    },
    minsk: {
      title: 'Minsk, junio de 2010',
      narration:
        'El diecisiete de junio de 2010, una empresa antivirus bielorrusa que casi nadie conocía, VirusBlokAda, avisa de un programa extraño. Lo bautiza Rootkit.Tmphider. Nadie sospecha aún que sea algo especial, pero el aviso cae en manos de la industria y, en cuestión de semanas, el mundo sabrá que estaba ante algo nuevo.',
      note: 'Fecha y nombre inicial según Cert-IST y la tabla de Symantec.',
      heading: 'El aviso que nadie esperaba',
      body: 'No fue un gran laboratorio quien dio la voz de alarma, sino una pequeña empresa, que se tropezó con algo que estaba pensado para pasar desapercibido.',
      technical:
        'VirusBlokAda lo notificó el 17 de junio de 2010 como RootkitTmphider. Symantec lo detectó como W32.Temphid el 13 de julio y lo renombró W32.Stuxnet el 19.',
      defense:
        'Compartir muestras sospechosas con la industria, aunque parezcan menores, puede destapar una campaña entera.',
    },
    name: {
      title: 'Un nombre accidental',
      narration:
        'Los analistas lo bautizaron Stuxnet con letras tomadas de dos archivos que encontraron dentro del código. No es un nombre de sus autores, que, según la prensa, lo llamaban Juegos Olímpicos. Un nombre accidental para un arma muy deliberada.',
      note: 'Origen del nombre según Wikipedia; no se pudo comprobar en una fuente primaria.',
      heading: 'Cómo se llamó',
      body: 'El nombre sale de fragmentos del propio código: «.stub» y «mrxnet.sys». Los nombres que dan los analistas no dicen nada de quienes escribieron el arma.',
      technical:
        'Symantec la llamó primero W32.Temphid y, desde el 19 de julio de 2010, W32.Stuxnet.',
      defense:
        'Un nombre, una cadena o una fecha dentro de un programa no prueban quién lo escribió.',
    },
    summer: {
      title: 'Un verano de alarma',
      narration:
        'En pocas semanas, la industria se movilizó. El dieciséis de julio, Microsoft avisa del fallo de los accesos directos y se revoca el primer certificado. El diecinueve, Siemens investiga y Symantec lo rebautiza Stuxnet. El dos de agosto sale el parche. Y el treinta de septiembre, Symantec publica el análisis completo.',
      note: 'Fechas de la tabla de Symantec y de Cert-IST.',
      heading: 'De la sospecha al parche',
      body: 'Un fallo en Windows, un certificado robado y un objetivo industrial: tres piezas que obligaron a Microsoft, Siemens y las empresas antivirus a trabajar a la vez.',
      technical:
        'MS10-046 (fallo de accesos directos) se parcheó el 2 de agosto de 2010. Symantec informó de la inyección en controladores el 6 de agosto y publicó su análisis completo el 30 de septiembre.',
      defense:
        'Aplica los parches con rapidez y revisa la revocación de certificados de tus fabricantes.',
    },
    puzzle: {
      title: 'Lo que no encajaba',
      narration:
        'Los analistas no se creían lo que veían. Un gusano con varios fallos de Windows sin parchear, controladores con firma válida y un interés muy particular: solo buscaba ordenadores con el software de Siemens para autómatas. Symantec llegó a pensar que el objetivo sería una planta de gas o una central eléctrica.',
      note: 'Consola explicativa basada en el informe de Symantec; no son órdenes reales.',
      heading: 'Demasiado sofisticado para ser casual',
      body: 'Cada pieza, por separado, ya era valiosa. Juntas, en un solo programa, y con un objetivo tan específico, no parecían obra de aficionados.',
      technical:
        'El informe incluye fallos ya públicos (MS08-067, el servicio de impresión), así que «cuatro días cero» es el recuento del documento, discutido.',
      defense: 'Una amenaza muy específica suele llevar una inteligencia previa sobre su víctima.',
    },
    lab: {
      title: 'El laboratorio de Langner',
      narration:
        'Fue un equipo de seguridad industrial quien unió las piezas. Ralph Langner y los suyos analizaron cómo el programa manipulaba los controladores y entendieron que no iba contra cualquier planta, sino contra una configuración muy concreta. En su laboratorio vieron un tráfico que, dice, no se podía pasar por alto.',
      note: 'Fuentes: informe de Langner (2013) y descripción de su charla TED.',
      heading: 'Del código a la física',
      body: 'Comprender el programa no bastaba: hubo que entender también la planta, sus controladores y el proceso que gobernaban. Ahí está la clave del descubrimiento.',
      technical:
        'La descripción de su charla TED (2011) dice que ayudó a descifrar el código y descubrir su objetivo final.',
      defense:
        'Los expertos en control industrial y los de seguridad informática necesitan trabajar juntos.',
    },
    a26: {
      title: 'Once cascadas desconectadas',
      narration:
        'Y entonces, ¿hizo daño? Las inspecciones del OIEA dan una pista. En febrero de 2010 constataron que once de las dieciocho cascadas de un módulo, el A26, estaban desconectadas. El Instituto ISIS calcula que Irán retiró unas mil centrifugadoras entre finales de 2009 y principios de 2010. Pero ISIS lo llama hipótesis: hay otras explicaciones posibles.',
      note: 'Presentado por ISIS como hipótesis; otras causas: defectos de fabricación o montaje.',
      heading: 'Una pista, no una prueba',
      body: 'El número encaja con lo que se esperaría de Stuxnet, pero no demuestra que fuera la causa. Irán nunca confirmó un ataque a Natanz.',
      technical:
        'Las 11 cascadas desconectadas contenían 1.804 centrifugadoras. ISIS dice que «Stuxnet es una explicación razonable, pero quedan preguntas», y sus cifras parten de fuentes cercanas al OIEA no citadas.',
      defense:
        'Una correlación temporal no es una prueba: busca siempre explicaciones alternativas.',
    },
    admission: {
      title: 'Irán lo reconoce',
      narration:
        'Irán lo negó al principio. El veintinueve de noviembre de 2010, su presidente reconoció que un programa malicioso había creado problemas a un número limitado de centrifugadoras, y que ya estaban resueltos. Pocas semanas antes, Irán había parado un tiempo el enriquecimiento sin dar explicaciones.',
      note: 'Fuente: CBS/AP, 29 de noviembre de 2010 (traducción de las palabras citadas).',
      heading: 'Una admisión parcial',
      body: 'Fue el primer reconocimiento público de un daño: breve, limitado y presentado como ya resuelto.',
      technical:
        'El vicepresidente Salehi dijo el 23 de noviembre que el programa llevaba en Irán «un año y varios meses». Irán nunca confirmó que el ataque llegara a Natanz.',
      defense: 'Las organizaciones que admiten un incidente a tiempo ayudan a otras a defenderse.',
    },
    attribution: {
      title: '¿Quién lo hizo?',
      narration:
        'Según la prensa, Estados Unidos e Israel, dentro de la operación Juegos Olímpicos. Ningún gobierno lo ha reconocido de forma oficial. Kaspersky dijo que solo pudo hacerse con apoyo de un Estado. Y Symantec advierte de que no hay que sacar conclusiones de detalles del código: un nombre o una fecha pueden ser casualidad, o un señuelo.',
      note: 'Todo en esta página es atribución por prensa o análisis: no hay confirmación oficial.',
      heading: 'Lo informado, lo confirmado y lo prudente',
      body: 'En lo que toca a los autores, todo es informado o deducido. Lo seguro es el arma; lo demás son informes y análisis.',
      technical:
        'Symantec advierte expresamente a los lectores contra sacar conclusiones de atribución. Kaspersky, citado por Wikipedia: solo con apoyo de un Estado.',
      defense:
        'Los indicios técnicos casi nunca prueban quién ordenó un ataque: la atribución es política además de técnica.',
    },
    depth: {
      title: 'Defensa en capas',
      narration:
        'Entonces, ¿qué enseñó Stuxnet a los defensores? Que las defensas hay que pensarlas en capas. Un perímetro que se salta, una red que se cuela, controladores que se manipulan y un proceso físico que debe poder vigilarse por su cuenta. Langner insiste: confiar solo en el aislamiento, el antivirus y los parches es no haber entendido cómo funcionó el ataque.',
      note: 'Según Langner (2013) y NIST SP 800-82.',
      heading: 'Si falla una, que quede otra',
      body: 'Cada capa defensiva debe asumir que la anterior ya cayó. El orden es de fuera hacia dentro, hasta el último seguro: el proceso físico.',
      technical:
        'Langner señala que reforzar el aislamiento, el antivirus y los parches no basta frente a ataques que actúan en el controlador. NIST SP 800-82 propone defensa en profundidad para sistemas industriales.',
      defense:
        'Pregúntate qué capa te protegería si falla la primera, y si esa capa se probó alguna vez.',
    },
    opening: {
      title: 'El acto de apertura',
      narration:
        'Para Langner, el mayor efecto de Stuxnet no se vio en Natanz sino en la estrategia militar: Estados Unidos invirtió mucho en capacidades ofensivas y en su Cyber Command. Y un arma nacida contra la proliferación nuclear abrió la puerta a otra proliferación mucho más difícil de controlar: la de las armas digitales.',
      note: 'Valoración de Langner (2013): no es un hecho verificado por terceros.',
      heading: 'Un antes y un después',
      body: 'No importa tanto lo que logró en Natanz como lo que demostró: que un programa puede romper una máquina. Desde entonces, otros lo han intentado.',
      technical:
        'Langner calcula que unas 30 naciones tienen programas ofensivos en el ciberespacio, y sostiene que cualquier atacante serio copiará sus técnicas.',
      defense:
        'Los defensores deben entender las técnicas de Stuxnet tan bien, o mejor, que los atacantes.',
    },
    defense: {
      title: 'Cómo se reduce el riesgo',
      narration:
        'Segmentar la red industrial, comprobar la lógica de los controladores, medir el proceso por un segundo camino, controlar memorias y portátiles, vigilar a los contratistas y preparar la respuesta. No es magia: es no depender de que ninguna capa falle.',
      heading: 'Lo básico, bien hecho',
      body: 'Ninguna medida es magia. Es la suma de segmentación, integridad, medidas independientes, control de medios y contratistas, y práctica de respuesta.',
      technical:
        'NIST SP 800-82 recomienda segmentar, restringir el acceso, comprobar la integridad y supervisar los sistemas de control industrial.',
      defense: 'Revisa hoy qué entra en tu red industrial, cómo, y quién puede comprobarlo.',
    },
  },
  places: {
    natanz: 'Natanz',
    tehran: 'Teherán',
    vienna: 'Viena (OIEA)',
    newyork: 'Nueva York (ONU)',
    washington: 'Washington',
    jerusalem: 'Jerusalén',
    iran: 'Irán',
    indonesia: 'Indonesia',
    india: 'India',
    minsk: 'Minsk',
  },
  nodes: {
    internet: 'Internet',
    office: 'Red de oficina',
    engineering: 'Portátil de ingeniería',
    plc: 'Controlador (PLC)',
    rotors: 'Centrifugadoras',
    realtek: 'Certificado de Realtek',
    jmicron: 'Certificado de JMicron',
    driver: 'Controlador firmado',
    windows: 'Windows',
    plant: 'Planta objetivo',
    contractor: 'Portátil de un contratista',
    otherclient: 'Otro cliente (ejemplo)',
    vpn: 'Acceso remoto',
    world: 'Resto del mundo',
  },
  terminal: { title: 'consola explicativa' },
  lines: {
    flaws: 'Cuatro fallos de Windows sin parchear (según Symantec; discutido)',
    signed: 'Controladores con firma válida de dos empresas reales',
    step7: 'Solo se interesa por equipos con el software Step 7 de Siemens',
    guess: 'Primera hipótesis de Symantec: una planta de gas o una central eléctrica',
    hosts: 'Unos 100.000 equipos infectados a finales de septiembre',
  },
  counters: {
    centrifuges: 'centrifugadoras por cascada',
    hosts: 'equipos infectados (Symantec)',
    cascades: 'cascadas desconectadas (OIEA)',
  },
  control: {
    real: 'Lo que pasa en la sala de máquinas',
    screen: 'Lo que ve el operador',
    live: 'Lecturas en directo',
    looping: 'Grabación repetida en bucle',
    pressure: { label: 'Presión (100 = normal)', unit: '%' },
    speed: { label: 'Frecuencia de los motores', unit: 'Hz' },
  },
  milestones: {
    sample07: '2007: primera muestra conocida; nadie la entiende',
    jun09: 'Variante más antigua analizada',
    mar10: 'La variante de más contagio',
    apr10: 'Casi idéntica a la anterior',
    found: 'VirusBlokAda la detecta',
    jun17: 'VirusBlokAda la detecta',
    jul16: 'Aviso de Microsoft; se revoca un certificado',
    jul19: 'Siemens investiga; nace el nombre Stuxnet',
    aug02: 'Parche MS10-046',
    sep30: 'Análisis completo de Symantec',
  },
  layers: {
    it: {
      name: 'Capa informática',
      desc: 'Redes, Windows y programas de gestión. Por aquí se propaga el programa.',
    },
    control: {
      name: 'Capa de control',
      desc: 'Controladores industriales y convertidores de frecuencia. Por aquí se manipula el proceso.',
    },
    physical: {
      name: 'Capa física',
      desc: 'Válvulas, motores y rotores. Aquí se produce el daño.',
    },
    perimeter: {
      name: 'Perímetro y aislamiento',
      desc: 'Control de lo que entra y de lo que sale de la red.',
    },
    network: { name: 'Red industrial', desc: 'Segmentación y vigilancia del tráfico entre zonas.' },
    controllers: { name: 'Controladores', desc: 'Comprobar que su lógica no ha sido alterada.' },
    process: {
      name: 'Proceso físico',
      desc: 'Medidas independientes y límites de seguridad en el propio equipo.',
    },
  },
  grid: {
    cascade: {
      title: 'Una cascada de 164 centrifugadoras',
      ok: 'En servicio',
      isolated: 'Aislada por avería',
    },
    sealed: {
      title: 'Una cascada bajo presión',
      ok: 'En servicio',
      isolated: 'Aislada: sin salida de gas',
    },
    hosts: {
      title: 'Equipos infectados (Symantec, 29 de septiembre de 2010)',
      ok: 'Sin infectar',
      damaged: 'En Irán (~60 %)',
      infected: 'Resto del mundo',
    },
    a26: {
      title: 'Módulo A26 (febrero de 2010, OIEA)',
      ok: 'Cascada conectada',
      isolated: 'Cascada desconectada',
    },
  },
  docs: {
    cps: {
      title: 'Sistema de protección de cascada',
      stamp: 'Según Langner',
      l1: 'Tres válvulas de cierre rápido por cada centrifugadora.',
      l2: 'Si una vibra, se aísla y la cascada sigue funcionando.',
      l3: 'Los técnicos la sustituyen sin parar el proceso.',
      l4: 'De ahí los puntos grises en las pantallas de Natanz.',
    },
    workaround: {
      title: 'El parche sobre el parche',
      stamp: 'Punto débil',
      l1: 'Varias máquinas aisladas en una etapa suben la presión del gas.',
      l2: 'Una válvula de escape por etapa la libera hacia el sistema de vaciado.',
      l3: 'Todo depende de sensores de presión fiables.',
    },
    pressure: {
      title: 'Ataque de sobrepresión',
      stamp: 'Variante de 2007',
      l1: 'Va contra el sistema de protección de cascada.',
      l2: 'Se instala en los controladores S7-417.',
      l3: 'Es unas diez veces más complejo que el otro.',
      l4: 'Con la versión de 2009 queda inactivo.',
    },
    rotor: {
      title: 'Ataque de velocidad',
      stamp: 'Variante de 2009–2010',
      l1: 'Va contra los convertidores de frecuencia que mueven los rotores.',
      l2: 'Se instala en controladores S7-315, uno por cascada.',
      l3: 'Es más simple, pero trae un modo de contagio mucho más agresivo.',
      l4: 'Su ruido lo hizo visible y permitió descubrirlo.',
    },
    contractor: {
      title: 'Hipótesis 1: un contratista',
      stamp: 'Hipótesis',
      l1: 'Empresas externas trabajan en la planta y en otros clientes.',
      l2: 'Su portátil de ingeniería es el vehículo ideal.',
      l3: 'Es la explicación más aceptada, no un hecho probado.',
    },
    usbtheory: {
      title: 'Hipótesis 2: una memoria USB',
      stamp: 'Hipótesis',
      l1: 'La primera versión conocida debía instalarse físicamente.',
      l2: 'Podía viajar en un archivo de configuración infectado.',
      l3: 'Sin el software de ingeniería para abrirlo, no se propagaba.',
    },
    dutch: {
      title: 'Hipótesis 3: un agente infiltrado',
      stamp: 'No confirmado',
      l1: 'De Volkskrant (2024): un ingeniero reclutado por la inteligencia neerlandesa.',
      l2: 'Habría introducido el programa, según una fuente anónima.',
      l3: 'Otros expertos lo ponen en duda.',
      l4: 'No hay confirmación oficial.',
    },
    lab: {
      title: 'Lo que vio Langner',
      stamp: 'Fuente: Langner',
      l1: 'Un equipo infectado consultaba a los controladores cada cinco segundos.',
      l2: 'Pedía datos fuera de los bloques legítimos.',
      l3: 'En un laboratorio bien montado, ese tráfico era imposible de pasar por alto.',
      l4: 'Apuntaba a un ataque en la capa del controlador.',
    },
    anecdote: {
      title: 'Una anécdota',
      stamp: 'Una sola fuente',
      l1: 'Según Langner, un entonces miembro del CERT de Irán le dijo que no hicieron pruebas propias en 2010.',
      l2: 'Seguían sus revelaciones con curiosidad.',
      l3: 'No hay otra fuente que lo confirme.',
    },
    reported: {
      title: 'Lo que dice la prensa',
      stamp: 'Informado',
      l1: 'El New York Times (2012): operación «Juegos Olímpicos» de EE. UU. con Israel.',
      l2: 'Iniciada bajo Bush y continuada bajo Obama, según esas fuentes.',
      l3: 'Fuentes anónimas del gobierno estadounidense.',
    },
    unconfirmed: {
      title: 'Lo que no consta',
      stamp: 'Sin confirmar',
      l1: 'Ningún gobierno ha reconocido oficialmente su autoría.',
      l2: 'Irán lo atribuye a EE. UU. e Israel (declaración de su gobierno).',
      l3: 'El reparto de papeles entre ambos viene solo de la prensa.',
    },
    caution: {
      title: 'La cautela de los analistas',
      stamp: 'Prudencia',
      l1: 'Kaspersky: solo pudo hacerse con apoyo de un Estado.',
      l2: 'Symantec: no sacar conclusiones de detalles del código.',
      l3: 'Los indicios técnicos casi nunca prueban quién lo ordenó.',
    },
  },
  cards: {
    revealed: {
      kicker: 'Agosto de 2002',
      main: 'Natanz',
      caption:
        'Un grupo de oposición iraní revela una instalación secreta de enriquecimiento de uranio en el desierto.',
    },
    rpm: {
      kicker: 'Revoluciones por minuto',
      main: '63.000',
      caption: 'La velocidad de trabajo de un rotor IR-1, según Khan (citado por Langner).',
    },
    lowyield: {
      kicker: 'Ralph Langner, 2013',
      main: 'Podían haberle roto el cuello a la víctima, pero eligieron ahogarla de forma periódica y continua.',
      caption:
        'Traducción libre. Para Langner, Stuxnet era un arma de bajo rendimiento por diseño.',
    },
    fiveorgs: {
      kicker: 'Cinco organizaciones',
      main: '12.000',
      caption:
        'Infecciones que Symantec rastreó hasta unas diez infecciones iniciales, en cinco organizaciones. Inferencia a partir de nombres de dominio.',
    },
    expiry: {
      kicker: 'La fecha de caducidad',
      main: '24 jun 2012',
      caption: 'Después de esa fecha, el programa dejaba de infectar (Symantec).',
    },
    name: {
      kicker: '¿Por qué se llama así?',
      main: 'Stuxnet',
      caption:
        'El nombre sale de fragmentos del código («.stub» y «mrxnet.sys»), según Wikipedia. Lo eligieron los analistas.',
    },
    admission: {
      kicker: '29 de noviembre de 2010',
      main: 'Consiguió crear problemas a un número limitado de nuestras centrifugadoras.',
      caption: 'El presidente de Irán sobre el programa malicioso (CBS/AP, traducción libre).',
    },
    opening: {
      kicker: 'Ralph Langner, 2013',
      main: 'Será recordado como el acto de apertura de la guerra cibernética.',
      caption: 'Traducción libre de su informe «To Kill a Centrifuge».',
    },
  },
  measures: {
    segment: 'Segmentar la red industrial',
    logic: 'Comprobar la lógica de los controladores',
    process: 'Medir el proceso por un segundo camino',
    media: 'Controlar memorias y portátiles',
    contractors: 'Vigilar a contratistas y accesos remotos',
    response: 'Plan de respuesta para sistemas industriales',
  },
  ending: {
    stats: {
      centrifuges: { value: '{{n, number}}', label: 'centrifugadoras por cascada en Natanz' },
      hosts: {
        value: '~{{n, number}}',
        label: 'equipos infectados (Symantec, septiembre de 2010)',
      },
      iran: { value: '~{{n, number}} %', label: 'de ellos, en Irán' },
      cascades: {
        value: '{{n, number}}',
        label: 'cascadas desconectadas en el módulo A26 (OIEA, febrero de 2010)',
      },
    },
    lessons: {
      layers: 'Un ataque ciberfísico cruza tres capas: informática, de control y física.',
      airgap: 'El aislamiento no basta: todo lo que entra puede ser el vehículo.',
      screens: 'Una pantalla puede mentir: hacen falta medidas independientes.',
      attribution: 'Casi todo lo que sabemos de sus autores es atribución por prensa.',
      proliferation:
        'Un arma contra la proliferación nuclear abrió otra: la de las armas digitales.',
    },
    protections: {
      segment: 'Segmenta la red industrial de la corporativa.',
      logic: 'Comprueba periódicamente la lógica de los controladores.',
      process: 'Mide lo crítico con un segundo sistema independiente.',
      media: 'Controla memorias y portátiles antes de conectarlos.',
      contractors: 'Vigila a contratistas y accesos remotos.',
      response: 'Prepara y practica la respuesta a incidentes industriales.',
    },
  },
};

/** Textos de la versión extendida de WannaCry. */
export const filmEs = {
  title: 'WannaCry, a fondo',
  subtitle: 'La historia completa del gusano que paró hospitales',
  intro:
    'Versión extendida y documental. Recreación educativa basada en las fuentes citadas al final: lo confirmado, lo informado y lo discutido se distinguen en pantalla. Las imágenes son esquemas; no hay código ni órdenes reales.',
  steps: {
    friday: {
      title: 'Viernes por la mañana',
      narration:
        'Viernes, doce de mayo de dos mil diecisiete. Para muchos, un día de trabajo normal. Pero en cuestión de horas, ordenadores de hospitales, empresas y hogares de todo el mundo empezarán a mostrar la misma pantalla roja. Esta es la historia de WannaCry: cómo fue posible, qué ocurrió y qué nos enseñó.',
      heading: 'Un día corriente',
      body: 'Nada anunciaba lo que iba a pasar. El ataque no se hizo notar con un aviso previo: simplemente empezó a ocurrir.',
    },
    world: {
      title: 'Un mundo conectado',
      narration:
        'En dos mil diecisiete, hospitales, telecomunicaciones, ferrocarriles, fábricas y universidades dependían de ordenadores con Windows. Actualizarlos todos es lento y delicado: hay equipos antiguos, aparatos médicos y programas que nadie se atreve a tocar. Una parte enorme de esa infraestructura seguía sin la última corrección de seguridad.',
      note: 'Las organizaciones del mapa son ejemplos de las afectadas; la lista no es exhaustiva.',
      heading: 'Todo dependía de lo mismo',
      body: 'Cuanto más conectado está el mundo, más se parece su software de un sitio a otro. Eso ahorra costes, pero también significa que un mismo fallo sirve para atacar a muchos a la vez.',
      technical:
        'Windows XP había dejado de recibir soporte ordinario en 2014 y seguía presente en muchas organizaciones.',
      defense:
        'Saber qué equipos tienes, qué versión usan y quién los actualiza es el primer paso de cualquier defensa.',
    },
    xp: {
      title: 'Software con fecha de caducidad',
      narration:
        'La advertencia llevaba años en el aire. En dos mil catorce, el Departamento de Sanidad británico y la Oficina del Gabinete escribieron a los hospitales: era esencial tener planes sólidos para abandonar software antiguo, como Windows XP, antes de abril de dos mil quince. Pero eran recomendaciones. No había forma de comprobar si se cumplían.',
      note: 'Según la Oficina Nacional de Auditoría británica (NAO), octubre de 2017.',
      heading: 'Avisar no es lo mismo que comprobar',
      body: 'El software viejo no deja de funcionar de un día para otro: simplemente deja de recibir correcciones. Mientras nada falla, el riesgo no se ve.',
      technical:
        'La NAO señala que, antes del 12 de mayo de 2017, el Departamento no tenía un mecanismo formal para comprobar si las organizaciones locales seguían sus consejos ni si estaban preparadas para un ciberataque.',
      defense: 'Una norma que nadie comprueba es solo un deseo. Mide si se cumple.',
    },
    smb: {
      title: 'Un servicio para compartir archivos',
      narration:
        'Para entender el ataque hay que conocer un servicio muy corriente: el que permite que unos ordenadores compartan archivos e impresoras en una red. Se llama SMB y escucha en el puerto cuatrocientos cuarenta y cinco. La versión más antigua, SMBv1, seguía activa en muchísimos equipos, aunque casi nadie la necesitaba. Y ese servicio es una puerta que habla con la red.',
      heading: 'Una puerta que casi nadie usaba',
      body: 'Cada servicio activo es un punto por el que alguien puede intentar entrar. Los que ya no hacen falta deberían estar apagados.',
      technical:
        'El fallo se identifica como CVE-2017-0144 y afecta a SMBv1. Antes de usarlo en el ataque, el servicio ya era un objetivo conocido.',
      defense: 'Desactiva SMBv1 y no expongas el puerto 445 a internet.',
    },
    timeline: {
      title: 'Tres fechas',
      narration:
        'Para ver cómo se juntó todo, fíjate en tres fechas. El catorce de marzo, Microsoft publica la corrección del fallo. El catorce de abril, un grupo llamado The Shadow Brokers publica una herramienta que lo aprovecha. Y el doce de mayo, un mes después, esa herramienta ya forma parte de un programa que se propaga solo. Hubo tiempo de sobra para reaccionar.',
      heading: 'Un mes de margen',
      body: 'La corrección precede en un mes a la filtración, y la filtración precede en otro mes al ataque. Los atacantes solo tuvieron que esperar a que alguien no se hubiera actualizado.',
    },
    brokers: {
      title: 'The Shadow Brokers',
      narration:
        '¿De dónde salió la herramienta? El catorce de abril, un grupo que se hacía llamar The Shadow Brokers publicó herramientas de ataque, entre ellas EternalBlue. Los investigadores las vinculan con un grupo conocido como Equation Group, que muchos relacionan con la NSA estadounidense. La prensa lo ha contado ampliamente, pero no existe una confirmación oficial. Lo importante es otra cosa: un fallo guardado en secreto es un riesgo para todos si se filtra.',
      note: 'El origen en la NSA se ha informado ampliamente, pero no está confirmado oficialmente.',
      heading: 'El arma que se escapó',
      body: 'Cuando una agencia guarda un fallo en secreto para usarlo, asume que nadie más lo encontrará y que nunca se filtrará. En este caso, la apuesta salió mal.',
      technical:
        'Talos y Check Point describen las herramientas filtradas como el origen del exploit y de la puerta trasera DoublePulsar que usó WannaCry. Los investigadores atribuyen el conjunto a «Equation Group».',
      defense:
        'Guardar un fallo en secreto tiene un coste: si se filtra, afecta a todo el que no esté protegido.',
    },
    alerts: {
      title: 'Las alertas que no bastaron',
      narration:
        'En marzo y abril de dos mil diecisiete, NHS Digital emitió alertas críticas pidiendo a las organizaciones que parchearan. Pero eran avisos, no órdenes, y nadie comprobaba que se aplicaran. Así que había equipos sin parche, y cuando llegó el doce de mayo, esos equipos eran la puerta abierta.',
      note: 'Según la NAO: las alertas se emitieron en marzo y abril de 2017.',
      heading: 'Del aviso a la puerta abierta',
      body: 'Una alerta solo protege si alguien actúa sobre ella. Sin responsables claros ni comprobaciones, el aviso se queda en un correo más.',
      technical:
        'NHS Digital declaró a la NAO que todas las organizaciones infectadas compartían la misma vulnerabilidad y que, aunque no estuvieran parcheadas, gestionar bien los cortafuegos hacia internet habría evitado el contagio.',
      defense: 'Convierte los avisos críticos en tareas con dueño, plazo y comprobación.',
    },
    morning: {
      title: '12 de mayo, por la mañana',
      narration:
        'Las primeras señales aparecen en la mañana del viernes. Los investigadores que vigilan internet con equipos señuelo notan un aumento del rastreo del puerto de compartir archivos poco antes de las cinco de la mañana, hora del este de Estados Unidos. Nadie ha identificado con certeza cuál fue el primer equipo infectado. Y lo más inquietante: nadie tuvo que hacer clic en nada.',
      note: 'Consola recreada: el texto es inventado y no son órdenes reales.',
      heading: 'Un ataque que empieza solo',
      body: 'Casi todo el ransomware necesita que alguien abra algo. Este no: buscaba equipos vulnerables por sí mismo.',
      technical:
        'Talos registró un aumento de rastreo en sus señuelos poco antes de las 5:00 hora del este (9:00 UTC). El primer equipo infectado no se ha identificado con certeza.',
      defense: 'Vigilar el tráfico anómalo hacia el puerto 445 puede dar la primera señal.',
    },
    chain: {
      title: 'Una cadena de cuatro piezas',
      narration:
        'WannaCry no era un solo programa, sino una cadena. Un primer archivo comprueba una condición y crea un servicio para mantenerse. Ese servicio explora la red local y direcciones de internet al azar. Cuando encuentra una víctima, se apoya en la puerta trasera DoublePulsar. Y solo entonces entra la pieza final, la que cifra tus archivos y muestra la nota de rescate.',
      note: 'Descripción de alto nivel, según los análisis de Talos y SecureWorks.',
      heading: 'El gusano y el secuestrador',
      body: 'Separar la propagación del cifrado permite cambiar una pieza sin tocar la otra. Talos cree que las dos partes pudieron escribirlas personas distintas.',
      technical:
        'Según Talos, la pantalla de rescate no es en sí el ransomware, solo la nota: el cifrado se ejecuta en segundo plano desde otro componente.',
      defense:
        'Detectar la cadena en cualquier eslabón la rompe: el servicio nuevo, el rastreo masivo o el cifrado.',
    },
    sweep: {
      title: 'Buscar, saltar, repetir',
      narration:
        'Una vez dentro de un equipo, el gusano hace dos cosas a la vez. Pregunta a los vecinos de su red local, y prueba direcciones de internet al azar. Es como alguien que llama a todas las puertas de un edificio y, a la vez, a todas las de la ciudad. Cada puerta que cede se convierte en un nuevo punto de partida.',
      heading: 'Dos radares a la vez',
      body: 'Explorar la red local es rápido y casi seguro. Explorar internet entero es lento y de suerte. Hacer las dos cosas multiplica el alcance.',
      technical:
        'Según Talos, el servicio tiene dos hilos: uno explora la subred local en el puerto TCP 445 y otro direcciones de internet aleatorias.',
      defense: 'Segmenta la red: un equipo infectado no debería ver a todos los demás.',
      note: 'Esquema ilustrativo: cada celda representa un equipo, no hay cifras reales.',
    },
    memory: {
      title: 'Cómo funciona el fallo',
      narration:
        'Y ahora, la parte más difícil de explicar: ¿cómo entra? Un mensaje más grande de lo previsto desborda su hueco en memoria y acaba decidiendo qué se ejecuta. Es un esquema de la idea, no una demostración. Lo importante es que el servicio no comprobaba bien el tamaño de lo que recibía, y que el parche consiste, justamente, en rechazar lo que no cabe.',
      note: 'Esquema simplificado del concepto; no representa la memoria real.',
      heading: 'Desbordar el hueco',
      body: 'Imagina un buzón con sitio para doce cartas. Si el cartero no cuenta y mete más, las que sobran caen sobre lo que hay al lado. En un programa, «lo de al lado» puede incluir información sobre qué hacer después.',
      technical:
        'Es un fallo de gestión de memoria en el controlador SMBv1 del núcleo de Windows. Permitía ejecutar código a distancia, sin contraseña y sin que el usuario hiciera nada.',
      defense:
        'El parche hace que el programa compruebe bien los tamaños. Desactivar SMBv1 elimina directamente el código vulnerable.',
    },
    encrypt: {
      title: 'Dentro de una máquina',
      narration:
        'Ya dentro, el programa recorre los documentos del equipo y los cifra uno a uno. Fotos, hojas de cálculo, bases de datos, correo, copias comprimidas: las extensiones que busca son las del trabajo diario. Antes, borra las copias de restauración que guarda el propio Windows. Los archivos no desaparecen ni se envían a ningún sitio: se transforman, y solo la clave correcta los devuelve a su estado.',
      note: 'Nombres de archivo y procesos inventados para la recreación.',
      heading: 'Archivos secuestrados',
      body: 'Cifrar no es borrar: es cerrar con una llave que tiene otra persona. Por eso la única forma segura de recuperarse es una copia que el atacante no haya alcanzado.',
      technical:
        'Talos y SecureWorks describen el borrado de copias de sombra, el ocultado de archivos y la parada de servicios de bases de datos, y una lista de extensiones que cubre documentos, bases de datos, código, medios y copias.',
      defense: 'Una copia desconectada del equipo no se puede cifrar ni borrar desde él.',
    },
    keys: {
      title: 'Tres candados',
      narration:
        'El sistema de claves es lo que hace casi imposible recuperar los archivos por tu cuenta. Cada archivo se cierra con su propia clave. Esa clave se guarda protegida por otra, creada en cada equipo infectado. Y la parte privada de esa segunda, a su vez, se cierra con una tercera cuya contraparte solo tienen los atacantes. SecureWorks no encontró fallos en el diseño.',
      note: 'Esquema de alto nivel según el análisis de SecureWorks CTU.',
      heading: 'Cifrado híbrido',
      body: 'Se combinan dos técnicas. El cifrado simétrico es rápido y usa la misma clave para cerrar y abrir. El asimétrico usa dos claves distintas: una pública para cerrar y una privada para abrir.',
      technical:
        'Cada archivo se cifra con una clave AES-128 aleatoria, protegida con una pareja RSA-2048 creada en cada equipo. La parte privada de esa pareja se cifra a su vez con una clave pública del atacante incluida en el programa.',
      defense:
        'Bien aplicado, este cifrado no se rompe por fuerza bruta. La defensa está en impedir la infección y en tener copias.',
    },
    ransom: {
      title: 'La pantalla de rescate',
      narration:
        'Y entonces aparece la pantalla. Exige el equivalente a trescientos dólares en bitcoin, muestra una cuenta atrás y amenaza con subir el precio y, más tarde, con perder los archivos para siempre. Está disponible en varios idiomas. Es una pantalla pensada para provocar prisa, justo cuando una persona piensa peor.',
      heading: 'Presión y prisa',
      body: 'La nota pedía 300 dólares en bitcoin. Pasado un plazo, el precio se duplicaba, y más tarde amenazaba con que los archivos serían irrecuperables. Estaba disponible en varios idiomas.',
      technical:
        'Según SecureWorks, el importe era configurable y se observaron exigencias equivalentes a 300 y 600 dólares; un temporizador marcaba el aumento (cuatro días) y la fecha en que los archivos serían irrecuperables (siete días).',
      defense:
        'Las autoridades desaconsejan pagar. Aísla el equipo, denuncia y recupera desde copias.',
    },
    pay: {
      title: '¿Pagar servía de algo?',
      narration:
        'La pregunta es inevitable: si pagabas, ¿recuperabas tus archivos? SecureWorks no encontró pruebas de que los operadores tuvieran capacidad ni intención de descifrar para quien pagaba. Además, no había una dirección de pago distinta por víctima: había que comunicarse con los atacantes para que ellos relacionaran el pago. Talos lo resume así: los criminales no tienen obligación de entregar claves tras cobrar.',
      note: 'Según SecureWorks CTU y Talos.',
      heading: 'Sin garantías',
      body: 'Pagar a un delincuente es confiar en quien acaba de secuestrarte. Y cada pago financia el siguiente ataque.',
      technical:
        'Según SecureWorks, el programa no usa una dirección de pago por víctima, así que el atacante depende de que la víctima se ponga en contacto para relacionar el pago.',
      defense: 'Las copias desconectadas y ensayadas son el mejor sustituto del rescate.',
    },
    spreadmap: {
      title: 'Contagio mundial',
      narration:
        'Cada equipo infectado se convierte en un atacante. En horas, la infección da la vuelta al planeta. Las primeras señales se han situado en Asia esa mañana, y luego aparecen víctimas en Europa, América, África y Oceanía. Nadie estaba al mando de esa propagación: seguía sola, de máquina en máquina, a la velocidad de las redes.',
      note: 'Las líneas son ilustrativas: no muestran rutas reales ni un origen conocido.',
      heading: 'Efecto gusano',
      body: 'Como cada víctima se convierte en atacante, el número de equipos explorando crece muy deprisa. No hacía falta ninguna persona al mando para que siguiera.',
      technical:
        'Las estimaciones van de unos 200.000 a 300.000 equipos en alrededor de 150 países. El contador es una animación hacia la cifra más baja, no una medición hora a hora.',
      defense: 'Segmentar la red limita hasta dónde puede llegar un equipo infectado.',
    },
    countries: {
      title: 'Más de 150 países',
      narration:
        'Ocho meses después, el gobierno de Estados Unidos resumirá el alcance así: cientos de miles de ordenadores en hospitales, escuelas, empresas y hogares de más de ciento cincuenta países. Un solo programa, un solo fin de semana. Un ejemplo de lo que ocurre cuando un fallo muy extendido se junta con un código que se mueve solo.',
      note: 'Cita de Tom Bossert, asesor de seguridad nacional, 19 de diciembre de 2017 (traducción libre).',
      heading: 'Una escala inédita',
      body: 'Más que el número exacto de equipos, importa la lección: la distancia entre «un fallo conocido» y «un problema mundial» puede ser de semanas.',
    },
    nhsgrid: {
      title: 'El Servicio Nacional de Salud',
      narration:
        'El caso más visible fue el del servicio de salud británico. La auditoría nacional contó al menos ochenta y un hospitales de doscientos treinta y seis en Inglaterra afectados, algo más de un tercio. De ellos, treinta y siete fueron infectados y perdieron el acceso a sus equipos. Otras organizaciones cerraron su correo por precaución.',
      note: 'Cuadrícula ilustrativa: 240 celdas para 236 trusts. Cifras de la NAO.',
      heading: 'Un tercio de los hospitales',
      body: 'No todos los afectados estaban infectados: algunos apagaron sistemas para no contagiarse. Y la NAO reconoce que no sabe cuántos no pudieron acceder a historiales por depender de un centro infectado.',
      technical:
        'La NAO señala que, además, otras 603 organizaciones de atención primaria y similares fueron infectadas, incluidas 595 consultas de médicos de cabecera.',
      defense:
        'Mide cuánto depende cada servicio de otros: un sistema aislado también cae si lo hace aquel del que depende.',
    },
    nhsdocs: {
      title: 'Lo que pasó en las consultas',
      narration:
        'Detrás de las cifras hay personas. NHS England identificó seis mil novecientas doce citas canceladas y estimó que habrían sido más de diecinueve mil en total. Cinco servicios de urgencias, en Londres, Essex, Hertfordshire, Hampshire y Cumbria, desviaron pacientes. Ninguna organización del servicio pagó el rescate, y NHS Digital afirmó que no se comprometieron datos de pacientes.',
      note: 'Según la NAO (27-X-2017).',
      heading: 'Salud, no solo archivos',
      body: 'Una cita cancelada puede ser un tratamiento retrasado. La NAO tampoco sabe cuántas ambulancias o pacientes se desviaron.',
      technical:
        'A 16 de mayo, solo dos hospitales seguían desviando pacientes. La NAO no ofrece un coste total: el Departamento reconoce no saber cuánto costó la interrupción.',
      defense:
        'Define cómo funcionará un servicio esencial sin sus sistemas: papel, teléfono y turnos.',
    },
    coordination: {
      title: 'Cómo se coordinó la respuesta',
      narration:
        'La respuesta tuvo luces y sombras. Había un plan nacional, pero no se había probado a nivel local, y al principio no estaba claro quién debía liderar. El personal usó sus propios móviles, incluida la aplicación cifrada WhatsApp, para coordinarse. Aun así, el servicio recuperó la mayor parte de su actividad en pocos días: el dieciséis de mayo solo dos hospitales seguían desviando pacientes.',
      note: 'Según la NAO; mensajes recreados a partir de sus conclusiones, no son citas.',
      heading: 'Improvisar cuando el plan no basta',
      body: 'Los planes sirven si se han ensayado. Cuando fallaron los canales habituales, la gente usó lo que tenía a mano.',
      defense: 'Prepara un canal alternativo para emergencias y ensáyalo antes de necesitarlo.',
    },
    killswitch: {
      title: 'El interruptor',
      narration:
        'Esa misma tarde, un investigador británico, conocido como MalwareTech, registra un dominio que el programa consultaba. Antes de actuar, el gusano intentaba conectar con una dirección que no existía. Si no respondía, seguía adelante. Al registrarla, empezó a responder, y las nuevas infecciones se detuvieron sin hacer daño. Un golpe de suerte, como él mismo lo ha contado.',
      note: 'El nombre del dominio se omite: no aporta nada a la explicación. No se pudo leer el artículo original de MalwareTech.',
      heading: 'Una pregunta que se contestó',
      body: 'Algunos programas comprueban si siguen «en el laboratorio». Aquí, una comprobación mal pensada se convirtió en un freno de emergencia.',
      technical:
        'Se registró el mismo 12 de mayo. No funcionaba en redes que obligan a salir por un proxy, porque el malware no lo tenía en cuenta. En los días siguientes aparecieron variantes con otras direcciones, que también fueron registradas.',
      defense:
        'Fue un golpe de suerte, no una defensa: no descifraba nada ni protegía contra variantes sin interruptor.',
    },
    traffic: {
      title: 'Lo que vieron los investigadores',
      narration:
        'Los registros del dominio permitieron ver la magnitud. Talos observó las primeras consultas hacia las siete y veinticuatro, hora universal, y casi diez horas después ya eran algo más de mil cuatrocientas. No son víctimas: son equipos que preguntaban. Pero dan una idea de lo rápido que crecía y de cómo, a partir de ahí, el interruptor frenaba a los nuevos.',
      note: 'Curva ilustrativa; los dos puntos marcados son cifras citadas por Talos.',
      heading: 'Medir lo que se detiene',
      body: 'Tener un punto central al que todos consultan permite contar y vigilar, aunque no fuera esa la intención.',
      technical:
        'Talos: consultas al dominio observadas por primera vez a las 07:24 UTC, algo más de 1.400 casi diez horas más tarde.',
      defense: 'La telemetría compartida entre investigadores acorta la respuesta.',
    },
    emergency: {
      title: 'Un parche excepcional',
      narration:
        'Mientras tanto, Microsoft toma una medida poco habitual. Entre el doce y el trece de mayo publica la corrección también para versiones que ya no tenían soporte ordinario, como Windows XP, Windows 8 y Windows Server 2003. Según se informó entonces, Windows 10 no se vio afectado. Fue una excepción, y los propios fabricantes insisten en que no se puede contar con ella.',
      heading: 'La excepción',
      body: 'Normalmente, un sistema sin soporte no recibe parches. Que aquí sí los hubiera fue la señal de lo grave que era la situación.',
      technical:
        'Los sistemas sin soporte, como Windows XP o Server 2003, no recibieron la actualización de marzo por los canales habituales.',
      defense:
        'No se puede contar con parches excepcionales. Los sistemas sin soporte deben sustituirse o, al menos, aislarse.',
    },
    attribution: {
      title: '¿Quién fue?',
      narration:
        'La atribución llegó siete meses después. El diecinueve de diciembre de dos mil diecisiete, Estados Unidos atribuyó públicamente WannaCry a Corea del Norte, y el Reino Unido, Australia, Canadá, Nueva Zelanda y Japón se sumaron a la condena. Un año después hubo cargos contra un programador. Pero son acusaciones: Corea del Norte las rechaza y, como admitió la propia Casa Blanca, no se sabe cuánto dinero recaudaron.',
      note: 'Atribución oficial de varios gobiernos; no es una certeza judicial. No se pudo leer la nota del Departamento de Justicia.',
      heading: 'Lazarus',
      body: 'Atribuir un ciberataque combina indicios técnicos e información de inteligencia. Las conclusiones de los gobiernos son un punto de partida, no una sentencia.',
      technical:
        'Son acusaciones: no ha habido juicio y Corea del Norte las ha rechazado. Bossert dijo que no se sabe cuánto dinero recaudaron los atacantes.',
    },
    lessons: {
      title: 'Lo que concluyó la auditoría',
      narration:
        'La auditoría británica fue clara: el ataque podría haberse evitado siguiendo buenas prácticas básicas de seguridad. Implementar las alertas, gestionar los cortafuegos hacia internet, tener un plan de respuesta probado también en lo local y comprobar que todo eso se cumple. Nada de eso era exótico. Era lo básico, bien hecho y sostenido en el tiempo.',
      note: 'Según la NAO y NHS Digital.',
      heading: 'Defensa en capas',
      body: 'Ninguna medida basta por sí sola. Juntas, hacen que un equipo olvidado no se convierta en una crisis nacional.',
      technical:
        'NHS Digital dijo a la NAO que «medidas relativamente sencillas» habrían bastado, y que gestionar los cortafuegos de cara a internet habría protegido a las organizaciones aunque no estuvieran parcheadas.',
      defense:
        'Empieza por lo que más reduce el riesgo: actualizar, desactivar SMBv1 y comprobar que las copias se pueden restaurar.',
    },
    defense: {
      title: 'Cómo cerrar el paso a un gusano',
      narration:
        'Parchear pronto, retirar lo obsoleto, desactivar SMBv1, separar redes, guardar copias desconectadas y vigilar lo que hacen los programas. Ninguna de estas medidas es nueva ni espectacular. Su valor está en sumarlas: si una falla, la siguiente da tiempo. Esa es la diferencia entre un incidente que se contiene y uno que da la vuelta al mundo en un fin de semana.',
      heading: 'Lo básico, bien hecho',
      body: 'Ninguna medida es magia. Es la suma de actualizar, reducir superficie, segmentar, copiar y vigilar.',
      technical:
        'Un EDR vigila lo que hacen los programas en cada equipo y puede aislarlo al detectar un cifrado masivo.',
      defense:
        'Revisa hoy qué equipos están expuestos al puerto 445, qué versión usan y cuándo probaste restaurar una copia.',
    },
  },
  places: {
    uk: 'NHS',
    spain: 'Telefónica',
    germany: 'Deutsche Bahn',
    russia: 'Rusia',
    china: 'Universidades',
    japan: 'Hitachi',
    usa: 'FedEx',
    asia: 'Asia',
    europe: 'Europa',
    india: 'India',
    africa: 'África',
    namerica: 'Norteamérica',
    samerica: 'Sudamérica',
    oceania: 'Oceanía',
  },
  terminal: {
    title: 'consola recreada — 12 de mayo de 2017',
  },
  lines: {
    date: 'Viernes, 12 de mayo de 2017',
    first:
      'Aumenta el rastreo del puerto de archivos compartidos (poco antes de las 5:00, hora del este)',
    honey: 'Los equipos señuelo de los investigadores lo registran',
    nowhere: 'Nadie ha identificado con certeza el primer equipo infectado',
    noclick: 'Infección sin que nadie haga clic',
    chat1: 'El plan nacional existe, pero no se ha probado a nivel local.',
    chat2: 'No está claro quién debe liderar la respuesta.',
    chat3: 'Coordinamos con nuestros móviles, también con WhatsApp cifrado.',
    chat4: 'El 16 de mayo, solo dos hospitales siguen desviando pacientes.',
  },
  progress: {
    encrypting: 'Cifrando documentos',
    incoming: 'Mensaje recibido',
  },
  memory: {
    incoming: 'Mensaje que llega por la red',
    reserved: 'Espacio reservado',
    adjacent: 'Memoria vecina',
    control: 'Qué hacer después',
    hijacked: 'El mensaje ahora decide qué se ejecuta',
    patched: 'Con el parche: lo que no cabe se rechaza',
  },
  counters: {
    computers: 'equipos (estimación)',
  },
  processes: {
    system: 'sistema',
    office: 'ofimática',
    wannacry: 'wannacry (recreación)',
  },
  files: {
    report: 'informe',
    budget: 'presupuesto',
    scan: 'radiografia',
    agenda: 'agenda',
    records: 'registros',
    mail: 'correo',
    slides: 'presentacion',
    backup: 'copia_local',
  },
  ransom: {
    title: '¡Tus archivos han sido cifrados!',
    body: 'Envía el equivalente a 300 dólares en bitcoin. Después el precio se duplica y, más tarde, no podrás recuperarlos. (Recreación: esta pantalla no hace nada).',
    timer: 'El precio sube en',
    pay: '300 US$ en bitcoin (recreación)',
  },
  milestones: {
    march: 'Microsoft publica la corrección (MS17-010)',
    april: 'The Shadow Brokers publican EternalBlue',
    may: 'Estalla WannaCry',
  },
  measures: {
    patching: 'Parchear pronto',
    smb1: 'Desactivar SMBv1',
    segmentation: 'Segmentar la red',
    backups: 'Copias desconectadas',
    edr: 'Detectar y aislar (EDR)',
  },
  layers: {
    share: {
      name: 'Compartir archivos',
      desc: 'Tu equipo ofrece carpetas e impresoras a la red.',
    },
    smbv1: {
      name: 'SMBv1, el protocolo antiguo',
      desc: 'Activo en muchísimos equipos, aunque casi nadie lo necesitaba.',
    },
    lan: {
      name: 'La red',
      desc: 'Todo lo que escucha en el puerto 445 puede recibir un mensaje.',
    },
    filekey: {
      name: 'Clave del archivo',
      desc: 'AES-128, aleatoria y distinta para cada archivo.',
    },
    machinekey: {
      name: 'Clave del equipo',
      desc: 'Una pareja RSA-2048 creada en cada equipo protege la anterior.',
    },
    attackerkey: {
      name: 'Clave del atacante',
      desc: 'La parte privada de esa pareja se cierra con una clave que solo tiene el atacante.',
    },
    alertsfix: {
      name: 'Aplicar las alertas',
      desc: 'Parchear lo que avisan las alertas críticas.',
    },
    firewalls: {
      name: 'Cortafuegos hacia internet',
      desc: 'Bien gestionados, habrían protegido aun sin parche.',
    },
    plan: {
      name: 'Un plan probado también en local',
      desc: 'Que cada centro sepa quién lidera y cómo se coordina.',
    },
    oversight: {
      name: 'Comprobar que se cumple',
      desc: 'Un mecanismo formal para medir si los consejos se siguen.',
    },
  },
  flow: {
    alert: {
      name: 'Alertas críticas',
      desc: 'NHS Digital las emite en marzo y abril de 2017.',
    },
    advice: {
      name: 'Solo recomendaciones',
      desc: 'Sin mecanismo formal para comprobar que se aplican.',
    },
    unpatched: {
      name: 'Equipos sin parche',
      desc: 'Con el servicio abierto a la red.',
    },
    friday: {
      name: '12 de mayo',
      desc: 'Esos equipos son la puerta abierta.',
    },
    dropper: {
      name: '1. El primer archivo',
      desc: 'Comprueba una condición y crea un servicio para mantenerse.',
    },
    worm: {
      name: '2. El gusano',
      desc: 'Explora la red local e internet al azar.',
    },
    backdoor: {
      name: '3. La puerta trasera',
      desc: 'DoublePulsar: por donde entra el resto.',
    },
    cipher: {
      name: '4. El cifrado',
      desc: 'Cifra archivos y muestra la nota de rescate.',
    },
    ask: {
      name: 'Pregunta',
      desc: 'Intenta conectar con una dirección que no existía.',
    },
    silence: {
      name: 'Sin respuesta',
      desc: 'Si nadie contesta, sigue adelante.',
    },
    register: {
      name: 'Alguien la registra',
      desc: 'MalwareTech: ahora la dirección contesta.',
    },
    halt: {
      name: 'Se detiene',
      desc: 'Las nuevas infecciones paran sin hacer daño.',
    },
  },
  grid: {
    sweep: {
      title: 'Una red explorándose (esquema ilustrativo)',
      ok: 'Sin tocar',
      isolated: 'Explorado',
      infected: 'Infectado',
    },
    trusts: {
      title: 'Trusts hospitalarios de Inglaterra (NAO: al menos 81 de 236 afectados)',
      ok: 'Sin afectar',
      damaged: 'Afectados',
    },
  },
  docs: {
    letter: {
      title: 'Carta de 2014',
      stamp: 'NAO',
      l1: 'El Departamento de Sanidad y la Oficina del Gabinete escriben a los hospitales.',
      l2: 'Es esencial tener planes sólidos para abandonar software antiguo, como Windows XP.',
      l3: 'El plazo: abril de 2015.',
    },
    oldsoft: {
      title: 'Lo que no se comprobaba',
      stamp: 'Sin mecanismo',
      l1: 'Eran consejos y guías.',
      l2: 'Antes de mayo de 2017 no había un mecanismo formal para comprobar su cumplimiento.',
      l3: 'Tampoco para saber si los hospitales estaban preparados.',
    },
    leak: {
      title: 'La publicación',
      stamp: '14 de abril',
      l1: 'Un grupo llamado The Shadow Brokers publica herramientas de ataque.',
      l2: 'Entre ellas, EternalBlue.',
      l3: 'Un mes antes, Microsoft ya había publicado la corrección.',
    },
    origin: {
      title: 'El origen',
      stamp: 'Informado',
      l1: 'Los investigadores vinculan las herramientas con «Equation Group».',
      l2: 'Muchos lo relacionan con la NSA estadounidense.',
      l3: 'La prensa lo ha contado ampliamente.',
      l4: 'No hay confirmación oficial.',
    },
    amounts: {
      title: 'La exigencia',
      stamp: 'SecureWorks',
      l1: 'Importe configurable: se observaron exigencias equivalentes a 300 y 600 dólares.',
      l2: 'Un temporizador marcaba el aumento del precio (cuatro días).',
      l3: 'Y la fecha en que los archivos serían irrecuperables (siete días).',
    },
    nopay: {
      title: 'Sin garantías',
      stamp: 'Sin pruebas',
      l1: 'Sin pruebas de que los operadores pudieran o quisieran descifrar a quien pagaba.',
      l2: 'No había una dirección de pago por víctima: había que contactar con ellos.',
      l3: 'Talos: los delincuentes no tienen obligación de entregar claves.',
    },
    care: {
      title: 'Un servicio en pausa',
      stamp: 'NAO',
      l1: '6.912 citas canceladas; se estimó que serían más de 19.000.',
      l2: 'Cinco urgencias desviaron pacientes: Londres, Essex, Hertfordshire, Hampshire y Cumbria.',
      l3: 'Otras dos necesitaron ayuda externa.',
      l4: 'No se sabe cuántas ambulancias se desviaron.',
    },
    paid: {
      title: 'Lo que no ocurrió',
      stamp: 'Declarado',
      l1: 'Ninguna organización del servicio pagó el rescate (Departamento, NHS England y la NCA).',
      l2: 'NHS Digital: no se comprometieron ni robaron datos de pacientes.',
      l3: 'El 16 de mayo, solo dos hospitales seguían desviando pacientes.',
    },
    govs: {
      title: 'Diciembre de 2017',
      stamp: 'Atribución',
      l1: 'EE. UU. atribuye públicamente WannaCry a Corea del Norte.',
      l2: 'Bossert lo llama «un ataque descuidado e imprudente» (traducción libre).',
      l3: 'Reino Unido, Australia, Canadá, Nueva Zelanda y Japón se suman a la condena.',
    },
    charges: {
      title: 'Los cargos',
      stamp: 'Acusación',
      l1: 'En septiembre de 2018, el Departamento de Justicia presenta cargos contra Park Jin Hyok.',
      l2: 'Lo vincula con el grupo conocido como Lazarus.',
      l3: 'No ha habido juicio.',
    },
    caution: {
      title: 'La cautela',
      stamp: 'Prudencia',
      l1: 'Corea del Norte lo rechaza.',
      l2: 'Bossert: no se sabe cuánto dinero recaudaron.',
      l3: 'La atribución combina indicios técnicos e inteligencia: no es una sentencia.',
    },
  },
  cards: {
    friday: {
      kicker: 'Viernes',
      main: '12 de mayo de 2017',
      caption: 'Un día de trabajo normal, hasta que dejó de serlo.',
    },
    countries: {
      kicker: 'Casa Blanca, 19 de diciembre de 2017',
      main: '+150 países',
      caption:
        'Cientos de miles de ordenadores en hospitales, escuelas, empresas y hogares (Tom Bossert, traducción libre).',
    },
    xppatch: {
      kicker: '12 y 13 de mayo de 2017',
      main: 'Parche para XP',
      caption:
        'Microsoft publica la corrección también para Windows XP, Windows 8 y Windows Server 2003.',
    },
  },
  charts: {
    queries: {
      title: 'Consultas al dominio del interruptor (curva ilustrativa)',
      from: 'Mañana',
      to: 'Tarde',
      first: '07:24 UTC · primeras consultas (Talos)',
      later: 'Casi 10 horas después · algo más de 1.400 (Talos)',
    },
  },
  ending: {
    stats: {
      computers: {
        value: '+{{n, number}}',
        label: 'equipos afectados (estimaciones de hasta 300.000)',
      },
      countries: {
        value: '~{{n, number}}',
        label: 'países',
      },
      trusts: {
        value: '≥{{n, number}}',
        label: 'de 236 trusts del NHS, afectados (NAO)',
      },
      appointments: {
        value: '+{{n, number}}',
        label: 'citas del NHS canceladas (estimación de NHS England)',
      },
    },
    lessons: {
      patch: 'La corrección existía casi dos meses antes.',
      worm: 'Un fallo que no necesita clics se propaga a velocidad de máquina.',
      legacy: 'Los sistemas olvidados son la puerta de entrada.',
      luck: 'El kill switch fue suerte: no se puede planificar con ella.',
      check: 'Un aviso que nadie comprueba no protege.',
    },
    protections: {
      update: 'Mantén los sistemas actualizados y retira los que no tienen soporte.',
      smb: 'Desactiva SMBv1 y no expongas el puerto 445 a internet.',
      segment: 'Segmenta la red para contener contagios.',
      backup: 'Guarda copias desconectadas y ensaya la restauración.',
      edr: 'Usa detección en los equipos (EDR) y revisa sus avisos.',
      plan: 'Ten un plan de respuesta probado: a quién avisar y qué desconectar.',
    },
  },
};

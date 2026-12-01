/*
 * Ruta de Estudio CECYTEG
 * Contenido elaborado exclusivamente a partir del PDF adjunto:
 * "ilovepdf_merged (3)(1).pdf" (121 páginas).
 * No utiliza servicios, bibliotecas ni recursos externos.
 */
'use strict';

const LEVELS = {
  1: { name: 'Básico', description: 'Reconocimiento de datos y conceptos explícitos.' },
  2: { name: 'Intermedio', description: 'Comprensión y relación entre conceptos.' },
  3: { name: 'Avanzado', description: 'Comparación, clasificación e interpretación.' },
  4: { name: 'Experto', description: 'Integración de ideas y distinción precisa.' },
  5: { name: 'Dominio', description: 'Comprensión integradora de todo el apartado.' }
};

const mc = (id, level, prompt, options, answer, explanation, subtopic, ref) => ({
  id, level, type: 'multiple', prompt, options, answer, explanation, subtopic, ref
});
const tf = (id, level, prompt, answer, explanation, subtopic, ref) => ({
  id, level, type: 'truefalse', prompt, answer, explanation, subtopic, ref
});
const fill = (id, level, prompt, answers, expected, explanation, subtopic, ref) => ({
  id, level, type: 'fill', prompt, answers, expected, explanation, subtopic, ref
});
const match = (id, level, prompt, pairs, explanation, subtopic, ref) => ({
  id, level, type: 'match', prompt, pairs, explanation, subtopic, ref
});
const order = (id, level, prompt, items, explanation, subtopic, ref) => ({
  id, level, type: 'order', prompt, items, explanation, subtopic, ref
});

const TOPICS = [
  {
    id: 'u6-61', unit: 'Unidad 6 · Interacción y ciudadanía digital', code: '6.1', icon: '🧭',
    title: 'Ciudadanía e identidad digital', pages: 'PDF, págs. 106–108',
    description: 'Reconoce cómo se construye la presencia en internet y cómo actuar con empatía y responsabilidad.',
    sections: [
      { heading: '¿Qué es la identidad digital?', text: 'Es la suma de las huellas que una persona deja al navegar en internet. No se limita a la foto o al apodo de un perfil: incluye comentarios, publicaciones, noticias compartidas, reacciones y causas que se apoyan públicamente.', bullets: ['La identidad digital se construye día a día.', 'Lo publicado puede permanecer en la red durante años.', 'Puede influir en oportunidades académicas, laborales y personales.'] },
      { heading: 'Ciudadanía digital responsable', text: 'Implica reconocer que detrás de cada usuario hay una persona real. La tecnología debe favorecer la convivencia, la dignidad humana y el crecimiento personal.', bullets: ['Promover respeto, tolerancia, solidaridad e inclusión.', 'No participar en cadenas de odio ni de desinformación.', 'Usar las plataformas para compartir proyectos positivos de la comunidad.'] },
      { heading: 'Pausa ética antes de publicar', text: 'El material propone detenerse y reflexionar antes de publicar, compartir un sticker o enviar un mensaje.', bullets: ['¿Se lo diría directamente a esa persona?', '¿La información es constructiva, verdadera y positiva?', '¿Me sentiría orgulloso de que otras personas la leyeran dentro de cinco años?'] },
      { heading: 'Actividad y lista de cotejo', text: 'La actividad pide crear un perfil académico con una imagen respetuosa, una biografía breve de cuatro líneas, una publicación positiva y un texto sobre la protección de contraseñas e información privada. La lista de cotejo asigna 2 puntos a cada uno de cinco criterios: imagen escolar, biografía ética, publicación positiva, seguridad, y entrega con ortografía.' }
    ],
    cards: [
      ['¿Qué integra la identidad digital?', 'La suma de las huellas que dejamos en internet: comentarios, publicaciones, reacciones, noticias compartidas y causas que apoyamos.'],
      ['¿Qué caracteriza a la ciudadanía digital responsable?', 'Respeto a las personas, empatía, tolerancia, solidaridad, inclusión y rechazo a las cadenas de odio o desinformación.'],
      ['¿Qué tres preguntas propone el material antes de publicar?', 'Si lo diría cara a cara; si aporta algo constructivo, verdadero y positivo; y si estaría orgulloso de que se leyera dentro de cinco años.']
    ],
    questions: [
      mc('61-01',1,'¿Qué describe mejor la identidad digital?',['Únicamente la foto de perfil','La suma de huellas que una persona deja al navegar en internet','Solo el nombre de usuario','El equipo que se usa para conectarse'],'La suma de huellas que una persona deja al navegar en internet','La identidad digital incluye comentarios, publicaciones, reacciones, noticias compartidas y otras huellas; no se limita a la foto o al apodo.','Identidad digital','PDF, pág. 106'),
      tf('61-02',1,'La identidad digital se construye día a día y lo que publicamos puede permanecer en la red durante años.',true,'El documento señala que la identidad digital no es estática y que las publicaciones pueden tener efectos futuros.','Construcción del yo digital','PDF, pág. 107'),
      fill('61-03',2,'Completa: los comentarios, publicaciones y reacciones que dejamos en internet forman parte de nuestra ______ digital.',['identidad','identidad digital'],'identidad','Esos rastros integran la identidad digital de cada persona.','Identidad digital','PDF, págs. 106–107'),
      match('61-04',2,'Relaciona cada concepto con la descripción correspondiente.',[
        ['Identidad digital','Suma de huellas que dejamos al navegar en internet.'],
        ['Ciudadanía digital activa','Uso de plataformas para promover valores y acciones positivas.'],
        ['Empatía digital','Reconocer que detrás de cada usuario hay una persona real.']
      ],'La identidad describe las huellas; la ciudadanía activa orienta la participación; y la empatía considera a las personas detrás de las cuentas.','Ciudadanía digital','PDF, págs. 106–108'),
      mc('61-05',3,'¿Por qué la identidad digital no se limita a la foto de perfil?',['Porque también reúne comentarios, publicaciones, noticias compartidas y reacciones','Porque solo depende del dispositivo','Porque desaparece al cerrar una cuenta','Porque la forman únicamente los datos escolares'],'Porque también reúne comentarios, publicaciones, noticias compartidas y reacciones','El material describe la identidad digital como el conjunto de huellas que dejamos al navegar, más amplio que una foto o un apodo.','Huellas digitales','PDF, pág. 106'),
      mc('61-06',4,'Antes de compartir una publicación sobre otra persona, ¿qué conjunto de criterios coincide con la reflexión ética del material?',['Que sea popular, breve y tenga muchos “me gusta”','Que se la diríamos cara a cara, aporte algo constructivo y no nos avergüence que se lea en el futuro','Que use una imagen llamativa y se comparta rápido','Que confirme lo que piensa la mayoría'],'Que se la diríamos cara a cara, aporte algo constructivo y no nos avergüence que se lea en el futuro','Las tres preguntas del material consideran el trato directo, el valor constructivo y la responsabilidad a largo plazo.','Pausa ética antes de publicar','PDF, pág. 107'),
      mc('61-07',5,'Un grupo quiere difundir un proyecto científico del plantel. ¿Qué acción refleja mejor ciudadanía digital activa?',['Publicar burlas sobre quienes no participan','Compartir rumores para atraer visitas','Presentar el proyecto con respeto y reconocer el trabajo de la comunidad','Reenviar información sin verificar'],'Presentar el proyecto con respeto y reconocer el trabajo de la comunidad','El documento propone utilizar plataformas para visibilizar el talento científico, la cultura local y las acciones positivas de la comunidad.','Participación positiva','PDF, pág. 107'),
      mc('61-08',5,'¿Qué idea integra mejor la identidad digital y el sentido social de la ciudadanía digital?',['La presencia en línea solo afecta a quien publica','La tecnología debe usarse para proteger la dignidad humana y favorecer la convivencia','La reputación digital se limita al entretenimiento','Las publicaciones dejan de importar después de un día'],'La tecnología debe usarse para proteger la dignidad humana y favorecer la convivencia','El texto vincula la identidad construida en línea con el bienestar colectivo, el respeto y la dignidad de las personas.','Ciudadanía digital responsable','PDF, págs. 107–108')
    ]
  },
  {
    id: 'u6-62', unit: 'Unidad 6 · Interacción y ciudadanía digital', code: '6.2', icon: '🔐',
    title: 'Credenciales de acceso', pages: 'PDF, págs. 108–109',
    description: 'Comprende por qué las contraseñas y los datos de acceso deben protegerse.',
    sections: [
      { heading: 'Las credenciales como llaves digitales', text: 'Las credenciales de acceso son las llaves de la vida privada y académica. El documento menciona la cuenta institucional, las contraseñas personales, la CURP, los números PIN y los códigos de verificación enviados al teléfono.', bullets: ['No compartir contraseñas, ni siquiera como prueba de confianza.', 'Proteger la privacidad es una forma de autocuidado y de establecer límites personales.'] },
      { heading: 'Riesgos de una contraseña comprometida', text: 'Cuando otra persona accede a una cuenta puede controlar la voz digital de su titular.', bullets: ['Suplantación de identidad: enviar correos o publicar comentarios en nombre de alguien.', 'Violación de privacidad y ciberacoso: exposición de fotos, conversaciones o documentos personales.', 'Pérdida de la cuenta institucional y del acceso a plataformas educativas, becas, bibliotecas y trámites.'] },
      { heading: 'Medidas de protección que enumera el documento', text: 'El material presenta estas recomendaciones dentro de su apartado de ciberseguridad:', bullets: ['Crear frases largas como contraseñas, combinando palabras, números y símbolos.', 'Usar contraseñas diferentes para el correo escolar y las redes sociales.', 'Cerrar las sesiones en equipos compartidos.', 'No compartir las credenciales de acceso.'] }
    ],
    cards: [
      ['¿Qué son las credenciales de acceso?', 'Datos que permiten acceder a cuentas y servicios, como contraseñas, PIN y códigos de verificación.'],
      ['¿Qué es la suplantación de identidad?', 'Cuando alguien usa una cuenta ajena para enviar mensajes, entregar tareas o publicar comentarios haciéndose pasar por su titular.'],
      ['Menciona cuatro medidas de protección incluidas en el material.', 'Crear frases de contraseña largas; usar contraseñas distintas; cerrar sesiones en equipos compartidos; no compartir las credenciales.']
    ],
    questions: [
      mc('62-01',1,'¿Cuál de los siguientes elementos es una credencial de acceso mencionada en el documento?',['Una contraseña personal','El color del fondo de pantalla','El tamaño del monitor','La marca del teclado'],'Una contraseña personal','El documento enumera contraseñas, cuenta institucional, CURP, PIN y códigos de verificación como datos que deben protegerse.','Credenciales de acceso','PDF, pág. 108'),
      tf('62-02',1,'Compartir la contraseña con una amistad es una forma necesaria de demostrar confianza.',false,'El material explica que la amistad y el respeto se demuestran con acciones, no entregando contraseñas.','Privacidad y límites','PDF, pág. 108'),
      fill('62-03',2,'El documento recomienda crear frases largas como ______, combinando palabras, números y símbolos.',['contraseñas','contraseña'],'contraseñas','La recomendación es construir frases largas como contraseñas, en lugar de usar datos fáciles de asociar con la persona.','Medidas de protección','PDF, pág. 109'),
      match('62-04',2,'Relaciona cada riesgo con su consecuencia.',[
        ['Suplantación de identidad','Otra persona publica o envía mensajes haciéndose pasar por el titular.'],
        ['Violación de privacidad','Se filtran fotos, conversaciones o documentos personales.'],
        ['Pérdida de cuenta institucional','Se pone en riesgo el acceso a plataformas, becas y trámites.']
      ],'El texto diferencia los efectos de hacerse pasar por alguien, divulgar información privada y perder el control de la cuenta escolar.','Riesgos de acceso no autorizado','PDF, pág. 109'),
      mc('62-05',3,'¿Qué medida corresponde al uso de una computadora compartida en el laboratorio?',['Dejar la cuenta abierta para el siguiente usuario','Cerrar sesión en todas las plataformas antes de retirarse','Compartir el PIN con el grupo','Usar la misma contraseña en todos los servicios'],'Cerrar sesión en todas las plataformas antes de retirarse','El documento recomienda cerrar las sesiones en equipos compartidos, como los del laboratorio o un cibercafé.','Cierre de sesiones','PDF, pág. 109'),
      mc('62-06',4,'Si alguien accede sin permiso al correo institucional de un estudiante y envía mensajes ofensivos en su nombre, ¿qué riesgo se presenta directamente?',['Suplantación de identidad','Contaminación digital','Pérdida de energía','Falta de organización'],'Suplantación de identidad','Enviar correos ofensivos en nombre del titular es el ejemplo de suplantación de identidad que ofrece el material.','Riesgos de acceso no autorizado','PDF, pág. 109'),
      mc('62-07',5,'¿Qué combinación de hábitos coincide con las recomendaciones del documento?',['Contraseña larga, distinta para cada servicio y cierre de sesión en equipos compartidos','Una sola contraseña corta para todas las cuentas','Compartir el código de verificación para facilitar el acceso','Dejar abiertas las cuentas escolares para ahorrar tiempo'],'Contraseña larga, distinta para cada servicio y cierre de sesión en equipos compartidos','Estas tres acciones coinciden con las medidas enumeradas: frases largas, contraseñas diferentes y cierre de sesiones.','Medidas de protección','PDF, pág. 109'),
      mc('62-08',5,'¿Por qué proteger la cuenta institucional también puede afectar la vida académica?',['Porque permite acceder a plataformas educativas, becas, bibliotecas virtuales y trámites','Porque cambia automáticamente las calificaciones','Porque sustituye todas las actividades escolares','Porque hace pública la información personal'],'Porque permite acceder a plataformas educativas, becas, bibliotecas virtuales y trámites','El documento señala que la pérdida de control de la cuenta institucional puede poner en riesgo estos servicios escolares.','Cuenta institucional','PDF, pág. 109')
    ]
  },
  {
    id: 'u6-63', unit: 'Unidad 6 · Interacción y ciudadanía digital', code: '6.3', icon: '📲',
    title: 'Plataformas de uso cotidiano', pages: 'PDF, págs. 110–112',
    description: 'Distingue entre el consumo pasivo y el uso creativo, académico y social de las plataformas.',
    sections: [
      { heading: 'Las plataformas dependen del uso que les damos', text: 'El documento explica que las plataformas digitales no son buenas ni malas por sí mismas: son instrumentos cuyo impacto depende de la intención, creatividad y postura ética de quien las utiliza.', bullets: ['Redes mencionadas: WhatsApp, Instagram, TikTok y Facebook.', 'Entornos académicos mencionados: Google Classroom, Teams y portales educativos.'] },
      { heading: 'Del consumo pasivo a la participación activa', text: 'Una persona puede limitarse a observar contenido o puede crear materiales y organizar acciones con impacto académico y comunitario.', bullets: ['Redes sociales: campañas audiovisuales ambientales, difusión de proyectos científicos y promoción del arte local.', 'Plataformas académicas: foros respetuosos, bibliotecas digitales y repositorios compartidos.', 'Mensajería: grupos de estudio, asesorías entre pares, voluntariado y brigadas ecológicas.'] },
      { heading: 'Autogestión y desconexión consciente', text: 'El uso desmedido puede relacionarse con ansiedad, dependencia al “like” y aislamiento. El material recomienda alternar la vida digital con actividades presenciales.', bullets: ['Tiempo de calidad en familia.', 'Deporte en las canchas del plantel.', 'Lectura de libros físicos y diálogo cara a cara.'] }
    ],
    cards: [
      ['¿Las plataformas son buenas o malas por sí mismas?', 'El documento las presenta como instrumentos neutrales; su impacto depende de la intención, la creatividad y la postura ética del usuario.'],
      ['¿Qué es consumo pasivo?', 'Usar una plataforma solo para observar tendencias, memes o noticias sin propósito.'],
      ['¿Qué es un uso creativo y social?', 'Crear campañas, proyectos, foros, repositorios o grupos colaborativos con fines académicos y comunitarios.']
    ],
    questions: [
      mc('63-01',1,'¿Cuál de estas plataformas de mensajería aparece en el documento?',['WhatsApp','PSeInt','LibreOffice Calc','Canva como sistema operativo'],'WhatsApp','WhatsApp se menciona entre las plataformas digitales cotidianas.','Plataformas de uso cotidiano','PDF, pág. 110'),
      tf('63-02',1,'El documento afirma que el impacto de una plataforma depende de la intención y del uso que le da la persona.',true,'El texto señala que las plataformas son instrumentos cuyo impacto depende de la intención, creatividad y postura ética del usuario.','Uso responsable','PDF, pág. 110'),
      match('63-03',2,'Relaciona el tipo de plataforma con un uso creativo descrito.',[
        ['Redes sociales','Diseñar campañas ambientales y difundir proyectos científicos.'],
        ['Plataformas académicas','Organizar foros de debate y repositorios de información compartida.'],
        ['Mensajería instantánea','Crear grupos de estudio y coordinar brigadas de apoyo.']
      ],'La tabla de las páginas 110 y 111 contrapone el uso pasivo con el uso académico, creativo y de impacto social.','Usos creativos y académicos','PDF, págs. 110–111'),
      mc('63-04',2,'¿Cuál es un ejemplo de consumo pasivo que menciona el material?',['Observar tendencias sin propósito','Crear un foro académico','Organizar asesorías entre pares','Difundir el trabajo de artesanos locales'],'Observar tendencias sin propósito','La tabla señala que observar tendencias, compartir memes o ver noticias no verificadas son formas convencionales o pasivas.','Consumo pasivo','PDF, págs. 110–111'),
      mc('63-05',3,'¿Qué diferencia principal existe entre el uso pasivo y el uso creativo de una plataforma?',['El uso creativo produce contenido o coordina acciones útiles; el pasivo se limita a consumir contenido','El uso pasivo siempre requiere más tiempo','El uso creativo solo sirve para entretenimiento','No existe ninguna diferencia'],'El uso creativo produce contenido o coordina acciones útiles; el pasivo se limita a consumir contenido','El texto propone pasar de espectador de contenido a creador de valor social y académico.','Participación ciudadana activa','PDF, págs. 110–111'),
      mc('63-06',4,'Un grupo escolar crea un chat para organizar asesorías de matemáticas entre compañeros. ¿Cómo clasifica el documento ese uso?',['Uso creativo, académico y de impacto social','Consumo pasivo','Suplantación de identidad','Contaminación tecnológica'],'Uso creativo, académico y de impacto social','El texto presenta como ejemplo grupos de mensajería para coordinar asesorías pares a compañeros con rezago escolar.','Mensajería colaborativa','PDF, pág. 111'),
      mc('63-07',5,'Estudiantes quieren apoyar a artesanos de cerámica de Dolores Hidalgo. ¿Qué acción coincide con el ejemplo del material?',['Utilizar Instagram para documentar y promocionar su trabajo','Compartir cadenas sin verificar','Observar tendencias sin propósito','Publicar datos privados de los artesanos'],'Utilizar Instagram para documentar y promocionar su trabajo','Ese es el ejemplo expreso que aparece en el documento para dar sentido social a una plataforma cotidiana.','Impacto social de las plataformas','PDF, pág. 111'),
      mc('63-08',5,'¿Qué práctica ayuda a equilibrar el uso digital según el apartado sobre autogestión?',['Desconectarse conscientemente para convivir, hacer deporte, leer y dialogar cara a cara','Mantener siempre la pantalla encendida','Medir el éxito únicamente por los “me gusta”','Sustituir todas las actividades presenciales por redes'],'Desconectarse conscientemente para convivir, hacer deporte, leer y dialogar cara a cara','El texto recomienda la desconexión consciente y actividades presenciales para evitar aislamiento y uso desmedido.','Autogestión y desconexión','PDF, págs. 111–112')
    ]
  },
  {
    id: 'u6-64', unit: 'Unidad 6 · Interacción y ciudadanía digital', code: '6.4', icon: '🌱',
    title: 'Contaminación digital y tecnológica', pages: 'PDF, págs. 112–118',
    description: 'Identifica el impacto ambiental del almacenamiento digital y de los residuos electrónicos.',
    sections: [
      { heading: 'Huella de carbono digital', text: 'La “nube” está formada por centros de datos: instalaciones físicas con servidores que funcionan continuamente. Guardar archivos innecesarios, enviar mensajes masivos o reproducir videos en máxima resolución consume recursos de esos centros.', bullets: ['Los servidores utilizan grandes cantidades de energía eléctrica.', 'También requieren agua dulce para los sistemas de enfriamiento.', 'La generación de electricidad mediante combustibles fósiles libera CO₂ a la atmósfera.'] },
      { heading: 'Desechos tecnológicos (e-waste)', text: 'Los audífonos, cables, tabletas y teléfonos fuera de uso forman parte de los residuos tecnológicos. El documento menciona materiales y metales como plomo, mercurio, cadmio, arsénico y litio. Una disposición inadecuada puede contaminar el subsuelo y los mantos acuíferos.', bullets: ['No tirar aparatos electrónicos junto con la basura común.', 'Entregar pilas, cables y equipos en campañas o centros especializados de reciclaje tecnológico.'] },
      { heading: 'Plan de acción ambiental', text: 'El material propone hábitos concretos para reducir el impacto:', bullets: ['Realizar limpiezas digitales periódicas y eliminar archivos duplicados.', 'Reducir la resolución de videos cuando solo se necesita escuchar el audio.', 'Evitar enviar archivos pesados si basta con compartir un enlace.', 'Comprar tecnología de manera consciente y cuidar los dispositivos.', 'Participar en campañas de recolección de residuos electrónicos.'] },
      { heading: 'Actividad y lista de cotejo', text: 'El plan personal solicita identificar dos hábitos que generan consumo o residuos innecesarios, establecer tres metas sostenibles a corto plazo y escribir un compromiso comunitario. La lista de cotejo valora diagnóstico, metas claras, enfoque ecológico, compromiso comunitario y entrega ordenada; cada criterio vale 2 puntos.' }
    ],
    cards: [
      ['¿Qué es la “nube” según el documento?', 'Una red de centros de datos: instalaciones físicas con servidores que funcionan continuamente.'],
      ['¿Qué recursos utilizan los centros de datos?', 'Grandes cantidades de electricidad y agua dulce para enfriar los procesadores.'],
      ['¿Qué significa e-waste?', 'Desechos tecnológicos o electrónicos, como teléfonos, cables, tabletas y audífonos fuera de uso.'],
      ['Menciona acciones para reducir el impacto digital.', 'Eliminar archivos innecesarios, optimizar el uso de la red, comprar tecnología conscientemente y reciclar residuos electrónicos.']
    ],
    questions: [
      mc('64-01',1,'¿Qué son los centros de datos descritos en el material?',['Instalaciones físicas que albergan servidores','Carpetas impresas de una computadora','Aplicaciones para dibujar','Contenedores de basura escolar'],'Instalaciones físicas que albergan servidores','El documento explica que la nube funciona mediante millones de computadoras físicas alojadas en centros de datos.','Huella de carbono digital','PDF, pág. 112'),
      tf('64-02',1,'Los centros de datos requieren electricidad y agua dulce para sus sistemas de enfriamiento.',true,'El material menciona el alto consumo de electricidad y el uso de agua en los sistemas de enfriamiento.','Recursos de los servidores','PDF, pág. 113'),
      fill('64-03',2,'El documento utiliza el término ______ para referirse a los desechos tecnológicos.',['e-waste','ewaste','residuos electrónicos','desechos tecnológicos'],'e-waste','E-waste es el término utilizado en el apartado sobre residuos de aparatos electrónicos.','Desechos tecnológicos','PDF, págs. 112–113'),
      match('64-04',2,'Relaciona cada acción con la medida ambiental correspondiente.',[
        ['Eliminar archivos duplicados','Limpieza digital periódica.'],
        ['Reducir la resolución de videos','Optimizar el uso de la red.'],
        ['Pensar antes de comprar un teléfono nuevo','Consumo tecnológico consciente.'],
        ['Entregar pilas y cables a centros especializados','Recolección y reciclaje de e-waste.']
      ],'Las cuatro acciones están descritas en el plan ambiental del documento.','Plan de acción ambiental','PDF, pág. 114'),
      mc('64-05',3,'¿Cuál de estos materiales aparece en la lista de metales o sustancias presentes en dispositivos electrónicos?',['Cadmio','Papel','Algodón','Madera'],'Cadmio','El documento menciona plomo, mercurio, cadmio, arsénico y litio.','Residuos tecnológicos','PDF, pág. 113'),
      mc('64-06',4,'Un estudiante conserva cientos de archivos repetidos y envía videos pesados a todo el grupo. ¿Qué acciones responden mejor al plan ambiental?',['Eliminar duplicados y compartir enlaces cuando sea suficiente','Comprar un dispositivo más nuevo','Guardar todos los archivos para siempre','Enviar los videos en máxima resolución'],'Eliminar duplicados y compartir enlaces cuando sea suficiente','La limpieza digital y evitar archivos pesados cuando basta un enlace son medidas expresas del plan.','Limpieza digital y optimización de red','PDF, pág. 114'),
      mc('64-07',5,'¿Cuál es la diferencia entre contaminación digital y residuos tecnológicos físicos según el material?',['La primera se relaciona con recursos usados por centros de datos; la segunda con aparatos electrónicos desechados','Ambas significan únicamente usar redes sociales','La primera es basura visible y la segunda solo consumo de electricidad','No existe diferencia'],'La primera se relaciona con recursos usados por centros de datos; la segunda con aparatos electrónicos desechados','El documento diferencia la huella de carbono asociada a los centros de datos y los desechos electrónicos que pueden contaminar el suelo y el agua.','Contaminación digital y e-waste','PDF, págs. 112–113'),
      mc('64-08',5,'¿Qué conjunto de acciones integra el consumo digital sostenible propuesto para el entorno escolar y familiar?',['Diagnosticar hábitos, fijar tres metas concretas y asumir un compromiso comunitario','Comprar teléfonos nuevos cada ciclo','Guardar los residuos electrónicos en casa sin clasificarlos','Aumentar la calidad y duración de todos los videos'],'Diagnosticar hábitos, fijar tres metas concretas y asumir un compromiso comunitario','La actividad de la página 117 solicita un diagnóstico breve, tres metas sostenibles y un compromiso para invitar a otras personas a cuidar el ambiente.','Actividad de consumo digital sostenible','PDF, pág. 117')
    ]
  },
  {
    id: 'u7-71', unit: 'Unidad 7 · Resolución de Problemas Algorítmicos', code: '7.1', icon: '🎯',
    title: 'Identificar el problema', pages: 'PDF, págs. 80–86',
    description: 'Delimita la situación, distingue síntomas y causas raíz y define qué se desea cambiar.',
    sections: [
      { heading: '¿Qué es un problema?', text: 'Es una situación que impide alcanzar un objetivo o meta. Surge por la diferencia entre el estado actual (lo que ocurre) y el estado deseado (lo que se espera que ocurra).', bullets: ['Puede presentarse en la escuela, en una computadora, en un grupo o en una comunidad.', 'Debe describirse con hechos observables y medibles.'] },
      { heading: 'Síntoma y causa raíz', text: 'El síntoma es la manifestación visible o alerta externa. La causa raíz es la condición de fondo que desencadena ese síntoma.', bullets: ['Resolver solo el síntoma puede hacer que el problema continúe.', 'Identificar mal el origen desperdicia tiempo, esfuerzo y recursos.'] },
      { heading: 'Preguntas para caracterizar el problema', text: 'El documento propone preguntar qué ocurre, a quién afecta, dónde sucede, cuándo ocurre y qué consecuencias genera.', bullets: ['Situación actual: hechos observables y medibles.', 'Actores: personas, procesos o instituciones afectados.', 'Ubicación y momento: entorno y frecuencia.', 'Impacto: pérdidas de tiempo, costos, fallas o riesgos.'] },
      { heading: 'Planteamiento formal', text: 'La estructura sugerida es: [Entidad o sistema afectado] presenta [situación deficiente medible] debido a [causa raíz identificada], lo que provoca [impacto o consecuencia].', bullets: ['En pensamiento computacional se delimitan el estado inicial, el estado meta y las condiciones de frontera.'] }
    ],
    cards: [
      ['¿Qué es un problema?', 'Una situación que impide alcanzar un objetivo y muestra una diferencia entre el estado actual y el estado deseado.'],
      ['¿Qué diferencia hay entre síntoma y causa raíz?', 'El síntoma es la manifestación visible; la causa raíz es la condición de fondo que origina el problema.'],
      ['¿Qué preguntas ayudan a caracterizar un problema?', 'Qué ocurre, a quién afecta, dónde sucede, cuándo ocurre y qué consecuencias genera.']
    ],
    questions: [
      mc('71-01',1,'¿Qué es un problema de acuerdo con el documento?',['Una situación que impide alcanzar un objetivo o meta','Una actividad que siempre se resuelve con una computadora','Un resultado que no puede cambiar','Una instrucción escrita en pseudocódigo'],'Una situación que impide alcanzar un objetivo o meta','El texto define el problema como una situación que crea una brecha entre el estado actual y el deseado.','Definición de problema','PDF, pág. 83'),
      tf('71-02',1,'El síntoma es la causa profunda que desencadena una situación problemática.',false,'El síntoma es la manifestación visible; la causa raíz es la condición de fondo.','Síntoma y causa raíz','PDF, pág. 84'),
      fill('71-03',2,'El problema surge de una brecha entre el estado actual y el estado ______.',['deseado','meta'],'deseado','El material compara lo que ocurre realmente con lo que se espera o necesita que ocurra.','Estado actual y estado deseado','PDF, pág. 83'),
      match('71-04',2,'Relaciona cada pregunta guía con el enfoque que describe.',[
        ['¿Qué está ocurriendo?','Situación actual.'],
        ['¿A quién afecta?','Actores o entidades.'],
        ['¿Dónde sucede?','Ubicación.'],
        ['¿Cuándo ocurre?','Frecuencia o momento.'],
        ['¿Qué consecuencias genera?','Impacto.']
      ],'La tabla de la página 85 organiza las preguntas guía en esos cinco enfoques.','Caracterización del problema','PDF, pág. 85'),
      mc('71-05',3,'Un alumno no entrega tareas. ¿Cuál opción distingue correctamente un síntoma de una posible causa raíz, siguiendo el enfoque del material?',['Síntoma: no entrega la tarea; causa posible: falta de un método de agenda personal','Síntoma: falta de agenda; causa: entrega de tareas','Síntoma: la solución; causa: la calificación','No es posible distinguirlos'],'Síntoma: no entrega la tarea; causa posible: falta de un método de agenda personal','El documento ofrece precisamente la falta de método de agenda como ejemplo de una causa de fondo frente al síntoma de no entregar la tarea.','Síntoma y causa raíz','PDF, pág. 84'),
      mc('71-06',4,'¿Qué estructura corresponde al planteamiento formal del problema?',['Sistema afectado + situación deficiente medible + causa raíz + consecuencia','Solución propuesta + costo + fecha de entrega','Nombre del estudiante + grupo + calificación','Entrada + ciclo + salida únicamente'],'Sistema afectado + situación deficiente medible + causa raíz + consecuencia','La fórmula de la página 85 organiza el planteamiento en entidad afectada, situación medible, causa raíz e impacto.','Formulación formal','PDF, pág. 85'),
      mc('71-07',5,'¿Qué puede ocurrir cuando se intenta resolver una consecuencia visible sin identificar el origen?',['Se desperdician recursos y la situación puede persistir','Se garantiza una solución permanente','Se elimina la necesidad de investigar','El estado deseado se alcanza automáticamente'],'Se desperdician recursos y la situación puede persistir','El documento advierte que actuar precipitadamente desperdicia tiempo, esfuerzo y recursos y puede producir soluciones superficiales.','Importancia de identificar','PDF, pág. 84'),
      mc('71-08',5,'En el pensamiento computacional, ¿qué debe quedar delimitado antes de diseñar el algoritmo?',['Estado inicial, estado meta y condiciones de frontera','Solo el color de la interfaz','Únicamente el nombre del programa','La cantidad de botones'],'Estado inicial, estado meta y condiciones de frontera','La página 86 explica que formalizar el problema equivale a delimitar esos elementos para que el código avance de un punto a otro.','Conexión con pensamiento computacional','PDF, pág. 86')
    ]
  },
  {
    id: 'u7-72', unit: 'Unidad 7 · Resolución de Problemas Algorítmicos', code: '7.2', icon: '🔎',
    title: 'Comprender el problema', pages: 'PDF, págs. 86–88',
    description: 'Investiga causas y consecuencias y utiliza herramientas digitales para organizar evidencia.',
    sections: [
      { heading: 'Investigar antes de actuar', text: 'Comprender un problema significa recopilar información para conocer sus causas, características y consecuencias. El documento indica evitar decisiones basadas solo en intuición o suposiciones sin evidencia.', bullets: ['La información confiable mejora la precisión de la solución.', 'Más información puede reducir el riesgo de errores y aumentar la probabilidad de éxito.'] },
      { heading: 'Herramientas digitales', text: 'Las herramientas permiten recopilar, organizar, documentar y visualizar información.', bullets: ['Formularios digitales: aplicar encuestas (Microsoft Forms y Google Forms).', 'Hojas de cálculo: organizar datos y elaborar gráficas (LibreOffice Calc y Microsoft Excel).', 'Procesadores de texto: documentar observaciones (Writer y Word).', 'Diagramas y gráficas: visualizar resultados y tendencias.'] },
      { heading: 'Interpretar los datos', text: 'En el ejemplo de entregas tardías, la encuesta registra: olvido de fechas (18), falta de organización (12), problemas de internet (5) y falta de interés (3). El análisis concluye que la causa principal observada es el olvido de fechas, no la conectividad.', bullets: ['La conclusión debe apoyarse en los datos obtenidos.', 'Comprender es investigar antes de actuar.'] }
    ],
    cards: [
      ['¿Qué significa comprender un problema?', 'Recopilar información para conocer sus causas, características y consecuencias antes de intentar resolverlo.'],
      ['¿Qué herramienta permite aplicar encuestas?', 'Los formularios digitales, como Microsoft Forms y Google Forms.'],
      ['¿Cuál fue la causa más frecuente en el ejemplo de la página 87?', 'Olvidar las fechas, con 18 estudiantes.']
    ],
    questions: [
      mc('72-01',1,'¿Qué se hace en la etapa de comprender el problema?',['Se recopila información sobre sus causas, características y consecuencias','Se elige inmediatamente una solución','Se redacta el código final sin investigar','Se eliminan los datos que no coinciden'],'Se recopila información sobre sus causas, características y consecuencias','La comprensión requiere investigar antes de intentar solucionar la situación.','Investigación del problema','PDF, pág. 86'),
      tf('72-02',1,'El documento recomienda tomar decisiones basadas únicamente en intuiciones, aunque no exista evidencia.',false,'La página 86 indica evitar la intuición o las suposiciones sin evidencia.','Información confiable','PDF, pág. 86'),
      match('72-03',2,'Relaciona la herramienta digital con su función.',[
        ['Formularios digitales','Aplicar encuestas.'],
        ['Hojas de cálculo','Organizar datos y elaborar gráficas.'],
        ['Procesadores de texto','Documentar observaciones.'],
        ['Diagramas y gráficas','Visualizar resultados y tendencias.']
      ],'Las cuatro funciones aparecen en el apartado de herramientas digitales para comprender problemas.','Herramientas digitales','PDF, pág. 87'),
      fill('72-04',2,'En el ejemplo, la herramienta utilizada para recopilar las respuestas de los estudiantes es una ______.',['encuesta','encuesta digital'],'encuesta','La página 87 presenta los resultados de una encuesta sobre las causas de las entregas fuera de tiempo.','Recopilación de información','PDF, pág. 87'),
      mc('72-05',3,'Según los datos del ejemplo (18 olvidan fechas, 12 falta de organización, 5 internet y 3 falta de interés), ¿cuál es la causa más frecuente?',['Olvido de fechas','Problemas de internet','Falta de interés','Falta de organización'],'Olvido de fechas','El valor más alto de la tabla es 18, correspondiente a quienes olvidan las fechas.','Interpretación de resultados','PDF, pág. 87'),
      mc('72-06',4,'Una encuesta muestra que los problemas de internet son menos frecuentes que el olvido de fechas. ¿Qué conclusión coincide con el análisis del documento?',['La conectividad no es la causa principal observada; conviene atender la organización de fechas','La encuesta debe ignorarse','La única solución es cambiar de proveedor de internet','No se puede revisar ninguna causa'],'La conectividad no es la causa principal observada; conviene atender la organización de fechas','El ejemplo concluye que el principal problema no es la conectividad, sino la organización personal y el olvido de fechas.','Análisis y reflexión','PDF, pág. 88'),
      mc('72-07',5,'¿Qué secuencia representa mejor el trabajo de comprensión de un problema descrito en el material?',['Recopilar información, organizarla, visualizar tendencias e interpretar los resultados','Elegir solución, ocultar datos, publicar conclusión','Programar, borrar resultados y suponer la causa','Escoger la opción más costosa y después investigar'],'Recopilar información, organizarla, visualizar tendencias e interpretar los resultados','Los formularios, hojas de cálculo, procesadores de texto y gráficas apoyan distintas etapas de la investigación y el análisis.','Herramientas e interpretación','PDF, págs. 86–88'),
      mc('72-08',5,'¿Por qué una decisión basada en información confiable es preferible a una basada solo en percepciones?',['Permite enfocar la solución en la causa observada y reducir errores','Porque evita formular preguntas','Porque garantiza que todos los problemas sean iguales','Porque elimina la necesidad de revisar resultados'],'Permite enfocar la solución en la causa observada y reducir errores','El material indica que investigar aporta precisión, reduce riesgos y permite reconocer la causa principal.','Importancia de comprender','PDF, págs. 86–88')
    ]
  },
  {
    id: 'u7-73', unit: 'Unidad 7 · Resolución de Problemas Algorítmicos', code: '7.3', icon: '💡',
    title: 'Analizar alternativas', pages: 'PDF, págs. 88–92',
    description: 'Genera varias propuestas y compáralas con criterios técnicos, económicos y de uso.',
    sections: [
      { heading: '¿Qué son las alternativas?', text: 'Son diferentes rutas, métodos o propuestas que pueden aplicarse para resolver una misma situación problemática. El documento recomienda no quedarse con la primera idea.', bullets: ['Permiten comparar perspectivas, ventajas, desventajas y costos.', 'Ayudan a reducir riesgos y optimizar tiempo, dinero y recursos computacionales.', 'Evitan el apego a una sola idea inicial.'] },
      { heading: 'Estrategias para generar propuestas', text: 'El material enumera distintas estrategias:', bullets: ['Lluvia de ideas: generar muchas propuestas sin juzgarlas al principio.', 'Investigación y estado del arte: revisar cómo se resolvió en otros entornos.', 'Trabajo colaborativo e interdisciplinario: integrar perspectivas distintas.', 'Análisis de casos (benchmarking): estudiar soluciones existentes.', 'Pensamiento lateral o descomposición modular: dividir el problema y proponer soluciones para cada parte.'] },
      { heading: 'Criterios de evaluación', text: 'Las propuestas se examinan mediante tres dimensiones:', bullets: ['Viabilidad técnica: contar con herramientas, software, hardware y conocimientos.', 'Viabilidad económica y de recursos: costo, energía y tiempo dentro del presupuesto.', 'Impacto y usabilidad: facilidad de adopción y capacidad para resolver la causa raíz.'] },
      { heading: 'Ejemplo del canal de alertas', text: 'Para los olvidos de tareas, el documento compara agenda física, calendario digital, mensajería y correo electrónico. Cada alternativa tiene ventajas y limitaciones.' }
    ],
    cards: [
      ['¿Qué es una alternativa de solución?', 'Una ruta, método o propuesta distinta que puede aplicarse para resolver una situación problemática.'],
      ['¿Qué busca la lluvia de ideas?', 'Generar la mayor cantidad posible de propuestas sin juzgarlas durante la primera fase.'],
      ['¿Cuáles son las tres dimensiones para evaluar alternativas?', 'Viabilidad técnica; viabilidad económica y de recursos; impacto y usabilidad.']
    ],
    questions: [
      mc('73-01',1,'¿Qué son las alternativas de solución?',['Diferentes rutas o propuestas para resolver una misma situación','Las respuestas de un examen','Los resultados que siempre son iguales','Los nombres de las variables'],'Diferentes rutas o propuestas para resolver una misma situación','El documento define las alternativas como diferentes rutas, métodos o propuestas para una misma problemática.','Concepto de alternativa','PDF, pág. 88'),
      tf('73-02',1,'El documento recomienda conformarse con la primera idea que aparezca.',false,'El texto aconseja generar, analizar y contrastar varias posibilidades antes de decidir.','Importancia de generar opciones','PDF, pág. 88'),
      match('73-03',2,'Relaciona cada estrategia con su descripción.',[
        ['Lluvia de ideas','Generar propuestas sin juzgarlas al inicio.'],
        ['Investigación y estado del arte','Consultar cómo se resolvió en otros entornos.'],
        ['Trabajo colaborativo','Integrar perspectivas de diferentes perfiles.'],
        ['Benchmarking','Estudiar soluciones existentes para adaptar prácticas.'],
        ['Descomposición modular','Dividir el problema en partes más pequeñas.']
      ],'Estas estrategias están enumeradas entre las páginas 89 y 90.','Estrategias para generar alternativas','PDF, págs. 89–90'),
      fill('73-04',2,'El análisis debe considerar viabilidad técnica, viabilidad económica y de recursos, e impacto y ______.',['usabilidad'],'usabilidad','Las tres dimensiones formales aparecen en la página 91.','Criterios de evaluación','PDF, pág. 91'),
      mc('73-05',3,'¿Qué criterio pregunta si se cuenta con herramientas, software, hardware y conocimientos para construir una propuesta?',['Viabilidad técnica','Impacto social exclusivamente','Tiempo de lectura','Preferencia personal'],'Viabilidad técnica','La viabilidad técnica revisa la disponibilidad de herramientas, infraestructura y conocimientos necesarios.','Viabilidad técnica','PDF, pág. 91'),
      mc('73-06',4,'Para reducir los olvidos de tareas se comparan agenda, calendario digital, mensajería y correo. ¿Qué ventaja destaca el material del calendario digital?',['Se sincroniza en tiempo real y puede ser visible para el grupo','No requiere que los usuarios lo revisen nunca','Funciona sin ningún dispositivo','No permite alertas'],'Se sincroniza en tiempo real y puede ser visible para el grupo','La tabla de comparación destaca la sincronización en tiempo real y la visibilidad para el grupo, junto con la necesidad de revisar la aplicación.','Comparación de alternativas','PDF, págs. 91–92'),
      mc('73-07',5,'¿Por qué conviene comparar ventajas, desventajas y costos de varias opciones?',['Para reducir riesgos y optimizar el uso de recursos antes de decidir','Para elegir la propuesta más compleja sin evaluarla','Para evitar conocer las limitaciones','Para descartar la información recopilada'],'Para reducir riesgos y optimizar el uso de recursos antes de decidir','El documento señala que contrastar opciones permite reducir riesgos y encontrar soluciones más eficientes, escalables y sostenibles.','Evaluación de propuestas','PDF, págs. 89–92'),
      mc('73-08',5,'¿Qué opción representa un análisis completo de alternativas según el texto?',['Generar propuestas, compararlas con criterios y revisar sus limitaciones','Elegir por preferencia sin comparar','Considerar solo el costo inicial','Copiar la primera propuesta que se encuentre'],'Generar propuestas, compararlas con criterios y revisar sus limitaciones','El proceso descrito combina distintas estrategias para producir opciones y criterios para evaluarlas objetivamente.','Proceso de análisis','PDF, págs. 89–92')
    ]
  },
  {
    id: 'u7-74', unit: 'Unidad 7 · Resolución de Problemas Algorítmicos', code: '7.4', icon: '⚖️',
    title: 'Seleccionar la mejor alternativa', pages: 'PDF, págs. 93–95',
    description: 'Elige una solución fundamentada mediante criterios y una matriz de decisión.',
    sections: [
      { heading: '¿Qué significa seleccionar?', text: 'Consiste en tomar una decisión fundamentada para elegir la opción que ofrezca mayor impacto positivo y aproveche mejor los recursos disponibles.', bullets: ['Atiende la causa raíz, no solo los síntomas.', 'Es técnicamente viable y compatible con el entorno.', 'Puede implementarse en el tiempo y presupuesto establecidos.', 'Genera beneficios medibles y sostenibles.'] },
      { heading: 'Criterios formales', text: 'El documento enumera eficacia o efectividad, costo e inversión, tiempo de implementación, facilidad de uso, disponibilidad y factibilidad técnica, escalabilidad y mantenibilidad.', bullets: ['La opción más compleja no siempre es la mejor.', 'Las soluciones simples pueden ser más confiables y fáciles de mantener.'] },
      { heading: 'Matriz de decisión', text: 'Una matriz permite asignar ponderaciones a las alternativas frente a criterios como costo, facilidad de uso, eficacia, disponibilidad técnica y viabilidad global.', bullets: ['El ejemplo compara agenda física, correo institucional, calendario digital compartido y recordatorios móviles.', 'La solución seleccionada en el documento es un calendario digital colaborativo.'] },
      { heading: 'De la decisión a la implementación', text: 'Después de elegir una alternativa se define el flujo lógico, se elabora el diagrama de flujo y se escribe el algoritmo en pseudocódigo para validar su lógica.' }
    ],
    cards: [
      ['¿Qué caracteriza a una alternativa óptima?', 'Ataca la causa raíz, es técnicamente viable, cabe en tiempo y presupuesto y genera beneficios medibles y sostenibles.'],
      ['¿Para qué sirve una matriz de decisión?', 'Para ponderar y comparar alternativas frente a criterios establecidos.'],
      ['¿Qué solución selecciona el documento en el ejemplo de tareas?', 'Un calendario digital colaborativo.']
    ],
    questions: [
      mc('74-01',1,'¿Qué busca la selección de la mejor alternativa?',['Elegir una opción fundamentada que genere impacto positivo y aproveche los recursos','Elegir la idea más llamativa','Evitar comparar opciones','Usar todos los recursos disponibles'],'Elegir una opción fundamentada que genere impacto positivo y aproveche los recursos','La selección es una decisión fundamentada en el impacto y el aprovechamiento de recursos.','Concepto de selección','PDF, pág. 93'),
      tf('74-02',1,'La solución más compleja o sofisticada siempre es la mejor alternativa.',false,'El documento indica que soluciones simples y bien estructuradas pueden ser más confiables y fáciles de mantener.','Criterios de selección','PDF, pág. 93'),
      match('74-03',2,'Relaciona cada criterio con lo que evalúa.',[
        ['Eficacia','Qué tanto resuelve la necesidad.'],
        ['Costo e inversión','Recursos financieros, licencias y materiales.'],
        ['Tiempo de implementación','Plazo para poner la solución en operación.'],
        ['Usabilidad','Qué tan intuitiva es para el usuario.'],
        ['Escalabilidad y mantenibilidad','Facilidad para corregir, actualizar o ampliar.']
      ],'Los criterios formales se describen en la página 93.','Criterios formales','PDF, pág. 93'),
      fill('74-04',2,'La herramienta que permite asignar ponderaciones objetivas a las alternativas es una matriz de ______.',['decisión'],'decisión','El documento presenta la matriz de decisión como una evaluación multicriterio.','Matriz de decisión','PDF, pág. 94'),
      mc('74-05',3,'¿Qué alternativa fue seleccionada en el ejemplo de estudiantes que olvidan entregar tareas?',['Calendario digital colaborativo','Agenda física','Correo institucional','Recordatorios móviles vía bot/SMS'],'Calendario digital colaborativo','La página 95 identifica expresamente esta solución como la seleccionada.','Solución elegida','PDF, pág. 95'),
      mc('74-06',4,'¿Cuál conjunto de ventajas justifica la selección del calendario digital colaborativo?',['Acceso multiplataforma, alertas programadas, información centralizada y baja fricción operativa','Costo alto, falta de alertas y mantenimiento constante','Uso exclusivo en papel y ausencia de sincronización','Necesidad de desarrollar software complejo desde cero'],'Acceso multiplataforma, alertas programadas, información centralizada y baja fricción operativa','El material presenta esas cuatro razones técnicas y funcionales para justificar la elección.','Justificación de la solución','PDF, pág. 95'),
      order('74-07',5,'Ordena las etapas que el documento propone después de seleccionar una solución.',[
        'Definir el flujo lógico.','Elaborar un diagrama de flujo.','Escribir el algoritmo en pseudocódigo.'
      ],'La secuencia indicada es definir el flujo, modelarlo visualmente y formalizarlo mediante pseudocódigo.','Implementación de la solución','PDF, pág. 95'),
      mc('74-08',5,'¿Qué combinación describe una selección fundamentada?',['Atender la causa raíz, comprobar viabilidad y valorar beneficios medibles y sostenibles','Elegir por preferencia y no registrar criterios','Ignorar el presupuesto y el tiempo','Seleccionar únicamente por novedad'],'Atender la causa raíz, comprobar viabilidad y valorar beneficios medibles y sostenibles','La alternativa óptima reúne la atención a la causa raíz, la viabilidad del entorno y la implementación sostenible.','Selección fundamentada','PDF, págs. 93–95')
    ]
  },
  {
    id: 'u7-75', unit: 'Unidad 7 · Resolución de Problemas Algorítmicos', code: '7.5', icon: '🧩',
    title: 'Métodos, algoritmos y diagramas de flujo', pages: 'PDF, págs. 60–66',
    description: 'Representa soluciones mediante métodos ordenados, algoritmos, diagramas y pseudocódigo.',
    sections: [
      { heading: 'Método y algoritmo', text: 'Un método es una serie ordenada de acciones para alcanzar un objetivo; puede ser flexible y describe de manera general cómo hacer una tarea. Un algoritmo es un conjunto ordenado, lógico y finito de instrucciones para resolver un problema.', bullets: ['El algoritmo debe ser finito, claro, preciso, ordenado y efectivo.', 'Sus elementos son entrada (datos necesarios), proceso (operaciones) y salida (resultado).'] },
      { heading: 'Diagramas de flujo', text: 'Son representaciones gráficas de algoritmos mediante símbolos conectados por flechas que indican la secuencia de actividades.', bullets: ['Óvalo: inicio o fin.', 'Rectángulo: proceso.', 'Paralelogramo: entrada o salida.', 'Rombo: decisión.', 'Flecha: dirección del flujo.'] },
      { heading: 'Tres estructuras básicas', text: 'La estructura secuencial ejecuta instrucciones una tras otra; la condicional toma decisiones según una condición; la repetitiva permite ejecutar una acción varias veces.', bullets: ['Ejemplo secuencial: leer dos números, sumarlos y mostrar el resultado.', 'Ejemplo condicional: mostrar aprobado o reprobado según una condición.', 'Ejemplo repetitivo: mostrar números del 1 al 10.'] },
      { heading: 'Pseudocódigo', text: 'Es una representación escrita de un algoritmo mediante instrucciones sencillas parecidas al lenguaje cotidiano. No depende de un lenguaje de programación y permite concentrarse en la lógica.', bullets: ['Palabras comunes: Inicio, Fin, Leer, Escribir, Definir, Si, Entonces, Sino, Mientras y Para.', 'Antes de escribir código se identifica el problema, se determinan entradas, se diseña la solución y se representa.'] }
    ],
    cards: [
      ['¿Qué es un algoritmo?', 'Conjunto ordenado, lógico y finito de instrucciones para resolver un problema o realizar una tarea.'],
      ['¿Cuáles son las entradas, el proceso y la salida?', 'Entrada: datos necesarios. Proceso: operaciones realizadas. Salida: resultado obtenido.'],
      ['¿Qué significan los símbolos básicos de un diagrama de flujo?', 'Óvalo: inicio/fin; rectángulo: proceso; paralelogramo: entrada/salida; rombo: decisión; flecha: dirección.'],
      ['¿Qué es el pseudocódigo?', 'Representación escrita de un algoritmo mediante instrucciones sencillas similares al lenguaje cotidiano.']
    ],
    questions: [
      mc('75-01',1,'¿Cómo define el documento un algoritmo?',['Conjunto ordenado, lógico y finito de instrucciones','Una imagen decorativa del programa','Una lista sin orden ni fin','Un tipo de computadora'],'Conjunto ordenado, lógico y finito de instrucciones','La definición aparece en el apartado de algoritmos y se complementa con sus características.','Definición de algoritmo','PDF, pág. 61'),
      tf('75-02',1,'Un método describe una tarea de forma general y puede ser flexible; un algoritmo es preciso y ordenado.',true,'La tabla de la página 61 compara método y algoritmo de esa manera.','Método y algoritmo','PDF, pág. 61'),
      match('75-03',2,'Relaciona cada característica de un algoritmo con su significado.',[
        ['Finito','Tiene inicio y fin.'],
        ['Claro','Se entiende fácilmente.'],
        ['Preciso','No genera dudas.'],
        ['Ordenado','Sigue una secuencia lógica.'],
        ['Efectivo','Puede ejecutarse.']
      ],'El documento enumera estas cinco características en la página 61.','Características del algoritmo','PDF, pág. 61'),
      match('75-04',2,'Relaciona cada símbolo del diagrama de flujo con su función.',[
        ['Óvalo','Inicio o fin.'],
        ['Rectángulo','Proceso.'],
        ['Paralelogramo','Entrada o salida.'],
        ['Rombo','Decisión.'],
        ['Flecha','Dirección del flujo.']
      ],'Los símbolos y sus funciones aparecen en la tabla de la página 62.','Símbolos de diagramas de flujo','PDF, pág. 62'),
      order('75-05',3,'Ordena el procedimiento general para llevar una solución hacia un programa.',[
        'Identificar el problema.','Determinar los datos de entrada.','Diseñar una solución.','Crear el algoritmo.','Representarlo mediante pseudocódigo o diagrama de flujo.','Convertirlo en código.'
      ],'La secuencia corresponde a los pasos enumerados en el material antes de programar.','Proceso de solución','PDF, págs. 65–66'),
      mc('75-06',4,'¿Qué diferencia distingue mejor al pseudocódigo de un diagrama de flujo?',['El pseudocódigo presenta instrucciones escritas; el diagrama representa gráficamente los pasos con símbolos y flechas','Ambos son necesariamente código ejecutable','El diagrama no representa secuencias','El pseudocódigo solo sirve para dibujar'],'El pseudocódigo presenta instrucciones escritas; el diagrama representa gráficamente los pasos con símbolos y flechas','El documento define el pseudocódigo como representación escrita y el diagrama como representación gráfica mediante símbolos.','Formas de representar algoritmos','PDF, págs. 62–64'),
      mc('75-07',5,'Para calcular un promedio se leen calificaciones, se suman, se dividen entre la cantidad y se muestra el resultado. ¿Cómo se clasifican esos elementos?',['Leer calificaciones: entrada; sumar y dividir: proceso; mostrar promedio: salida','Leer: salida; sumar: entrada; mostrar: proceso','Todos son entradas','Todos son decisiones'],'Leer calificaciones: entrada; sumar y dividir: proceso; mostrar promedio: salida','El ejemplo permite reconocer las tres partes de un algoritmo: entrada, proceso y salida.','Elementos de un algoritmo','PDF, pág. 62'),
      mc('75-08',5,'¿Por qué el documento considera importante planificar antes de programar?',['Porque permite comprender el problema, identificar datos y ordenar los pasos de la solución','Porque evita tener que comprobar el algoritmo','Porque sustituye las entradas y salidas','Porque convierte automáticamente cualquier idea en código'],'Porque permite comprender el problema, identificar datos y ordenar los pasos de la solución','La explicación señala que programar inicia con el análisis de datos, resultados esperados y pasos claros, no solo escribiendo instrucciones.','Importancia de planificar','PDF, págs. 64–66')
    ]
  },
  {
    id: 'u7-76', unit: 'Unidad 7 · Resolución de Problemas Algorítmicos', code: '7.6', icon: '💻',
    title: 'Herramientas digitales y PSeInt', pages: 'PDF, págs. 67–78',
    description: 'Utiliza PSeInt para escribir, ejecutar y representar algoritmos en pseudocódigo.',
    sections: [
      { heading: '¿Qué es PSeInt?', text: 'PSeInt significa “Pseudo Intérprete”. Es una herramienta educativa diseñada para aprender programación mediante pseudocódigo en español.', bullets: ['Es gratuito y fácil de usar.', 'Está disponible en español.', 'Permite ejecutar algoritmos y generar diagramas de flujo.', 'Favorece el aprendizaje de la programación.'] },
      { heading: 'Instalación y primer uso', text: 'El documento indica descargar PSeInt desde su sitio oficial o una fuente confiable, ejecutar el instalador, seguir el asistente y abrir el programa. Después se crea un algoritmo nuevo, se escribe el pseudocódigo y se ejecuta.', bullets: ['Crear un nuevo algoritmo.', 'Escribir instrucciones claras.', 'Ejecutar para comprobar su funcionamiento.', 'Abrir la opción de diagrama de flujo para observar la representación gráfica.'] },
      { heading: 'Práctica de suma', text: 'El ejemplo solicita dos números, los lee, calcula resultado <- num1 + num2 y muestra “La suma es: ” junto con el resultado.', bullets: ['Se sugieren pruebas con 10 y 20; 25 y 30; y 100 y 50.', 'El archivo sugerido se llama SumaDosNumeros.psc.', 'El producto esperado incluye algoritmo funcionando, diagrama y evidencia de pruebas.'] },
      { heading: 'Práctica de promedio', text: 'El material desarrolla otro ejercicio que solicita tres calificaciones, las suma, divide el total entre tres y muestra el promedio. Como reto adicional, indica si el estudiante aprobó (promedio ≥ 6) o reprobó (promedio < 6).' }
    ],
    cards: [
      ['¿Qué significa PSeInt?', 'Pseudo Intérprete.'],
      ['¿Qué permite hacer PSeInt?', 'Escribir y ejecutar pseudocódigo en español y generar diagramas de flujo.'],
      ['¿Qué operación realiza el ejemplo Suma?', 'Lee dos números, los suma y muestra el resultado.'],
      ['¿Qué pasos se siguen para probar un algoritmo?', 'Ejecutarlo con diferentes datos, comprobar los resultados y conservar evidencias.']
    ],
    questions: [
      mc('76-01',1,'¿Qué significa el nombre PSeInt?',['Pseudo Intérprete','Programa de Servicios de Internet','Procesador Secuencial Integrado','Pseudocódigo sin instrucciones'],'Pseudo Intérprete','El documento explica expresamente el significado del nombre PSeInt.','Concepto de PSeInt','PDF, pág. 67'),
      tf('76-02',1,'PSeInt permite ejecutar algoritmos y generar diagramas de flujo.',true,'Entre sus ventajas se enumeran la ejecución de algoritmos y la generación de diagramas.','Ventajas de PSeInt','PDF, pág. 67'),
      fill('76-03',2,'PSeInt es una herramienta educativa para aprender programación mediante ______ en español.',['pseudocódigo'],'pseudocódigo','El documento la describe como una herramienta para aprender programación mediante pseudocódigo en español.','Función de PSeInt','PDF, pág. 67'),
      order('76-04',2,'Ordena los pasos básicos de instalación y primer uso de PSeInt.',[
        'Descargar el programa desde su sitio oficial o una fuente confiable.','Ejecutar el archivo de instalación.','Seguir el asistente de instalación.','Abrir el programa.','Crear un nuevo algoritmo, escribir instrucciones y ejecutarlo.'
      ],'La secuencia se presenta en las páginas 67 a 69.','Instalación y primer uso','PDF, págs. 67–69'),
      mc('76-05',3,'Si se prueban los valores 10 y 20 en el algoritmo Suma, ¿qué resultado debe mostrar?',['30','10','20','200'],'30','El algoritmo suma num1 + num2; con 10 y 20 el resultado es 30.','Práctica de suma','PDF, págs. 70–72'),
      mc('76-06',4,'¿Qué evidencia solicita la práctica después de crear y ejecutar el primer algoritmo?',['Capturas del pseudocódigo y del diagrama, además de pruebas realizadas','Solo el nombre del programa','Una fotografía del escritorio sin el programa','Únicamente una lista de ideas'],'Capturas del pseudocódigo y del diagrama, además de pruebas realizadas','El resultado esperado incluye algoritmo funcionando, diagrama generado y evidencia de pruebas.','Producto de la práctica','PDF, pág. 72'),
      mc('76-07',5,'En la práctica del promedio, ¿qué operación calcula el promedio de tres calificaciones?',['(cal1 + cal2 + cal3) / 3','cal1 * cal2 * cal3','cal1 + cal2 + cal3 + 3','cal1 / cal2 / cal3'],'(cal1 + cal2 + cal3) / 3','El pseudocódigo del ejemplo suma las tres calificaciones y divide entre 3.','Práctica de promedio','PDF, pág. 74'),
      mc('76-08',5,'¿Qué combinación demuestra que el algoritmo fue probado y representado correctamente según el portafolio solicitado?',['Análisis, pasos, pseudocódigo, diagrama, ejecución y tabla de pruebas','Solo una captura del título','Una conclusión sin comprobar resultados','Un programa sin entradas ni salidas'],'Análisis, pasos, pseudocódigo, diagrama, ejecución y tabla de pruebas','El producto esperado del portafolio incluye esos componentes y el reto adicional de aprobación.','Portafolio “Mi Primer Algoritmo”','PDF, pág. 76')
    ]
  },
  {
    id: 'u8-81', unit: 'Unidad 8 · Lenguaje Algorítmico y Lógica Digital', code: '8.1', icon: '📦',
    title: 'Datos, información y variables', pages: 'PDF, págs. 42–46',
    description: 'Distingue los datos de la información y reconoce los tipos y reglas de variables.',
    sections: [
      { heading: 'Datos e información', text: 'Un dato representa un hecho, observación o característica. Por sí solo puede tener poco significado; la información surge al organizar y procesar datos para obtener significado.', bullets: ['Ejemplos de datos: 18, Juan, 95, Celaya y 2026.', 'Tipos básicos en PSeInt: numéricos, texto y lógicos.', 'Ejemplo: varias calificaciones procesadas permiten obtener el promedio del grupo.'] },
      { heading: '¿Qué es una variable?', text: 'Es un espacio de memoria donde se almacena información que puede cambiar durante la ejecución del programa.', bullets: ['Numéricas: almacenan números.', 'Texto: almacenan palabras o frases.', 'Booleanas: admiten Verdadero o Falso.'] },
      { heading: 'Reglas para nombrar variables', text: 'Los nombres deben iniciar con una letra, pueden incluir números y guion bajo, y deben ser descriptivos.', bullets: ['Válidos: nombreAlumno, promedio, edad, codigo_postal.', 'Inválidos: 2edad, @nombre y precio-total.'] }
    ],
    cards: [
      ['¿Qué es un dato?', 'Representación de un hecho, observación o característica.'],
      ['¿Qué es la información?', 'Resultado de organizar y procesar datos para obtener significado.'],
      ['¿Qué es una variable?', 'Espacio de memoria donde se almacena información que puede cambiar durante el programa.'],
      ['¿Cuáles son los tipos básicos de datos en PSeInt?', 'Numéricos, texto y lógicos.']
    ],
    questions: [
      mc('81-01',1,'¿Qué es un dato?',['Una representación de un hecho, observación o característica','Un conjunto de decisiones automáticas','Un valor que nunca cambia','Un diagrama de flujo'],'Una representación de un hecho, observación o característica','La definición aparece en el apartado 8.1.1.','Concepto de dato','PDF, pág. 44'),
      tf('81-02',1,'La información se obtiene al organizar y procesar datos para producir significado.',true,'La página 45 distingue la información de los datos aislados mediante esa definición.','Concepto de información','PDF, pág. 45'),
      match('81-03',2,'Relaciona cada tipo de dato con su ejemplo.',[
        ['Numérico','25 o 3.14.'],
        ['Texto','“Ana” o “Celaya”.'],
        ['Lógico','Verdadero o Falso.']
      ],'Son los tres tipos básicos de datos que presenta el material para PSeInt.','Tipos de datos','PDF, pág. 44'),
      fill('81-04',2,'Una variable es un espacio de ______ donde se almacena información que puede cambiar.',['memoria'],'memoria','El documento define la variable como un espacio de memoria.','Variable','PDF, pág. 45'),
      mc('81-05',3,'¿Cuál de los siguientes nombres de variable es válido según las reglas del documento?',['codigo_postal','2edad','@nombre','precio-total'],'codigo_postal','Los nombres pueden iniciar con una letra e incluir guion bajo; no deben iniciar con número ni usar @ o guion medio.','Reglas para nombrar variables','PDF, págs. 46–47'),
      mc('81-06',4,'¿Cuál opción distingue correctamente dato, información y variable?',['Dato: valor aislado; información: datos procesados; variable: espacio de memoria para un valor que puede cambiar','Dato: programa completo; información: solo números; variable: valor fijo','Dato: resultado final; información: nombre de archivo; variable: diagrama','Los tres significan exactamente lo mismo'],'Dato: valor aislado; información: datos procesados; variable: espacio de memoria para un valor que puede cambiar','Las tres definiciones aparecen por separado en las páginas 44 y 45.','Diferencias entre conceptos','PDF, págs. 44–45'),
      mc('81-07',5,'En el ejemplo, Ana obtuvo 90, Luis 95 y María 85. ¿Qué información se obtiene al procesar esos datos?',['El promedio del grupo fue 90','Todos obtuvieron 90','No existen datos numéricos','La variable edad cambió'],'El promedio del grupo fue 90','El documento presenta ese ejemplo de datos individuales y señala que el promedio grupal es 90.','De datos a información','PDF, pág. 45'),
      mc('81-08',5,'Un programa debe guardar el nombre del alumno, su edad y si aprobó. ¿Qué tipos de datos corresponden?',['Texto, numérico y lógico','Lógico, texto y texto','Numérico, lógico y numérico','Solo texto'],'Texto, numérico y lógico','El material clasifica palabras como texto, números como numéricos y los estados Verdadero/Falso como lógicos.','Tipos de variables','PDF, págs. 45–46')
    ]
  },
  {
    id: 'u8-82', unit: 'Unidad 8 · Lenguaje Algorítmico y Lógica Digital', code: '8.2', icon: '📐',
    title: 'Constantes y expresiones', pages: 'PDF, págs. 47–55',
    description: 'Reconoce valores fijos y combinaciones que realizan cálculos en un algoritmo.',
    sections: [
      { heading: 'Constantes', text: 'Una constante es un dato que mantiene siempre el mismo valor durante toda la ejecución del programa. A diferencia de una variable, no cambia.', bullets: ['Ejemplos: PI = 3.1416, IVA = 0.16 y DIAS_SEMANA = 7.', 'Las constantes almacenan valores fijos.'] },
      { heading: 'Expresiones', text: 'Una expresión es una combinación de números, variables y operadores que produce un resultado.', bullets: ['Se utilizan para realizar cálculos y tomar decisiones.', 'Ejemplo ilustrado: 12 + 5 produce 17.'] },
      { heading: 'Aplicación en PSeInt', text: 'El ejercicio de una tienda utiliza nombreProducto, cantidad y precio para calcular total = cantidad * precio. El desafío adicional calcula iva = total * 0.16 y totalFinal = total + iva.', bullets: ['Las variables almacenan datos que pueden cambiar.', 'Las expresiones realizan operaciones.', 'Las constantes conservan valores de referencia.'] }
    ],
    cards: [
      ['¿Qué es una constante?', 'Dato que mantiene el mismo valor durante toda la ejecución del programa.'],
      ['¿Qué diferencia hay entre variable y constante?', 'La variable puede cambiar; la constante mantiene un valor fijo.'],
      ['¿Qué es una expresión?', 'Combinación de números, variables y operadores que produce un resultado.'],
      ['¿Cómo se calcula el IVA del ejercicio de compra?', 'iva = total * 0.16; luego totalFinal = total + iva.']
    ],
    questions: [
      mc('82-01',1,'¿Qué es una constante?',['Un dato que mantiene el mismo valor durante la ejecución','Un dato que siempre cambia','Una instrucción que repite procesos','Un símbolo de diagrama'],'Un dato que mantiene el mismo valor durante la ejecución','La definición del material señala que una constante no cambia durante la ejecución del programa.','Constantes','PDF, pág. 47'),
      tf('82-02',1,'Una variable y una constante tienen la misma característica: ambas deben conservar siempre su valor.',false,'La variable puede cambiar; la constante mantiene su valor fijo.','Variable y constante','PDF, pág. 47'),
      fill('82-03',2,'Una expresión combina números, variables y ______ para producir un resultado.',['operadores'],'operadores','La página 47 define la expresión como una combinación de esos tres elementos.','Expresiones','PDF, pág. 47'),
      match('82-04',2,'Relaciona cada ejemplo con su tipo.',[
        ['edad = 16','Variable: puede cambiar.'],
        ['PI = 3.1416','Constante: valor fijo.'],
        ['12 + 5','Expresión: produce un resultado.']
      ],'Los ejemplos ilustran variable, constante y expresión de acuerdo con el material.','Diferencias y ejemplos','PDF, págs. 45–48'),
      mc('82-05',3,'¿Qué resultado produce la expresión 12 + 5 que aparece en el ejemplo visual?',['17','7','125','60'],'17','El ejemplo ilustrado muestra 12 + 5 con resultado 17.','Resultado de una expresión','PDF, pág. 48'),
      mc('82-06',4,'En un sistema que calcula promedios, ¿qué distribución de funciones es correcta?',['Variables guardan calificaciones, expresiones calculan el promedio y constantes conservan valores fijos','Constantes guardan cada calificación cambiante y variables solo dibujan','Expresiones almacenan archivos y las variables sustituyen las decisiones','Todos los elementos realizan la misma función'],'Variables guardan calificaciones, expresiones calculan el promedio y constantes conservan valores fijos','El documento utiliza el cálculo del promedio para explicar el uso conjunto de variables, expresiones y constantes.','Aplicación de los conceptos','PDF, pág. 48'),
      mc('82-07',5,'Una tienda registra cantidad y precio; después calcula el total, el IVA del 16% y el total final. ¿Qué secuencia de expresiones coincide con el ejercicio?',['total = cantidad * precio; iva = total * 0.16; totalFinal = total + iva','total = cantidad + precio; iva = total / 16; totalFinal = total - iva','iva = cantidad * 0.16; total = precio + iva; totalFinal = cantidad','total = precio / cantidad; iva = total + 0.16'],'total = cantidad * precio; iva = total * 0.16; totalFinal = total + iva','La actividad de PSeInt presenta exactamente esas operaciones para calcular la compra y agregar el IVA.','Aplicación en una compra','PDF, págs. 51–54'),
      mc('82-08',5,'¿Qué idea integra el cierre del apartado 8.2?',['Las variables almacenan valores modificables, las constantes mantienen valores fijos y las expresiones realizan cálculos','Las constantes reemplazan todos los datos','Las expresiones solo sirven para dibujar diagramas','Las variables nunca cambian'],'Las variables almacenan valores modificables, las constantes mantienen valores fijos y las expresiones realizan cálculos','El cierre resume la función de estos elementos y su uso para resolver situaciones mediante PSeInt.','Cierre del tema','PDF, pág. 55')
    ]
  },
  {
    id: 'u8-83', unit: 'Unidad 8 · Lenguaje Algorítmico y Lógica Digital', code: '8.3', icon: '➗',
    title: 'Operadores aritméticos, relacionales y lógicos', pages: 'PDF, págs. 24–29',
    description: 'Aplica operaciones, comparaciones y condiciones combinadas para construir algoritmos.',
    sections: [
      { heading: '¿Qué es un operador?', text: 'Es un símbolo o palabra especial que permite realizar una acción sobre uno o más datos. Los operadores realizan cálculos, comparan valores y evalúan condiciones.', bullets: ['Aritméticos: + suma, - resta, * multiplicación, / división, ^ potencia y % residuo.', 'Relacionales: = igual, <> diferente, > mayor, < menor, >= mayor o igual y <= menor o igual.'] },
      { heading: 'Resultado de las comparaciones', text: 'Los operadores relacionales comparan valores y producen un resultado lógico: Verdadero o Falso.', bullets: ['Se utilizan para revisar aprobaciones, edades, saldos y existencias.'] },
      { heading: 'Operadores lógicos', text: 'Permiten combinar dos o más condiciones.', bullets: ['Y (AND): ambas condiciones deben cumplirse.', 'O (OR): al menos una condición debe cumplirse.', 'NO (NOT): invierte el resultado.'] },
      { heading: 'Aplicaciones', text: 'Los operadores aritméticos ayudan a calcular promedios, descuentos, conversiones, intereses y estadísticas. Los relacionales y lógicos se usan en accesos a sistemas, validación de usuarios y filtros de búsqueda.' }
    ],
    cards: [
      ['¿Qué permiten los operadores aritméticos?', 'Realizar operaciones matemáticas como suma, resta, multiplicación, división, potencia y residuo.'],
      ['¿Qué resultado produce una comparación relacional?', 'Verdadero o Falso.'],
      ['¿Qué significan Y, O y NO?', 'Y: ambas condiciones; O: al menos una condición; NO: invierte el resultado.']
    ],
    questions: [
      mc('83-01',1,'¿Cuál es el símbolo de multiplicación en la tabla de operadores aritméticos?',['*','/','%','<>'],'*','La tabla de la página 26 utiliza el asterisco para multiplicación.','Operadores aritméticos','PDF, pág. 26'),
      tf('83-02',1,'El resultado de un operador relacional puede ser Verdadero o Falso.',true,'El documento señala que las comparaciones relacionales producen un resultado lógico.','Operadores relacionales','PDF, pág. 27'),
      match('83-03',2,'Relaciona cada símbolo aritmético con su operación.',[
        ['+','Suma.'],['-','Resta.'],['*','Multiplicación.'],['/','División.'],['^','Potencia.'],['%','Residuo.']
      ],'La tabla de la página 26 muestra esos seis operadores y sus significados.','Operadores aritméticos','PDF, pág. 26'),
      match('83-04',2,'Relaciona cada operador lógico con su significado.',[
        ['Y (AND)','Ambas condiciones deben cumplirse.'],
        ['O (OR)','Al menos una condición debe cumplirse.'],
        ['NO (NOT)','Invierte el resultado.']
      ],'El diagrama visual de la página 28 resume las tres operaciones lógicas con esas definiciones.','Operadores lógicos','PDF, pág. 28'),
      mc('83-05',3,'¿Qué operador relacional permite comparar si un valor es mayor o igual que otro?',['>=','<>','%','^'],'>=','La tabla de operadores relacionales asigna >= al significado “mayor o igual que”.','Operadores relacionales','PDF, pág. 27'),
      mc('83-06',4,'En el diagrama, la condición edad >= 18 Y edad <= 65 requiere que…',['ambas comparaciones sean verdaderas','solo una comparación sea verdadera','el resultado se invierta','no se evalúe ninguna comparación'],'ambas comparaciones sean verdaderas','El operador Y (AND) exige que ambas condiciones se cumplan.','Operadores lógicos: Y','PDF, pág. 28'),
      mc('83-07',5,'Un programa debe comprobar que el día sea sábado O domingo. ¿Qué significa O (OR) en el ejemplo del documento?',['Al menos una de las condiciones debe cumplirse','Las dos condiciones deben ser verdaderas al mismo tiempo','El resultado siempre se invierte','No se comparan condiciones'],'Al menos una de las condiciones debe cumplirse','El diagrama explica que O (OR) requiere al menos una condición verdadera.','Operadores lógicos: O','PDF, pág. 28'),
      mc('83-08',5,'¿Qué combinación de operadores corresponde a calcular un descuento y decidir si se aplica?',['Aritmético para calcular el descuento, relacional para comparar la compra y condicional para elegir la acción','Solo lógico para hacer todas las operaciones','Solo relacional para multiplicar cantidades','Solo aritmético para decidir una condición'],'Aritmético para calcular el descuento, relacional para comparar la compra y condicional para elegir la acción','La actividad de descuento integra una comparación, operaciones aritméticas y una estructura Si-SiNo.','Aplicación integrada','PDF, págs. 34–35')
    ]
  },
  {
    id: 'u8-84', unit: 'Unidad 8 · Lenguaje Algorítmico y Lógica Digital', code: '8.4', icon: '🔁',
    title: 'Estructuras condicionales y repetitivas', pages: 'PDF, págs. 29–38',
    description: 'Construye decisiones con condiciones y automatiza tareas mediante ciclos.',
    sections: [
      { heading: 'Estructuras condicionales', text: 'Permiten que un programa tome decisiones. Según el resultado de una condición, ejecuta determinadas instrucciones.', bullets: ['El material muestra estructuras Si-Entonces y Si-SiNo.', 'Ejemplo escolar: si promedio >= 6, mostrar “Felicidades, aprobaste”; en caso contrario, “Necesitas mejorar”.'] },
      { heading: 'Estructuras repetitivas', text: 'Un ciclo ejecuta una acción varias veces sin escribir el mismo código repetidamente. El ciclo Mientras se ejecuta mientras una condición sea verdadera.', bullets: ['Ventajas: automatizan tareas, reducen errores, ahorran tiempo y facilitan el desarrollo.', 'Ejemplo: iniciar numero en 1, mostrarlo y aumentar uno mientras numero <= 10.'] },
      { heading: 'Ejemplo de descuento escolar', text: 'La cooperativa aplica 10% de descuento si la compra es mayor o igual a $100; en caso contrario no hay descuento. El desafío adicional propone 15% desde $300 y 20% desde $500.', bullets: ['Variables: compra, descuento y total.', 'Operadores: relacional >=; aritméticos * y -; estructura Si-SiNo.'] },
      { heading: 'Aplicaciones', text: 'Las estructuras condicionales se utilizan en sistemas escolares, aplicaciones bancarias, compras en línea, videojuegos y redes sociales. Los ciclos aparecen al mostrar publicaciones, calcular estadísticas, generar reportes y procesar listas.' }
    ],
    cards: [
      ['¿Qué es una estructura condicional?', 'Estructura que permite tomar decisiones según si una condición se cumple o no.'],
      ['¿Qué es un ciclo?', 'Estructura repetitiva que ejecuta una acción varias veces sin duplicar el código.'],
      ['¿Cuándo se ejecuta Mientras?', 'Mientras la condición indicada sea verdadera.'],
      ['¿Qué condición determina la aprobación en el ejemplo?', 'Promedio mayor o igual a 6.']
    ],
    questions: [
      mc('84-01',1,'¿Para qué sirve una estructura condicional?',['Para tomar decisiones según el resultado de una condición','Para almacenar únicamente imágenes','Para repetir siempre todas las instrucciones','Para sustituir los datos de entrada'],'Para tomar decisiones según el resultado de una condición','El documento define la estructura condicional como la que permite ejecutar instrucciones según una condición.','Estructuras condicionales','PDF, pág. 29'),
      tf('84-02',1,'Un ciclo permite repetir una acción varias veces sin escribir el mismo código repetidamente.',true,'Esta es la descripción de estructura repetitiva que presenta el material.','Estructuras repetitivas','PDF, pág. 30'),
      match('84-03',2,'Relaciona cada estructura con su función.',[
        ['Si-Entonces','Ejecuta instrucciones cuando se cumple una condición.'],
        ['Si-SiNo','Permite elegir entre una acción y otra.'],
        ['Mientras','Repite instrucciones mientras una condición sea verdadera.']
      ],'El material muestra estructuras condicionales y el ciclo Mientras como formas de control.','Tipos de estructuras','PDF, págs. 29–33'),
      fill('84-04',2,'El ciclo ______ se ejecuta mientras una condición sea verdadera.',['mientras'],'Mientras','La definición aparece en el apartado de estructuras repetitivas.','Ciclo Mientras','PDF, pág. 30'),
      order('84-05',3,'Ordena las acciones del ejemplo que cuenta del 1 al 10.',[
        'Asignar numero <- 1.','Comprobar numero <= 10.','Escribir el valor de numero.','Aumentar numero en 1 y volver a comprobar.'
      ],'El pseudocódigo inicializa el contador, comprueba la condición, muestra el número e incrementa el contador dentro del ciclo.','Práctica del contador','PDF, pág. 33'),
      mc('84-06',4,'En el programa de aprobación, ¿qué mensaje aparece cuando el promedio es 5.5?',['Necesitas mejorar.','Felicidades, aprobaste.','El ciclo terminó.','No se puede evaluar.'],'Necesitas mejorar.','Como 5.5 no cumple promedio >= 6, se ejecuta la rama SiNo.','Práctica de aprobación','PDF, pág. 32'),
      mc('84-07',5,'Una compra es de $350. De acuerdo con el desafío adicional, ¿qué tasa de descuento corresponde?',['15%','10%','20%','No se aplica descuento'],'15%','El desafío establece 10% desde $100, 15% desde $300 y 20% desde $500; $350 alcanza el segundo umbral.','Descuento escolar','PDF, págs. 34–36'),
      mc('84-08',5,'¿Qué combinación resume el uso de condicionales y ciclos en el documento?',['Las condicionales eligen acciones y los ciclos repiten procesos mientras se cumple una condición','Los ciclos solo comparan valores y las condicionales repiten sin límite','Ambos sirven únicamente para almacenar texto','Las condicionales y ciclos no se utilizan en situaciones reales'],'Las condicionales eligen acciones y los ciclos repiten procesos mientras se cumple una condición','El tema relaciona las decisiones automáticas con las estructuras condicionales y la automatización repetitiva con los ciclos.','Síntesis de estructuras de control','PDF, págs. 29–33')
    ]
  },
  {
    id: 'u8-85', unit: 'Unidad 8 · Lenguaje Algorítmico y Lógica Digital', code: '8.5', icon: '🧪',
    title: 'Aplicación transversal en asignaturas', pages: 'PDF, págs. 1–20',
    description: 'Integra el pensamiento algorítmico en Matemáticas, Física, Química, Ciencias Sociales y Educación.',
    sections: [
      { heading: '¿Qué es una aplicación transversal?', text: 'Es el uso de conocimientos o habilidades en diferentes áreas del aprendizaje. La programación permite automatizar procesos y obtener resultados más rápidos y precisos.', bullets: ['Matemáticas: áreas, perímetros y promedios.', 'Física: velocidad, distancia y tiempo.', 'Química: masa molar y concentraciones.', 'Biología: clasificación y registro de organismos.', 'Ciencias Sociales: encuestas y análisis de datos.', 'Administración: control de gastos e inventarios.'] },
      { heading: 'Matemáticas: área de un círculo', text: 'La fórmula es Área = π × radio². El algoritmo solicita el radio y calcula area <- 3.1416 * radio ^ 2. El documento menciona diseño arquitectónico, construcción, ingeniería y diseño industrial como aplicaciones.', bullets: ['Variable de entrada: radio.', 'Variable de resultado: area.'] },
      { heading: 'Física y Química', text: 'En Física, la velocidad se calcula como distancia dividida entre tiempo. En Química, la masa molar del agua se calcula con (2 × Hidrógeno) + Oxígeno, usando Hidrógeno = 1.008 y Oxígeno = 16.00; el resultado es 18.016 g/mol.', bullets: ['Velocidad = distancia / tiempo.', 'Masa molar del agua = 18.016 g/mol.'] },
      { heading: 'Ciencias Sociales y Educación', text: 'El registro de entrevistas sigue cinco acciones: contactar al participante, solicitar consentimiento, aplicar la entrevista, guardar resultados y analizar información. En Educación se calcula el promedio de tres notas sumándolas y dividiendo entre tres.', bullets: ['El promedio se utiliza en control escolar, reportes académicos y evaluaciones.', 'El proyecto integrador solicita nombre, tres calificaciones, promedio y resultado de aprobado o reprobado.', 'El reto clasifica promedios: 9–10 Excelente; 8–8.9 Muy Bien; 7–7.9 Bien; 6–6.9 Suficiente; menor a 6 Reprobado.'] },
      { heading: 'Proyecto final y comunicación visual', text: 'El proyecto final pide análisis del problema, algoritmo en lenguaje natural, pseudocódigo en PSeInt, diagrama de flujo, evidencia de ejecución, tabla de pruebas, reto adicional y reflexión. También se propone una actividad de Canva: revisar un curso de Introducción a Canva y otro de Fundamentos de Comunicación Visual; después registrar la participación, responder siete preguntas de evaluación y completar el proceso para obtener una constancia.' }
    ],
    cards: [
      ['¿Qué es una aplicación transversal?', 'Uso de conocimientos o habilidades en diferentes áreas del aprendizaje.'],
      ['¿Cuál es la fórmula del área de un círculo?', 'Área = π × radio²; en el algoritmo se utiliza 3.1416 * radio ^ 2.'],
      ['¿Cómo se calcula la velocidad?', 'Distancia dividida entre tiempo.'],
      ['¿Cuál es la masa molar del agua según el documento?', '18.016 g/mol.'],
      ['¿Cuáles son los pasos del registro de entrevistas?', 'Contactar, solicitar consentimiento, aplicar la entrevista, guardar resultados y analizar información.'],
      ['¿Cómo clasifica el proyecto final los promedios?', '9 a 10 Excelente; 8 a 8.9 Muy Bien; 7 a 7.9 Bien; 6 a 6.9 Suficiente; menor a 6 Reprobado.'],
      ['¿Qué solicita la actividad de Canva?', 'Revisar los cursos Introducción a Canva y Fundamentos de Comunicación Visual; luego registrar la participación y responder siete preguntas de evaluación.']
    ],
    questions: [
      mc('85-01',1,'¿Qué significa aplicación transversal?',['Usar conocimientos o habilidades en diferentes áreas del aprendizaje','Aplicar un algoritmo solo en Informática','Repetir una misma asignatura','Cambiar el nombre de un programa'],'Usar conocimientos o habilidades en diferentes áreas del aprendizaje','La página 4 define la aplicación transversal de esa manera.','Concepto de aplicación transversal','PDF, pág. 4'),
      tf('85-02',1,'En la tabla del documento, Biología se relaciona con la clasificación y registro de organismos.',true,'La tabla de aplicaciones transversales contiene esa correspondencia.','Aplicaciones por asignatura','PDF, pág. 4'),
      match('85-03',2,'Relaciona cada asignatura con la aplicación algorítmica indicada.',[
        ['Matemáticas','Cálculo de áreas, perímetros y promedios.'],
        ['Física','Velocidad, distancia y tiempo.'],
        ['Química','Masa molar y concentraciones.'],
        ['Biología','Clasificación y registro de organismos.'],
        ['Ciencias Sociales','Encuestas y análisis de datos.'],
        ['Administración','Control de gastos e inventarios.']
      ],'La tabla de la página 4 presenta esas seis asignaturas y sus aplicaciones.','Aplicaciones por asignatura','PDF, pág. 4'),
      fill('85-04',2,'La fórmula del área de un círculo es Área = π × ______².',['radio'],'radio','La fórmula aparece en la aplicación de Matemáticas.','Área de un círculo','PDF, pág. 5'),
      mc('85-05',3,'¿Qué secuencia corresponde al registro de entrevistas en Ciencias Sociales?',['Contactar participante, solicitar consentimiento, aplicar entrevista, guardar resultados y analizar información','Analizar, publicar, borrar, contactar y volver a iniciar','Solicitar consentimiento, calcular velocidad y mostrar promedio','Guardar resultados antes de contactar al participante'],'Contactar participante, solicitar consentimiento, aplicar entrevista, guardar resultados y analizar información','El documento enumera esos cinco pasos como ejemplo de un proceso organizado de investigación social.','Registro de entrevistas','PDF, pág. 8'),
      mc('85-06',4,'Si un algoritmo de Física recibe distancia y tiempo, ¿qué operación debe realizar para obtener la velocidad?',['Dividir la distancia entre el tiempo','Multiplicar distancia por tiempo','Sumar distancia y tiempo','Restar el tiempo de la distancia'],'Dividir la distancia entre el tiempo','La fórmula mostrada es Velocidad = distancia / tiempo.','Cálculo de velocidad','PDF, pág. 6'),
      mc('85-07',5,'Para calcular la masa molar del agua, el material indica H = 1.008 y O = 16.00. ¿Qué resultado presenta?',['18.016 g/mol','17.008 g/mol','16.000 g/mol','2.016 g/mol'],'18.016 g/mol','El cálculo indicado es (2 × Hidrógeno) + Oxígeno y el resultado presentado es 18.016 g/mol.','Masa molar del agua','PDF, pág. 7'),
      mc('85-08',5,'Una escuela desea calcular el promedio de tres notas. ¿Qué operación coincide con el algoritmo del documento?',['Sumar las tres calificaciones y dividir entre 3','Multiplicar las tres calificaciones','Dividir la primera nota entre la segunda','Restar la nota menor de la mayor'],'Sumar las tres calificaciones y dividir entre 3','El algoritmo Promedios suma tres notas dentro de un ciclo y después divide la suma entre 3.','Promedio escolar','PDF, págs. 8–11'),
      mc('85-09',4,'Un estudiante obtiene 8.5 de promedio. ¿Cómo lo clasifica el reto del proyecto final?',['Muy Bien','Excelente','Bien','Suficiente'],'Muy Bien','La tabla de clasificación establece que el rango de 8 a 8.9 corresponde a Muy Bien.','Clasificación del promedio','PDF, pág. 16'),
      mc('85-10',5,'Después de revisar los dos cursos de Canva, ¿qué indica el material que debe hacerse?',['Registrar la participación y responder siete preguntas de evaluación','Enviar únicamente una imagen del perfil','Crear un algoritmo de velocidad','Borrar el historial de navegación'],'Registrar la participación y responder siete preguntas de evaluación','La actividad solicita registrar los datos y contestar siete preguntas de evaluación después de revisar ambos cursos.','Actividad de comunicación visual','PDF, págs. 18–19')
    ]
  }
];


// Algunos reactivos de selección también evalúan identificación, comparación o aplicación.
const QUESTION_TYPE_HINTS = {
  '61-05':'compare','61-06':'apply','61-07':'apply','61-08':'compare',
  '62-05':'apply','62-06':'apply','62-07':'compare',
  '63-04':'identify','63-05':'compare','63-06':'apply','63-07':'apply','63-08':'apply',
  '64-05':'identify','64-06':'apply','64-07':'compare','64-08':'apply',
  '71-05':'compare','71-06':'identify','71-07':'apply','71-08':'apply',
  '72-05':'identify','72-06':'apply','72-07':'apply','72-08':'compare',
  '73-05':'identify','73-06':'compare','73-07':'apply','73-08':'compare',
  '74-05':'identify','74-06':'apply','74-08':'apply',
  '75-06':'compare','75-07':'identify','75-08':'apply',
  '76-05':'apply','76-06':'identify','76-07':'apply','76-08':'apply',
  '81-05':'identify','81-06':'compare','81-07':'apply','81-08':'identify',
  '82-05':'apply','82-06':'compare','82-07':'apply','82-08':'compare',
  '83-05':'identify','83-06':'apply','83-07':'apply','83-08':'compare',
  '84-06':'apply','84-07':'apply','84-08':'compare',
  '85-06':'apply','85-07':'apply','85-08':'apply','85-09':'identify','85-10':'identify'
};
TOPICS.forEach(topic => topic.questions.forEach(question => {
  if (QUESTION_TYPE_HINTS[question.id]) question.type = QUESTION_TYPE_HINTS[question.id];
}));

const STORAGE_KEY = 'ruta-estudio-cecyteg-v1';
const app = document.getElementById('app');
let state = loadState();
let currentTopicId = state.lastTopicId || TOPICS[0].id;
let studyTab = 'summary';
let searchText = '';

function defaultState() {
  return {
    theme: 'light', lastTopicId: TOPICS[0].id, topicStats: {}, attempts: [],
    usedQuestionIds: {}, correctQuestionIds: {}, activeAttempt: null,
    lastResult: null, flashcardIndex: 0, flashcardFlipped: false
  };
}
function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return parsed && typeof parsed === 'object' ? { ...defaultState(), ...parsed } : defaultState();
  } catch (error) {
    return defaultState();
  }
}
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn('No fue posible guardar el progreso en este navegador.', error);
    return false;
  }
}
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
}
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function getTopic(id = currentTopicId) { return TOPICS.find(topic => topic.id === id) || TOPICS[0]; }
function getQuestion(topic, id) { return topic.questions.find(question => question.id === id); }
function getTopicStats(id) {
  return state.topicStats[id] || { attempts: 0, correct: 0, total: 0, bestLevel: 1, bestAccuracy: 0, subtopics: {} };
}
function accuracy(stats) { return stats.total ? Math.round((stats.correct / stats.total) * 100) : 0; }
function mastery(stats) {
  if (!stats.attempts) return { label: 'Sin evaluar', className: '' };
  const percent = accuracy(stats);
  if (percent >= 85) return { label: 'Dominado', className: 'mastered' };
  if (percent >= 60) return { label: 'En proceso', className: 'learning' };
  return { label: 'Reforzar', className: 'pending' };
}
function totalStats() {
  let attempts = 0, correct = 0, total = 0, mastered = 0;
  TOPICS.forEach(topic => {
    const s = getTopicStats(topic.id);
    attempts += s.attempts; correct += s.correct; total += s.total;
    if (mastery(s).label === 'Dominado') mastered++;
  });
  return { attempts, correct, total, mastered, percent: total ? Math.round(correct / total * 100) : 0 };
}
function topicListByUnit() {
  const groups = [];
  TOPICS.forEach(topic => {
    let group = groups.find(item => item.name === topic.unit);
    if (!group) { group = { name: topic.unit, topics: [] }; groups.push(group); }
    group.topics.push(topic);
  });
  return groups;
}
function topicCard(topic) {
  const stats = getTopicStats(topic.id);
  const stateLabel = mastery(stats);
  const pct = stats.total ? accuracy(stats) : 0;
  return `<article class="topic-card">
    <div class="topic-icon" aria-hidden="true">${topic.icon}</div>
    <div class="topic-main">
      <div class="topic-title-row"><span class="topic-code">${escapeHTML(topic.code)}</span><span class="topic-title">${escapeHTML(topic.title)}</span></div>
      <div class="topic-meta">${escapeHTML(topic.pages)} · ${topic.sections.length} subtemas de estudio · ${topic.questions.length} preguntas disponibles</div>
      <div class="topic-progress"><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><small>${stats.attempts ? pct + '% de aciertos' : 'Sin intentos'}</small><span class="status ${stateLabel.className}">${stateLabel.label}</span></div>
    </div>
    <div class="topic-actions"><button class="btn" data-action="open-topic" data-topic="${topic.id}">Estudiar →</button></div>
  </article>`;
}
function shell(content, active = 'home') {
  document.body.dataset.theme = state.theme;
  return `<header class="topbar">
    <div class="brand"><div class="brand-mark">RE</div><div><div class="brand-title">Ruta de Estudio</div><div class="brand-subtitle">CECYTEG · Cultura Digital I</div></div></div>
    <div class="top-actions"><button class="icon-btn" data-action="toggle-theme" aria-label="Cambiar tema" title="Cambiar tema">${state.theme === 'dark' ? '☀️' : '🌙'}</button><button class="icon-btn" data-action="nav-stats" aria-label="Ver estadísticas" title="Estadísticas">▥</button></div>
  </header>
  <div class="layout">
    <aside class="sidebar">
      <div class="side-group"><div class="side-label">Menú principal</div>
        <button class="nav-btn ${active === 'home' ? 'active' : ''}" data-action="nav-home"><span class="nav-ico">⌂</span>Inicio</button>
        <button class="nav-btn ${active === 'topics' || active === 'study' ? 'active' : ''}" data-action="nav-topics"><span class="nav-ico">▦</span>Temas de estudio</button>
        <button class="nav-btn ${active === 'stats' ? 'active' : ''}" data-action="nav-stats"><span class="nav-ico">▥</span>Mi progreso</button>
      </div>
      <div class="sidebar-note"><strong>Material de referencia</strong>Documento integrado de 121 páginas. El contenido de estudio y las preguntas se basan únicamente en las Unidades 6, 7 y 8 del PDF proporcionado.</div>
    </aside>
    <main class="content">${content}<div class="footer-note">Aplicación local · Sin conexión a internet · Progreso guardado en este navegador</div></main>
  </div>
  <nav class="mobile-nav" aria-label="Navegación principal">
    <button class="nav-btn ${active === 'home' ? 'active' : ''}" data-action="nav-home"><span class="nav-ico">⌂</span>Inicio</button>
    <button class="nav-btn ${active === 'topics' || active === 'study' ? 'active' : ''}" data-action="nav-topics"><span class="nav-ico">▦</span>Temas</button>
    <button class="nav-btn ${active === 'stats' ? 'active' : ''}" data-action="nav-stats"><span class="nav-ico">▥</span>Progreso</button>
  </nav>`;
}
function renderHome() {
  const stats = totalStats();
  const resumeButton = state.activeAttempt
    ? `<button class="btn primary" data-action="resume">Continuar cuestionario →</button>`
    : `<button class="btn primary" data-action="resume-topic">Continuar donde me quedé →</button>`;
  const recent = state.attempts.slice(-4).reverse();
  const recentHTML = recent.length ? recent.map(item => `<div class="error-item"><div class="error-question">${escapeHTML(item.topicTitle)}</div><div class="error-answer">${item.percentage}% · ${item.correct}/${item.total} aciertos · Nivel máximo ${item.maxLevel}</div></div>`).join('') : `<div class="empty-state"><div class="empty-icon">📘</div><strong>Aún no hay intentos</strong><p>Elige un tema y realiza tu primer cuestionario.</p></div>`;
  const topicPreview = TOPICS.slice(0,5).map(topicCard).join('');
  const view = `<section class="hero"><div class="hero-content"><div class="eyebrow">Tu espacio de aprendizaje</div><h1>Aprende, practica y comprueba lo que sabes.</h1><p>Repasa los contenidos de las Unidades 6, 7 y 8 con resúmenes, tarjetas de estudio y cuestionarios que ajustan su dificultad a tu desempeño.</p><div class="hero-actions">${resumeButton}<button class="btn ghost" data-action="nav-topics">Explorar temas</button></div></div></section>
    <section class="metrics">
      <div class="metric"><div class="metric-number">3</div><div class="metric-label">Unidades del documento</div></div>
      <div class="metric"><div class="metric-number">15</div><div class="metric-label">Apartados de estudio</div></div>
      <div class="metric"><div class="metric-number">${stats.attempts}</div><div class="metric-label">Intentos completados</div></div>
      <div class="metric"><div class="metric-number">${stats.total ? stats.percent + '%' : '—'}</div><div class="metric-label">Aciertos acumulados</div></div>
    </section>
    <div class="grid-two">
      <section class="panel"><div class="panel-head"><div><h3>Explora el material</h3><p>Empieza por cualquier apartado y avanza a tu ritmo.</p></div><button class="btn" data-action="nav-topics">Ver todos →</button></div><div class="topic-list">${topicPreview}</div></section>
      <section class="panel"><div class="panel-head"><div><h3>Actividad reciente</h3><p>Resultados de tus últimos cuestionarios.</p></div></div>${recentHTML}<div class="toolbar" style="margin-top:14px"><button class="btn" data-action="nav-stats">Ver mi progreso</button></div></section>
    </div>`;
  app.innerHTML = shell(view, 'home');
}
function renderTopics() {
  const groups = topicListByUnit();
  const html = groups.map(group => `<div class="unit-heading">${escapeHTML(group.name)}<span></span></div><div class="topic-list">${group.topics.map(topicCard).join('')}</div>`).join('');
  app.innerHTML = shell(`<div class="page-head"><div><div class="eyebrow">Mapa de contenidos</div><h1>Temas de estudio</h1><p class="lead">15 apartados organizados según los títulos del documento. Puedes entrar a cualquiera y volver sin perder tus resultados.</p></div><span class="badge">3 unidades · 15 apartados</span></div>${html}`, 'topics');
}
function renderStudy() {
  const topic = getTopic();
  const stats = getTopicStats(topic.id);
  const status = mastery(stats);
  const tabButtons = `<div class="study-tools"><button class="btn ${studyTab === 'summary' ? 'selected' : ''}" data-action="study-tab" data-tab="summary">📖 Estudiar resumen</button><button class="btn ${studyTab === 'cards' ? 'selected' : ''}" data-action="study-tab" data-tab="cards">🗂️ Tarjetas de estudio</button></div>`;
  let body = '';
  if (studyTab === 'summary') {
    body = topic.sections.map((section, index) => `<section class="summary-block"><h3>${index + 1}. ${escapeHTML(section.heading)}</h3><p>${escapeHTML(section.text)}</p>${section.bullets ? `<ul>${section.bullets.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>` : ''}</section>`).join('') + `<div class="keywords"><span class="keyword">${escapeHTML(topic.pages)}</span><span class="keyword">Contenido basado en el documento</span></div>`;
  } else {
    const card = topic.cards[state.flashcardIndex % topic.cards.length];
    body = `<div class="flashcard-wrap"><button class="flashcard" data-action="flip-card" aria-label="Voltear tarjeta"><span class="flash-label">${state.flashcardFlipped ? 'Respuesta' : 'Concepto'}</span><h3>${escapeHTML(state.flashcardFlipped ? card[1] : card[0])}</h3><p>${state.flashcardFlipped ? 'Toca la tarjeta para volver al concepto.' : 'Toca la tarjeta para ver la explicación.'}</p></button><div class="flashcard-nav"><button class="btn" data-action="card-prev">← Anterior</button><span class="muted" style="font-size:12px;font-weight:800">${state.flashcardIndex + 1} / ${topic.cards.length}</span><button class="btn" data-action="card-next">Siguiente →</button></div></div>`;
  }
  const inProgress = state.activeAttempt && state.activeAttempt.topicId === topic.id;
  app.innerHTML = shell(`<div class="breadcrumb"><button data-action="nav-topics">Temas</button><span>›</span><span>${escapeHTML(topic.unit)}</span><span>›</span><strong>${escapeHTML(topic.code)}</strong></div>
    <div class="study-intro"><div><div class="eyebrow">${escapeHTML(topic.code)} · ${escapeHTML(topic.unit)}</div><h1>${topic.icon} ${escapeHTML(topic.title)}</h1><p class="lead">${escapeHTML(topic.description)}</p><div class="keywords"><span class="keyword">${escapeHTML(topic.pages)}</span><span class="keyword">${topic.sections.length} subtemas</span><span class="keyword">${topic.questions.length} preguntas en el banco</span></div></div><span class="status ${status.className}">${status.label}</span></div>
    ${tabButtons}<section class="panel">${body}</section>
    <section class="panel" style="margin-top:16px"><div class="panel-head"><div><h3>Practica este apartado</h3><p>El cuestionario adapta el nivel según tus respuestas recientes. Cada intento selecciona hasta 6 preguntas del banco del apartado.</p></div></div><div class="toolbar">${inProgress ? `<button class="btn primary" data-action="resume">Continuar donde me quedé →</button>` : `<button class="btn primary" data-action="begin-quiz">Practicar preguntas →</button>`}<button class="btn" data-action="nav-topics">Elegir otro tema</button><span class="muted" style="font-size:11px">Mejor nivel: ${LEVELS[stats.bestLevel || 1].name} · ${stats.attempts} intentos</span></div></section>`, 'study');
}
function currentAttemptQuestion() {
  const attempt = state.activeAttempt;
  if (!attempt) return null;
  const topic = getTopic(attempt.topicId);
  return getQuestion(topic, attempt.currentQuestionId);
}
function currentOptions(attempt, question) {
  if (!attempt.optionOrders[question.id]) attempt.optionOrders[question.id] = shuffle(question.options);
  return attempt.optionOrders[question.id];
}
function canSubmit(question, attempt) {
  if (question.type === 'match') return question.pairs.every((pair, index) => Boolean(attempt.draft && attempt.draft[index]));
  if (question.type === 'fill') return Boolean(String(attempt.draft || '').trim());
  if (question.type === 'order') return Boolean(attempt.draft && attempt.draft.length === question.items.length);
  return attempt.draft !== null && attempt.draft !== '';
}
function renderQuestionInput(question, attempt) {
  const draft = attempt.draft;
  if (['multiple','identify','compare','apply'].includes(question.type)) {
    return `<div class="options">${currentOptions(attempt, question).map((option, index) => `<button class="option-btn ${draft === option ? 'selected' : ''}" data-action="choose-option" data-value="${escapeHTML(option)}"><span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${escapeHTML(option)}</span></button>`).join('')}</div>`;
  }
  if (question.type === 'truefalse') {
    return `<div class="options"><button class="option-btn ${draft === true ? 'selected' : ''}" data-action="choose-truefalse" data-value="true"><span class="option-letter">V</span><span>Verdadero</span></button><button class="option-btn ${draft === false ? 'selected' : ''}" data-action="choose-truefalse" data-value="false"><span class="option-letter">F</span><span>Falso</span></button></div>`;
  }
  if (question.type === 'fill') {
    return `<label class="muted" for="fill-answer" style="display:block;font-size:12px;font-weight:750;margin-bottom:8px">Escribe la palabra o expresión que falta</label><input id="fill-answer" class="answer-input" data-input="fill" value="${escapeHTML(draft || '')}" placeholder="Tu respuesta" autocomplete="off">`;
  }
  if (question.type === 'match') {
    const options = shuffle(question.pairs.map(pair => pair[1]));
    attempt.matchOrders[question.id] = attempt.matchOrders[question.id] || options;
    return `<div class="match-list">${question.pairs.map((pair, index) => `<div class="match-row"><div class="match-term">${escapeHTML(pair[0])}</div><select class="select-control" data-match="${index}"><option value="">Selecciona una relación…</option>${attempt.matchOrders[question.id].map(option => `<option value="${escapeHTML(option)}" ${draft && draft[index] === option ? 'selected' : ''}>${escapeHTML(option)}</option>`).join('')}</select></div>`).join('')}</div>`;
  }
  if (question.type === 'order') {
    if (!attempt.orderDrafts[question.id]) attempt.orderDrafts[question.id] = shuffle(question.items);
    const items = attempt.orderDrafts[question.id];
    if (!attempt.draft) attempt.draft = [...items];
    return `<p class="muted" style="font-size:12px">Usa las flechas para ordenar los pasos de arriba hacia abajo.</p><div class="order-list">${items.map((item, index) => `<div class="order-row"><span class="order-index">${index + 1}</span><span class="order-text">${escapeHTML(item)}</span><div class="order-actions"><button data-action="order-up" data-index="${index}" aria-label="Subir" ${index === 0 ? 'disabled' : ''}>↑</button><button data-action="order-down" data-index="${index}" aria-label="Bajar" ${index === items.length - 1 ? 'disabled' : ''}>↓</button></div></div>`).join('')}</div>`;
  }
  return `<div class="alert">No se pudo mostrar este formato de pregunta.</div>`;
}
function renderQuiz() {
  const attempt = state.activeAttempt;
  if (!attempt) return renderHome();
  const topic = getTopic(attempt.topicId);
  const question = currentAttemptQuestion();
  if (!question) return finishAttempt();
  const completed = attempt.history.length;
  const progress = Math.round(completed / attempt.target * 100);
  const level = LEVELS[attempt.currentLevel];
  const typeNames = { multiple: 'Opción múltiple', truefalse: 'Verdadero o falso', fill: 'Completar enunciado', match: 'Relacionar conceptos', order: 'Ordenar proceso', identify: 'Identificar características', compare: 'Comparar conceptos', apply: 'Aplicar conocimientos' };
  const feedback = attempt.feedback ? `<div class="feedback ${attempt.feedback.correct ? 'correct' : 'incorrect'}"><div class="feedback-title">${attempt.feedback.correct ? '✓ Respuesta correcta' : '✕ Vamos a reforzar este concepto'}</div><p>${escapeHTML(attempt.feedback.message)}</p><p><strong>Explicación:</strong> ${escapeHTML(attempt.feedback.explanation)}</p>${attempt.feedback.correctAnswer ? `<p><strong>Respuesta correcta:</strong> ${escapeHTML(attempt.feedback.correctAnswer)}</p>` : ''}<div class="ref">Repasa: ${escapeHTML(attempt.feedback.subtopic)} · ${escapeHTML(attempt.feedback.ref)}</div></div>` : '';
  const body = `<div class="quiz-top"><div><div class="eyebrow">${escapeHTML(topic.code)} · ${escapeHTML(topic.title)}</div><strong>Pregunta ${completed + 1} de ${attempt.target}</strong></div><div class="toolbar"><span class="badge">${attempt.correct} aciertos</span><span class="badge">${attempt.wrong} errores</span><span class="level-pill">Nivel ${attempt.currentLevel}: ${level.name}</span></div></div>
    <div class="quiz-progress-meta"><span>Progreso del intento</span><span>${progress}% · ${attempt.target - completed} restantes</span></div><div class="progress-track" style="height:9px;margin-bottom:18px"><div class="progress-fill" style="width:${progress}%"></div></div>
    <section class="question-card"><div class="question-meta"><span class="level-pill">Nivel ${question.level} · ${LEVELS[question.level].name}</span><span class="type-pill">${typeNames[question.type] || 'Pregunta'}</span><span class="type-pill">${escapeHTML(question.subtopic)}</span></div><div class="question-text">${escapeHTML(question.prompt)}</div>${renderQuestionInput(question, attempt)}${feedback}<div class="question-actions"><button class="btn ghost" data-action="back-to-summary">← Repasar resumen</button><div class="right">${attempt.feedback ? `<button class="btn primary" data-action="next-question">${completed >= attempt.target ? 'Ver resultados' : 'Siguiente pregunta →'}</button>` : `<button class="btn primary" data-action="verify-answer" ${canSubmit(question, attempt) ? '' : 'disabled'}>Comprobar respuesta</button>`}</div></div></section>
    <div class="muted" style="font-size:11px;margin-top:12px">La dificultad se ajusta con tu desempeño reciente; una sola respuesta no cambia por sí sola el nivel.</div>`;
  app.innerHTML = shell(body, 'study');
}
function formatAnswer(question, answer) {
  if (question.type === 'truefalse') return answer ? 'Verdadero' : 'Falso';
  if (question.type === 'match') return question.pairs.map((pair, index) => `${pair[0]} → ${(answer || {})[index] || 'Sin responder'}`).join('; ');
  if (question.type === 'order') return (answer || []).join(' → ');
  if (Array.isArray(answer)) return answer.join(', ');
  return answer === undefined || answer === null || answer === '' ? 'Sin respuesta' : String(answer);
}
function expectedAnswer(question) {
  if (['multiple','identify','compare','apply'].includes(question.type)) return question.answer;
  if (question.type === 'truefalse') return question.answer ? 'Verdadero' : 'Falso';
  if (question.type === 'fill') return question.expected;
  if (question.type === 'match') return question.pairs.map(pair => `${pair[0]} → ${pair[1]}`).join('; ');
  if (question.type === 'order') return question.items.join(' → ');
  return '';
}
function normalizeText(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/[.,;:¡!¿?"']/g, '').replace(/\s+/g, ' ');
}
function evaluateAnswer(question, draft) {
  if (['multiple','identify','compare','apply'].includes(question.type)) return draft === question.answer;
  if (question.type === 'truefalse') return draft === question.answer;
  if (question.type === 'fill') return question.answers.some(answer => normalizeText(answer) === normalizeText(draft));
  if (question.type === 'match') return question.pairs.every((pair, index) => draft && draft[index] === pair[1]);
  if (question.type === 'order') return question.items.every((item, index) => draft && draft[index] === item);
  return false;
}
function startAttempt(topicId = currentTopicId) {
  const topic = getTopic(topicId);
  const stats = getTopicStats(topic.id);
  const priorLevel = stats.lastLevel || stats.bestLevel || 1;
  const priorAccuracy = Number.isFinite(stats.lastAccuracy) ? stats.lastAccuracy : accuracy(stats);
  const startLevel = stats.attempts ? (priorAccuracy >= 80 ? Math.min(5, priorLevel + 1) : priorAccuracy <= 40 ? Math.max(1, priorLevel - 1) : priorLevel) : 1;
  const target = Math.min(6, topic.questions.length, 20);
  const attempt = {
    topicId: topic.id, target, currentLevel: startLevel, maxLevel: startLevel,
    history: [], selectedIds: [], currentQuestionId: null, correct: 0, wrong: 0, recent: [],
    draft: null, feedback: null, optionOrders: {}, matchOrders: {}, orderDrafts: {},
    startedAt: new Date().toISOString(), targetDifficulty: stats.bestLevel || 1, lastAdjustmentAt: 0
  };
  if (state.activeAttempt && state.activeAttempt.topicId !== topic.id) {
    const keepGoing = window.confirm('Tienes un cuestionario sin terminar. ¿Deseas reemplazarlo para comenzar este otro apartado?');
    if (!keepGoing) return;
  }
  currentTopicId = topic.id;
  state.lastTopicId = topic.id;
  state.activeAttempt = attempt;
  if (!selectNextQuestion(attempt, topic)) return;
  saveState();
  renderQuiz();
}
function selectNextQuestion(attempt, topic) {
  const available = topic.questions.filter(question => !attempt.selectedIds.includes(question.id));
  if (!available.length) return false;
  const used = new Set(state.usedQuestionIds[topic.id] || []);
  const correct = new Set(state.correctQuestionIds[topic.id] || []);
  const unseen = available.filter(question => !used.has(question.id));
  const notMastered = (unseen.length ? unseen : available).filter(question => !correct.has(question.id));
  let pool = notMastered.length ? notMastered : (unseen.length ? unseen : available);
  const exact = pool.filter(question => question.level === attempt.currentLevel);
  if (exact.length) pool = exact;
  else {
    const distance = Math.min(...pool.map(question => Math.abs(question.level - attempt.currentLevel)));
    pool = pool.filter(question => Math.abs(question.level - attempt.currentLevel) === distance);
  }
  const chosen = shuffle(pool)[0];
  attempt.currentQuestionId = chosen.id;
  attempt.selectedIds.push(chosen.id);
  attempt.draft = chosen.type === 'match' ? {} : chosen.type === 'order' ? null : null;
  attempt.feedback = null;
  return true;
}
function setDraft(value) {
  if (!state.activeAttempt || state.activeAttempt.feedback) return;
  state.activeAttempt.draft = value;
  saveState();
  renderQuiz();
}
function answerFeedback(question, isCorrect, previousLevel, newLevel) {
  let message = isCorrect ? '¡Bien hecho! Tu respuesta coincide con el contenido del documento.' : 'La respuesta no coincide con el material. Revisa la explicación y el subtema señalado.';
  if (newLevel > previousLevel) message += ` Tu desempeño reciente permite subir al nivel ${newLevel} (${LEVELS[newLevel].name}).`;
  if (newLevel < previousLevel) message += ` Vamos a reforzar con el nivel ${newLevel} (${LEVELS[newLevel].name}).`;
  return {
    correct: isCorrect, message, explanation: question.explanation,
    correctAnswer: isCorrect ? '' : expectedAnswer(question), subtopic: question.subtopic, ref: question.ref
  };
}
function verifyAnswer() {
  const attempt = state.activeAttempt;
  if (!attempt || attempt.feedback) return;
  const topic = getTopic(attempt.topicId);
  const question = getQuestion(topic, attempt.currentQuestionId);
  if (!question) return;
  const previousLevel = attempt.currentLevel;
  const isCorrect = evaluateAnswer(question, attempt.draft);
  if (isCorrect) attempt.correct++; else attempt.wrong++;
  attempt.history.push({
    questionId: question.id, correct: isCorrect, level: question.level,
    answer: structuredCloneSafe(attempt.draft), expected: expectedAnswer(question),
    subtopic: question.subtopic, ref: question.ref, explanation: question.explanation,
    prompt: question.prompt
  });
  const used = new Set(state.usedQuestionIds[topic.id] || []); used.add(question.id); state.usedQuestionIds[topic.id] = [...used];
  if (isCorrect) {
    const mastered = new Set(state.correctQuestionIds[topic.id] || []); mastered.add(question.id); state.correctQuestionIds[topic.id] = [...mastered];
  }
  attempt.recent.push(isCorrect);
  attempt.recent = attempt.recent.slice(-5);
  if (attempt.recent.length >= 4 && attempt.history.length - (attempt.lastAdjustmentAt || 0) >= 2) {
    const recentRate = attempt.recent.filter(Boolean).length / attempt.recent.length;
    if (recentRate >= 0.8 && attempt.currentLevel < 5) { attempt.currentLevel++; attempt.lastAdjustmentAt = attempt.history.length; }
    else if (recentRate <= 0.4 && attempt.currentLevel > 1) { attempt.currentLevel--; attempt.lastAdjustmentAt = attempt.history.length; }
  }
  attempt.maxLevel = Math.max(attempt.maxLevel, attempt.currentLevel, question.level);
  attempt.feedback = answerFeedback(question, isCorrect, previousLevel, attempt.currentLevel);
  saveState();
  renderQuiz();
}
function structuredCloneSafe(value) {
  if (value === undefined) return null;
  try { return JSON.parse(JSON.stringify(value)); } catch (error) { return value; }
}
function finishAttempt() {
  const attempt = state.activeAttempt;
  if (!attempt) return;
  const topic = getTopic(attempt.topicId);
  const total = attempt.history.length;
  const correct = attempt.history.filter(item => item.correct).length;
  const percentage = total ? Math.round(correct / total * 100) : 0;
  const topicStats = getTopicStats(topic.id);
  topicStats.attempts++;
  topicStats.correct += correct;
  topicStats.total += total;
  topicStats.bestLevel = Math.max(topicStats.bestLevel || 1, attempt.maxLevel);
  topicStats.bestAccuracy = Math.max(topicStats.bestAccuracy || 0, percentage);
  topicStats.lastLevel = attempt.currentLevel;
  topicStats.lastAccuracy = percentage;
  topicStats.subtopics = topicStats.subtopics || {};
  attempt.history.forEach(item => {
    const sub = topicStats.subtopics[item.subtopic] || { correct: 0, total: 0 };
    sub.total++; if (item.correct) sub.correct++;
    topicStats.subtopics[item.subtopic] = sub;
  });
  state.topicStats[topic.id] = topicStats;
  const result = {
    topicId: topic.id, topicTitle: topic.title, topicCode: topic.code, total, correct,
    wrong: total - correct, percentage, maxLevel: attempt.maxLevel,
    history: attempt.history, finishedAt: new Date().toISOString()
  };
  state.lastResult = result;
  state.attempts.push({ topicId: topic.id, topicCode: topic.code, topicTitle: topic.title, total, correct, percentage, maxLevel: attempt.maxLevel, finishedAt: result.finishedAt });
  state.attempts = state.attempts.slice(-60);
  state.activeAttempt = null;
  saveState();
  renderResults();
}
function renderResults() {
  const result = state.lastResult;
  if (!result) return renderHome();
  const topic = getTopic(result.topicId);
  const status = mastery(getTopicStats(result.topicId));
  const subtopicCounts = {};
  result.history.forEach(item => {
    if (!subtopicCounts[item.subtopic]) subtopicCounts[item.subtopic] = { correct: 0, total: 0 };
    subtopicCounts[item.subtopic].total++;
    if (item.correct) subtopicCounts[item.subtopic].correct++;
  });
  const strongest = Object.entries(subtopicCounts).sort((a,b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total)).slice(0,2);
  const needsWork = Object.entries(subtopicCounts).filter(([,v]) => v.correct < v.total).sort((a,b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total));
  const errors = result.history.filter(item => !item.correct);
  const subHTML = (items, emptyText) => items.length ? items.map(([name,data]) => `<div class="error-item"><div class="error-question">${escapeHTML(name)}</div><div class="error-answer">${data.correct}/${data.total} correctas</div></div>`).join('') : `<p class="muted" style="font-size:13px">${emptyText}</p>`;
  const errorHTML = errors.length ? errors.map(item => `<div class="error-item"><div class="error-question">${escapeHTML(item.prompt)}</div><div class="error-answer"><strong>Tu respuesta:</strong> ${escapeHTML(formatAnswer(getQuestion(topic,item.questionId),item.answer))}<br><strong>Respuesta correcta:</strong> ${escapeHTML(item.expected)}</div><p style="font-size:12px;margin:7px 0;color:var(--text)">${escapeHTML(item.explanation)}</p><div class="ref">${escapeHTML(item.subtopic)} · ${escapeHTML(item.ref)}</div></div>`).join('') : `<div class="empty-state"><div class="empty-icon">🎉</div><strong>Sin errores en este intento</strong><p>Respondiste correctamente todas las preguntas.</p></div>`;
  app.innerHTML = shell(`<div class="breadcrumb"><button data-action="nav-topics">Temas</button><span>›</span><span>Resultados</span></div><div class="page-head"><div><div class="eyebrow">Reporte del intento</div><h1>¡Cuestionario terminado!</h1><p class="lead">${escapeHTML(topic.title)} · ${escapeHTML(topic.pages)}</p></div><span class="status ${status.className}">${status.label}</span></div>
    <section class="result-hero"><div class="score-ring" style="--score:${result.percentage * 3.6}deg"><strong>${result.percentage}%</strong></div><div><div class="eyebrow">Calificación final</div><h2>${result.percentage >= 85 ? 'Excelente dominio' : result.percentage >= 60 ? 'Vas avanzando' : 'Vamos a reforzar'}</h2><p style="margin-bottom:0">${result.correct} respuestas correctas de ${result.total}. Tu nivel máximo alcanzado fue ${result.maxLevel}: ${LEVELS[result.maxLevel].name}.</p><div class="result-stats"><div class="result-stat"><strong>${result.correct}</strong><span>Aciertos</span></div><div class="result-stat"><strong>${result.wrong}</strong><span>Errores</span></div><div class="result-stat"><strong>${result.maxLevel}/5</strong><span>Nivel máximo</span></div></div></div></section>
    <div class="grid-two"><section class="panel"><div class="panel-head"><div><h3>Subtemas con mejor desempeño</h3><p>Resultado dentro de este intento.</p></div></div>${subHTML(strongest,'Completa más preguntas para identificar tus fortalezas.')}</section><section class="panel"><div class="panel-head"><div><h3>Subtemas por reforzar</h3><p>Revisa los temas donde hubo errores.</p></div></div>${subHTML(needsWork,'No hay subtemas pendientes en este intento.')}</section></div>
    <section class="panel" style="margin-top:18px"><div class="panel-head"><div><h3>Revisión de preguntas falladas</h3><p>Incluye la respuesta correcta, explicación y referencia del documento.</p></div><span class="badge">${errors.length} por revisar</span></div>${errorHTML}</section>
    <div class="toolbar" style="margin-top:18px"><button class="btn primary" data-action="new-attempt">Repetir intento con variación</button><button class="btn" data-action="open-topic" data-topic="${topic.id}">Volver al resumen</button><button class="btn" data-action="nav-topics">Elegir otro tema</button></div>`, 'study');
}
function renderStats() {
  const stats = totalStats();
  const rows = TOPICS.map(topic => {
    const item = getTopicStats(topic.id), status = mastery(item);
    return `<tr><td><strong>${escapeHTML(topic.code)}</strong> · ${escapeHTML(topic.title)}</td><td>${item.attempts}</td><td>${item.total ? accuracy(item) + '%' : '—'}</td><td>${item.bestLevel ? LEVELS[item.bestLevel].name : '—'}</td><td><span class="status ${status.className}">${status.label}</span></td></tr>`;
  }).join('');
  const history = state.attempts.slice().reverse().slice(0,12).map(item => `<tr><td>${escapeHTML(new Date(item.finishedAt).toLocaleDateString('es-MX'))}</td><td>${escapeHTML(item.topicCode || '')} ${escapeHTML(item.topicTitle)}</td><td>${item.percentage}%</td><td>${item.correct}/${item.total}</td><td>${LEVELS[item.maxLevel].name}</td></tr>`).join('');
  app.innerHTML = shell(`<div class="page-head"><div><div class="eyebrow">Seguimiento de aprendizaje</div><h1>Mi progreso</h1><p class="lead">Los resultados se calculan con tus intentos guardados en este navegador.</p></div><button class="btn danger" data-action="clear-progress">Borrar progreso</button></div>
    <section class="metrics"><div class="metric"><div class="metric-number">${stats.attempts}</div><div class="metric-label">Cuestionarios completados</div></div><div class="metric"><div class="metric-number">${stats.total}</div><div class="metric-label">Preguntas respondidas</div></div><div class="metric"><div class="metric-number">${stats.total ? stats.percent + '%' : '—'}</div><div class="metric-label">Aciertos acumulados</div></div><div class="metric"><div class="metric-number">${stats.mastered}</div><div class="metric-label">Apartados dominados</div></div></section>
    <section class="panel"><div class="panel-head"><div><h3>Progreso por apartado</h3><p>Criterios: Dominado ≥85%; En proceso 60–84%; Reforzar &lt;60%.</p></div></div><div class="table-wrap"><table><thead><tr><th>Apartado</th><th>Intentos</th><th>Aciertos</th><th>Mejor nivel</th><th>Estado</th></tr></thead><tbody>${rows}</tbody></table></div></section>
    <section class="panel" style="margin-top:18px"><div class="panel-head"><div><h3>Historial de intentos</h3><p>Se muestran los últimos 12 cuestionarios.</p></div></div>${history ? `<div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Tema</th><th>Calificación</th><th>Aciertos</th><th>Nivel</th></tr></thead><tbody>${history}</tbody></table></div>` : `<div class="empty-state"><div class="empty-icon">📊</div><strong>Tu historial aparecerá aquí</strong><p>Completa un cuestionario para registrar el primer resultado.</p></div>`}</section>
    <div class="panel" style="margin-top:18px"><h3>Cómo se adapta la dificultad</h3><p style="font-size:13px;color:var(--text)">El sistema revisa una ventana móvil de hasta cinco respuestas. Cuando hay al menos cuatro respuestas recientes y el acierto es de 80% o más, sube un nivel. Si el acierto reciente es de 40% o menos, baja un nivel para reforzar. En los demás casos mantiene el nivel. Una respuesta aislada no cambia la dificultad.</p><p style="font-size:13px;color:var(--text)">El estado general de cada apartado se calcula con todos los intentos guardados: Dominado (85% o más), En proceso (60% a 84%) y Reforzar (menos de 60%).</p></div>`, 'stats');
}
function renderReview() {
  renderResults();
}
function render() {
  if (state.activeAttempt) renderQuiz();
  else renderHome();
}

app.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'nav-home') { saveState(); renderHome(); }
  else if (action === 'nav-topics') renderTopics();
  else if (action === 'nav-stats') renderStats();
  else if (action === 'toggle-theme') { state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); if (state.activeAttempt) renderQuiz(); else renderHome(); }
  else if (action === 'open-topic') { currentTopicId = button.dataset.topic; state.lastTopicId = currentTopicId; studyTab = 'summary'; state.flashcardIndex = 0; state.flashcardFlipped = false; saveState(); renderStudy(); }
  else if (action === 'resume-topic') { currentTopicId = state.lastTopicId || TOPICS[0].id; studyTab = 'summary'; renderStudy(); }
  else if (action === 'study-tab') { studyTab = button.dataset.tab; state.flashcardFlipped = false; renderStudy(); }
  else if (action === 'flip-card') { state.flashcardFlipped = !state.flashcardFlipped; renderStudy(); }
  else if (action === 'card-next') { const topic = getTopic(); state.flashcardIndex = (state.flashcardIndex + 1) % topic.cards.length; state.flashcardFlipped = false; renderStudy(); }
  else if (action === 'card-prev') { const topic = getTopic(); state.flashcardIndex = (state.flashcardIndex - 1 + topic.cards.length) % topic.cards.length; state.flashcardFlipped = false; renderStudy(); }
  else if (action === 'begin-quiz') startAttempt(currentTopicId);
  else if (action === 'resume') renderQuiz();
  else if (action === 'choose-option') setDraft(button.dataset.value);
  else if (action === 'choose-truefalse') setDraft(button.dataset.value === 'true');
  else if (action === 'verify-answer') verifyAnswer();
  else if (action === 'next-question') {
    const attempt = state.activeAttempt;
    if (!attempt) return;
    if (attempt.history.length >= attempt.target) finishAttempt();
    else if (!selectNextQuestion(attempt, getTopic(attempt.topicId))) finishAttempt();
    else { saveState(); renderQuiz(); }
  }
  else if (action === 'back-to-summary') { currentTopicId = state.activeAttempt?.topicId || currentTopicId; studyTab = 'summary'; saveState(); renderStudy(); }
  else if (action === 'new-attempt') { currentTopicId = state.lastResult?.topicId || currentTopicId; startAttempt(currentTopicId); }
  else if (action === 'order-up' || action === 'order-down') {
    const attempt = state.activeAttempt, question = currentAttemptQuestion();
    if (!attempt || !question || question.type !== 'order') return;
    const list = attempt.orderDrafts[question.id] || shuffle(question.items);
    const index = Number(button.dataset.index), next = action === 'order-up' ? index - 1 : index + 1;
    if (next >= 0 && next < list.length) [list[index], list[next]] = [list[next], list[index]];
    attempt.orderDrafts[question.id] = list; attempt.draft = [...list]; saveState(); renderQuiz();
  }
  else if (action === 'clear-progress') {
    if (window.confirm('¿Seguro que deseas borrar todos los resultados y el progreso guardado en este navegador?')) {
      const theme = state.theme; state = defaultState(); state.theme = theme; currentTopicId = TOPICS[0].id; saveState(); renderStats();
    }
  }
});
app.addEventListener('input', event => {
  if (event.target.dataset.input === 'fill' && state.activeAttempt && !state.activeAttempt.feedback) {
    state.activeAttempt.draft = event.target.value;
    saveState();
    const verify = app.querySelector('[data-action="verify-answer"]');
    if (verify) verify.disabled = !event.target.value.trim();
  }
});
app.addEventListener('change', event => {
  if (event.target.dataset.match !== undefined && state.activeAttempt && !state.activeAttempt.feedback) {
    const question = currentAttemptQuestion();
    if (!question || question.type !== 'match') return;
    const index = Number(event.target.dataset.match);
    const draft = state.activeAttempt.draft || {};
    draft[index] = event.target.value;
    state.activeAttempt.draft = draft;
    const completed = question.pairs.every((pair, i) => Boolean(draft[i]));
    const verify = app.querySelector('[data-action="verify-answer"]');
    if (verify) verify.disabled = !completed;
    saveState();
  }
});

function validateQuestionBank() {
  const ids = new Set();
  const errors = [];
  TOPICS.forEach(topic => {
    if (!topic.questions.length) errors.push(`${topic.code}: sin preguntas`);
    topic.questions.forEach(question => {
      if (ids.has(question.id)) errors.push(`ID repetido: ${question.id}`);
      ids.add(question.id);
      if (!question.prompt || !question.explanation || !question.ref) errors.push(`${question.id}: falta enunciado, explicación o referencia`);
      if (['multiple','identify','compare','apply'].includes(question.type) && (!question.options.includes(question.answer) || question.options.length < 2)) errors.push(`${question.id}: opción correcta inválida`);
      if (question.type === 'fill' && (!question.answers.length || !question.expected)) errors.push(`${question.id}: respuesta para completar inválida`);
      if (question.type === 'match' && (!question.pairs.length || question.pairs.some(pair => pair.length !== 2))) errors.push(`${question.id}: relación inválida`);
      if (question.type === 'order' && question.items.length < 2) errors.push(`${question.id}: secuencia inválida`);
    });
  });
  if (errors.length) console.error('Validación del banco de preguntas:', errors);
  else console.info(`Banco validado: ${ids.size} preguntas en ${TOPICS.length} apartados.`);
}

validateQuestionBank();
if (state.activeAttempt && getTopic(state.activeAttempt.topicId)) renderQuiz();
else renderHome();


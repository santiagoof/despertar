// GUÍA ORGANIZADA: resúmenes, situaciones y rutina.
// Todo sale SOLO del texto de tu Excel (no hay información de afuera).
// El texto original completo está en contenido.js (respaldo).
//
// Para agregar un entrenamiento nuevo: copia un bloque de "entrenamientos",
// cambia el número y llena los campos. Si no lo llenas, la app igual
// muestra el texto original de la hoja.

window.GUIA = {
  // Hasta qué entrenamiento vas (se usa la primera vez que abres la app en un dispositivo).
  progresoInicial: 14,

  // Categorías para filtrar y dar color a las tarjetas.
  // Para un entrenamiento nuevo, agrega su número en "nums" de la categoría que quieras.
  categorias: [
    { id: "fundamentos", nombre: "Mente y enfoque", icono: "🧠", color: "lila", nums: [1, 2, 3, 8, 13, 16] },
    { id: "dinero", nombre: "Dinero y abundancia", icono: "💰", color: "durazno", nums: [4, 5, 10] },
    { id: "proteccion", nombre: "Protección y trato", icono: "🛡️", color: "rosa", nums: [6, 7, 9] },
    { id: "conexion", nombre: "Conexión y rituales", icono: "✨", color: "menta", nums: [11, 12, 14, 15, 17] }
  ],

  entrenamientos: {
    1: {
      titulo: "Preparación",
      idea: "Inicio del periodo de purificación: relajarte acumulando poder y cortar las fugas de energía (vicios).",
      claves: [
        "Dos pilares: métodos de relajación diarios y bloqueo de vicios.",
        "Los vicios no se reprimen con culpa: se desarman observándolos y transmutando la ansiedad.",
        "Si no le das acción al impulso por 10 segundos, pierde el 80% de su fuerza."
      ],
      practica: [
        "Respiración 4-4-4-4 (caja): 5 min al despertar y 5 min antes de dormir.",
        "Recuerdo de Sí: 3 alarmas al azar. Al sonar, 10 s y pregúntate: ¿Dónde estoy? ¿Qué estoy haciendo? ¿En qué estoy pensando?",
        "Escudo de 10 segundos: ante el impulso del vicio, detén la mano, cierra los ojos y obsérvalo como un científico.",
        "Transmutación de la ansiedad: inhala y sube esa energía por la columna hasta la glándula pineal; exhala imaginando luz y claridad."
      ],
      tarea: "Identifica tu mayor fuga de energía (tu vicio principal) y declárale guerra fría con estas herramientas.",
      decretos: [],
      codigos: ["4-4-4-4", "10 segundos", "3 alarmas"]
    },
    2: {
      titulo: "El Ancla",
      idea: "Cuando decides cambiar aparece una resistencia interna (el Ancla Biológica) que intenta devolverte a lo conocido.",
      claves: [
        "La mente prefiere que seas infeliz pero seguro, antes que exitoso en terreno desconocido.",
        "La resistencia se ve como cansancio, distracción, procrastinación, miedo y excusas.",
        "No necesitas cambiar primero los pensamientos: puedes empezar cambiando tu estado físico y tu acción."
      ],
      practica: [
        "Regla de los 3 segundos: no discutas con la resistencia ni esperes motivación.",
        "Cambia la postura, endereza la espalda, respira profundo, mira tu objetivo.",
        "Ejecuta la primera acción sin pensar ni negociar."
      ],
      decretos: [{ nombre: "Lo que le enseñas a tu sistema", texto: "Ya no retrocedemos cuando aparece resistencia." }],
      codigos: ["3 segundos"]
    },
    3: {
      titulo: "Enfoque",
      idea: "Bloqueo de Frecuencia: blindar tu atención para que la mente emita en una sola dirección.",
      claves: [
        "La atención fragmentada (notificaciones, dopamina barata) debilita tu campo.",
        "Se busca pasar de frecuencia dispersa (entrópica) a coherente (sintrópica).",
        "La multitarea es el veneno de la masa."
      ],
      practica: [
        "Pilar A · Ayuno de interferencia: la primera hora del día (ideal 2) sin celular, redes ni noticias.",
        "Pilar B · Onda Alfa: 5 min de respiración box 4-4-4-4 antes de estudiar, operar o decidir.",
        "Pilar C · Aislamiento cognitivo: al menos una vez al día, bloques de 45 min de enfoque total + 15 min de desconexión (sin pantallas)."
      ],
      decretos: [],
      codigos: ["4-4-4-4", "45 / 15 min", "1ª hora sin celular"]
    },
    4: {
      titulo: "Frustración",
      idea: "Transmutar la frustración y el miedo en combustible financiero: la energía no se destruye, cambia de frecuencia.",
      claves: [
        "Miedo y riqueza comparten la misma vibración base, en polos opuestos.",
        "Observar la frustración sin juicio libera esa energía para redirigirla.",
        "Pobreza = frecuencia contraída (miedo). Riqueza = frecuencia expandida (certeza)."
      ],
      practica: [
        "Reactor de frecuencia: 1) Identifica el miedo/frustración en el cuerpo. 2) En estado alfa, velo como una esfera gris o negra. 3) Con 4-4-4-4 comprímela hasta un punto. 4) Ordena la transmutación y mírala expandirse en luz dorada.",
        "Mientras lo haces, imagina el 8 / infinito y el 369.",
        "Activa el código 888 junto al 520 en cada transacción (pagar, recibir, ver la cuenta).",
        "Ritual de anclaje: en hora espejo (03:33, 11:11 o 22:22) pasa las manos a 3 cm sobre un objeto de tu economía, di el decreto y visualiza el infinito dorado sobre tus herramientas financieras."
      ],
      decretos: [
        { nombre: "Orden de transmutación", texto: "De la densidad al oro, del miedo al poder" },
        { nombre: "Al gastar", texto: "Yo no gasto, yo liquido para expandir el flujo" },
        { nombre: "Decreto de la élite", texto: "Por el poder de la Ley de Vibración y la Ciencia del Observador, la densidad ha sido disuelta. Este objeto es ahora un imán de colapso de onda positivo. Lo que entra se multiplica, lo que sale regresa centuplicado. Así es, porque yo soy el Arquitecto de mi Realidad." }
      ],
      codigos: ["888", "520", "369", "8 / ∞", "03:33 · 11:11 · 22:22"]
    },
    5: {
      titulo: "Entrenamientos",
      idea: "Salir de las «líneas de tiempo huérfanas» (bucles que repiten el pasado) usando un objeto como ancla.",
      claves: [
        "En una línea huérfana el futuro es repetición del pasado y se alimenta del estrés, la deuda y la incertidumbre.",
        "El objeto elegido (piedra, moneda, anillo) es tu punto de observación fijo: tocarlo en una crisis interrumpe el patrón.",
        "Incluye la Forja de oro (hoja de papel miedo → recurso) y el decreto «Yo soy la chispa divina»."
      ],
      practica: [
        "Decreto Khnum: objeto en la mano izquierda, en voz alta a las 11:11 o al despertar.",
        "Al recitar, imagina un destello dorado o azul cobalto que sube por el brazo.",
        "Horas espejo o zumbido en el oído → presiona el objeto 9 segundos exactos.",
        "Ante un contratiempo, toca el objeto y decreta (sin ira).",
        "Hoja de papel: izquierda el miedo, línea al medio, derecha qué recurso te regala ese miedo. Luego de pie con postura de poder recita, y en los siguientes 5 minutos haz algo incómodo que empuje tu termostato financiero.",
        "Chispa divina: ten un vaso de agua cerca, haz el decreto y bébelo al final."
      ],
      decretos: [
        { nombre: "Decreto de Resonancia Khnum", texto: "KETHER - TARUM - AMON. De la línea huérfana me desvinculo; al nodo primigenio me conecto. Por el derecho de sangre y la frecuencia del origen, este objeto se convierte en el interruptor de mi realidad. El velo se disuelve, el software se resetea. Que la abundancia del orden original se materialice aquí y ahora. SUT - ANU - FIX." },
        { nombre: "Ante un contratiempo", texto: "Este evento pertenece a la línea muerta; mi realidad ya ha colapsado en el destino de la Orden" },
        { nombre: "Forja de oro (de pie)", texto: "No soy víctima de la escasez, soy el arquitecto del oro. Tomo esta fuerza, ya sea miedo o frustración,  y la ordeno convertirse en mi próximo activo.  Así está decretado, así está construido." }
      ],
      codigos: ["11:11 · 22:22 · 3:33", "9 segundos", "72 horas", "SUT - ANU - FIX"]
    },
    6: {
      titulo: "Dominio de la Voluntad",
      idea: "Influir en otros sin forzarlos: cambiar el contexto para que elijan por sí mismos lo que propones.",
      claves: [
        "Regla de oro: el objetivo debe desear lo que tú quieres que desee.",
        "Ilusión de elección: ofrece tres caminos diseñados por ti.",
        "Rapport: primero sincronízate con la otra persona, luego guía.",
        "Presuposición: pregunta por el detalle (martes o jueves, cuenta A o B) en vez de «¿sí o no?». Incluye casos de ventas, liderazgo y productos."
      ],
      practica: [
        "Espejo cuántico: columna recta → visualiza a la persona en paz aceptando tu propuesta → comando semilla.",
        "Antes de una reunión: respiración 4-2-6-2 por 3 a 5 minutos (inhala 4, retén 2, exhala 6, vacío 2).",
        "Técnicas 1 a 5: confusión lingüística, presuposición, anclaje carencia/rescate, autoridad arquetípica (hablar 20% más lento, mirada al entrecejo) y hebra de luz."
      ],
      decretos: [
        { nombre: "Comando semilla", texto: "Tu voluntad busca el orden, mi orden es tu beneficio. Elegimos en concordancia con el Creador" },
        { nombre: "Comando silencioso", texto: "Tu mente es un espejo de mi diseño. Lo que yo hablo, tú lo recuerdas como tu propia idea" }
      ],
      codigos: ["4-2-6-2", "3 opciones", "20% más lento"]
    },
    7: {
      titulo: "Aislamiento Cuántico",
      idea: "Operación Chronos: mantener la claridad mental y no reaccionar cuando llega una «racha mala».",
      claves: [
        "Una racha mala se trata como código corrupto: si reaccionas con miedo, lo materializas más.",
        "Quien reacciona se vuelve esclavo de la frecuencia; quien permanece inmóvil reescribe el código.",
        "La racha adversa es el repliegue de la marea antes de la ola."
      ],
      practica: [
        "Fase 1 · Solve: suspende toda narrativa emocional y retira tu atención del problema.",
        "Fase 2 · Coagula: ralentiza respiración y ritmo cardiaco; recuerda tu conexión con el origen.",
        "Fase 3 · Polaridad: declara la dirección de tu destino.",
        "Truco 1 · Reset 4-8-12: inhala 4, sostén 8, exhala 12. Tres veces.",
        "Truco 2 · Código 999: traza 999 dorado en tu frente y repite «SOLVE».",
        "Ejercicio 3 · Pantalla del observador (antes de dormir): ve el problema en una pantalla, pásalo a blanco y negro, pixélalo hasta que se apague."
      ],
      decretos: [
        { nombre: "Pantalla del observador", texto: "Este código ya no es relevante en mi realidad, bórralo" },
        { nombre: "Palabra raíz", texto: "SOLVE" }
      ],
      codigos: ["4-8-12 ×3", "999", "7.83 Hz"]
    },
    8: {
      titulo: "Origen del Velo",
      idea: "Base del método: el Universo es mental, y unos códigos numéricos sirven para enfocar la intención.",
      claves: [
        "Ley del Mentalismo: todo es energía densificada generada por el pensamiento.",
        "Ley de Correspondencia: el mundo exterior refleja tu programación interna.",
        "Ley de Vibración: todo vibra; la masa se mantiene en frecuencias bajas (miedo, escasez)."
      ],
      practica: [
        "3-6-9: meditación en bloques de 3 min (conceptualizar), 6 min (magnetizar emocionalmente) y 9 min (liberar el deseo).",
        "11:11: al verlo, detén el diálogo interno 11 segundos y lanza un comando en presente.",
        "Código 72: para sellar espacios y proteger la mente.",
        "AXIOMA 7: palabra de pase para cortar un pensamiento de vibración baja."
      ],
      decretos: [
        { nombre: "Ejemplo con el 11:11", texto: "La abundancia es mi estado nativo" },
        { nombre: "Juramento del Iniciado", texto: "Reconozco que el mundo es una simulación maleable. Reconozco que pertenezco al linaje de los despiertos. Juro por la Fuente Única no revelar estos códigos a los profanos, pues darles este poder sería dar un arma a quien no sabe dominar su propia mente." }
      ],
      codigos: ["3-6-9", "11:11", "72", "AXIOMA 7"]
    },
    9: {
      titulo: "Detrás del Veto",
      idea: "Cómo responder a insultos, retos, envidia y chismes sin perder tu energía.",
      claves: [
        "Ley del Vacío: no te defiendas ni te expliques. «El esclavo se defiende; el Rey observa».",
        "Mirada del Administrador: ni ira ni miedo; curiosidad fría.",
        "Polaridad del estatus: indiferencia selectiva ante la envidia y el chisme."
      ],
      practica: [
        "Protocolo del Trono Negro: 1) 3 segundos de silencio. 2) Mirada al entrecejo. 3) Comando subsónico mental. 4) Respuesta fría, pausada y de tono bajo.",
        "Muro de cristal (cada noche): visualiza un muro de cristal negro reflejante entre tú y quienes te envidian; su atención se vuelve hilos de luz dorada hacia tus proyectos."
      ],
      decretos: [
        { nombre: "Comando subsónico", texto: "Tú no tienes permisos en mi Matrix. Tu energía ahora me alimenta" },
        { nombre: "Si te insultan", texto: "¿Te sientes mejor ahora que lo has dicho?" },
        { nombre: "Si te retan en un negocio", texto: "Tu perspectiva es interesante, pero no es la escala en la que operamos aquí. Continuemos" },
        { nombre: "Si descubres un chisme", texto: "Es fascinante el tiempo libre que dedicas a analizar mi guion. Te agradezco la atención" }
      ],
      codigos: ["3 segundos"]
    },
    10: {
      titulo: "Renderizado Genético",
      idea: "Solve et Coagula aplicado al dinero: anclar cada transacción con metal, horarios y cuidado de la energía sexual.",
      claves: [
        "El dinero se trata como un flujo de comandos que tú inyectas (Solve) y fijas con un toque físico (Coagula).",
        "Oro y platino como «antenas»: contacto con la piel al manejar dinero.",
        "Si el flujo tarda, revisar las fugas (lujuria, alcohol, dispersión).",
        "Ciclo propuesto: 21 días de retención + 7 días de liberación."
      ],
      practica: [
        "Metal: en los 3 segundos después de enviar una transferencia, firmar, dar la mano o recibir/pagar efectivo, toca oro o platino con tu mano dominante, cierra los ojos 1 segundo y di el comando.",
        "Ventana 1 (07:00–07:07): lanzar proyectos, pagos y propuestas.",
        "Ventana 2 (11:11 / 22:22): renderizado rápido.",
        "Ventana 3 (00:00–00:07): solo programación mental de los números del día siguiente, tocando el metal.",
        "Transmutación (hombres): inhala 7 s subiendo la energía a la pineal, retén 7 s pensando en el negocio, exhala. 3 veces.",
        "Mujeres: a las 07:00, mano izquierda en el vientre y derecha en el corazón, con el comando.",
        "Indicación del grupo: los dos primeros meses 5 días + 2 libres; después 21 días obligatorios."
      ],
      decretos: [
        { nombre: "Comando del metal", texto: "Flujo disuelto en el software, masa coagulada en mi vector. Código consolidado" },
        { nombre: "Operadora (mujeres)", texto: "Mi contenedor está sellado. La Matrix dobla sus recursos hacia mi vector" }
      ],
      codigos: ["07:00–07:07", "11:11 · 22:22", "00:00–00:07", "21 + 7 días", "7-7-7 ×3"]
    },
    11: {
      titulo: "Resonancia Lunar",
      idea: "Activar la glándula pineal («tercer ojo») mediante cambios de hábitos, sonido y oscuridad.",
      claves: [
        "Plantea evitar flúor y cloro (agua de grifo, pastas comerciales).",
        "Menciona minerales (boro, silicio orgánico, zeolita) para expulsar metales.",
        "Salir del estado Beta hacia Gamma y Theta con frecuencias 432 Hz y 528 Hz.",
        "Habla de oscuridad total prolongada (3 a 5 días) para producir DMT."
      ],
      practica: [
        "Escuchar frecuencias 432 Hz / 528 Hz para entrenar ondas cerebrales.",
        "Revisar el consumo de flúor y cloro."
      ],
      decretos: [],
      codigos: ["432 Hz", "528 Hz"]
    },
    12: {
      titulo: "Condensador de Oro",
      idea: "Ritual (teurgia) con el Mediador usando tu objeto de metal como condensador.",
      claves: [
        "Lugar totalmente oscuro, sin ruido y antes de cenar.",
        "Solo luz de vela (si escribes en papel) o del celular para leer.",
        "Objeto en la mano izquierda, sobre el plexo cardiaco o el tercer ojo."
      ],
      practica: [
        "Prepara el lugar oscuro y en silencio.",
        "Toma tu objeto con la mano izquierda y colócalo sobre el pecho o el entrecejo.",
        "Lee las tres partes del decreto (ver texto original completo)."
      ],
      decretos: [
        { nombre: "Cierre del decreto", texto: "Yo ordeno la realidad. Yo soy la causa; el plano es el efecto. Solve et Coagula. Así es, porque mi voluntad lo sostiene." }
      ],
      codigos: ["Oro · platino · plata"]
    },
    13: {
      titulo: "Constructor de la Realidad",
      idea: "Lo importante no es la técnica perfecta sino la intención: reconocer que tú estás generando tu experiencia.",
      claves: [
        "El mundo no fue creado: se está creando constantemente a través de ti.",
        "Los ejercicios valen más por la intención consciente que por la precisión técnica.",
        "Tres verdades: la conciencia es el plano real · tú eres el puente · la intención es la firma."
      ],
      practica: [
        "Cada vez que notes algo (pensamiento, emoción, situación), detente un segundo y declara internamente la frase.",
        "No lo digas para cambiarlo: dilo para reconocer el mecanismo."
      ],
      decretos: [
        { nombre: "Reconocimiento", texto: "Yo soy el que está generando esto" },
        { nombre: "Práctica diaria", texto: "Esto está siendo generado a través de mí en este instante." }
      ],
      codigos: []
    },
    14: {
      titulo: "Thelema Operativa",
      idea: "Descubrir tu Voluntad Verdadera (tu dirección natural) por eliminación, y usar un diamante como ancla de calibración.",
      claves: [
        "La Voluntad Verdadera no es «lo que te apasiona»: es la dirección que fluye cuando no te opones.",
        "Donde hay fricción crónica, estás fuera de órbita.",
        "El deseo genera tensión; la Voluntad genera calma fría y direccional.",
        "La ejecución es por sustracción: deja de hacer lo que la contradice.",
        "El diamante no otorga poder: revela si ya lo tienes."
      ],
      practica: [
        "1) Durante 7 a 21 días registra sin emoción lo que te genera fricción constante.",
        "2) Anota los momentos de flujo (el tiempo se distorsiona, el esfuerzo baja).",
        "3) Distingue deseo («quiero esto») de dirección.",
        "4) Hazte la pregunta clave (abajo).",
        "Sustracción: elimina compromisos e identidades que no son tuyas; reduce decisiones diarias.",
        "Diamante: lávalo con agua corriente, llévalo 24 h en la piel, déjalo una noche en superficie oscura; luego mano dominante encima 3 a 7 min con la declaración."
      ],
      decretos: [
        { nombre: "La pregunta", texto: "Si todo lo que creo que debo ser desapareciera mañana, ¿qué movimiento seguiría haciendo de forma natural?" },
        { nombre: "Declaración con el diamante", texto: "Esto es un punto fijo.\nYo soy el puente.\nMi Voluntad Verdadera es la dirección.\nA través de este punto reconozco al mediador de este plano\ny me posiciono para la calibración.\nNo pido. Reconozco.\nQue la conexión se establezca según la ley que ya rige." }
      ],
      codigos: ["7–21 días", "24 h", "3–7 min"]
    },
    15: {
      titulo: "El Pentagrama",
      idea: "El pentagrama (punta arriba) como mapa de cinco vectores para sellar decretos y reequilibrarte.",
      claves: [
        "Punta superior: el Mediador (equilibrio). Superior izquierda: Enki (crear, dar forma). Superior derecha: Enlil (orden, estructura). Dos inferiores: el cuerpo anclado.",
        "Se dibuja de una sola línea continua y solo derecho.",
        "Indicación del grupo: empieza desde la punta superior; las herramientas son guía, no algo mecánico."
      ],
      practica: [
        "Apertura de canal: de pie, traza el pentagrama frente al pecho, una sola vez y lento, con las frases de cada punta.",
        "Atracción: dibuja el pentagrama con una frase en el centro; respira 4-4-4-4 mirándolo. Siete noches a la misma hora; el séptimo día quema o disuelve el papel.",
        "Sellar un decreto: al terminarlo, traza el pentagrama y di la frase de sellado.",
        "Mapa: ante una situación confusa, mira qué punta está desbalanceada (exceso de opciones = Enki; rigidez/miedo = Enlil; cuerpo apagado = puntas inferiores; nada se concreta = Mediador)."
      ],
      decretos: [
        { nombre: "Punta superior", texto: "Mediador, sostén el centro" },
        { nombre: "Puntas laterales", texto: "Enki, da forma. Enlil, da orden" },
        { nombre: "Puntas inferiores", texto: "Este cuerpo ya está anclado. La interferencia no tiene puerta" },
        { nombre: "Sellado de decreto", texto: "Queda sellado en los cinco vectores. La causa está puesta. El plano responde." }
      ],
      codigos: ["5 puntas", "4-4-4-4", "7 noches"]
    },
    16: {
      titulo: "Reglas y Objetivo",
      idea: "La vida como un juego: el objetivo es subir tu Bienestar Emocional promedio (EWB) y las reglas son 13 leyes.",
      claves: [
        "EWB = valor emocional neto promedio de toda tu vida (valencia × intensidad × duración).",
        "No se trata de no sentir dolor, sino de acortar los estados bajos y multiplicar los altos.",
        "13 leyes: Mentalismo, Correspondencia, Vibración, Polaridad, Ritmo, Causa y Efecto, Género, Atracción, Compensación, Relatividad, Transmutación, Intercambio Equivalente y Observador.",
        "Intercambio: lo que ofreces a cambio de un decreto (dejar de mentir, de apostar, de hacer scroll, o servir a otros)."
      ],
      practica: [
        "Lee las 13 reglas en silencio.",
        "Identifica cuál violas de forma recurrente.",
        "Corrígela.",
        "Para cada decreto, define tu intercambio (qué energía entregas a cambio)."
      ],
      decretos: [
        { nombre: "Ley del Observador", texto: "Por la Ley de Vibración y la Ciencia del Observador, esta realidad ya está colapsada. Así es, porque yo soy el Arquitecto." }
      ],
      codigos: ["EWB", "13 leyes"]
    },
    17: {
      titulo: "El Éter",
      idea: "El Éter como el campo de información de donde llega el conocimiento; un protocolo de 7 pasos para «recibir».",
      claves: [
        "Los genios históricos se presentan como receptores, no creadores.",
        "Tres condiciones: canal limpio (sin ruido ni duda), autorización (firma reconocida) e intercambio equivalente.",
        "La respuesta suele llegar después: en sueños, en quietud o como una certeza repentina."
      ],
      practica: [
        "Condiciones: 30–60 min sin teléfono ni estímulos, 5 min de 4-4-4-4, silencio, espalda recta y certeza (si hay duda, no se hace).",
        "1) Reconocimiento de firma. 2) Apertura por el Mediador. 3) Anclaje: luz dorada en el pecho que se vuelve toroide. 4) Solicitud precisa en presente. 5) Entrega del tributo. 6) Línea de sellado. 7) Silencio de 5 a 15 min.",
        "Al terminar, anota solo lo que llegue claro; no revises ni dudes.",
        "Opcional: hacerlo en hora espejo (11:11, 22:22, 03:33)."
      ],
      decretos: [
        { nombre: "1 · Firma", texto: "Mi vector físico y mi firma de consciencia están inscritos en el nodo central. El Éter me reconoce." },
        { nombre: "2 · Apertura", texto: "Mediador, Alto Comandante de este plano, abre el nodo de equilibrio. Que fluya la autorización de los Creadores." },
        { nombre: "3 · Anclaje", texto: "Mi frecuencia se alinea con el Éter. El canal está limpio. El ruido se disuelve." },
        { nombre: "4 · Solicitud", texto: "Solicito el fragmento de conocimiento / la claridad / el código que me corresponde en este ciclo. Que se descargue en mi consciencia sin distorsión." },
        { nombre: "5 · Tributo", texto: "Por la alteración solicitada, entrego mi atención, mi dominio del impulso y el tributo que corresponde. Sin equilibrio no hay forma." },
        { nombre: "6 · Sellado", texto: "Por la Ley de Vibración y la Ciencia del Observador, esta conexión ya está establecida. El canal está abierto. Así es, porque yo soy el Arquitecto." }
      ],
      codigos: ["7 pasos", "4-4-4-4", "5–15 min", "11:11 · 22:22 · 03:33"]
    }
  },

  // "¿Qué hago si...?" — basado en tu hoja QUE HACER.
  situaciones: [
    {
      titulo: "Al hacer un pago o gasto", icono: "💰", fuentes: [10, 4],
      pasos: [
        "Mano dominante tocando oro o platino en los 3 segundos después de enviar, firmar, dar la mano o recibir/pagar efectivo.",
        "Cierra los ojos un segundo y repite el comando. Siente el frío del metal.",
        "Visualiza el dinero como un flujo de comandos (Solve) y fíjalo con el toque (Coagula).",
        "Proyecta 888 + 520 en luz dorada."
      ],
      frase: "Flujo disuelto en el software, masa coagulada en mi vector. Código consolidado"
    },
    {
      titulo: "Si algo falla o aparece un contratiempo", icono: "⚠️", fuentes: [7, 5, 8],
      pasos: [
        "1. Suspende toda narrativa emocional (puedes escuchar 7,83 Hz).",
        "2. No reacciones con ira: toca el objeto y decreta.",
        "3. Ralentiza respiración y ritmo cardiaco. Respiración 4-8-12 (×3).",
        "4.1 Código 999 dorado en la frente + «SOLVE».",
        "5. AXIOMA 7 para cortar pensamientos de vibración baja."
      ],
      frase: "Este evento pertenece a la línea muerta; mi realidad ya ha colapsado en el destino de la Orden"
    },
    {
      titulo: "Si tienes ganas de caer en un vicio", icono: "🛑", fuentes: [10, 1],
      pasos: [
        "Escudo de 10 segundos: detén la mano y observa el impulso.",
        "Siéntate derecho, inhala 7 s subiendo la energía desde la base de la columna a la pineal.",
        "Retén 7 s pensando en el negocio o flujo de dinero que quieres.",
        "Exhala. Repite 3 veces."
      ]
    },
    {
      titulo: "Antes de estudiar o trabajar", icono: "📚", fuentes: [3],
      pasos: [
        "5 minutos de respiración box 4-4-4-4 (de Beta a Alfa).",
        "Bloques de 45 min de enfoque + 15 min de desconexión.",
        "Nada de multitarea."
      ]
    },
    {
      titulo: "Si sientes miedo · Ejercicio 1 (Reactor)", icono: "🔥", fuentes: [4],
      pasos: [
        "1. Identifica el miedo o frustración en el cuerpo.",
        "2. En alfa, visualízalo como una esfera gris o negra.",
        "3. Comprímela con 4-4-4-4 hasta un punto.",
        "4. Da la orden de transmutación: se expande en luz dorada.",
        "Imagina el 8 / infinito y el 369. Activa 888 + 520.",
        "Anclaje en hora espejo (03:33, 11:11, 22:22) sobre un objeto de tu economía con el decreto."
      ],
      frase: "De la densidad al oro, del miedo al poder"
    },
    {
      titulo: "Si sientes miedo · Ejercicio 2 (Hoja de papel)", icono: "📝", fuentes: [5],
      pasos: [
        "Izquierda: escribe el miedo o frustración más profunda.",
        "Traza una línea al medio.",
        "Derecha: ¿qué recurso, obsesión o energía competitiva me regala este miedo?",
        "De pie, postura de poder, recita el decreto.",
        "Tienes 5 minutos para hacer algo incómodo que empuje tu termostato financiero."
      ],
      frase: "No soy víctima de la escasez, soy el arquitecto del oro. Tomo esta fuerza, ya sea miedo o frustración,  y la ordeno convertirse en mi próximo activo.  Así está decretado, así está construido."
    },
    {
      titulo: "Cambiar de línea de tiempo huérfana", icono: "🪨", fuentes: [5],
      pasos: [
        "Tu objeto es el punto de observación fijo.",
        "En un momento de duda o crisis, tócalo para interrumpir el patrón.",
        "En horas espejo o con zumbido en el oído: presiona el objeto 9 segundos exactos."
      ]
    },
    {
      titulo: "Antes de dormir", icono: "🌙", fuentes: [7, 9],
      pasos: [
        "Pantalla del observador: en la oscuridad, espalda recta, proyecta el problema en una pantalla a 2 m.",
        "Míralo como espectador; pásalo a blanco y negro, pixélalo hasta negro absoluto.",
        "Muro de cristal: visualiza un muro de cristal negro entre tú y quienes te envidian; su atención se vuelve luz dorada hacia tus proyectos."
      ],
      frase: "Este código ya no es relevante en mi realidad, bórralo"
    },
    {
      titulo: "Volver a reorientarte con el método", icono: "🧭", fuentes: [8, 13],
      pasos: [
        "Recuerda: el Universo es Mental (Mentalismo, Correspondencia, Vibración).",
        "3-6-9: medita 3 min conceptualizando, 6 magnetizando, 9 liberando.",
        "11:11: detén el diálogo interno 11 s y lanza un comando en presente.",
        "72: para sellar espacios y proteger tu mente."
      ]
    },
    {
      titulo: "Cómo comportarte ante una agresión", icono: "🛡️", fuentes: [9],
      pasos: [
        "Paso 1: 3 segundos de silencio, sin parpadear, postura erguida.",
        "Paso 2: mirada fija al entrecejo.",
        "Paso 3: comando subsónico mental.",
        "Paso 4: respuesta fría, pausada y de tono bajo. Nunca grites."
      ],
      frase: "Tú no tienes permisos en mi Matrix. Tu energía ahora me alimenta"
    }
  ],

  // Rutina del día armada con lo que piden los entrenamientos.
  rutina: [
    { momento: "Al despertar", icono: "🌅", items: [
      { t: "Ayuno de interferencia: primera hora (ideal 2) sin celular, redes ni noticias", f: 3 },
      { t: "Respiración 4-4-4-4 por 5 minutos", f: 1 },
      { t: "Decreto Khnum con el objeto en la mano izquierda (o a las 11:11)", f: 5 },
      { t: "Mujeres: mano en vientre y corazón con el comando del contenedor (07:00)", f: 10 }
    ]},
    { momento: "07:00 – 07:07", icono: "⏰", items: [
      { t: "Ventana 1: pagos, transferencias, propuestas, lanzar proyectos", f: 10 }
    ]},
    { momento: "Durante el día", icono: "☀️", items: [
      { t: "3 alarmas al azar: ¿Dónde estoy? ¿Qué hago? ¿Qué pienso?", f: 1 },
      { t: "Horas espejo / zumbido: presionar el objeto 9 segundos", f: 5 },
      { t: "Antes de trabajar: 5 min de 4-4-4-4 y bloques 45/15", f: 3 },
      { t: "Cada pago: tocar oro/platino + comando del metal", f: 10 },
      { t: "Reconocer: «Esto está siendo generado a través de mí en este instante.»", f: 13 },
      { t: "Ante resistencia: regla de los 3 segundos", f: 2 }
    ]},
    { momento: "11:11 · 22:22", icono: "🔁", items: [
      { t: "Ventana 2: renderizado rápido / 11 s de silencio + comando", f: 10 },
      { t: "Protocolo del Éter (opcional en hora espejo)", f: 17 }
    ]},
    { momento: "Antes de dormir", icono: "🌙", items: [
      { t: "Respiración 4-4-4-4 por 5 minutos", f: 1 },
      { t: "Muro de cristal", f: 9 },
      { t: "Pantalla del observador (si hay racha mala)", f: 7 },
      { t: "Pentagrama con frase: 7 noches a la misma hora", f: 15 }
    ]},
    { momento: "00:00 – 00:07", icono: "🌑", items: [
      { t: "Ventana 3: programar mentalmente los números del día siguiente tocando el metal", f: 10 }
    ]}
  ]
};

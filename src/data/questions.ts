// Banco de preguntas estático de Couple Quiz
// Contiene las 20 preguntas aprobadas editorialmente en question-bank.md v0.1.
// NO modificar sin autorización. Ver question-bank.md §10 para el procedimiento.

import { type Question } from "../domain/model";

const questions: readonly Question[] = [
  // ── Categoría 1: Gustos y ocio ──────────────────────────────────────────
  {
    id: "q01",
    text: "En un día libre sin compromisos, ¿qué plan elegiría con más gusto?",
    options: [
      { id: "q01_a", text: "Quedarme en casa descansando." },
      { id: "q01_b", text: "Salir a pasear y conocer algún sitio nuevo." },
      { id: "q01_c", text: "Hacer una actividad física o al aire libre." },
      { id: "q01_d", text: "Quedar con amigos o familiares." },
    ],
  },
  {
    id: "q02",
    text: "Para una noche de película o serie, ¿qué género elegiría primero?",
    options: [
      { id: "q02_a", text: "Comedia." },
      { id: "q02_b", text: "Suspense, misterio o crimen." },
      { id: "q02_c", text: "Drama o romance." },
      { id: "q02_d", text: "Ciencia ficción o fantasía." },
    ],
  },
  {
    id: "q03",
    text: "Si pudiera elegir un plan cultural, ¿cuál me atraería más?",
    options: [
      { id: "q03_a", text: "Asistir a un concierto o espectáculo de música en directo." },
      { id: "q03_b", text: "Ir al teatro o a un espectáculo de humor." },
      { id: "q03_c", text: "Visitar un museo o una exposición." },
      { id: "q03_d", text: "Asistir a un festival o evento cultural." },
    ],
  },
  {
    id: "q04",
    text: "¿Qué afición me gustaría dedicarme a practicar con más frecuencia?",
    options: [
      { id: "q04_a", text: "Leer o escribir." },
      { id: "q04_b", text: "Practicar deporte o entrenar." },
      { id: "q04_c", text: "Cocinar o realizar actividades creativas y manuales." },
      { id: "q04_d", text: "Jugar a videojuegos o juegos de mesa." },
    ],
  },

  // ── Categoría 2: Viajes y experiencias ──────────────────────────────────
  {
    id: "q05",
    text: "Si pudiera elegir el destino para una escapada de varios días, ¿cuál preferiría?",
    options: [
      { id: "q05_a", text: "Un destino de costa." },
      { id: "q05_b", text: "Un destino de montaña." },
      { id: "q05_c", text: "Una gran ciudad." },
      { id: "q05_d", text: "Un pueblo o entorno rural." },
    ],
  },
  {
    id: "q06",
    text: "¿Qué ritmo prefiero mantener durante unas vacaciones?",
    options: [
      { id: "q06_a", text: "Descansar y realizar pocas actividades." },
      { id: "q06_b", text: "Organizar visitas y horarios con antelación." },
      { id: "q06_c", text: "Improvisar cada día según me apetezca." },
      { id: "q06_d", text: "Alternar visitas con actividades al aire libre o de aventura." },
    ],
  },
  {
    id: "q07",
    text: "Si las opciones tuvieran precios y ubicaciones parecidos, ¿qué alojamiento preferiría?",
    options: [
      { id: "q07_a", text: "Un hotel." },
      { id: "q07_b", text: "Un apartamento o vivienda turística." },
      { id: "q07_c", text: "Una casa rural." },
      { id: "q07_d", text: "Un camping o alojamiento en autocaravana." },
    ],
  },
  {
    id: "q08",
    text: "Durante un viaje, ¿qué experiencia me haría más ilusión?",
    options: [
      { id: "q08_a", text: "Conocer monumentos, historia y lugares culturales." },
      { id: "q08_b", text: "Descubrir la gastronomía local." },
      { id: "q08_c", text: "Recorrer paisajes y espacios naturales." },
      { id: "q08_d", text: "Realizar actividades emocionantes o de aventura." },
    ],
  },

  // ── Categoría 3: Alimentación ──────────────────────────────────────────
  {
    id: "q09",
    text: "Si tuviera que elegir el tipo de cocina para comer en un restaurante, ¿cuál me apetecería más?",
    options: [
      { id: "q09_a", text: "Cocina italiana." },
      { id: "q09_b", text: "Cocina asiática." },
      { id: "q09_c", text: "Cocina tradicional española o regional." },
      { id: "q09_d", text: "Cocina mexicana o latinoamericana." },
    ],
  },
  {
    id: "q10",
    text: "Cuando me apetece picar algo entre comidas, ¿qué suelo elegir?",
    options: [
      { id: "q10_a", text: "Algo salado, como patatas o frutos secos." },
      { id: "q10_b", text: "Algo dulce, como chocolate o bollería." },
      { id: "q10_c", text: "Fruta, yogur u otra opción fresca." },
      { id: "q10_d", text: "Una tostada o un pequeño bocadillo." },
    ],
  },
  {
    id: "q11",
    text: "¿Qué plan gastronómico disfrutaría más?",
    options: [
      { id: "q11_a", text: "Cocinar en casa una receta nueva." },
      { id: "q11_b", text: "Probar un restaurante que no conozco." },
      { id: "q11_c", text: "Salir de tapas o a comer pequeñas raciones." },
      { id: "q11_d", text: "Descubrir puestos de comida callejera o mercados gastronómicos." },
    ],
  },
  {
    id: "q12",
    text: "Si tengo tiempo para desayunar tranquilamente, ¿qué opción elegiría?",
    options: [
      { id: "q12_a", text: "Un desayuno salado, como tostadas o huevos." },
      { id: "q12_b", text: "Un desayuno dulce, como tostadas con mermelada o bollería." },
      { id: "q12_c", text: "Yogur, fruta o cereales." },
      { id: "q12_d", text: "Café o infusión sin acompañamiento." },
    ],
  },

  // ── Categoría 4: Hábitos y personalidad ─────────────────────────────────
  {
    id: "q13",
    text: "¿En qué momento del día suelo encontrarme con más energía?",
    options: [
      { id: "q13_a", text: "A primera hora de la mañana." },
      { id: "q13_b", text: "A media mañana o al mediodía." },
      { id: "q13_c", text: "Por la tarde." },
      { id: "q13_d", text: "Por la noche." },
    ],
  },
  {
    id: "q14",
    text: "¿Cómo suelo organizar mis tareas pendientes?",
    options: [
      { id: "q14_a", text: "Planifico las tareas y utilizo listas o calendarios." },
      { id: "q14_b", text: "Voy resolviéndolas según van apareciendo." },
      { id: "q14_c", text: "Empiezo por las tareas que me resultan más fáciles." },
      { id: "q14_d", text: "Suelo dejarlas para cuando se acerca la fecha límite." },
    ],
  },
  {
    id: "q15",
    text: "Después de un día especialmente intenso, ¿qué me ayuda más a desconectar?",
    options: [
      { id: "q15_a", text: "Estar tranquilo y disfrutar de tiempo a solas." },
      { id: "q15_b", text: "Conversar con alguien de confianza." },
      { id: "q15_c", text: "Salir a caminar o realizar actividad física." },
      { id: "q15_d", text: "Ver una serie, escuchar música o jugar." },
    ],
  },
  {
    id: "q16",
    text: "Cuando surge un plan de última hora, ¿cuál suele ser mi reacción?",
    options: [
      { id: "q16_a", text: "Me apunto enseguida; disfruto improvisando." },
      { id: "q16_b", text: "Primero quiero conocer los detalles antes de decidir." },
      { id: "q16_c", text: "Prefiero mantener los planes que ya tenía organizados." },
      { id: "q16_d", text: "Me apunto si puedo adaptar el horario y las condiciones." },
    ],
  },

  // ── Categoría 5: Relación y vida compartida ─────────────────────────────
  {
    id: "q17",
    text: "¿Qué gesto cotidiano me hace sentir más acompañado o querido?",
    options: [
      { id: "q17_a", text: "Compartir tiempo juntos prestándonos atención." },
      { id: "q17_b", text: "Recibir palabras cariñosas y muestras verbales de afecto." },
      { id: "q17_c", text: "Recibir ayuda y apoyo mediante acciones concretas." },
      { id: "q17_d", text: "Recibir abrazos, caricias y contacto físico." },
    ],
  },
  {
    id: "q18",
    text: "Cuando tenemos que tomar una decisión importante que nos afecta a ambos, ¿qué método prefiero?",
    options: [
      { id: "q18_a", text: "Hablarlo y decidirlo juntos en ese momento." },
      { id: "q18_b", text: "Comparar tranquilamente las ventajas y desventajas antes de decidir." },
      { id: "q18_c", text: "Que uno proponga una opción y que ambos la vayamos ajustando." },
      { id: "q18_d", text: "Tener tiempo para pensarlo individualmente y decidir después." },
    ],
  },
  {
    id: "q19",
    text: "Cuando algo me molesta, ¿qué suelo necesitar primero?",
    options: [
      { id: "q19_a", text: "Hablarlo cuanto antes para aclarar la situación." },
      { id: "q19_b", text: "Disponer de un tiempo a solas para ordenar mis pensamientos." },
      { id: "q19_c", text: "Que la otra persona me pregunte tranquilamente qué sucede." },
      { id: "q19_d", text: "Concentrarme primero en encontrar una solución práctica." },
    ],
  },
  {
    id: "q20",
    text: "Para celebrar una fecha especial en pareja, ¿qué plan me haría más ilusión?",
    options: [
      { id: "q20_a", text: "Hacer una escapada o excursión juntos." },
      { id: "q20_b", text: "Disfrutar de una comida o cena especial." },
      { id: "q20_c", text: "Compartir una actividad o experiencia, como un concierto o taller." },
      { id: "q20_d", text: "Pasar un día tranquilo en casa con algún detalle especial." },
    ],
  },
];

export default questions;

/**
 * Construye los metadatos de preguntas (solo IDs) a partir del banco completo.
 * El dominio utiliza metadatos para validar sin depender de textos.
 */
export function buildQuestionMetadata(): readonly import("../domain/model").QuestionMetadata[] {
  return questions.map((q) => ({
    id: q.id,
    optionIds: q.options.map((o) => o.id),
  }));
}
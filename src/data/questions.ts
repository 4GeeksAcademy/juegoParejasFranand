// Banco de preguntas de Couple Quiz
// Contiene 8 preguntas organizadas en 4 dimensiones, con 2 preguntas cada una.
// Versión: 1.0

import { type Question } from "../domain/model";

const questions: readonly Question[] = [
  // ── DIMENSIÓN 1: Necesidades emocionales y afectivas ──────────────
  {
    id: "q01",
    text: "Cuando estoy atravesando un problema que me preocupa especialmente, ¿qué tipo de apoyo necesito principalmente de mi pareja?",
    options: [
      { id: "q01_a", text: "Que me escuche sin juzgarme ni intentar darme soluciones inmediatamente." },
      { id: "q01_b", text: "Que me ayude a analizar el problema y encontrar posibles soluciones." },
      { id: "q01_c", text: "Que me ayude a desconectar y me proporcione momentos agradables para despejarme." },
      { id: "q01_d", text: "Que respete mi espacio y me permita gestionar la situación por mi cuenta, sin dejar de mostrar interés." },
    ],
  },
  {
    id: "q02",
    text: "¿Qué gesto de mi pareja me hace sentir más querido/a y valorado/a?",
    options: [
      { id: "q02_a", text: "Que me exprese verbalmente su cariño y reconozca lo que hago." },
      { id: "q02_b", text: "Que dedique tiempo de calidad a estar conmigo, prestándome atención." },
      { id: "q02_c", text: "Que tenga muestras espontáneas de afecto físico, como abrazos, besos o caricias." },
      { id: "q02_d", text: "Que tenga detalles prácticos y se implique en las responsabilidades de nuestra vida cotidiana." },
    ],
  },

  // ── DIMENSIÓN 2: Comunicación y gestión de conflictos ────────────
  {
    id: "q03",
    text: "Cuando tengo un desacuerdo con mi pareja, ¿qué necesito principalmente para poder abordar la situación de manera constructiva?",
    options: [
      { id: "q03_a", text: "Hablar del problema cuanto antes, evitando que se acumule o se haga más grande." },
      { id: "q03_b", text: "Disponer de un tiempo para tranquilizarme y poder hablar sin dejarme llevar por las emociones." },
      { id: "q03_c", text: "Analizar los hechos y centrarnos en el problema concreto, evitando desviarnos hacia otros asuntos." },
      { id: "q03_d", text: "Poder expresar cómo me siento y comprobar que mi pareja comprende mi postura antes de buscar soluciones." },
    ],
  },
  {
    id: "q04",
    text: "Después de una discusión o de una situación en la que mi pareja me ha hecho daño, ¿qué me demuestra principalmente que existe una voluntad real de solucionar el problema?",
    options: [
      { id: "q04_a", text: "Que reconozca lo sucedido y se disculpe sinceramente, sin buscar excusas." },
      { id: "q04_b", text: "Que modifique el comportamiento que ha provocado el problema." },
      { id: "q04_c", text: "Que lleguemos a un acuerdo concreto sobre cómo evitar que vuelva a ocurrir." },
      { id: "q04_d", text: "Que, después de hablarlo, recupere conmigo la cercanía y las muestras de cariño." },
    ],
  },

  // ── DIMENSIÓN 3: Personalidad y preferencias personales ──────────
  {
    id: "q05",
    text: "Después de una semana especialmente exigente, ¿qué tipo de actividad me ayuda más a recuperar energía y bienestar?",
    options: [
      { id: "q05_a", text: "Disfrutar de la tranquilidad en casa y tener tiempo para mí." },
      { id: "q05_b", text: "Compartir tiempo con amigos, familiares o personas cercanas." },
      { id: "q05_c", text: "Salir, practicar deporte, pasear o realizar actividades al aire libre." },
      { id: "q05_d", text: "Dedicar tiempo a una afición personal, aprender algo o realizar una actividad creativa." },
    ],
  },
  {
    id: "q06",
    text: "Cuando tengo que tomar una decisión importante y existe cierta incertidumbre, ¿cómo suelo actuar?",
    options: [
      { id: "q06_a", text: "Investigo, analizo las alternativas y comparo sus posibles consecuencias antes de decidir." },
      { id: "q06_b", text: "Me guío principalmente por mi intuición y por lo que siento en ese momento." },
      { id: "q06_c", text: "Busco opiniones de personas de confianza para contrastar mi propio criterio." },
      { id: "q06_d", text: "Tomo una decisión razonable y prefiero aprender de los resultados, rectificando cuando sea necesario." },
    ],
  },

  // ── DIMENSIÓN 4: Valores y expectativas de pareja ────────────────
  {
    id: "q07",
    text: "Cuando pienso en cómo me gustaría que fuera mi vida dentro de los próximos cinco o diez años, ¿qué aspecto tiene mayor importancia para mí?",
    options: [
      { id: "q07_a", text: "Disfrutar de estabilidad económica, seguridad y tranquilidad." },
      { id: "q07_b", text: "Tener libertad, independencia y capacidad para decidir cómo quiero vivir." },
      { id: "q07_c", text: "Seguir creciendo personalmente, aprender, viajar y vivir nuevas experiencias." },
      { id: "q07_d", text: "Construir un proyecto de vida compartido, con vínculos afectivos sólidos y objetivos comunes." },
    ],
  },
  {
    id: "q08",
    text: "Cuando mi pareja y yo tenemos intereses o prioridades diferentes, ¿qué considero más importante preservar en nuestra relación?",
    options: [
      { id: "q08_a", text: "La equidad: que ambos cedamos, negociemos y compartamos los esfuerzos y responsabilidades." },
      { id: "q08_b", text: "La autonomía: que cada uno pueda mantener sus propios objetivos, espacios e intereses." },
      { id: "q08_c", text: "El compromiso: que las decisiones importantes tengan en cuenta nuestro proyecto de vida compartido." },
      { id: "q08_d", text: "La honestidad: que podamos expresar nuestras diferencias con transparencia, incluso cuando resulte incómodo." },
    ],
  },
];

export default questions;

/**
 * Construye metadatos a partir del banco de preguntas.
 * Los metadatos solo contienen identificadores, sin textos.
 */
export function buildQuestionMetadata(): readonly {
  id: string;
  optionIds: readonly string[];
}[] {
  return questions.map((q) => ({
    id: q.id,
    optionIds: q.options.map((o) => o.id),
  }));
}

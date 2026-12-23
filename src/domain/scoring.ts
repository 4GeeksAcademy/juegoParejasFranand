// Cálculo de puntuaciones del juego
// Deriva las puntuaciones a partir de las respuestas y adivinanzas almacenadas.
// No mantiene variables de puntuación independientes.

import {
  type GameState,
  type ScoreResult,
  type GameResult,
  type GameOutcome,
  type QuestionDetail,
  type GuessDetail,
  type Question,
  TOTAL_QUESTIONS,
} from "./model";

/**
 * Calcula la puntuación de un participante comparando sus adivinanzas
 * con las respuestas del otro participante.
 */
function calculateScore(
  answers: Readonly<Record<string, string>>,
  guesses: Readonly<Record<string, string>>
): number {
  let score = 0;

  for (const [questionId, guessedOptionId] of Object.entries(guesses)) {
    const correctOptionId = answers[questionId];
    if (correctOptionId !== undefined && guessedOptionId === correctOptionId) {
      score++;
    }
  }

  return score;
}

/**
 * Calcula las puntuaciones de ambos participantes.
 */
export function calculateScores(state: GameState): ScoreResult {
  // A adivina lo que respondió B → se compara guesses.A con answers.B
  // B adivina lo que respondió A → se compara guesses.B con answers.A
  const scoreA = calculateScore(state.answers.B, state.guesses.A);
  const scoreB = calculateScore(state.answers.A, state.guesses.B);

  return {
    scoreA,
    scoreB,
    totalQuestions: TOTAL_QUESTIONS,
  };
}

/**
 * Determina el resultado completo de la partida, incluyendo ganador
 * y el detalle pregunta por pregunta.
 */
export function calculateGameResult(
  state: GameState,
  questions?: readonly Question[]
): GameResult | null {
  // Solo se puede calcular el resultado cuando la partida ha terminado
  if (state.phase !== "finished") {
    return null;
  }

  const { scoreA, scoreB, totalQuestions } = calculateScores(state);

  let outcome: GameOutcome;
  if (scoreA > scoreB) {
    outcome = "A";
  } else if (scoreB > scoreA) {
    outcome = "B";
  } else {
    outcome = "draw";
  }

  let details: QuestionDetail = { A: [], B: [] };
  if (questions) {
    details = {
      A: calculateGuessDetails(state.answers.B, state.guesses.A, questions),
      B: calculateGuessDetails(state.answers.A, state.guesses.B, questions),
    };
  }

  return {
    scoreA,
    scoreB,
    totalQuestions,
    outcome,
    details,
  };
}

/**
 * Construye el detalle pregunta por pregunta de los aciertos/fallos
 * de un participante al adivinar a su pareja.
 */
function calculateGuessDetails(
  correctAnswers: Readonly<Record<string, string>>,
  guesses: Readonly<Record<string, string>>,
  questions: readonly Question[]
): readonly GuessDetail[] {
  const details: GuessDetail[] = [];

  for (const question of questions) {
    const guessedOptionId = guesses[question.id];
    const correctOptionId = correctAnswers[question.id];

    if (guessedOptionId === undefined || correctOptionId === undefined) {
      continue;
    }

    const guessedOption = question.options.find((o) => o.id === guessedOptionId);
    const correctOption = question.options.find((o) => o.id === correctOptionId);

    details.push({
      questionId: question.id,
      questionText: question.text,
      correctOptionText: correctOption?.text ?? "(opción desconocida)",
      guessedOptionText: guessedOption?.text ?? "(opción desconocida)",
      isCorrect: guessedOptionId === correctOptionId,
    });
  }

  return details;
}

/**
 * Calcula el porcentaje de acierto de un participante.
 */
export function calculatePercentage(score: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return Math.round((score / total) * 100);
}

/**
 * Comprueba si un participante ha completado todas sus adivinanzas.
 */
export function hasCompletedGuesses(
  guesses: Readonly<Record<string, string>>,
  totalQuestions: number
): boolean {
  return Object.keys(guesses).length === totalQuestions;
}

/**
 * Comprueba si un participante ha completado todas sus respuestas personales.
 */
export function hasCompletedAnswers(
  answers: Readonly<Record<string, string>>,
  totalQuestions: number
): boolean {
  return Object.keys(answers).length === totalQuestions;
}
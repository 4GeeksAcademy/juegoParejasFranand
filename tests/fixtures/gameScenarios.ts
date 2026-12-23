// Fixtures deterministas para las pruebas de Couple Quiz
// Construye escenarios de respuestas y adivinanzas reutilizables
// en pruebas unitarias, de integración y E2E.

import { type Question, type AnswerMap, TOTAL_QUESTIONS } from "../../src/domain/model";
import questions, { buildQuestionMetadata } from "../../src/data/questions";

// ─── Tipos de escenarios ────────────────────────────────────────────────────

export interface GameScenario {
  readonly name: string;
  readonly answersA: AnswerMap;
  readonly answersB: AnswerMap;
  readonly guessesA: AnswerMap;
  readonly guessesB: AnswerMap;
  readonly expectedScoreA: number;
  readonly expectedScoreB: number;
}

// ─── Generadores ────────────────────────────────────────────────────────────

/**
 * Obtiene el optionId de la opción enésima (0-indexed) de una pregunta.
 */
function optionId(questionIndex: number, optionIndex: number): string {
  const q = questions[questionIndex];
  if (!q) throw new Error(`No question at index ${questionIndex}`);
  const opt = q.options[optionIndex];
  if (!opt) throw new Error(`No option ${optionIndex} for question ${q.id}`);
  return opt.id;
}

/**
 * Genera una AnswerMap donde todas las preguntas tienen la opción
 * en la posición especificada (0-indexed).
 */
function allSameOption(optionIndex: number): AnswerMap {
  const map: Record<string, string> = {};
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    map[questions[i]!.id] = optionId(i, optionIndex);
  }
  return map as AnswerMap;
}

/**
 * Genera una AnswerMap donde las primeras `count` preguntas tienen
 * optionIndex y el resto tienen otra opción.
 */
function splitOptions(
  count: number,
  firstOptionIndex: number,
  secondOptionIndex: number
): AnswerMap {
  const map: Record<string, string> = {};
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const idx = i < count ? firstOptionIndex : secondOptionIndex;
    map[questions[i]!.id] = optionId(i, idx);
  }
  return map as AnswerMap;
}

// ─── Escenario principal: 15/12 ────────────────────────────────────────────

/**
 * A: siempre opción 0
 * B: siempre opción 1
 * A adivina: 15 primeras opción 1, 5 últimas opción 2  → 15 aciertos
 * B adivina: 12 primeras opción 0, 8 últimas opción 3  → 12 aciertos
 */
const scenario15_12: GameScenario = {
  name: "A 15, B 12",
  answersA: allSameOption(0),
  answersB: allSameOption(1),
  guessesA: splitOptions(15, 1, 2),
  guessesB: splitOptions(12, 0, 3),
  expectedScoreA: 15,
  expectedScoreB: 12,
};

// ─── Escenario: ambos 20/20 ────────────────────────────────────────────────

const scenarioBoth20: GameScenario = {
  name: "Ambos 20",
  answersA: allSameOption(0),
  answersB: allSameOption(0),
  guessesA: allSameOption(0),
  guessesB: allSameOption(0),
  expectedScoreA: 20,
  expectedScoreB: 20,
};

// ─── Escenario: ambos 0/0 ──────────────────────────────────────────────────

const scenarioBoth0: GameScenario = {
  name: "Ambos 0",
  answersA: allSameOption(0),
  answersB: allSameOption(0),
  guessesA: allSameOption(1),  // todas fallan vs answersB(0)
  guessesB: allSameOption(1),  // todas fallan vs answersA(0)
  expectedScoreA: 0,
  expectedScoreB: 0,
};

// ─── Escenario: solo A gana (15 vs 10) ────────────────────────────────────

const scenarioAWins: GameScenario = {
  name: "Gana A (15 vs 10)",
  answersA: allSameOption(0),
  answersB: allSameOption(1),
  guessesA: splitOptions(15, 1, 2),
  guessesB: splitOptions(10, 0, 3),
  expectedScoreA: 15,
  expectedScoreB: 10,
};

// ─── Escenario: solo B gana (9 vs 17) ─────────────────────────────────────

const scenarioBWins: GameScenario = {
  name: "Gana B (9 vs 17)",
  answersA: allSameOption(0),
  answersB: allSameOption(1),
  guessesA: splitOptions(9, 1, 2),
  guessesB: splitOptions(17, 0, 3),
  expectedScoreA: 9,
  expectedScoreB: 17,
};

// ─── Escenario: empate (10 vs 10) ─────────────────────────────────────────

const scenarioDraw: GameScenario = {
  name: "Empate (10 vs 10)",
  answersA: allSameOption(0),
  answersB: allSameOption(1),
  guessesA: splitOptions(10, 1, 2),
  guessesB: splitOptions(10, 0, 3),
  expectedScoreA: 10,
  expectedScoreB: 10,
};

// ─── Catálogo exportado ────────────────────────────────────────────────────

export const scenarios: readonly GameScenario[] = [
  scenario15_12,
  scenarioBoth20,
  scenarioBoth0,
  scenarioAWins,
  scenarioBWins,
  scenarioDraw,
];

// ─── Metadatos para pruebas ────────────────────────────────────────────────

export const testMetadata = buildQuestionMetadata();

// ─── Helpers para construir escenarios parciales ────────────────────────────

/**
 * Construye un GameState parcialmente poblado para una fase específica.
 * Útil para pruebas que no necesitan el flujo completo.
 */
export function buildAnswersForParticipant(
  participant: "A" | "B",
  optionIndex: number
): AnswerMap {
  return allSameOption(optionIndex);
}
// Pruebas unitarias del módulo de puntuación
// Cubre: UNIT-030 a UNIT-045

import { describe, it, expect } from "vitest";
import {
  calculateScores,
  calculateGameResult,
  calculatePercentage,
  hasCompletedGuesses,
  hasCompletedAnswers,
} from "../../src/domain/scoring";
import {
  type GameState,
  type AnswerMap,
  TOTAL_QUESTIONS,
  DEFAULT_NAME_A,
  DEFAULT_NAME_B,
} from "../../src/domain/model";
import { scenarios, testMetadata } from "../fixtures/gameScenarios";

// ─── Helper ────────────────────────────────────────────────────────────────

function buildState(
  answersA: AnswerMap,
  answersB: AnswerMap,
  guessesA: AnswerMap,
  guessesB: AnswerMap
): GameState {
  return {
    phase: "finished",
    participants: {
      A: { id: "A", name: "Alice" },
      B: { id: "B", name: "Bob" },
    },
    questionMetadata: testMetadata,
    answers: { A: answersA, B: answersB },
    guesses: { A: guessesA, B: guessesB },
    currentQuestionIndex: 0,
    pendingOptionId: null,
  };
}

// ─── UNIT-030 a UNIT-040: Escenarios de cálculo ────────────────────────────

describe("calculateScores", () => {
  // UNIT-030 a UNIT-035: se prueban desde los escenarios
  it("UNIT-030: Cálculo de aciertos en escenario principal A15-B12", () => {
    const s = scenarios[0]!;
    const scores = calculateScores(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(scores.scoreA).toBe(s.expectedScoreA);
    expect(scores.scoreB).toBe(s.expectedScoreB);
  });

  it("UNIT-031: Cálculo de aciertos con ambos 20", () => {
    const s = scenarios[1]!;
    const scores = calculateScores(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(scores.scoreA).toBe(s.expectedScoreA);
    expect(scores.scoreB).toBe(s.expectedScoreB);
  });

  it("UNIT-032: Cálculo de aciertos con ambos 0", () => {
    const s = scenarios[2]!;
    const scores = calculateScores(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(scores.scoreA).toBe(s.expectedScoreA);
    expect(scores.scoreB).toBe(s.expectedScoreB);
  });

  it("UNIT-033: Cálculo de aciertos cuando gana A (15 vs 10)", () => {
    const s = scenarios[3]!;
    const scores = calculateScores(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(scores.scoreA).toBe(s.expectedScoreA);
    expect(scores.scoreB).toBe(s.expectedScoreB);
  });

  it("UNIT-034: Cálculo de aciertos cuando gana B (9 vs 17)", () => {
    const s = scenarios[4]!;
    const scores = calculateScores(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(scores.scoreA).toBe(s.expectedScoreA);
    expect(scores.scoreB).toBe(s.expectedScoreB);
  });

  it("UNIT-035: Cálculo de aciertos en empate (10 vs 10)", () => {
    const s = scenarios[5]!;
    const scores = calculateScores(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(scores.scoreA).toBe(s.expectedScoreA);
    expect(scores.scoreB).toBe(s.expectedScoreB);
  });

  it("UNIT-036: Estado sin respuestas devuelve cero en ambos", () => {
    const empty: AnswerMap = {};
    const scores = calculateScores(buildState(empty, empty, empty, empty));
    expect(scores.scoreA).toBe(0);
    expect(scores.scoreB).toBe(0);
  });

  it("UNIT-037: Adivinanzas que no coinciden con ninguna respuesta devuelven 0", () => {
    const wrongGuesses: AnswerMap = {};
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      wrongGuesses[testMetadata[i]!.id] = testMetadata[i]!.optionIds[3]!;
    }
    const answersOnly: AnswerMap = {};
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      answersOnly[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
    }
    const scores = calculateScores(
      buildState(answersOnly, answersOnly, wrongGuesses, wrongGuesses)
    );
    expect(scores.scoreA).toBe(0);
    expect(scores.scoreB).toBe(0);
  });

  it("UNIT-038: Una sola respuesta correcta puntúa 1", () => {
    const oneAnswer: AnswerMap = { [testMetadata[0]!.id]: testMetadata[0]!.optionIds[0]! };
    const oneGuess: AnswerMap = { [testMetadata[0]!.id]: testMetadata[0]!.optionIds[0]! };
    const scores = calculateScores(
      buildState(oneAnswer, oneAnswer, oneGuess, oneGuess)
    );
    expect(scores.scoreA).toBe(1);
    expect(scores.scoreB).toBe(1);
  });
});

// ─── UNIT-039 a UNIT-045: Resultados, porcentajes, y detección de finalización ──

describe("calculateGameResult", () => {
  it("UNIT-039: Resultado de partida en fase distinta a finished devuelve null", () => {
    const state = buildState({}, {}, {}, {});
    const result = calculateGameResult({ ...state, phase: "answering_A" });
    expect(result).toBeNull();
  });

  it("UNIT-040: Resultado de partida en finished devuelve A ganador", () => {
    const s = scenarios[3]!; // AWins
    const result = calculateGameResult(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(result).not.toBeNull();
    expect(result!.outcome).toBe("A");
    expect(result!.scoreA).toBe(s.expectedScoreA);
    expect(result!.scoreB).toBe(s.expectedScoreB);
  });

  it("Resultado de partida con B ganador", () => {
    const s = scenarios[4]!; // BWins
    const result = calculateGameResult(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(result).not.toBeNull();
    expect(result!.outcome).toBe("B");
  });

  it("Resultado de partida con empate", () => {
    const s = scenarios[5]!; // Draw
    const result = calculateGameResult(buildState(s.answersA, s.answersB, s.guessesA, s.guessesB));
    expect(result).not.toBeNull();
    expect(result!.outcome).toBe("draw");
  });
});

describe("calculatePercentage", () => {
  it("UNIT-041: Porcentaje correcto para 15 de 20", () => {
    expect(calculatePercentage(15, 20)).toBe(75);
  });

  it("UNIT-042: Porcentaje correcto para 0 de 20", () => {
    expect(calculatePercentage(0, 20)).toBe(0);
  });

  it("UNIT-043: Porcentaje correcto para 20 de 20", () => {
    expect(calculatePercentage(20, 20)).toBe(100);
  });

  it("UNIT-044: Redondeo correcto para 1 de 3 (33%)", () => {
    expect(calculatePercentage(1, 3)).toBe(33);
  });

  it("UNIT-045: Redondeo correcto para 2 de 3 (67%)", () => {
    expect(calculatePercentage(2, 3)).toBe(67);
  });
});

describe("hasCompletedGuesses / hasCompletedAnswers", () => {
  it("Devuelve true cuando hay 20 adivinanzas registradas", () => {
    const guesses: AnswerMap = {};
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      guesses[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
    }
    expect(hasCompletedGuesses(guesses, TOTAL_QUESTIONS)).toBe(true);
  });

  it("Devuelve false cuando hay 19 adivinanzas registradas", () => {
    const guesses: AnswerMap = {};
    for (let i = 0; i < TOTAL_QUESTIONS - 1; i++) {
      guesses[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
    }
    expect(hasCompletedGuesses(guesses, TOTAL_QUESTIONS)).toBe(false);
  });

  it("Devuelve true cuando hay 20 respuestas registradas", () => {
    const answers: AnswerMap = {};
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      answers[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
    }
    expect(hasCompletedAnswers(answers, TOTAL_QUESTIONS)).toBe(true);
  });

  it("Devuelve false cuando hay 19 respuestas registradas", () => {
    const answers: AnswerMap = {};
    for (let i = 0; i < TOTAL_QUESTIONS - 1; i++) {
      answers[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
    }
    expect(hasCompletedAnswers(answers, TOTAL_QUESTIONS)).toBe(false);
  });
});
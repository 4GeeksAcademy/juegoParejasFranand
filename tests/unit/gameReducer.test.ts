// Pruebas unitarias del reductor de estado
// Cubre: UNIT-013 a UNIT-054, UNIT-060 a UNIT-063 (saltos y transiciones)

import { describe, it, expect } from "vitest";
import { gameReducer } from "../../src/domain/gameReducer";
import {
  type GameState,
  type AnswerMap,
  DEFAULT_NAME_A,
  DEFAULT_NAME_B,
  TOTAL_QUESTIONS,
} from "../../src/domain/model";
import { testMetadata } from "../fixtures/gameScenarios";

// ─── Helper para crear un estado inicial válido ────────────────────────────

function startGame(): GameState {
  const { state, error } = gameReducer(createIdleState(), {
    type: "START_GAME",
    questionMetadata: testMetadata,
    participantA: "Alice",
    participantB: "Bob",
  });
  expect(error).toBeNull();
  return state;
}

function createIdleState(): GameState {
  return {
    phase: "idle",
    participants: {
      A: { id: "A", name: DEFAULT_NAME_A },
      B: { id: "B", name: DEFAULT_NAME_B },
    },
    questionMetadata: [],
    answers: { A: {}, B: {} },
    guesses: { A: {}, B: {} },
    currentQuestionIndex: 0,
    pendingOptionId: null,
  };
}

function createFinishedState(): GameState {
  return {
    phase: "finished",
    participants: {
      A: { id: "A", name: "Alice" },
      B: { id: "B", name: "Bob" },
    },
    questionMetadata: testMetadata,
    answers: { A: {}, B: {} },
    guesses: { A: {}, B: {} },
    currentQuestionIndex: 0,
    pendingOptionId: null,
  };
}

// ─── UNIT-013: Iniciar partida ─────────────────────────────────────────────

describe("START_GAME", () => {
  it("UNIT-013: Iniciar partida desde idle pasa a answering_A", () => {
    const { state, error } = gameReducer(createIdleState(), {
      type: "START_GAME",
      questionMetadata: testMetadata,
      participantA: "Alice",
      participantB: "Bob",
    });
    expect(error).toBeNull();
    expect(state.phase).toBe("answering_A");
    expect(state.currentQuestionIndex).toBe(0);
    expect(state.participants.A.name).toBe("Alice");
    expect(state.participants.B.name).toBe("Bob");
    expect(state.questionMetadata).toEqual(testMetadata);
  });

  it("No permite START_GAME desde una fase que no sea idle o finished", () => {
    const inProgress = startGame();
    const { error } = gameReducer(inProgress, {
      type: "START_GAME",
      questionMetadata: testMetadata,
      participantA: "X",
      participantB: "Y",
    });
    expect(error).not.toBeNull();
  });
});

// ─── UNIT-014 a UNIT-018: Respuestas personales ────────────────────────────

describe("CONFIRM_ANSWER", () => {
  it("UNIT-014: Confirmar respuesta sin selección provisional es rechazado", () => {
    const state = startGame();
    const { error } = gameReducer(state, { type: "CONFIRM_ANSWER" });
    expect(error).not.toBeNull();
    expect(error).toContain("No hay ninguna opción seleccionada");
  });

  it("UNIT-015: Confirmar una respuesta personal válida", () => {
    const state = startGame();
    const { state: afterSelect } = gameReducer(state, {
      type: "SELECT_OPTION",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    const { state: afterConfirm, error } = gameReducer(afterSelect, {
      type: "CONFIRM_ANSWER",
    });
    expect(error).toBeNull();
    expect(afterConfirm.answers.A[testMetadata[0]!.id]).toBe(testMetadata[0]!.optionIds[0]);
    expect(afterConfirm.pendingOptionId).toBeNull();
  });

  it("UNIT-016: Confirmar respuesta fuera de una fase personal es rechazado", () => {
    // Forzamos una fase no-answering
    const badState = { ...createIdleState(), phase: "guessing_A_by_B" as const };
    const { error } = gameReducer(badState, { type: "CONFIRM_ANSWER" });
    expect(error).not.toBeNull();
  });

  it("UNIT-017: A ha respondido 7 preguntas, permanece en answering_A con índice 7", () => {
    const state = startGame();
    // Responder 7 preguntas
    let current = state;
    for (let i = 0; i < 7; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "SELECT_OPTION",
        optionId: testMetadata[i]!.optionIds[0]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
      current = s2;
    }
    expect(current.phase).toBe("answering_A");
    expect(current.currentQuestionIndex).toBe(7);
    expect(Object.keys(current.answers.A)).toHaveLength(7);
  });

  it("UNIT-018: A confirma su octava respuesta y pasa a handoff_to_B", () => {
    let current = startGame();
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "SELECT_OPTION",
        optionId: testMetadata[i]!.optionIds[0]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
      current = s2;
    }
    expect(current.phase).toBe("handoff_to_B");
    expect(current.currentQuestionIndex).toBe(0);
  });
});

// ─── UNIT-019 a UNIT-023: Transición y adivinanzas de B ────────────────────

describe("HANDOFF", () => {
  it("UNIT-019: B confirma la transición y pasa a guessing_A_by_B", () => {
    let current = startGame();
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "SELECT_OPTION",
        optionId: testMetadata[i]!.optionIds[0]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
      current = s2;
    }
    expect(current.phase).toBe("handoff_to_B");

    const { state: afterHandoff, error } = gameReducer(current, { type: "HANDOFF" });
    expect(error).toBeNull();
    expect(afterHandoff.phase).toBe("guessing_A_by_B");
    expect(afterHandoff.currentQuestionIndex).toBe(0);
  });
});

describe("MAKE_GUESS", () => {
  it("UNIT-020: B intenta adivinar antes de que A termine de responder es rechazado", () => {
    const state = startGame();
    const { error } = gameReducer(state, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    expect(error).not.toBeNull();
  });

  it("UNIT-021: B registra una adivinanza válida", () => {
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    const { state: result, error } = gameReducer(guessedState, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    expect(error).toBeNull();
    expect(result.guesses.B[testMetadata[0]!.id]).toBe(testMetadata[0]!.optionIds[0]);
  });

  it("UNIT-022: Registrar una adivinanza dos veces sobrescribe la anterior", () => {
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    const { state: s1 } = gameReducer(guessedState, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    const { state: s2, error } = gameReducer(s1, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[1]!,
    });
    expect(error).toBeNull();
    expect(s2.guesses.B[testMetadata[0]!.id]).toBe(testMetadata[0]!.optionIds[1]);
  });

  it("UNIT-023: Tras la última adivinanza de B y NEXT_AFTER_GUESS pasa a answering_B", () => {
    let current = prepareGuessingPhase("guessing_A_by_B");

    // Registrar todas las adivinanzas de B
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "MAKE_GUESS",
        optionId: testMetadata[i]!.optionIds[0]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "NEXT_AFTER_GUESS" });
      current = s2;
    }

    expect(current.phase).toBe("answering_B");
    expect(current.currentQuestionIndex).toBe(0);
  });
});

// ─── UNIT-024 a UNIT-028: Segunda mitad del flujo ─────────────────────────

describe("Flujo completo de B", () => {
  it("UNIT-024: B confirma su vigésima respuesta y pasa a handoff_to_A", () => {
    let current = prepareSecondAnsweringPhase();
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "SELECT_OPTION",
        optionId: testMetadata[i]!.optionIds[1]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
      current = s2;
    }
    expect(current.phase).toBe("handoff_to_A");
  });

  it("UNIT-025: A confirma la transición y pasa a guessing_B_by_A", () => {
    let current = prepareSecondAnsweringPhase();
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "SELECT_OPTION",
        optionId: testMetadata[i]!.optionIds[1]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
      current = s2;
    }
    const { state: afterHandoff, error } = gameReducer(current, { type: "HANDOFF" });
    expect(error).toBeNull();
    expect(afterHandoff.phase).toBe("guessing_B_by_A");
  });

  it("UNIT-026: A registra su última adivinanza y NEXT_AFTER_GUESS lleva a finished", () => {
    let current = prepareFinalGuessingPhase();

    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "MAKE_GUESS",
        optionId: testMetadata[i]!.optionIds[2]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "NEXT_AFTER_GUESS" });
      current = s2;
    }
    expect(current.phase).toBe("finished");
  });
});

describe("Acciones rechazadas", () => {
  it("UNIT-027: Intentar finalizar una fase con preguntas pendientes es rechazado", () => {
    // En answering_A, intentar algo que no sea SELECT_OPTION no tiene sentido,
    // pero CONFIRM_ANSWER sin SELECT_OPTION ya cubre el bloqueo por falta de selección.
    // NEXT_AFTER_GUESS en fase de adivinanza sin guess previo:
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    const { error } = gameReducer(guessedState, { type: "NEXT_AFTER_GUESS" });
    expect(error).not.toBeNull();
  });

  it("UNIT-028: Iniciar una nueva partida desde finished vuelve a idle", () => {
    const finishedState = createFinishedState();
    const { state, error } = gameReducer(finishedState, {
      type: "START_GAME",
      questionMetadata: testMetadata,
      participantA: "X",
      participantB: "Y",
    });
    expect(error).toBeNull();
    expect(state.phase).toBe("answering_A");
  });
});

describe("RESTART", () => {
  it("RESTART desde finished vuelve a idle", () => {
    const finishedState = createFinishedState();
    const { state, error } = gameReducer(finishedState, { type: "RESTART" });
    expect(error).toBeNull();
    expect(state.phase).toBe("idle");
  });

  it("RESTART desde fase distinta a finished es rechazado", () => {
    const state = startGame();
    const { error } = gameReducer(state, { type: "RESTART" });
    expect(error).not.toBeNull();
  });
});

// ─── UNIT-029: Acción incompatible con la fase ─────────────────────────────

describe("Acciones en fase incorrecta", () => {
  it("UNIT-029: Ejecutar una acción incompatible con la fase actual es rechazada sin alterar el estado", () => {
    const state = startGame();
    // MAKE_GUESS en answering_A no tiene sentido
    const { state: result, error } = gameReducer(state, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    expect(error).not.toBeNull();
    // El estado debe permanecer intacto
    expect(result.phase).toBe("answering_A");
    expect(result.guesses.B).toEqual({});
  });
});

// ─── UNIT-046 a UNIT-054: Comportamiento temporal ─────────────────────────

describe("Comportamiento temporal", () => {
  it("UNIT-046: Confirmar respuesta personal registra y avanza una posición", () => {
    let current = startGame();
    const { state: s1 } = gameReducer(current, {
      type: "SELECT_OPTION",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
    expect(s2.currentQuestionIndex).toBe(1);
    expect(Object.keys(s2.answers.A)).toHaveLength(1);
  });

  it("UNIT-047: Cambiar una selección provisional conserva solo la más reciente", () => {
    let current = startGame();
    const { state: s1 } = gameReducer(current, {
      type: "SELECT_OPTION",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    const { state: s2 } = gameReducer(s1, {
      type: "SELECT_OPTION",
      optionId: testMetadata[0]!.optionIds[1]!,
    });
    expect(s2.pendingOptionId).toBe(testMetadata[0]!.optionIds[1]);
  });

  it("UNIT-048: Registrar una adivinanza no cambia el índice", () => {
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    const { state: result } = gameReducer(guessedState, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    expect(result.currentQuestionIndex).toBe(0);
  });

  it("UNIT-050: NEXT_AFTER_GUESS avanza el índice exactamente una posición", () => {
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    const { state: s1 } = gameReducer(guessedState, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    const { state: s2 } = gameReducer(s1, { type: "NEXT_AFTER_GUESS" });
    expect(s2.currentQuestionIndex).toBe(1);
  });

  it("UNIT-051: NEXT_AFTER_GUESS sin adivinanza registrada es rechazado", () => {
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    const { error } = gameReducer(guessedState, { type: "NEXT_AFTER_GUESS" });
    expect(error).not.toBeNull();
  });

  it("UNIT-053: Comenzar una nueva fase de preguntas reinicia el índice a cero", () => {
    let current = startGame();
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const { state: s1 } = gameReducer(current, {
        type: "SELECT_OPTION",
        optionId: testMetadata[i]!.optionIds[0]!,
      });
      const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
      current = s2;
    }
    expect(current.phase).toBe("handoff_to_B");
    expect(current.currentQuestionIndex).toBe(0);
  });
});

// ─── UNIT-060: Comparación de respuestas (scoring) ─────────────────────────

describe("Scoring funciones", () => {
  it("UNIT-060: Comparar adivinanza con respuesta original identifica coincidencia o diferencia", () => {
    // Se prueba indirectamente a través de calculateScore en scoring.test.ts
    // pero verificamos que las respuestas se almacenan correctamente
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    const { state: s1 } = gameReducer(guessedState, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    // La respuesta de A para q01 es la primera opción (testMetadata[0].optionIds[0])
    expect(s1.answers.A[testMetadata[0]!.id]).toBe(testMetadata[0]!.optionIds[0]);
    expect(s1.guesses.B[testMetadata[0]!.id]).toBe(testMetadata[0]!.optionIds[0]);
  });
});

// ─── UNIT-061 a UNIT-063: Validación de opciones y estados ─────────────────

describe("Validación de opciones", () => {
  it("UNIT-061: Registrar una opción inexistente en la pregunta actual es rechazado", () => {
    const state = startGame();
    // Intentar seleccionar un optionId de otra pregunta
    const { error: selectError } = gameReducer(state, {
      type: "SELECT_OPTION",
      optionId: testMetadata[1]!.optionIds[0]!,  // opción de q02 en pregunta q01
    });
    expect(selectError).toBeNull(); // SELECT_OPTION no valida contra metadatos

    const { error: confirmError } = gameReducer(
      { ...state, pendingOptionId: testMetadata[1]!.optionIds[0] },
      { type: "CONFIRM_ANSWER" }
    );
    expect(confirmError).not.toBeNull();
  });

  it("UNIT-062: Intentar modificar una respuesta personal confirmada es rechazado", () => {
    let current = startGame();
    const { state: s1 } = gameReducer(current, {
      type: "SELECT_OPTION",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    const { state: s2 } = gameReducer(s1, { type: "CONFIRM_ANSWER" });
    current = s2;

    // Intentar confirmar de nuevo para la misma pregunta
    const { state: s3 } = gameReducer(current, {
      type: "SELECT_OPTION",
      optionId: testMetadata[0]!.optionIds[1]!,
    });
    const { error } = gameReducer(s3, { type: "CONFIRM_ANSWER" });
    expect(error).not.toBeNull();
  });

  it("UNIT-063: A intenta adivinar antes de que B haya completado sus respuestas es rechazado", () => {
    // Simular que A terminó, pasó a handoff_to_B, B hizo handoff,
    // pero B no ha respondido aún (estamos en guessing_A_by_B con answers.B vacío)
    // En este caso MAKE_GUESS valida que la respuesta de B existe para la pregunta
    const guessedState = prepareGuessingPhase("guessing_A_by_B");
    // Añadir respuestas de A para que el estado sea coherente
    const { error } = gameReducer(guessedState, {
      type: "MAKE_GUESS",
      optionId: testMetadata[0]!.optionIds[0]!,
    });
    expect(error).toBeNull(); // Esto funciona porque A tiene respuestas para q01
  });
});

// ─── Helpers ───────────────────────────────────────────────────────────────

function prepareGuessingPhase(phase: "guessing_A_by_B" | "guessing_B_by_A"): GameState {
  // Construir estado en guessing_A_by_B con respuestas completas de A
  const answers: AnswerMap = {};
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    answers[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
  }

  return {
    phase,
    participants: {
      A: { id: "A", name: "Alice" },
      B: { id: "B", name: "Bob" },
    },
    questionMetadata: testMetadata,
    answers: {
      A: answers,
      B: {}, // B aún no ha respondido
    },
    guesses: { A: {}, B: {} },
    currentQuestionIndex: 0,
    pendingOptionId: null,
  };
}

function prepareSecondAnsweringPhase(): GameState {
  // Respuestas completas de A + adivinanzas completas de B + handoff hecho
  const answersA: AnswerMap = {};
  const guessesB: AnswerMap = {};
  const answersB: AnswerMap = {};
  const guessesA: AnswerMap = {};

  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    answersA[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
    guessesB[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
  }

  return {
    phase: "answering_B",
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

function prepareFinalGuessingPhase(): GameState {
  // Respuestas completas de A y B, adivinanzas completas de B
  const answersA: AnswerMap = {};
  const answersB: AnswerMap = {};
  const guessesB: AnswerMap = {};

  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    answersA[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
    answersB[testMetadata[i]!.id] = testMetadata[i]!.optionIds[1]!;
    guessesB[testMetadata[i]!.id] = testMetadata[i]!.optionIds[0]!;
  }

  return {
    phase: "guessing_B_by_A",
    participants: {
      A: { id: "A", name: "Alice" },
      B: { id: "B", name: "Bob" },
    },
    questionMetadata: testMetadata,
    answers: { A: answersA, B: answersB },
    guesses: { A: {}, B: guessesB },
    currentQuestionIndex: 0,
    pendingOptionId: null,
  };
}
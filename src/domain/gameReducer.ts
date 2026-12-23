// Reductor de estado del juego (máquina de estados)
// Aplica acciones sobre el estado y retorna un nuevo estado o un error.

import {
  type GameState,
  type GameAction,
  type ReducerResult,
  type Participant,
  type AnswerMap,
  type GameAnswers,
  type GameGuesses,
  TOTAL_QUESTIONS,
  DEFAULT_NAME_A,
  DEFAULT_NAME_B,
} from "./model";
import { validateQuestionMetadata, normalizeName } from "./validation";

// ─── Estado inicial ─────────────────────────────────────────────────────────

function createInitialState(): GameState {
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

// ─── Helpers ────────────────────────────────────────────────────────────────

function createParticipant(id: "A" | "B", rawName: string, defaultName: string): Participant {
  const name = normalizeName(rawName, defaultName);
  return {
    id,
    name: name ?? defaultName,
  };
}

function isAnsweringPhase(phase: string): boolean {
  return phase === "answering_A" || phase === "answering_B";
}

function isGuessingPhase(phase: string): boolean {
  return phase === "guessing_A_by_B" || phase === "guessing_B_by_A";
}

function isHandoffPhase(phase: string): boolean {
  return phase === "handoff_to_B" || phase === "handoff_to_A";
}

function getActiveParticipant(phase: string): "A" | "B" {
  switch (phase) {
    case "answering_A":
      return "A";
    case "answering_B":
      return "B";
    case "guessing_A_by_B":
      return "B";
    case "guessing_B_by_A":
      return "A";
    default:
      return "A";
  }
}

function isLastQuestion(index: number): boolean {
  return index >= TOTAL_QUESTIONS - 1;
}

// ─── Transiciones de fase ───────────────────────────────────────────────────

function nextPhaseAfterAnswering(currentPhase: string): string {
  return currentPhase === "answering_A" ? "handoff_to_B" : "handoff_to_A";
}

function nextPhaseAfterHandoff(currentPhase: string): string {
  return currentPhase === "handoff_to_B" ? "guessing_A_by_B" : "guessing_B_by_A";
}

function nextPhaseAfterLastGuess(currentPhase: string): string {
  return currentPhase === "guessing_A_by_B" ? "answering_B" : "finished";
}

// ─── Reducer ────────────────────────────────────────────────────────────────

export function gameReducer(state: GameState, action: GameAction): ReducerResult {
  switch (action.type) {
    // ── START_GAME ────────────────────────────────────────────────────────
    case "START_GAME": {
      if (state.phase !== "idle" && state.phase !== "finished") {
        return { state, error: "Solo se puede iniciar una partida desde idle o finished." };
      }

      const metadataValidation = validateQuestionMetadata(action.questionMetadata);
      if (!metadataValidation.valid) {
        return {
          state,
          error: `Banco de preguntas inválido: ${metadataValidation.errors.join(" ")}`,
        };
      }

      return {
        state: {
          phase: "answering_A",
          participants: {
            A: createParticipant("A", action.participantA, DEFAULT_NAME_A),
            B: createParticipant("B", action.participantB, DEFAULT_NAME_B),
          },
          questionMetadata: action.questionMetadata,
          answers: { A: {}, B: {} },
          guesses: { A: {}, B: {} },
          currentQuestionIndex: 0,
          pendingOptionId: null,
        },
        error: null,
      };
    }

    // ── SELECT_OPTION ─────────────────────────────────────────────────────
    case "SELECT_OPTION": {
      if (!isAnsweringPhase(state.phase) && !isGuessingPhase(state.phase)) {
        return { state, error: "Solo se puede seleccionar opción durante una fase de respuesta o adivinanza." };
      }

      return {
        state: {
          ...state,
          pendingOptionId: action.optionId,
        },
        error: null,
      };
    }

    // ── CONFIRM_ANSWER ────────────────────────────────────────────────────
    case "CONFIRM_ANSWER": {
      if (!isAnsweringPhase(state.phase)) {
        return { state, error: "Solo se puede confirmar respuesta durante una fase de respuesta personal." };
      }

      if (state.pendingOptionId === null) {
        return { state, error: "No hay ninguna opción seleccionada para confirmar." };
      }

      // Validar que el optionId existe en los metadatos de la pregunta actual
      const currentMeta = state.questionMetadata[state.currentQuestionIndex];
      if (!currentMeta) {
        return { state, error: "No se encontraron metadatos para la pregunta actual." };
      }

      if (!currentMeta.optionIds.includes(state.pendingOptionId)) {
        return { state, error: "La opción seleccionada no pertenece a la pregunta actual." };
      }

      const participant = getActiveParticipant(state.phase);
      const questionId = currentMeta.id;
      const newAnswers = { ...state.answers };

      // Permitir re-respuesta: sobrescribir sin avanzar
      const isReAnswer = newAnswers[participant][questionId] !== undefined;

      newAnswers[participant] = {
        ...newAnswers[participant],
        [questionId]: state.pendingOptionId,
      } as AnswerMap;

      if (isReAnswer) {
        return {
          state: {
            ...state,
            answers: newAnswers as GameAnswers,
            pendingOptionId: state.pendingOptionId,
          },
          error: null,
        };
      }

      // Determinar si es la última pregunta
      if (isLastQuestion(state.currentQuestionIndex)) {
        return {
          state: {
            ...state,
            phase: nextPhaseAfterAnswering(state.phase) as GameState["phase"],
            answers: newAnswers as GameAnswers,
            currentQuestionIndex: 0,
            pendingOptionId: null,
          } as GameState,
          error: null,
        };
      }

      return {
        state: {
          ...state,
          answers: newAnswers as GameAnswers,
          currentQuestionIndex: state.currentQuestionIndex + 1,
          pendingOptionId: null,
        },
        error: null,
      };
    }

    // ── MAKE_GUESS ────────────────────────────────────────────────────────
    case "MAKE_GUESS": {
      if (!isGuessingPhase(state.phase)) {
        return { state, error: "Solo se puede adivinar durante una fase de adivinanza." };
      }

      const currentMeta = state.questionMetadata[state.currentQuestionIndex];
      if (!currentMeta) {
        return { state, error: "No se encontraron metadatos para la pregunta actual." };
      }

      if (!currentMeta.optionIds.includes(action.optionId)) {
        return { state, error: "La opción seleccionada no pertenece a la pregunta actual." };
      }

      const participant = getActiveParticipant(state.phase);
      const questionId = currentMeta.id;

      // Determinar qué respuestas está adivinando este participante
      // Participant B guesses A's answers, Participant A guesses B's answers
      const targetParticipant: "A" | "B" = participant === "B" ? "A" : "B";

      // Verificar que el target ya ha respondido esta pregunta
      if (state.answers[targetParticipant][questionId] === undefined) {
        return {
          state,
          error: `El participante ${targetParticipant} aún no ha respondido esta pregunta.`,
        };
      }

      const newGuesses = { ...state.guesses };
      newGuesses[participant] = {
        ...newGuesses[participant],
        [questionId]: action.optionId,
      } as AnswerMap;

      return {
        state: {
          ...state,
          guesses: newGuesses as GameGuesses,
          // pendingOptionId no se usa en fases de adivinanza (regla de estado #7)
          pendingOptionId: null,
        },
        error: null,
      };
    }

    // ── NEXT_AFTER_GUESS ──────────────────────────────────────────────────
    case "NEXT_AFTER_GUESS": {
      if (!isGuessingPhase(state.phase)) {
        return { state, error: "Solo se puede avanzar durante una fase de adivinanza." };
      }

      const participant = getActiveParticipant(state.phase);
      const currentMeta = state.questionMetadata[state.currentQuestionIndex];
      if (!currentMeta) {
        return { state, error: "No se encontraron metadatos para la pregunta actual." };
      }

      const questionId = currentMeta.id;

      // Verificar que ya hay una adivinanza registrada para esta pregunta
      if (state.guesses[participant][questionId] === undefined) {
        return { state, error: "Debe registrar una adivinanza antes de continuar." };
      }

      if (isLastQuestion(state.currentQuestionIndex)) {
        return {
          state: {
            ...state,
            phase: nextPhaseAfterLastGuess(state.phase) as GameState["phase"],
            currentQuestionIndex: 0,
          },
          error: null,
        };
      }

      return {
        state: {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex + 1,
        },
        error: null,
      };
    }

    // ── GO_TO_QUESTION ────────────────────────────────────────────────────
    case "GO_TO_QUESTION": {
      if (!isAnsweringPhase(state.phase) && !isGuessingPhase(state.phase)) {
        return { state, error: "Solo se puede navegar entre preguntas durante una fase de respuesta o adivinanza." };
      }

      if (action.index < 0 || action.index >= state.questionMetadata.length) {
        return { state, error: "Índice de pregunta fuera de rango." };
      }

      const participant = getActiveParticipant(state.phase);
      const questionId = state.questionMetadata[action.index]!.id;
      const existingAnswer = isAnsweringPhase(state.phase)
        ? state.answers[participant][questionId]
        : state.guesses[participant][questionId];

      return {
        state: {
          ...state,
          currentQuestionIndex: action.index,
          pendingOptionId: existingAnswer ?? null,
        },
        error: null,
      };
    }

    // ── HANDOFF ───────────────────────────────────────────────────────────
    case "HANDOFF": {
      if (!isHandoffPhase(state.phase)) {
        return { state, error: "Solo se puede realizar el traspaso durante una fase de transición." };
      }

      return {
        state: {
          ...state,
          phase: nextPhaseAfterHandoff(state.phase) as GameState["phase"],
          currentQuestionIndex: 0,
        },
        error: null,
      };
    }

    // ── RESTART ───────────────────────────────────────────────────────────
    case "RESTART": {
      if (state.phase !== "finished") {
        return { state, error: "Solo se puede reiniciar desde la fase finished." };
      }

      return {
        state: createInitialState(),
        error: null,
      };
    }

    default:
      return { state, error: "Acción desconocida." };
  }
}
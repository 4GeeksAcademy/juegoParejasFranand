// Tipos del dominio de Couple Quiz
// Define las estructuras de datos fundamentales del juego.
// Este archivo no contiene lógica: solo interfaces, tipos y constantes.

// ─── Participantes ──────────────────────────────────────────────────────────

export type ParticipantId = "A" | "B";

export interface Participant {
  readonly id: ParticipantId;
  readonly name: string;
}

// ─── Preguntas y opciones ───────────────────────────────────────────────────

export interface Option {
  readonly id: string;
  readonly text: string;
}

export interface Question {
  readonly id: string;
  readonly text: string;
  readonly options: readonly Option[];
}

// ─── Metadatos (para validación en el dominio, sin texto) ────────────────────

export interface QuestionMetadata {
  readonly id: string;
  readonly optionIds: readonly string[];
}

// ─── Fases del juego ────────────────────────────────────────────────────────

export type GamePhase =
  | "idle"
  | "answering_A"
  | "handoff_to_B"
  | "guessing_A_by_B"
  | "answering_B"
  | "handoff_to_A"
  | "guessing_B_by_A"
  | "finished";

// ─── Respuestas y adivinanzas ───────────────────────────────────────────────

export type AnswerMap = Readonly<Record<string, string>>;

export interface GameAnswers {
  readonly A: AnswerMap;
  readonly B: AnswerMap;
}

export interface GameGuesses {
  readonly A: AnswerMap;
  readonly B: AnswerMap;
}

// ─── Estado global de la partida ────────────────────────────────────────────

export interface GameState {
  readonly phase: GamePhase;
  readonly participants: {
    readonly A: Participant;
    readonly B: Participant;
  };
  readonly questionMetadata: readonly QuestionMetadata[];
  readonly answers: GameAnswers;
  readonly guesses: GameGuesses;
  readonly currentQuestionIndex: number;
  readonly pendingOptionId: string | null;
}

// ─── Acciones del reducer ───────────────────────────────────────────────────

export type GameAction =
  | { readonly type: "START_GAME"; readonly questionMetadata: readonly QuestionMetadata[]; readonly participantA: string; readonly participantB: string }
  | { readonly type: "SELECT_OPTION"; readonly optionId: string }
  | { readonly type: "CONFIRM_ANSWER" }
  | { readonly type: "MAKE_GUESS"; readonly optionId: string }
  | { readonly type: "NEXT_AFTER_GUESS" }
  | { readonly type: "GO_TO_QUESTION"; readonly index: number }
  | { readonly type: "HANDOFF" }
  | { readonly type: "RESTART" };

// ─── Resultado del reducer ──────────────────────────────────────────────────

export interface ReducerResult {
  readonly state: GameState;
  readonly error: string | null;
}

// ─── Resultado de validación del banco ──────────────────────────────────────

export interface ValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
}

// ─── Puntuaciones y resultado de partida ────────────────────────────────────

export interface ScoreResult {
  readonly scoreA: number;
  readonly scoreB: number;
  readonly totalQuestions: number;
}

export type GameOutcome = "A" | "B" | "draw";

export interface GuessDetail {
  readonly questionId: string;
  readonly questionText: string;
  readonly correctOptionText: string;
  readonly guessedOptionText: string;
  readonly isCorrect: boolean;
}

export interface QuestionDetail {
  readonly A: readonly GuessDetail[];
  readonly B: readonly GuessDetail[];
}

export interface GameResult {
  readonly scoreA: number;
  readonly scoreB: number;
  readonly totalQuestions: number;
  readonly outcome: GameOutcome;
  readonly details: QuestionDetail;
}

// ─── Constantes ─────────────────────────────────────────────────────────────

export const MAX_QUESTIONS = 8;
export const OPTIONS_PER_QUESTION = 4;
export const MAX_NAME_LENGTH = 24;
export const DEFAULT_NAME_A = "Persona A";
export const DEFAULT_NAME_B = "Persona B";
export const TOTAL_QUESTIONS = 8;
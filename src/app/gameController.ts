// Controlador de la aplicación Couple Quiz
// Orquesta las interacciones entre la interfaz, el dominio y los datos.
// Responsabilidades:
// - Validar el banco completo antes de iniciar la partida
// - Coordinar las llamadas al gameReducer
// - Exponer un API limpia para la UI
// - NO duplica lógica del dominio

import { type GameState, type GameAction, type ReducerResult, type GameResult, TOTAL_QUESTIONS, DEFAULT_NAME_A, DEFAULT_NAME_B } from "../domain/model";
import { gameReducer } from "../domain/gameReducer";
import { validateQuestionBank } from "../domain/validation";
import { calculateGameResult } from "../domain/scoring";
import { buildQuestionMetadata } from "../data/questions";
import questions from "../data/questions";

// ─── Tipos públicos ────────────────────────────────────────────────────────

export interface ControllerState {
  readonly gameState: GameState;
  readonly gameResult: GameResult | null;
  readonly lastError: string | null;
}

// ─── Controlador ───────────────────────────────────────────────────────────

export class GameController {
  private gameState: GameState;
  private gameResult: GameResult | null;
  private lastError: string | null;
  private ready: boolean;

  constructor() {
    this.gameState = this.emptyState();
    this.gameResult = null;
    this.lastError = null;
    this.ready = false;
  }

  private emptyState(): GameState {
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

  // ─── Consultas de estado ────────────────────────────────────────────────

  getState(): ControllerState {
    return {
      gameState: this.gameState,
      gameResult: this.gameResult,
      lastError: this.lastError,
    };
  }

  getCurrentQuestion() {
    const metadata = this.gameState.questionMetadata;
    const idx = this.gameState.currentQuestionIndex;
    const qMeta = metadata[idx];
    if (!qMeta) return null;

    // Buscar la pregunta completa en el banco original
    const question = questions.find((q) => q.id === qMeta.id);
    if (!question) return null;

    return {
      id: question.id,
      text: question.text,
      options: question.options,
      index: idx,
      total: TOTAL_QUESTIONS,
      isAnswerPhase: this.isAnsweringPhase(),
      isGuessPhase: this.isGuessingPhase(),
    };
  }

  isAnsweringPhase(): boolean {
    return this.gameState.phase === "answering_A" || this.gameState.phase === "answering_B";
  }

  isGuessingPhase(): boolean {
    return this.gameState.phase === "guessing_A_by_B" || this.gameState.phase === "guessing_B_by_A";
  }

  isHandoffPhase(): boolean {
    return this.gameState.phase === "handoff_to_B" || this.gameState.phase === "handoff_to_A";
  }

  isFinished(): boolean {
    return this.gameState.phase === "finished";
  }

  getIdle(): boolean {
    return this.gameState.phase === "idle";
  }

  getActiveParticipantId(): "A" | "B" {
    switch (this.gameState.phase) {
      case "answering_A":
      case "guessing_B_by_A":
        return "A";
      case "answering_B":
      case "guessing_A_by_B":
        return "B";
      default:
        return "A";
    }
  }

  getActiveParticipantName(): string {
    const id = this.getActiveParticipantId();
    return this.gameState.participants[id].name;
  }

  getParticipants() {
    return this.gameState.participants;
  }

  getProgress(): number {
    return this.gameState.currentQuestionIndex;
  }

  getPendingOptionId(): string | null {
    return this.gameState.pendingOptionId;
  }

  getLastError(): string | null {
    return this.lastError;
  }

  getAnsweredCount(): number {
    const active = this.getActiveParticipantId();
    return Object.keys(this.gameState.answers[active]).length;
  }

  getGuessedCount(): number {
    const active = this.getActiveParticipantId();
    const guessingParticipant = active === "A" ? "B" : "A";
    return Object.keys(this.gameState.guesses[guessingParticipant]).length;
  }

  // ─── Acciones ───────────────────────────────────────────────────────────

  /**
   * Prepara el juego validando el banco de preguntas completo.
   * Debe llamarse antes de startGame().
   */
  prepare(): string | null {
    const validation = validateQuestionBank(questions);
    if (!validation.valid) {
      this.ready = false;
      this.lastError = `Banco de preguntas inválido: ${validation.errors.join("; ")}`;
      return this.lastError;
    }
    this.ready = true;
    this.lastError = null;
    return null;
  }

  /**
   * Inicia una nueva partida con los nombres de los participantes.
   * Retorna error si no se llamó a prepare() o si los nombres son inválidos.
   */
  startGame(participantA: string, participantB: string): string | null {
    if (!this.ready) {
      const err = this.prepare();
      if (err) return err;
    }

    const metadata = buildQuestionMetadata();
    const result = this.dispatch({
      type: "START_GAME",
      questionMetadata: metadata,
      participantA,
      participantB,
    });

    this.gameResult = null;
    return result;
  }

  selectOption(optionId: string): string | null {
    return this.dispatch({ type: "SELECT_OPTION", optionId });
  }

  confirmAnswer(): string | null {
    return this.dispatch({ type: "CONFIRM_ANSWER" });
  }

  makeGuess(optionId: string): string | null {
    return this.dispatch({ type: "MAKE_GUESS", optionId });
  }

  nextAfterGuess(): string | null {
    return this.dispatch({ type: "NEXT_AFTER_GUESS" });
  }

  goToQuestion(index: number): string | null {
    return this.dispatch({ type: "GO_TO_QUESTION", index });
  }

  canGoBack(): boolean {
    return this.gameState.currentQuestionIndex > 0;
  }

  canGoForward(): boolean {
    const idx = this.gameState.currentQuestionIndex;
    if (this.isAnsweringPhase()) {
      return idx < TOTAL_QUESTIONS - 1;
    }
    if (this.isGuessingPhase()) {
      const participant = this.getActiveParticipantId();
      const guessingParticipant = participant === "A" ? "B" : "A";
      const questionId = this.gameState.questionMetadata[idx]?.id;
      // Can go forward if already guessed this question
      return idx < TOTAL_QUESTIONS - 1 && !!questionId && this.gameState.guesses[guessingParticipant][questionId] !== undefined;
    }
    return false;
  }

  hasCurrentQuestionAnswer(): boolean {
    const idx = this.gameState.currentQuestionIndex;
    const meta = this.gameState.questionMetadata[idx];
    if (!meta) return false;
    if (this.isAnsweringPhase()) {
      return this.gameState.answers[this.getActiveParticipantId()][meta.id] !== undefined;
    }
    if (this.isGuessingPhase()) {
      const participant = this.getActiveParticipantId();
      const guessingParticipant = participant === "A" ? "B" : "A";
      return this.gameState.guesses[guessingParticipant][meta.id] !== undefined;
    }
    return false;
  }

  handoff(): string | null {
    return this.dispatch({ type: "HANDOFF" });
  }

  restart(): string | null {
    const result = this.dispatch({ type: "RESTART" });
    if (!result) {
      this.gameResult = null;
    }
    return result;
  }

  // ─── Interno ────────────────────────────────────────────────────────────

  private dispatch(action: GameAction): string | null {
    const { state, error }: ReducerResult = gameReducer(this.gameState, action);

    if (error) {
      this.lastError = error;
      return error;
    }

    this.gameState = state;
    this.lastError = null;

    // Si la partida terminó, calcular resultado
    if (state.phase === "finished") {
      this.gameResult = calculateGameResult(state, questions);
    }

    return null;
  }

  }